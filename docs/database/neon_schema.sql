-- ClinAudix Neon PostgreSQL Database Schema
-- Facilities are intentionally NOT pre-seeded into the app.
-- Hospital name/location suggestions are derived from audit records the user actually creates.
-- Records are scoped by device_id until a full user account/auth system is added.

CREATE TABLE IF NOT EXISTS audit_records (
    id VARCHAR(50) NOT NULL, -- Maps to session.metadata.id
    device_id VARCHAR(128) NOT NULL DEFAULT 'legacy-device',
    facility_name VARCHAR(255) NOT NULL,
    facility_location VARCHAR(255) NOT NULL DEFAULT '',
    auditor_name VARCHAR(255) NOT NULL,
    audit_date DATE NOT NULL,
    unit_id VARCHAR(50) NOT NULL,
    responses JSONB NOT NULL, -- Full checklist responses
    cap JSONB, -- Corrective action plan if generated
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE audit_records
ADD COLUMN IF NOT EXISTS device_id VARCHAR(128) NOT NULL DEFAULT 'legacy-device';

ALTER TABLE audit_records
ADD COLUMN IF NOT EXISTS facility_location VARCHAR(255) NOT NULL DEFAULT '';

ALTER TABLE audit_records
ALTER COLUMN id SET NOT NULL,
ALTER COLUMN device_id SET NOT NULL;

ALTER TABLE audit_records DROP CONSTRAINT IF EXISTS audit_records_pkey;
ALTER TABLE audit_records DROP CONSTRAINT IF EXISTS audit_records_device_id_id_pkey;
ALTER TABLE audit_records ADD CONSTRAINT audit_records_device_id_id_pkey PRIMARY KEY (device_id, id);

CREATE INDEX IF NOT EXISTS idx_audit_records_device ON audit_records(device_id);
CREATE INDEX IF NOT EXISTS idx_audit_records_device_updated ON audit_records(device_id, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_records_facility ON audit_records(facility_name);
CREATE INDEX IF NOT EXISTS idx_audit_records_location ON audit_records(facility_location);
CREATE INDEX IF NOT EXISTS idx_audit_records_date ON audit_records(audit_date);
CREATE INDEX IF NOT EXISTS idx_audit_records_unit ON audit_records(unit_id);
