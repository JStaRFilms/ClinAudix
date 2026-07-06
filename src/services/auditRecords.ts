import { getDeviceId } from './device';
import type { AuditSession } from './storage';

export type DatabaseSaveStatus = 'idle' | 'saving' | 'synced' | 'offline' | 'error';

export interface RemoteAuditRecord extends AuditSession {
  createdAt?: string;
}

export const auditRecordsService = {
  async saveSession(session: AuditSession): Promise<void> {
    const response = await fetch('/api/audit-records', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-ClinAudix-Device-Id': getDeviceId(),
      },
      body: JSON.stringify(session),
    });

    if (!response.ok) {
      throw new Error('Remote database autosave failed');
    }
  },

  async listRecords(): Promise<RemoteAuditRecord[]> {
    const response = await fetch('/api/audit-records', {
      headers: { 'X-ClinAudix-Device-Id': getDeviceId() },
    });
    if (!response.ok) {
      throw new Error('Unable to load remote audit records');
    }
    return (await response.json()) as RemoteAuditRecord[];
  },
};
