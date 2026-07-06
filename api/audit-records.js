import { neon } from '@neondatabase/serverless';

function toIsoDate(value) {
  if (value instanceof Date) return value.toISOString();
  return String(value ?? '');
}

export default async function handler(request, response) {
  if (!process.env.DATABASE_URL) {
    response.status(503).json({ error: 'DATABASE_URL is not configured on the server.' });
    return;
  }

  const sql = neon(process.env.DATABASE_URL);

  try {
    if (request.method === 'GET') {
      const rows = await sql`
        SELECT id, facility_name, facility_location, auditor_name, audit_date, unit_id, responses, cap, updated_at, created_at
        FROM audit_records
        ORDER BY updated_at DESC
        LIMIT 100
      `;

      response.status(200).json(rows.map((row) => ({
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
      })));
      return;
    }

    if (request.method === 'POST') {
      const payload = request.body;
      const metadata = payload?.metadata;

      if (!metadata?.id || !metadata.hospitalName || !metadata.auditDate || !metadata.unitId) {
        response.status(400).json({ error: 'Audit metadata requires id, hospitalName, auditDate, and unitId.' });
        return;
      }

      const updatedAt = payload.updatedAt ?? new Date().toISOString();

      await sql`
        INSERT INTO audit_records (
          id,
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
          ${metadata.hospitalName},
          ${metadata.location ?? ''},
          ${metadata.auditorName ?? ''},
          ${metadata.auditDate},
          ${metadata.unitId},
          ${JSON.stringify(payload.responses ?? {})},
          ${JSON.stringify(payload.cap ?? null)},
          ${updatedAt}
        )
        ON CONFLICT (id) DO UPDATE SET
          facility_name = EXCLUDED.facility_name,
          facility_location = EXCLUDED.facility_location,
          auditor_name = EXCLUDED.auditor_name,
          audit_date = EXCLUDED.audit_date,
          unit_id = EXCLUDED.unit_id,
          responses = EXCLUDED.responses,
          cap = EXCLUDED.cap,
          updated_at = EXCLUDED.updated_at
      `;

      response.status(200).json({ ok: true, id: metadata.id, updatedAt });
      return;
    }

    response.setHeader('Allow', 'GET, POST');
    response.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('[ClinAudix audit records API]', error instanceof Error ? error.message : error);
    response.status(500).json({ error: 'Database request failed. Local autosave remains available.' });
  }
}
