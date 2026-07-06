import { neon } from '@neondatabase/serverless';
import type { IncomingMessage, ServerResponse } from 'node:http';

type NextFunction = () => void;
type JsonValue = Record<string, unknown> | unknown[] | string | number | boolean | null;

interface AuditRecordPayload {
  metadata?: {
    id?: string;
    hospitalName?: string;
    location?: string;
    auditorName?: string;
    auditDate?: string;
    unitId?: string;
  };
  responses?: JsonValue;
  cap?: JsonValue;
  updatedAt?: string;
}

function sendJson(res: ServerResponse, statusCode: number, payload: JsonValue): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

async function readJson(req: IncomingMessage): Promise<AuditRecordPayload> {
  const body = await readBody(req);
  if (!body.trim()) return {};
  return JSON.parse(body) as AuditRecordPayload;
}

function toIsoDate(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  return String(value ?? '');
}

function getDeviceId(req: IncomingMessage): string | null {
  const raw = req.headers['x-clinaudix-device-id'];
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (!value || typeof value !== 'string') return null;
  const trimmed = value.trim();
  if (!/^clinaudix-[a-zA-Z0-9-]{10,96}$/.test(trimmed)) return null;
  return trimmed;
}

export function createNeonApiMiddleware(databaseUrl?: string) {
  const sql = databaseUrl ? neon(databaseUrl) : null;

  return async function neonApiMiddleware(req: IncomingMessage, res: ServerResponse, next: NextFunction) {
    const url = new URL(req.url ?? '/', 'http://localhost');

    if (!url.pathname.startsWith('/api/')) {
      next();
      return;
    }

    res.setHeader('Cache-Control', 'no-store');

    if (url.pathname === '/api/health') {
      sendJson(res, 200, { ok: true, databaseConfigured: Boolean(sql) });
      return;
    }

    if (!sql) {
      sendJson(res, 503, { error: 'DATABASE_URL is not configured on the server.' });
      return;
    }

    try {
      if (url.pathname === '/api/audit-records') {
        const deviceId = getDeviceId(req);
        if (!deviceId) {
          sendJson(res, 400, { error: 'A valid device identifier is required.' });
          return;
        }

        if (req.method === 'GET') {
          const rows = await sql`
            SELECT id, device_id, facility_name, facility_location, auditor_name, audit_date, unit_id, responses, cap, updated_at, created_at
            FROM audit_records
            WHERE device_id = ${deviceId}
            ORDER BY updated_at DESC
            LIMIT 100
          `;

          sendJson(res, 200, rows.map((row) => ({
            id: row.id,
            metadata: {
              id: row.id,
              hospitalName: row.facility_name,
              location: row.facility_location,
              auditorName: row.auditor_name,
              auditDate: toIsoDate(row.audit_date).slice(0, 10),
              unitId: row.unit_id,
            },
            responses: row.responses,
            cap: row.cap,
            updatedAt: toIsoDate(row.updated_at),
            createdAt: toIsoDate(row.created_at),
          })) as JsonValue);
          return;
        }

        if (req.method === 'POST') {
          const payload = await readJson(req);
          const metadata = payload.metadata;

          if (!metadata?.id || !metadata.hospitalName || !metadata.auditDate || !metadata.unitId) {
            sendJson(res, 400, { error: 'Audit metadata requires id, hospitalName, auditDate, and unitId.' });
            return;
          }

          const updatedAt = payload.updatedAt ?? new Date().toISOString();

          await sql`
            INSERT INTO audit_records (
              id,
              device_id,
              facility_name,
              facility_location,
              auditor_name,
              audit_date,
              unit_id,
              responses,
              cap,
              updated_at
            ) VALUES (
              ${metadata.id},
              ${deviceId},
              ${metadata.hospitalName},
              ${metadata.location ?? ''},
              ${metadata.auditorName ?? ''},
              ${metadata.auditDate},
              ${metadata.unitId},
              ${JSON.stringify(payload.responses ?? {})},
              ${JSON.stringify(payload.cap ?? null)},
              ${updatedAt}
            )
            ON CONFLICT (device_id, id) DO UPDATE SET
              facility_name = EXCLUDED.facility_name,
              facility_location = EXCLUDED.facility_location,
              auditor_name = EXCLUDED.auditor_name,
              audit_date = EXCLUDED.audit_date,
              unit_id = EXCLUDED.unit_id,
              responses = EXCLUDED.responses,
              cap = EXCLUDED.cap,
              updated_at = EXCLUDED.updated_at
          `;

          sendJson(res, 200, { ok: true, id: metadata.id, updatedAt });
          return;
        }
      }

      sendJson(res, 404, { error: 'API route not found.' });
    } catch (error) {
      console.error('[ClinAudix API]', error instanceof Error ? error.message : error);
      sendJson(res, 500, { error: 'Database request failed. Local autosave remains available.' });
    }
  };
}
