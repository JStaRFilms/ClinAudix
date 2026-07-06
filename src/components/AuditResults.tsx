import type { Unit } from '../data/checklists';
import { ShieldCheck, AlertTriangle, XOctagon, ClipboardList, ArrowRight, Download, FileText } from 'lucide-react';
import type { AuditMetadata } from '../services/storage';
import type { CorrectiveActionPlan } from './CorrectiveActionPlanBuilder';

interface AuditResponses {
  [itemId: string]: {
    value: 'yes' | 'no' | number | null;
    comment?: string;
  };
}

interface AuditResultsProps {
  metadata: AuditMetadata;
  unit: Unit;
  responses: AuditResponses;
  cap: CorrectiveActionPlan;
  onNavigateToCap: () => void;
}

export const AuditResults: React.FC<AuditResultsProps> = ({ metadata, unit, responses, cap, onNavigateToCap }) => {
  // Calculate scores helper
  const calculateScores = () => {
    let totalScore = 0;
    let maxPossibleScore = 0;
    let auditedCount = 0;
    let totalItems = 0;

    const domainDetails = unit.domains.map((domain) => {
      let dScore = 0;
      let dMax = 0;
      let dAudited = 0;

      domain.items.forEach((item) => {
        totalItems++;
        const resp = responses[item.id];
        if (resp && resp.value !== null) {
          dAudited++;
          auditedCount++;
          let points = 0;
          if (resp.value === 'yes') points = 5;
          else if (resp.value === 'no') points = 1;
          else points = resp.value;

          dScore += points;
          dMax += 5;
        }
      });

      const dPercent = dMax > 0 ? Math.round((dScore / dMax) * 100) : 0;
      return {
        id: domain.id,
        name: domain.name,
        score: dScore,
        max: dMax,
        percent: dPercent,
        audited: dAudited,
        total: domain.items.length,
      };
    });

    totalScore = domainDetails.reduce((sum, d) => sum + d.score, 0);
    maxPossibleScore = domainDetails.reduce((sum, d) => sum + d.max, 0);
    const overallPercent = maxPossibleScore > 0 ? Math.round((totalScore / maxPossibleScore) * 100) : 0;

    return {
      totalScore,
      maxPossibleScore,
      overallPercent,
      auditedCount,
      totalItems,
      domains: domainDetails,
    };
  };

  const stats = calculateScores();

  // Get zone styling
  const getZone = (percent: number) => {
    if (percent >= 90) {
      return {
        label: 'Green Zone (Excellent)',
        color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
        barColor: 'bg-emerald-500',
        desc: 'Sustained excellence. Maintain standard monthly monitoring protocols.',
        icon: <ShieldCheck className="w-8 h-8 text-emerald-400 animate-pulse" />,
        needsCap: false,
      };
    } else if (percent >= 75) {
      return {
        label: 'Amber Zone (Needs Improvement)',
        color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
        barColor: 'bg-amber-500',
        desc: 'Action plan required. Identify lowest scoring domains and implement fixes within 14 days.',
        icon: <AlertTriangle className="w-8 h-8 text-amber-400" />,
        needsCap: true,
      };
    } else {
      return {
        label: 'Red Zone (Critical Risk)',
        color: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
        barColor: 'bg-rose-500',
        desc: 'Critical risk. Requires immediate escalation, weekly spot-checks, and a detailed Corrective Action Plan.',
        icon: <XOctagon className="w-8 h-8 text-rose-400" />,
        needsCap: true,
      };
    }
  };

  const zone = getZone(stats.overallPercent);

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Overview Card */}
      <div className={`p-6 rounded-2xl border backdrop-blur-md transition-all ${zone.color} shadow-xl flex flex-col md:flex-row items-center gap-6 text-center md:text-left`}>
        <div>{zone.icon}</div>
        <div className="flex-1 space-y-1">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Current Standing</div>
          <h3 className="text-xl font-bold">{zone.label}</h3>
          <p className="text-sm text-slate-300 leading-relaxed">{zone.desc}</p>
        </div>
        <div className="bg-slate-900/60 rounded-xl px-5 py-4 border border-slate-700/30 text-center min-w-[100px]">
          <span className="block text-3xl font-extrabold text-white">{stats.overallPercent}%</span>
          <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-1 block">Score</span>
        </div>
      </div>

      {/* Audit Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-800/40 border border-slate-700/40 p-4 rounded-xl text-center">
          <span className="block text-2xl font-bold text-slate-200">{stats.auditedCount} / {stats.totalItems}</span>
          <span className="text-xs text-slate-400">Items Audited</span>
        </div>
        <div className="bg-slate-800/40 border border-slate-700/40 p-4 rounded-xl text-center">
          <span className="block text-2xl font-bold text-slate-200">{stats.totalScore} / {stats.maxPossibleScore}</span>
          <span className="text-xs text-slate-400">Points Scored</span>
        </div>
      </div>

      {/* Domain Breakdown */}
      <div className="bg-slate-850 border border-slate-700/50 rounded-2xl p-6 space-y-4">
        <h4 className="font-semibold text-slate-200 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-indigo-400" />
          Domain Performance Breakdown
        </h4>
        <div className="space-y-4 pt-2">
          {stats.domains.map((dom) => {
            const domZone = getZone(dom.percent);
            return (
              <div key={dom.id} className="space-y-1.5">
                <div className="flex justify-between text-xs font-medium">
                  <span className="text-slate-300 truncate max-w-[80%]">{dom.name}</span>
                  <span className="text-slate-400">{dom.percent}%</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full ${domZone.barColor} transition-all duration-500`} 
                    style={{ width: `${dom.percent}%` }}
                  />
                </div>
                <div className="flex justify-between text-[10px] text-slate-500 italic">
                  <span>{dom.audited} of {dom.total} items rated</span>
                  <span>{dom.score}/{dom.max} pts</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Export Card */}
      <div className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-6 space-y-4">
        <h4 className="font-semibold text-slate-200 flex items-center gap-2">
          <Download className="w-5 h-5 text-indigo-400" />
          Export Audit Report
        </h4>
        <p className="text-xs text-slate-400 leading-relaxed">
          Generate and download a professional report of this audit in PDF format or editable Microsoft Word document (.docx). The report includes branding, facility details, compliance score breakdown, detailed answers, and the corrective action plan (if configured).
        </p>
        <div className="grid grid-cols-2 gap-4 pt-2">
          <button
            onClick={async () => {
              const { exportToPdf } = await import('../services/exportService');
              exportToPdf(metadata, unit, responses, cap);
            }}
            className="flex items-center justify-center gap-2 bg-indigo-650 hover:bg-indigo-600 text-white font-semibold py-3 px-4 rounded-xl transition-all cursor-pointer text-xs shadow-md shadow-indigo-650/15"
          >
            <FileText className="w-4.5 h-4.5" />
            Export PDF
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
            className="flex items-center justify-center gap-2 bg-slate-750 hover:bg-slate-700 text-slate-200 font-semibold py-3 px-4 rounded-xl border border-slate-700 transition-all cursor-pointer text-xs shadow"
          >
            <FileText className="w-4.5 h-4.5 text-sky-400" />
            Export Word
          </button>
        </div>
      </div>

      {/* CAP Trigger Alert */}
      {zone.needsCap && (
        <div className="bg-gradient-to-r from-amber-500/10 to-rose-500/10 border border-amber-500/30 rounded-2xl p-6 text-center space-y-4">
          <p className="text-sm text-slate-300">
            Due to the current compliance score ({stats.overallPercent}%), a Corrective Action Plan must be created to address the gaps.
          </p>
          <button
            onClick={onNavigateToCap}
            className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg shadow-amber-600/15"
          >
            Open CAP Builder
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
