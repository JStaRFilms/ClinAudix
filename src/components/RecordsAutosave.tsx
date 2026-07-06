import React from 'react';
import { Database, Trash2, ArrowUpRight, Wifi, WifiOff, FileText, Cloud, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';
import type { DatabaseSaveStatus } from '../services/auditRecords';

import type { AuditMetadata } from '../services/storage';

export interface SavedDraft {
  metadata: AuditMetadata;
  updatedAt: string;
}

interface RecordsAutosaveProps {
  drafts: SavedDraft[];
  onLoadDraft: (id: string) => void;
  onDeleteDraft: (id: string) => void;
  isOnline: boolean;
  databaseStatus: DatabaseSaveStatus;
}

const databaseStatusCopy: Record<DatabaseSaveStatus, { label: string; detail: string; icon: React.ReactNode; tone: string }> = {
  idle: {
    label: 'Waiting',
    detail: 'Start an audit to automatically save your progress on this device and upload it to the cloud when online.',
    icon: <Cloud className="w-3.5 h-3.5" />,
    tone: 'bg-slate-900/50 text-slate-350 border-slate-700',
  },
  saving: {
    label: 'Syncing',
    detail: 'Saved locally. Saving to the cloud database...',
    icon: <Loader2 className="w-3.5 h-3.5 animate-spin" />,
    tone: 'bg-indigo-950/30 text-indigo-300 border-indigo-500/25',
  },
  synced: {
    label: 'Cloud Saved',
    detail: 'The latest audit changes have been successfully saved to the cloud database.',
    icon: <CheckCircle className="w-3.5 h-3.5" />,
    tone: 'bg-emerald-950/30 text-emerald-400 border-emerald-500/20',
  },
  offline: {
    label: 'Device Only',
    detail: 'Offline mode. Your audit is saved safely on this device.',
    icon: <WifiOff className="w-3.5 h-3.5" />,
    tone: 'bg-amber-950/30 text-amber-400 border-amber-500/20',
  },
  error: {
    label: 'Sync Paused',
    detail: 'Your audit is saved on this device, but we could not connect to the cloud database.',
    icon: <AlertTriangle className="w-3.5 h-3.5" />,
    tone: 'bg-rose-950/30 text-rose-300 border-rose-500/20',
  },
};

export const RecordsAutosave: React.FC<RecordsAutosaveProps> = ({
  drafts,
  onLoadDraft,
  onDeleteDraft,
  isOnline,
  databaseStatus
}) => {
  const databaseCopy = databaseStatusCopy[databaseStatus];

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-10">
      {/* Autosave Status Panel */}
      <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-400" />
              <h3 className="font-bold text-slate-100">Save & Sync Status</h3>
            </div>
            <p className="text-xs text-slate-400">
              Your audits are saved automatically to this device in real-time as you work.
            </p>
          </div>
          <div className={`border px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition-all ${
            isOnline 
              ? 'bg-emerald-950/30 text-emerald-400 border-emerald-500/20' 
              : 'bg-amber-950/30 text-amber-400 border-amber-500/20'
          }`}>
            {isOnline ? (
              <>
                <Wifi className="w-3.5 h-3.5 animate-pulse" />
                Online
              </>
            ) : (
              <>
                <WifiOff className="w-3.5 h-3.5" />
                Offline Mode
              </>
            )}
          </div>
        </div>

        <div className={`rounded-xl p-4 border text-xs leading-relaxed flex items-start gap-3 ${databaseCopy.tone}`}>
          <div className="mt-0.5">{databaseCopy.icon}</div>
          <div>
            <div className="font-semibold">Cloud sync status: {databaseCopy.label}</div>
            <p className="mt-1 opacity-90">{databaseCopy.detail}</p>
          </div>
        </div>

        <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-750 text-xs text-slate-350 leading-relaxed space-y-2">
          <div className="font-semibold text-slate-200">How it works:</div>
          <ul className="list-disc list-inside space-y-1">
            <li>Your progress is saved automatically on every entry or plan update.</li>
            <li>Data is kept securely on your device, remaining intact even if you close the tab or restart.</li>
            <li>The connection badge shows if your device is currently online or offline.</li>
            <li>When connected to the internet, records are automatically backed up to the cloud database.</li>
          </ul>
        </div>
      </div>

      {/* Saved Records List */}
      <div className="bg-slate-850 border border-slate-700/50 rounded-2xl p-6 space-y-4">
        <h4 className="font-semibold text-slate-200 flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-400" />
          Saved Audit Records ({drafts.length})
        </h4>

        {drafts.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-slate-700/50 rounded-xl text-slate-500 text-xs">
            No audit records found on this device. Go to the Info/Audit tabs to start one.
          </div>
        ) : (
          <div className="space-y-3">
            {drafts.map((draft) => (
              <div
                key={draft.metadata.id}
                className="bg-slate-900 border border-slate-750 rounded-xl p-4 flex items-center justify-between gap-4 hover:border-slate-700 transition-all"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5">
                    <span className="font-bold text-slate-250 text-xs truncate">
                      {draft.metadata.hospitalName || 'Unnamed Facility'}
                    </span>
                    {draft.metadata.location && (
                      <span className="text-[10px] text-slate-400 font-medium">
                        ({draft.metadata.location})
                      </span>
                    )}
                    <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-800 text-indigo-300 font-semibold border border-slate-700">
                      {draft.metadata.unitId}
                    </span>
                  </div>
                  <div className="flex gap-4 text-[10px] text-slate-400">
                    <span>Auditor: {draft.metadata.auditorName || 'Unknown'}</span>
                    <span>Saved: {new Date(draft.updatedAt).toLocaleString(undefined, {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onLoadDraft(draft.metadata.id)}
                    className="flex items-center gap-1.5 bg-indigo-600/10 hover:bg-indigo-600/20 text-indigo-300 text-xs px-3 py-2 rounded-xl transition-all"
                    title="Load Audit for Editing"
                  >
                    Load
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteDraft(draft.metadata.id)}
                    className="p-2 bg-slate-850 hover:bg-rose-900/30 text-slate-400 hover:text-rose-400 rounded-xl border border-slate-700 hover:border-rose-900/40 transition-all"
                    title="Delete Draft"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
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
