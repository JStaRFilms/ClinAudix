import type { SavedDraft } from '../components/RecordsAutosave';
import type { CorrectiveActionPlan } from '../components/CorrectiveActionPlanBuilder';

export interface AuditMetadata {
  id: string;
  hospitalName: string;
  location: string;
  auditorName: string;
  auditDate: string;
  unitId: string;
}

export interface AuditResponses {
  [itemId: string]: {
    value: 'yes' | 'no' | number | null;
    comment?: string;
  };
}

export interface AuditSession {
  metadata: AuditMetadata;
  responses: AuditResponses;
  cap: CorrectiveActionPlan;
  updatedAt: string;
}

const STORAGE_PREFIX = 'clinaudix_audit_';

export const storage = {
  saveSession(session: AuditSession): void {
    localStorage.setItem(`${STORAGE_PREFIX}${session.metadata.id}`, JSON.stringify(session));
  },

  getSession(id: string): AuditSession | null {
    const data = localStorage.getItem(`${STORAGE_PREFIX}${id}`);
    if (!data) return null;
    try {
      const session = JSON.parse(data) as AuditSession;
      return {
        ...session,
        metadata: {
          ...session.metadata,
          location: session.metadata.location ?? '',
        },
      };
    } catch {
      return null;
    }
  },

  deleteSession(id: string): void {
    localStorage.removeItem(`${STORAGE_PREFIX}${id}`);
  },

  listDrafts(): SavedDraft[] {
    const drafts: SavedDraft[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(STORAGE_PREFIX)) {
        const id = key.replace(STORAGE_PREFIX, '');
        const session = this.getSession(id);
        if (session) {
          drafts.push({
            metadata: session.metadata,
            updatedAt: session.updatedAt,
          });
        }
      }
    }
    return drafts.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  },
};
