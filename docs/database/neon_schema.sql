-- ClinAudix Neon PostgreSQL Database Schema
-- Use this schema to set up the Neon PostgreSQL database.

-- 1. Create Facilities Table
CREATE TABLE IF NOT EXISTS facilities (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    state VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Create Audit Records Table
CREATE TABLE IF NOT EXISTS audit_records (
    id VARCHAR(50) PRIMARY KEY, -- Maps to session.metadata.id
    facility_name VARCHAR(255) NOT NULL,
    auditor_name VARCHAR(255) NOT NULL,
    audit_date DATE NOT NULL,
    unit_id VARCHAR(50) NOT NULL,
    responses JSONB NOT NULL, -- Full checklist responses
    cap JSONB, -- Corrective action plan if generated
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Create Indexes for Quick Retrieval
CREATE INDEX IF NOT EXISTS idx_audit_records_facility ON audit_records(facility_name);
CREATE INDEX IF NOT EXISTS idx_audit_records_date ON audit_records(audit_date);
CREATE INDEX IF NOT EXISTS idx_audit_records_unit ON audit_records(unit_id);

-- 4. Seed Seed-Data for Facilities
INSERT INTO facilities (id, name, state) VALUES
('fethae', 'Federal Teaching Hospital, Ado-Ekiti (FETHAE)', 'Ekiti'),
('eksuth', 'Ekiti State University Teaching Hospital (EKSUTH)', 'Ekiti'),
('abuad', 'Afe Babalola University Multi-System Hospital (ABUAD MSH)', 'Ekiti'),
('ssh-ado', 'State Specialist Hospital, Ado-Ekiti', 'Ekiti'),
('luth', 'Lagos University Teaching Hospital (LUTH)', 'Lagos'),
('uch', 'University College Hospital (UCH), Ibadan', 'Oyo'),
('oauthc', 'Obafemi Awolowo University Teaching Hospitals Complex (OAUTHC)', 'Osun'),
('nha', 'National Hospital, Abuja', 'FCT')
ON CONFLICT (id) DO UPDATE 
SET name = EXCLUDED.name, state = EXCLUDED.state;
