import React from 'react';
import { CHECKLISTS } from '../data/checklists';
import { Hospital, User, Calendar, Shield } from 'lucide-react';
import type { AuditMetadata } from '../services/storage';
import type { SavedDraft } from './RecordsAutosave';

interface AuditMetadataFormProps {
  metadata: AuditMetadata;
  onChange: (metadata: AuditMetadata) => void;
  drafts: SavedDraft[];
}

export const AuditMetadataForm: React.FC<AuditMetadataFormProps> = ({ metadata, onChange, drafts }) => {
  const uniqueHospitals = Array.from(
    new Set(
      drafts
        .map((d) => d.metadata.hospitalName?.trim())
        .filter(Boolean)
    )
  );

  const uniqueLocations = Array.from(
    new Set(
      drafts
        .map((d) => d.metadata.location?.trim())
        .filter(Boolean)
    )
  );

  const uniquePairs = drafts.reduce<Array<{ hospitalName: string; location: string }>>((acc, draft) => {
    const hospitalName = draft.metadata.hospitalName?.trim();
    const location = draft.metadata.location?.trim();
    if (hospitalName && location) {
      const exists = acc.some(
        (s) =>
          s.hospitalName.toLowerCase() === hospitalName.toLowerCase() &&
          s.location.toLowerCase() === location.toLowerCase()
      );
      if (!exists) {
        acc.push({ hospitalName, location });
      }
    }
    return acc;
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
        {/* Hospital Name & Location Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="hospital-name" className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
              <Hospital className="w-4 h-4 text-indigo-400" />
              Hospital Name
            </label>
            <input
              id="hospital-name"
              list="hospitals-datalist"
              type="text"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium text-sm"
              placeholder="e.g., General Hospital"
              value={metadata.hospitalName}
              onChange={(e) => handleFieldChange('hospitalName', e.target.value)}
            />
            <datalist id="hospitals-datalist">
              {uniqueHospitals.map((name, idx) => (
                <option key={idx} value={name} />
              ))}
            </datalist>
          </div>

          <div>
            <label htmlFor="hospital-location" className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
              <Shield className="w-4 h-4 text-indigo-400" />
              Location
            </label>
            <input
              id="hospital-location"
              list="locations-datalist"
              type="text"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-medium text-sm"
              placeholder="e.g., Lagos"
              value={metadata.location || ''}
              onChange={(e) => handleFieldChange('location', e.target.value)}
            />
            <datalist id="locations-datalist">
              {uniqueLocations.map((loc, idx) => (
                <option key={idx} value={loc} />
              ))}
            </datalist>
          </div>
        </div>

        {/* Clickable Unique Suggestions from Local History */}
        {uniquePairs.length > 0 && (
          <div className="bg-slate-900/40 border border-slate-700/30 rounded-xl p-3 space-y-1.5">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block">
              Suggestions from history
            </span>
            <div className="flex flex-wrap gap-1.5">
              {uniquePairs.map((pair, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    onChange({
                      ...metadata,
                      hospitalName: pair.hospitalName,
                      location: pair.location,
                    });
                  }}
                  className="px-2.5 py-1 text-[11px] bg-slate-800 hover:bg-slate-750 hover:text-white border border-slate-700 text-slate-350 rounded-lg transition-all text-left font-medium cursor-pointer"
                >
                  {pair.hospitalName} ({pair.location})
                </button>
              ))}
            </div>
          </div>
        )}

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
