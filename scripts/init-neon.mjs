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
  CREATE TABLE IF NOT EXISTS audit_records (
    id VARCHAR(50) NOT NULL,
    device_id VARCHAR(128) NOT NULL DEFAULT 'legacy-device',
    facility_name VARCHAR(255) NOT NULL,
    facility_location VARCHAR(255) NOT NULL DEFAULT '',
    auditor_name VARCHAR(255) NOT NULL,
    audit_date DATE NOT NULL,
    unit_id VARCHAR(50) NOT NULL,
    responses JSONB NOT NULL,
    cap JSONB,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
  )
`;

await sql`
  ALTER TABLE audit_records ADD COLUMN IF NOT EXISTS device_id VARCHAR(128) NOT NULL DEFAULT 'legacy-device'
`;

await sql`
  ALTER TABLE audit_records ADD COLUMN IF NOT EXISTS facility_location VARCHAR(255) NOT NULL DEFAULT ''
`;

await sql`
  ALTER TABLE audit_records ALTER COLUMN id SET NOT NULL
`;

await sql`
  ALTER TABLE audit_records ALTER COLUMN device_id SET NOT NULL
`;

await sql`ALTER TABLE audit_records DROP CONSTRAINT IF EXISTS audit_records_pkey`;
await sql`ALTER TABLE audit_records DROP CONSTRAINT IF EXISTS audit_records_device_id_id_pkey`;
await sql`ALTER TABLE audit_records ADD CONSTRAINT audit_records_device_id_id_pkey PRIMARY KEY (device_id, id)`;

await sql`CREATE INDEX IF NOT EXISTS idx_audit_records_device ON audit_records(device_id)`;
await sql`CREATE INDEX IF NOT EXISTS idx_audit_records_device_updated ON audit_records(device_id, updated_at DESC)`;
await sql`CREATE INDEX IF NOT EXISTS idx_audit_records_facility ON audit_records(facility_name)`;
await sql`CREATE INDEX IF NOT EXISTS idx_audit_records_date ON audit_records(audit_date)`;
await sql`CREATE INDEX IF NOT EXISTS idx_audit_records_unit ON audit_records(unit_id)`;

console.log('Neon schema ready. Audit records table is available.');
