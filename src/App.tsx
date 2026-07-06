import { useState, useEffect } from 'react';
import { CHECKLISTS } from './data/checklists';
import { AuditMetadataForm } from './components/AuditMetadataForm';
import { AuditForm } from './components/AuditForm';
import { AuditResults } from './components/AuditResults';
import { CorrectiveActionPlanBuilder } from './components/CorrectiveActionPlanBuilder';
import type { CorrectiveActionPlan } from './components/CorrectiveActionPlanBuilder';
import { RecordsAutosave } from './components/RecordsAutosave';
import type { SavedDraft } from './components/RecordsAutosave';
import { storage } from './services/storage';
import type { AuditMetadata, AuditResponses, AuditSession } from './services/storage';
import { auditRecordsService } from './services/auditRecords';
import type { DatabaseSaveStatus } from './services/auditRecords';
import { Wifi, WifiOff, FileText, ClipboardCheck, Award, FileWarning, Database, Stethoscope } from 'lucide-react';

const createEmptyCap = (): CorrectiveActionPlan => ({
  deficiency: '',
  rootCauses: { protocol: false, training: false, resources: false, culture: false, staffing: false },
  rootCauseNarrative: '',
  steps: [
    { id: '1', type: 'Immediate Fix (24-48h)', action: '', indicator: '', owner: '', deadline: '' },
    { id: '2', type: 'Systemic Fix (7-14 days)', action: '', indicator: '', owner: '', deadline: '' },
    { id: '3', type: 'Sustainment/Training (30 days)', action: '', indicator: '', owner: '', deadline: '' }
  ],
  resourcesNeeded: { equipment: '', training: '', it: '' },
  managerSignature: '',
  verificationDate: ''
});

function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [activeTab, setActiveTab] = useState<'metadata' | 'audit' | 'results' | 'cap' | 'sync'>('metadata');
  const [drafts, setDrafts] = useState<SavedDraft[]>([]);
  const [databaseStatus, setDatabaseStatus] = useState<DatabaseSaveStatus>('idle');

  // Active Audit State
  const [metadata, setMetadata] = useState<AuditMetadata>({
    id: Date.now().toString(),
    hospitalName: '',
    location: '',
    auditorName: '',
    auditDate: new Date().toISOString().split('T')[0],
    unitId: 'ae'
  });
  const [responses, setResponses] = useState<AuditResponses>({});
  const [cap, setCap] = useState<CorrectiveActionPlan>(createEmptyCap());

  // Existing Record inline prompt/card states
  const [matchDismissedForSessionId, setMatchDismissedForSessionId] = useState<string | null>(null);

  const matchedDraft = drafts.find(draft =>
    metadata.hospitalName &&
    metadata.location &&
    draft.metadata.id !== metadata.id &&
    draft.metadata.hospitalName.trim().toLowerCase() === metadata.hospitalName.trim().toLowerCase() &&
    (draft.metadata.location ?? '').trim().toLowerCase() === metadata.location.trim().toLowerCase()
  );

  const startNewSessionFromMatch = () => {
    const newSessionId = Date.now().toString();
    setMetadata(prev => ({
      ...prev,
      id: newSessionId
    }));
    setResponses({});
    setCap(createEmptyCap());
    setMatchDismissedForSessionId(newSessionId);
  };

  // Connection indicator listeners
  useEffect(() => {
    const onlineHandler = () => setIsOnline(true);
    const offlineHandler = () => setIsOnline(false);
    window.addEventListener('online', onlineHandler);
    window.addEventListener('offline', offlineHandler);
    setDrafts(storage.listDrafts());
    return () => {
      window.removeEventListener('online', onlineHandler);
      window.removeEventListener('offline', offlineHandler);
    };
  }, []);

  // Local-first autosave with optional Neon persistence through the server-side API.
  useEffect(() => {
    if (!metadata.hospitalName && Object.keys(responses).length === 0) return;

    const session: AuditSession = { metadata, responses, cap, updatedAt: new Date().toISOString() };
    storage.saveSession(session);
    setDrafts(storage.listDrafts());

    if (!isOnline || !metadata.hospitalName) {
      setDatabaseStatus('offline');
      return;
    }

    setDatabaseStatus('saving');
    const saveTimer = window.setTimeout(() => {
      auditRecordsService.saveSession(session)
        .then(() => setDatabaseStatus('synced'))
        .catch(() => setDatabaseStatus('error'));
    }, 900);

    return () => window.clearTimeout(saveTimer);
  }, [metadata, responses, cap, isOnline]);

  const loadDraft = (id: string) => {
    const session = storage.getSession(id);
    if (session) {
      setMetadata(session.metadata);
      setResponses(session.responses);
      setCap(session.cap || createEmptyCap());
      setActiveTab('audit');
    }
  };

  const deleteDraft = (id: string) => {
    storage.deleteSession(id);
    setDrafts(storage.listDrafts());
    if (metadata.id === id) {
      setMetadata({
        id: Date.now().toString(),
        hospitalName: '',
        location: '',
        auditorName: '',
        auditDate: new Date().toISOString().split('T')[0],
        unitId: 'ae'
      });
      setResponses({});
      setCap(createEmptyCap());
    }
  };

  const currentUnit = CHECKLISTS[metadata.unitId] || CHECKLISTS.ae;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      {/* App Header */}
      <header className="bg-slate-950 border-b border-slate-800 px-4 py-3.5 sticky top-0 z-50 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight text-white m-0">ClinAudix</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest leading-none">Clinical Quality Portal</p>
            </div>
          </div>

          <div className={`px-3 py-1.5 rounded-full border text-xs font-semibold flex items-center gap-1.5 ${
            isOnline 
              ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400' 
              : 'bg-amber-950/20 border-amber-500/30 text-amber-400'
          }`}>
            {isOnline ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            {isOnline ? 'Online' : 'Offline Mode'}
          </div>
        </div>
      </header>

      {/* Session Details Indicator (Pinned Info Banner) */}
      {metadata.hospitalName && (
        <section className="bg-slate-900 border-b border-slate-800/80 px-4 py-2 text-xs text-slate-350">
          <div className="max-w-4xl mx-auto flex flex-wrap gap-x-6 gap-y-1 justify-between font-medium">
            <span>Facility: <strong className="text-white">{metadata.hospitalName}</strong>{metadata.location && <span className="text-slate-400"> ({metadata.location})</span>}</span>
            <span>Unit: <strong className="text-indigo-300">{currentUnit.name}</strong></span>
            <span>Auditor: <strong className="text-white">{metadata.auditorName || 'Not Set'}</strong></span>
          </div>
        </section>
      )}

      {/* Main Content Pane */}
      <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-6 space-y-6">
        {/* Navigation Tabs */}
        <nav className="grid grid-cols-5 bg-slate-950 p-1 rounded-2xl border border-slate-800 shadow-inner">
          {[
            { id: 'metadata', label: 'Info', icon: <FileText className="w-4 h-4" /> },
            { id: 'audit', label: 'Audit', icon: <ClipboardCheck className="w-4 h-4" /> },
            { id: 'results', label: 'Score', icon: <Award className="w-4 h-4" /> },
            { id: 'cap', label: 'CAP', icon: <FileWarning className="w-4 h-4" /> },
            { id: 'sync', label: 'Records', icon: <Database className="w-4 h-4" /> }
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 rounded-xl flex flex-col sm:flex-row items-center justify-center gap-1.5 text-xs font-semibold transition-all ${
                  active
                    ? 'bg-slate-800 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.icon}
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Tab Content Router */}
        <section className="space-y-6">
          {activeTab === 'metadata' && (
            <div className="space-y-6">
              {matchedDraft && matchDismissedForSessionId !== metadata.id && (
                <div className="bg-indigo-950/40 border border-indigo-500/30 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 max-w-xl mx-auto">
                  <div className="space-y-1">
                    <h4 className="font-bold text-white text-sm flex items-center gap-2">
                      <FileText className="w-4 h-4 text-indigo-400" />
                      Existing Record Found
                    </h4>
                    <p className="text-xs text-slate-350 leading-relaxed">
                      An audit record for <strong className="text-white">{metadata.hospitalName} ({metadata.location})</strong> already exists. 
                      Would you like to resume it or start a new record?
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={startNewSessionFromMatch}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3.5 py-2 rounded-xl transition-all font-semibold cursor-pointer"
                    >
                      Start New
                    </button>
                    <button
                      onClick={() => loadDraft(matchedDraft.metadata.id)}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs px-3.5 py-2 rounded-xl transition-all font-semibold shadow cursor-pointer"
                    >
                      Open Draft
                    </button>
                  </div>
                </div>
              )}
              <AuditMetadataForm metadata={metadata} onChange={setMetadata} drafts={drafts} />
            </div>
          )}

          {activeTab === 'audit' && (
            <AuditForm
              unit={currentUnit}
              responses={responses}
              onResponseChange={(itemId, value, comment) =>
                setResponses((prev) => ({ ...prev, [itemId]: { value, comment } }))
              }
            />
          )}

          {activeTab === 'results' && (
            <AuditResults
              unit={currentUnit}
              responses={responses}
              onNavigateToCap={() => setActiveTab('cap')}
            />
          )}

          {activeTab === 'cap' && (
            <CorrectiveActionPlanBuilder
              cap={cap}
              onChange={setCap}
              onSave={() => setActiveTab('sync')}
            />
          )}

          {activeTab === 'sync' && (
            <RecordsAutosave
              drafts={drafts}
              onLoadDraft={loadDraft}
              onDeleteDraft={deleteDraft}
              isOnline={isOnline}
              databaseStatus={databaseStatus}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
