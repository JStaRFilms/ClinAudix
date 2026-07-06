import { readFileSync, existsSync } from 'node:fs';
import { neon } from '@neondatabase/serverless';

function loadEnvFile(path) {
  if (!existsSync(path)) return {};
  return Object.fromEntries(
    readFileSync(path, 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#') && line.includes('='))
      .map((line) => {
        const index = line.indexOf('=');
        const key = line.slice(0, index).trim();
        const value = line.slice(index + 1).trim().replace(/^['"]|['"]$/g, '');
        return [key, value];
      })
  );
}

const env = { ...loadEnvFile('.env.local'), ...process.env };
const databaseUrl = env.DATABASE_URL;

if (!databaseUrl) {
  console.error('DATABASE_URL is missing. Add it to .env.local before running this script.');
  process.exit(1);
}

const sql = neon(databaseUrl);

await sql`
  CREATE TABLE IF NOT EXISTS facilities (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    state VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  )
`;

await sql`
  CREATE TABLE IF NOT EXISTS audit_records (
    id VARCHAR(50) PRIMARY KEY,
    facility_name VARCHAR(255) NOT NULL,
    auditor_name VARCHAR(255) NOT NULL,
    audit_date DATE NOT NULL,
    unit_id VARCHAR(50) NOT NULL,
    responses JSONB NOT NULL,
    cap JSONB,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  )
`;

await sql`CREATE INDEX IF NOT EXISTS idx_audit_records_facility ON audit_records(facility_name)`;
await sql`CREATE INDEX IF NOT EXISTS idx_audit_records_date ON audit_records(audit_date)`;
await sql`CREATE INDEX IF NOT EXISTS idx_audit_records_unit ON audit_records(unit_id)`;

const facilities = [
  ['fethae', 'Federal Teaching Hospital, Ado-Ekiti (FETHAE)', 'Ekiti'],
  ['eksuth', 'Ekiti State University Teaching Hospital (EKSUTH)', 'Ekiti'],
  ['abuad', 'Afe Babalola University Multi-System Hospital (ABUAD MSH)', 'Ekiti'],
  ['ssh-ado', 'State Specialist Hospital, Ado-Ekiti', 'Ekiti'],
  ['luth', 'Lagos University Teaching Hospital (LUTH)', 'Lagos'],
  ['uch', 'University College Hospital (UCH), Ibadan', 'Oyo'],
  ['oauthc', 'Obafemi Awolowo University Teaching Hospitals Complex (OAUTHC)', 'Osun'],
  ['nha', 'National Hospital, Abuja', 'FCT'],
];

for (const [id, name, state] of facilities) {
  await sql`
    INSERT INTO facilities (id, name, state)
    VALUES (${id}, ${name}, ${state})
    ON CONFLICT (id) DO UPDATE SET
      name = EXCLUDED.name,
      state = EXCLUDED.state
  `;
}

const [{ count }] = await sql`SELECT COUNT(*)::int AS count FROM facilities`;
console.log(`Neon schema ready. Facilities available: ${count}`);
