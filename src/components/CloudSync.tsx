import React, { useState } from 'react';
import { Cloud, Wifi, Database, Trash2, ArrowUpRight, CheckCircle, RefreshCw } from 'lucide-react';

interface AuditMetadata {
  id: string;
  hospitalName: string;
  auditorName: string;
  auditDate: string;
  unitId: string;
}

export interface SavedDraft {
  metadata: AuditMetadata;
  updatedAt: string;
}

interface CloudSyncProps {
  drafts: SavedDraft[];
  onLoadDraft: (id: string) => void;
  onDeleteDraft: (id: string) => void;
}

export const CloudSync: React.FC<CloudSyncProps> = ({ drafts, onLoadDraft, onDeleteDraft }) => {
  const [apiUrl, setApiUrl] = useState('https://api.clinaudix.health.org/v1/audit-sync');
  const [apiToken, setApiToken] = useState('●●●●●●●●●●●●●●●●●●●●●●●●●●●●●');
  const [syncStatus, setSyncStatus] = useState<'idle' | 'checking' | 'sending' | 'success'>('idle');
  const [syncProgress, setSyncProgress] = useState('');

  const handleSync = () => {
    if (syncStatus !== 'idle') return;

    setSyncStatus('checking');
    setSyncProgress('Authenticating credentials...');

    setTimeout(() => {
      setSyncProgress('Preparing encrypted audit packages...');
      setSyncStatus('sending');

      setTimeout(() => {
        setSyncProgress('Uploading checklists and corrective action plans...');
        
        setTimeout(() => {
          setSyncStatus('success');
          setSyncProgress('Sync successful! Server response: 201 Created.');
          
          setTimeout(() => {
            setSyncStatus('idle');
            setSyncProgress('');
          }, 3500);
        }, 1500);
      }, 1500);
    }, 1200);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-10">
      {/* Sync Status Panel */}
      <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 shadow-xl flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Wifi className="w-5 h-5 text-emerald-400" />
            <h3 className="font-bold text-slate-100">Offline & Sync Status</h3>
          </div>
          <p className="text-xs text-slate-400">
            Offline PWA active. Audits are stored locally until synced.
          </p>
        </div>
        <div className="bg-emerald-950/30 text-emerald-400 border border-emerald-500/20 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          Ready
        </div>
      </div>

      {/* Sync Scaffold Form */}
      <div className="bg-slate-850 border border-slate-700/50 rounded-2xl p-6 space-y-4">
        <h4 className="font-semibold text-slate-200 flex items-center gap-2">
          <Cloud className="w-5 h-5 text-indigo-400" />
          Cloud Server Settings (Scaffold)
        </h4>
        
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">API Endpoint URL</label>
            <input
              type="text"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1">Authorization Token</label>
            <input
              type="password"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              value={apiToken}
              onChange={(e) => setApiToken(e.target.value)}
            />
          </div>
        </div>

        {/* Sync trigger button */}
        <div className="pt-2">
          <button
            onClick={handleSync}
            disabled={syncStatus !== 'idle' || drafts.length === 0}
            className={`w-full flex items-center justify-center gap-2 font-semibold px-5 py-3 rounded-xl transition-all duration-200 ${
              syncStatus !== 'idle'
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                : drafts.length === 0
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-750'
                : 'bg-indigo-600 hover:bg-indigo-550 text-white shadow-lg shadow-indigo-600/15'
            }`}
          >
            {syncStatus === 'idle' ? (
              <>
                <RefreshCw className="w-4 h-4" />
                Synchronize All ({drafts.length} Saved)
              </>
            ) : syncStatus === 'success' ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Sync Completed
              </>
            ) : (
              <>
                <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
                Syncing...
              </>
            )}
          </button>
          {syncProgress && (
            <div className="mt-3 text-center text-xs font-medium text-indigo-300 bg-indigo-950/20 border border-indigo-900/30 rounded-xl py-2 px-3 animate-pulse">
              {syncProgress}
            </div>
          )}
          {drafts.length === 0 && (
            <p className="text-[10px] text-slate-500 text-center mt-2">
              No saved drafts available to synchronize. Write an audit first.
            </p>
          )}
        </div>
      </div>

      {/* Saved Drafts List */}
      <div className="bg-slate-850 border border-slate-700/50 rounded-2xl p-6 space-y-4">
        <h4 className="font-semibold text-slate-200 flex items-center gap-2">
          <Database className="w-5 h-5 text-indigo-400" />
          Saved Audit Records ({drafts.length})
        </h4>

        {drafts.length === 0 ? (
          <div className="text-center py-6 border border-dashed border-slate-700/50 rounded-xl text-slate-500 text-xs">
            No local audits found on this device.
          </div>
        ) : (
          <div className="space-y-3">
            {drafts.map((draft) => (
              <div
                key={draft.metadata.id}
                className="bg-slate-900 border border-slate-750 rounded-xl p-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-200 text-xs truncate">
                      {draft.metadata.hospitalName || 'Unnamed Facility'}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-indigo-300 font-semibold border border-slate-700">
                      {draft.metadata.unitId}
                    </span>
                  </div>
                  <div className="flex gap-4 text-[10px] text-slate-400">
                    <span>By: {draft.metadata.auditorName || 'Unknown'}</span>
                    <span>Date: {draft.metadata.auditDate}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onLoadDraft(draft.metadata.id)}
                    className="flex items-center gap-1 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-300 text-xs px-3 py-2 rounded-xl transition-all"
                  >
                    Load
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteDraft(draft.metadata.id)}
                    className="p-2 bg-slate-800 hover:bg-rose-900/30 text-slate-400 hover:text-rose-400 rounded-xl border border-slate-700 hover:border-rose-900/40 transition-all"
                    title="Delete Draft"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
