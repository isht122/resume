import React, { useState } from 'react';
import { TEMPLATES_DATA, type TemplateMeta } from '../../data/templatesData';
import { useResumeStore } from '../../store/useResumeStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import { ShieldCheck, Check, Sparkles, Filter, Eye } from 'lucide-react';

export const TemplatesShowcase: React.FC = () => {
  const { getActiveResume, updateResumeStyle } = useResumeStore();
  const { setActiveTab } = useSettingsStore();

  const activeResume = getActiveResume();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Popular', 'ATS Focused', 'Executive', 'Creative', 'Academic'];

  const filteredTemplates = TEMPLATES_DATA.filter((tmpl) => {
    if (selectedCategory === 'All') return true;
    return tmpl.category === selectedCategory;
  });

  const handleSelectTemplate = (tmplId: string) => {
    if (activeResume) {
      updateResumeStyle((s) => { s.templateId = tmplId; });
    }
    setActiveTab('builder');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>15+ Professional ATS Resume Layouts</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-slate-900 dark:text-slate-100">
            Resume Template Gallery
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mt-1">
            Choose from modern, executive, creative, and 100% ATS-compliant layouts engineered to pass recruiter screening software.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex-shrink-0 ${
                selectedCategory === cat
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of 15 Templates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((tmpl) => {
          const isCurrent = activeResume?.style.templateId === tmpl.id;
          return (
            <div
              key={tmpl.id}
              className={`rounded-3xl p-6 glass-card border transition-all flex flex-col justify-between ${
                isCurrent ? 'border-brand-500 ring-2 ring-brand-500/20' : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {tmpl.category}
                  </span>
                  <div className="flex items-center space-x-1 text-emerald-600 font-bold text-xs">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{tmpl.atsScore}% ATS Score</span>
                  </div>
                </div>

                <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-slate-100">{tmpl.name}</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{tmpl.description}</p>

                <div className="mt-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 text-[11px] space-y-1 text-slate-600 dark:text-slate-400 font-medium">
                  <div>Default Font: <span className="font-bold text-slate-800 dark:text-slate-200">{tmpl.defaultFont}</span></div>
                  <div>Header Style: <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">{tmpl.headerStyle}</span></div>
                </div>
              </div>

              <button
                onClick={() => handleSelectTemplate(tmpl.id)}
                className={`mt-6 w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all ${
                  isCurrent
                    ? 'bg-emerald-600 text-white'
                    : 'bg-brand-600 hover:bg-brand-500 text-white shadow-md shadow-brand-500/20'
                }`}
              >
                {isCurrent ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Currently Active Template</span>
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" />
                    <span>Use {tmpl.name} Template</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

    </div>
  );
};
