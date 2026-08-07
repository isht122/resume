import React from 'react';
import { X, ShieldCheck, CheckCircle2, AlertTriangle, Sparkles, ArrowRight, Plus } from 'lucide-react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useResumeStore } from '../../store/useResumeStore';
import { analyzeResumeForAts } from '../../lib/aiEngine';

export const AtsCheckerModal: React.FC = () => {
  const { isAtsDrawerOpen, setIsAtsDrawerOpen } = useSettingsStore();
  const { getActiveResume, updateActiveResume } = useResumeStore();

  const resume = getActiveResume();

  if (!isAtsDrawerOpen || !resume) return null;

  const result = analyzeResumeForAts(resume);

  const handleAddKeyword = (kw: string) => {
    updateActiveResume((draft) => {
      const exists = draft.skills.some(s => s.name.toLowerCase() === kw.toLowerCase());
      if (!exists) {
        draft.skills.push({
          id: 'sk-' + Date.now(),
          name: kw,
          level: 4,
          category: 'Other'
        });
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 h-full overflow-y-auto shadow-2xl border-l border-slate-200 dark:border-slate-800 p-6 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-slate-100">
                ATS Scanner & Optimizer
              </h3>
              <p className="text-xs text-slate-500">Real-time resume screening engine analysis</p>
            </div>
          </div>
          <button
            onClick={() => setIsAtsDrawerOpen(false)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Score Banner */}
        <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex items-center justify-between shadow-xl">
          <div>
            <div className="text-xs uppercase font-bold tracking-wider text-emerald-200">Overall ATS Score</div>
            <div className="text-4xl font-heading font-extrabold mt-1">{result.score}/100</div>
            <div className="text-xs text-emerald-100 mt-1">Grade: <span className="font-bold">{result.grade}</span></div>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl font-black">
            {result.grade}
          </div>
        </div>

        {/* Missing Keywords Box */}
        {result.missingKeywords.length > 0 && (
          <div className="p-4 rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/40 space-y-3">
            <div className="flex items-center space-x-2 text-amber-700 dark:text-amber-300 font-bold text-xs">
              <AlertTriangle className="w-4 h-4" />
              <span>Missing High-Demand Role Keywords:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.missingKeywords.map((kw) => (
                <button
                  key={kw}
                  onClick={() => handleAddKeyword(kw)}
                  className="px-2.5 py-1 rounded-xl bg-white dark:bg-slate-800 border border-amber-300 dark:border-amber-800 text-slate-800 dark:text-slate-200 font-semibold text-xs flex items-center space-x-1 hover:bg-amber-100 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-amber-600" />
                  <span>{kw}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Detailed Breakdown */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Criteria Breakdown</h4>
          
          <div className="space-y-3">
            {Object.entries(result.breakdown).map(([key, item]) => (
              <div key={key} className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="capitalize text-slate-800 dark:text-slate-200">{key.replace(/([AZ])/g, ' $1')}</span>
                  <span className="text-emerald-600 font-heading">{item.score}/{item.max}</span>
                </div>
                {item.feedback.map((fb, i) => (
                  <p key={i} className="text-[11px] text-slate-500 flex items-start space-x-1.5">
                    <span className="text-brand-500 font-bold">•</span>
                    <span>{fb}</span>
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => setIsAtsDrawerOpen(false)}
          className="w-full py-3 rounded-2xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md flex items-center justify-center space-x-2"
        >
          <span>Apply Improvements</span>
          <ArrowRight className="w-4 h-4" />
        </button>

      </div>
    </div>
  );
};
