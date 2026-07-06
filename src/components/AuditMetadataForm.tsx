import React, { useState, useEffect } from 'react';
import { CHECKLISTS } from '../data/checklists';
import { Hospital, User, Calendar, Shield } from 'lucide-react';
import { facilitiesService, type Facility } from '../services/facilities';

interface AuditMetadata {
  id: string;
  hospitalName: string;
  auditorName: string;
  auditDate: string;
  unitId: string;
}

interface AuditMetadataFormProps {
  metadata: AuditMetadata;
  onChange: (metadata: AuditMetadata) => void;
}

export const AuditMetadataForm: React.FC<AuditMetadataFormProps> = ({ metadata, onChange }) => {
  const [facilities, setFacilities] = useState<Facility[]>([]);

  useEffect(() => {
    let active = true;
    facilitiesService.getFacilities().then((list) => {
      if (active) {
        setFacilities(list);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const handleFieldChange = (field: keyof AuditMetadata, value: string) => {
    onChange({
      ...metadata,
      [field]: value,
    });
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-md rounded-2xl border border-slate-700/50 p-6 shadow-xl max-w-xl mx-auto space-y-6">
      <div className="border-b border-slate-700/50 pb-4">
        <h2 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-400" />
          Audit Identification
        </h2>
        <p className="text-sm text-slate-400 mt-1">Specify target facility and auditor details below.</p>
      </div>

      <div className="space-y-4">
        {/* Hospital Name */}
        <div>
          <label htmlFor="hospital-name" className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
            <Hospital className="w-4 h-4 text-indigo-400" />
            Hospital Name
          </label>
          <input
            id="hospital-name"
            list="facilities-datalist"
            type="text"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            placeholder="e.g., General Hospital, Lagos"
            value={metadata.hospitalName}
            onChange={(e) => handleFieldChange('hospitalName', e.target.value)}
          />
          <datalist id="facilities-datalist">
            {facilities.map((fac) => (
              <option key={fac.id} value={fac.name}>
                {fac.state} State
              </option>
            ))}
          </datalist>
        </div>

        {/* Auditor Name */}
        <div>
          <label htmlFor="auditor-name" className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
            <User className="w-4 h-4 text-indigo-400" />
            Lead Auditor Name
          </label>
          <input
            id="auditor-name"
            type="text"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            placeholder="e.g., Dr. Jane Adebayo"
            value={metadata.auditorName}
            onChange={(e) => handleFieldChange('auditorName', e.target.value)}
          />
        </div>

        {/* Audit Date */}
        <div>
          <label htmlFor="audit-date" className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-400" />
            Date of Assessment
          </label>
          <input
            id="audit-date"
            type="date"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all"
            value={metadata.auditDate}
            onChange={(e) => handleFieldChange('auditDate', e.target.value)}
          />
        </div>

        {/* Unit/Department Select */}
        <div>
          <label htmlFor="unit-select" className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
            <Shield className="w-4 h-4 text-indigo-400" />
            Clinical Unit / Ward
          </label>
          <select
            id="unit-select"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all cursor-pointer"
            value={metadata.unitId}
            onChange={(e) => handleFieldChange('unitId', e.target.value)}
          >
            {Object.values(CHECKLISTS).map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
