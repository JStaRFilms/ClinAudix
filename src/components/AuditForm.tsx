import React, { useState } from 'react';
import type { Unit } from '../data/checklists';
import { Info, MessageSquare, AlertCircle } from 'lucide-react';

interface AuditResponses {
  [itemId: string]: {
    value: 'yes' | 'no' | number | null;
    comment?: string;
  };
}

interface AuditFormProps {
  unit: Unit;
  responses: AuditResponses;
  onResponseChange: (itemId: string, value: 'yes' | 'no' | number | null, comment?: string) => void;
  isContextEditOpen?: boolean;
}

export const AuditForm: React.FC<AuditFormProps> = ({ unit, responses, onResponseChange, isContextEditOpen = false }) => {
  const [activeDomainIndex, setActiveDomainIndex] = useState(0);
  const [activeGuidanceId, setActiveGuidanceId] = useState<string | null>(null);
  const [activeCommentId, setActiveCommentId] = useState<string | null>(null);

  const activeDomain = unit.domains[activeDomainIndex] || unit.domains[0];

  const handleResponse = (itemId: string, val: 'yes' | 'no' | number | null) => {
    const existing = responses[itemId] || {};
    onResponseChange(itemId, val, existing.comment);
  };

  const handleComment = (itemId: string, text: string) => {
    const existing = responses[itemId] || { value: null };
    onResponseChange(itemId, existing.value, text);
  };

  // Calculate completed items in active domain
  const getDomainProgress = (domainId: string) => {
    const domain = unit.domains.find(d => d.id === domainId);
    if (!domain) return 0;
    const answered = domain.items.filter(item => {
      const resp = responses[item.id];
      return resp && resp.value !== null;
    }).length;
    return Math.round((answered / domain.items.length) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Domain Navigation Tabs */}
      <div className={`sticky ${isContextEditOpen ? 'top-[275px] sm:top-[212px]' : 'top-[108px]'} z-30 bg-slate-900/95 backdrop-blur-md -mx-4 px-4 py-2.5 border-b border-slate-800/80 flex gap-2 overflow-x-auto scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent transition-all duration-200 md:mx-0 md:px-0`}>
        {unit.domains.map((domain, index) => {
          const progress = getDomainProgress(domain.id);
          const isActive = index === activeDomainIndex;
          return (
            <button
              key={domain.id}
              onClick={() => setActiveDomainIndex(index)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                isActive
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                  : 'bg-slate-800 border-slate-700/50 text-slate-300 hover:bg-slate-700/50'
              }`}
            >
              <span className="truncate max-w-[150px] sm:max-w-xs">{domain.name.substring(3)}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                progress === 100 
                  ? 'bg-emerald-500/20 text-emerald-300' 
                  : progress > 0 
                  ? 'bg-amber-500/20 text-amber-300' 
                  : 'bg-slate-700 text-slate-400'
              }`}>
                {progress}%
              </span>
            </button>
          );
        })}
      </div>

      {/* Checklist Items list */}
      <div className="space-y-4">
        {activeDomain.items.map((item) => {
          const resp = responses[item.id] || { value: null, comment: '' };
          const isGuidanceOpen = activeGuidanceId === item.id;
          const isCommentOpen = activeCommentId === item.id || !!resp.comment;

          return (
            <div
              key={item.id}
              className="bg-slate-800/40 border border-slate-700/40 rounded-2xl p-5 space-y-4 transition-all duration-200 hover:border-slate-700"
            >
              {/* Item Info */}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="font-semibold text-slate-200 text-base">{item.name}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveGuidanceId(isGuidanceOpen ? null : item.id)}
                  className={`p-1.5 rounded-lg border transition-all ${
                    isGuidanceOpen 
                      ? 'bg-indigo-500/20 border-indigo-400 text-indigo-300' 
                      : 'bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200'
                  }`}
                  title="Show guidance criteria"
                >
                  <Info className="w-5 h-5" />
                </button>
              </div>

              {/* Guidance Slide-down */}
              {isGuidanceOpen && (
                <div className="bg-slate-900/80 border-l-2 border-indigo-500 rounded-xl p-4 text-xs text-slate-300 leading-relaxed space-y-2 whitespace-pre-line animate-in fade-in slide-in-from-top-1 duration-200">
                  <div className="font-semibold text-indigo-400 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    Guidance & Scoring Rubric:
                  </div>
                  {item.guidance}
                </div>
              )}

              {/* Controls Section */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-700/20">
                {/* Score Selector */}
                <div className="flex items-center gap-2">
                  {item.type === 'binary' ? (
                    <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-700">
                      <button
                        onClick={() => handleResponse(item.id, 'yes')}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                          resp.value === 'yes'
                            ? 'bg-emerald-600 text-white shadow-md'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => handleResponse(item.id, 'no')}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                          resp.value === 'no'
                            ? 'bg-rose-600 text-white shadow-md'
                            : 'text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        No
                      </button>
                    </div>
                  ) : (
                    <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-700 gap-1">
                      {[1, 2, 3, 4, 5].map((score) => (
                        <button
                          key={score}
                          onClick={() => handleResponse(item.id, score)}
                          className={`w-9 h-9 rounded-lg text-xs font-bold transition-all ${
                            resp.value === score
                              ? 'bg-indigo-600 text-white shadow-md'
                              : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
                          }`}
                        >
                          {score}
                        </button>
                      ))}
                    </div>
                  )}
                  <span className="text-[10px] text-slate-500 italic ml-1">
                    {resp.value === null ? 'Not Audited' : 'Score Saved'}
                  </span>
                </div>

                {/* Comment Toggle */}
                <button
                  onClick={() => setActiveCommentId(activeCommentId === item.id ? null : item.id)}
                  className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl transition-all ${
                    resp.comment
                      ? 'bg-amber-500/10 border border-amber-500/20 text-amber-300'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/30'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  {resp.comment ? 'Edit Note' : 'Add Note'}
                </button>
              </div>

              {/* Comment Textarea */}
              {isCommentOpen && (
                <div className="animate-in fade-in duration-200">
                  <textarea
                    rows={2}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-500/50"
                    placeholder="Enter observation, findings, or proof details..."
                    value={resp.comment || ''}
                    onChange={(e) => handleComment(item.id, e.target.value)}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
