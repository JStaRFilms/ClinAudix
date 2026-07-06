import { Plus, Trash2, Save, FileSpreadsheet, Download, FileText } from 'lucide-react';
import type { AuditMetadata, AuditResponses } from '../services/storage';
import type { Unit } from '../data/checklists';

const resourceLabels: Record<'equipment' | 'training' | 'it', { label: string; placeholder: string }> = {
  equipment: {
    label: 'Equipment & Supplies',
    placeholder: 'e.g., Additional ambu bags, ward monitors, suction machines'
  },
  training: {
    label: 'Staff Training & Education',
    placeholder: 'e.g., NRP certification courses, neonatal resuscitation simulations'
  },
  it: {
    label: 'Technology & Software Support',
    placeholder: 'e.g., EMR terminal installation, network connectivity improvements'
  }
};

export interface CorrectiveActionStep {
  id: string;
  type: string; // e.g. Immediate, Systemic, Training
  action: string;
  indicator: string;
  owner: string;
  deadline: string;
}

export interface CorrectiveActionPlan {
  deficiency: string;
  rootCauses: {
    protocol: boolean;
    training: boolean;
    resources: boolean;
    culture: boolean;
    staffing: boolean;
  };
  rootCauseNarrative: string;
  steps: CorrectiveActionStep[];
  resourcesNeeded: {
    equipment: string;
    training: string;
    it: string;
  };
  managerSignature: string;
  verificationDate: string;
}

interface CapBuilderProps {
  cap: CorrectiveActionPlan;
  onChange: (cap: CorrectiveActionPlan) => void;
  onSave: () => void;
  metadata?: AuditMetadata;
  unit?: Unit;
  responses?: AuditResponses;
}

export const CorrectiveActionPlanBuilder: React.FC<CapBuilderProps> = ({
  cap,
  onChange,
  onSave,
  metadata,
  unit,
  responses
}) => {
  const handleRootCauseToggle = (key: keyof CorrectiveActionPlan['rootCauses']) => {
    onChange({
      ...cap,
      rootCauses: {
        ...cap.rootCauses,
        [key]: !cap.rootCauses[key],
      },
    });
  };

  const handleStepChange = (index: number, field: keyof CorrectiveActionStep, val: string) => {
    const updatedSteps = [...cap.steps];
    updatedSteps[index] = { ...updatedSteps[index], [field]: val };
    onChange({ ...cap, steps: updatedSteps });
  };

  const addStep = () => {
    const newStep: CorrectiveActionStep = {
      id: Date.now().toString(),
      type: 'New Intervention',
      action: '',
      indicator: '',
      owner: '',
      deadline: '',
    };
    onChange({ ...cap, steps: [...cap.steps, newStep] });
  };

  const removeStep = (index: number) => {
    const updatedSteps = cap.steps.filter((_, i) => i !== index);
    onChange({ ...cap, steps: updatedSteps });
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto pb-10">
      {/* Header */}
      <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5">
        <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
          <FileSpreadsheet className="w-5 h-5 text-amber-500" />
          Corrective Action Plan (CAP) Builder
        </h3>
        <p className="text-xs text-slate-400 mt-1">Identify action steps and responsibilities to address areas needing improvement.</p>
      </div>

      {/* Deficiency description */}
      <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5 space-y-3">
        <label className="block text-sm font-semibold text-slate-200">1. Specific Deficiency Description</label>
        <textarea
          rows={2}
          className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-amber-500/30 focus:outline-none"
          placeholder="Describe what failed during the audit..."
          value={cap.deficiency}
          onChange={(e) => onChange({ ...cap, deficiency: e.target.value })}
        />
      </div>

      {/* Root Cause Checklist */}
      <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5 space-y-4">
        <label className="block text-sm font-semibold text-slate-200">2. Root Cause Analysis (RCA)</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.entries(cap.rootCauses).map(([key, val]) => (
            <label key={key} className="flex items-center gap-3 bg-slate-900 border border-slate-700/60 rounded-xl p-3 cursor-pointer hover:bg-slate-800/30 transition-all">
              <input
                type="checkbox"
                checked={val}
                onChange={() => handleRootCauseToggle(key as keyof CorrectiveActionPlan['rootCauses'])}
                className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500/30 border-slate-700 bg-slate-800"
              />
              <span className="text-xs text-slate-300 capitalize">{key === 'protocol' ? 'Process/Protocol Gap' : key === 'training' ? 'Training/Knowledge' : key === 'resources' ? 'Resources/Equipment' : key === 'culture' ? 'Behavior/Culture' : 'Staffing Deficiency'}</span>
            </label>
          ))}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Root Cause Narrative (The "5 Whys")</label>
          <textarea
            rows={3}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-slate-200 placeholder-slate-500 focus:ring-2 focus:ring-amber-500/30 focus:outline-none"
            placeholder="Why did this occur? (Trace back to the systemic issue...)"
            value={cap.rootCauseNarrative}
            onChange={(e) => onChange({ ...cap, rootCauseNarrative: e.target.value })}
          />
        </div>
      </div>

      {/* SMART Steps */}
      <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5 space-y-4">
        <div className="flex justify-between items-center">
          <label className="block text-sm font-semibold text-slate-200">3. Corrective Action Steps (SMART)</label>
          <button
            onClick={addStep}
            className="flex items-center gap-1 bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 hover:bg-indigo-600/30 text-xs px-3 py-1.5 rounded-xl transition-all"
          >
            <Plus className="w-3.5 h-3.5" /> Add Step
          </button>
        </div>

        <div className="space-y-4">
          {cap.steps.map((step, idx) => (
            <div key={step.id} className="bg-slate-900/60 border border-slate-700/60 rounded-xl p-4 space-y-3 relative">
              <button
                onClick={() => removeStep(idx)}
                className="absolute top-4 right-4 text-slate-500 hover:text-rose-400 transition-colors"
                title="Delete Step"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="grid grid-cols-2 gap-3 pr-6">
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold uppercase">Step Type</label>
                  <input
                    type="text"
                    className="w-full bg-slate-900 border-b border-slate-750 text-xs text-amber-300 font-medium py-1 focus:outline-none focus:border-amber-500"
                    value={step.type}
                    onChange={(e) => handleStepChange(idx, 'type', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold uppercase">Owner</label>
                  <input
                    type="text"
                    className="w-full bg-slate-900 border-b border-slate-750 text-xs text-slate-200 py-1 focus:outline-none focus:border-amber-500"
                    placeholder="e.g. Ward Manager"
                    value={step.owner}
                    onChange={(e) => handleStepChange(idx, 'owner', e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-0.5">Specific Action</label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border-b border-slate-750 text-xs text-slate-200 py-1 focus:outline-none focus:border-amber-500"
                  placeholder="What exactly will be done?"
                  value={step.action}
                  onChange={(e) => handleStepChange(idx, 'action', e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-0.5">Measurable Indicator</label>
                  <input
                    type="text"
                    className="w-full bg-slate-900 border-b border-slate-750 text-xs text-slate-200 py-1 focus:outline-none focus:border-amber-500"
                    placeholder="How do we measure success?"
                    value={step.indicator}
                    onChange={(e) => handleStepChange(idx, 'indicator', e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-400 font-semibold uppercase mb-0.5">Time-bound Deadline</label>
                  <input
                    type="text"
                    className="w-full bg-slate-900 border-b border-slate-750 text-xs text-slate-200 py-1 focus:outline-none focus:border-amber-500"
                    placeholder="e.g. July 20, 2026"
                    value={step.deadline}
                    onChange={(e) => handleStepChange(idx, 'deadline', e.target.value)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Support Requirements */}
      <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5 space-y-4">
        <label className="block text-sm font-semibold text-slate-200">4. Support & Resource Requests</label>
        <div className="space-y-3">
          {(Object.keys(cap.resourcesNeeded) as Array<keyof CorrectiveActionPlan['resourcesNeeded']>).map((key) => {
            const config = resourceLabels[key];
            return (
              <div key={key}>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  {config.label}
                </label>
                <input
                  type="text"
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-250 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  placeholder={config.placeholder}
                  value={cap.resourcesNeeded[key]}
                  onChange={(e) =>
                    onChange({
                      ...cap,
                      resourcesNeeded: {
                        ...cap.resourcesNeeded,
                        [key]: e.target.value,
                      },
                    })
                  }
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Manager Sign-off & Verification */}
      <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Ward Manager Signature</label>
          <input
            type="text"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-200"
            placeholder="Type name to sign..."
            value={cap.managerSignature}
            onChange={(e) => onChange({ ...cap, managerSignature: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Follow-up Spot-Check Date</label>
          <input
            type="text"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-slate-200"
            placeholder="e.g. July 30, 2026"
            value={cap.verificationDate}
            onChange={(e) => onChange({ ...cap, verificationDate: e.target.value })}
          />
        </div>
      </div>

      {/* Export Options (only shown if audit data provided) */}
      {metadata && unit && responses && (
        <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-slate-200 font-semibold text-sm">
            <Download className="w-4 h-4 text-indigo-400" />
            <span>Export Quality Report</span>
          </div>
          <p className="text-xs text-slate-405 leading-normal">
            Generate a full audit report including facility details, scores, compliance breakdown, checklist answers, and this corrective plan.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={async () => {
                const { exportToPdf } = await import('../services/exportService');
                exportToPdf(metadata, unit, responses, cap);
              }}
              className="flex items-center gap-1.5 bg-indigo-650 hover:bg-indigo-600 text-white font-semibold py-2 px-4 rounded-xl transition-all cursor-pointer text-xs shadow-md shadow-indigo-650/15"
            >
              <FileText className="w-4 h-4" /> Export PDF
            </button>
            <button
              onClick={async () => {
                try {
                  const { exportToDocx } = await import('../services/exportService');
                  await exportToDocx(metadata, unit, responses, cap);
                } catch (err) {
                  console.error("Docx export error:", err);
                }
              }}
              className="flex items-center gap-1.5 bg-slate-750 hover:bg-slate-700 text-slate-200 font-semibold py-2 px-4 rounded-xl border border-slate-700 transition-all cursor-pointer text-xs shadow"
            >
              <FileText className="w-4 h-4 text-sky-400" /> Export Word
            </button>
          </div>
        </div>
      )}

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={onSave}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-emerald-600/15"
        >
          <Save className="w-4 h-4" /> Save Corrective Plan
        </button>
      </div>
    </div>
  );
};
