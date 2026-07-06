import { neon } from '@neondatabase/serverless';

export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    response.status(405).json({ error: 'Method not allowed' });
    return;
  }

  if (!process.env.DATABASE_URL) {
    response.status(503).json({ error: 'DATABASE_URL is not configured on the server.' });
    return;
  }

  try {
    const sql = neon(process.env.DATABASE_URL);
    const rows = await sql`
      SELECT id, name, state
      FROM facilities
      ORDER BY name ASC
    `;
    response.status(200).json(rows);
  } catch (error) {
    console.error('[ClinAudix facilities API]', error instanceof Error ? error.message : error);
    response.status(500).json({ error: 'Unable to load facilities.' });
  }
}
