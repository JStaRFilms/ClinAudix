-- ClinAudix Neon PostgreSQL Database Schema
-- Use this schema to set up the Neon PostgreSQL database.
-- Facilities are intentionally NOT pre-seeded into the app.
-- Hospital name/location suggestions are derived from audit records the user actually creates.

CREATE TABLE IF NOT EXISTS audit_records (
    id VARCHAR(50) PRIMARY KEY, -- Maps to session.metadata.id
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
ADD COLUMN IF NOT EXISTS facility_location VARCHAR(255) NOT NULL DEFAULT '';

CREATE INDEX IF NOT EXISTS idx_audit_records_facility ON audit_records(facility_name);
CREATE INDEX IF NOT EXISTS idx_audit_records_location ON audit_records(facility_location);
CREATE INDEX IF NOT EXISTS idx_audit_records_date ON audit_records(audit_date);
CREATE INDEX IF NOT EXISTS idx_audit_records_unit ON audit_records(unit_id);
