import React, { useState } from 'react';
import { Briefcase, Sparkles, Download, Edit3, Plus, Trash2, CheckCircle } from 'lucide-react';
import { useCoverLetterStore } from '../../store/useCoverLetterStore';
import { useResumeStore } from '../../store/useResumeStore';
import { exportResumeToPdf } from '../../lib/exportPdf';

export const CoverLetterBuilder: React.FC = () => {
  const { coverLetters, activeCoverLetterId, setActiveCoverLetterId, createCoverLetter, updateCoverLetter, deleteCoverLetter, getActiveCoverLetter } = useCoverLetterStore();
  const { getActiveResume } = useResumeStore();

  const activeCl = getActiveCoverLetter();
  const activeResume = getActiveResume();

  const [aiLoading, setAiLoading] = useState(false);

  const handleGenerateAi = () => {
    if (!activeCl) return;
    setAiLoading(true);
    setTimeout(() => {
      const jobTitle = activeCl.jobTitle || 'Target Role';
      const company = activeCl.companyName || 'Target Enterprise';
      const name = activeResume?.personalInfo.fullName || 'Alex Morgan';
      
      const newBody = `I am writing to formally present my application for the ${jobTitle} position at ${company}. With a strong record of accomplishment in software engineering, technical problem solving, and cross-functional team collaboration, I am eager to contribute immediately to your organization's key strategic initiatives.\n\nThroughout my career, I have consistently focused on building scalable, accessible, and highly efficient solutions. I thrive in dynamic environments where innovation and technical rigor drive product excellence.\n\nThank you for taking the time to review my qualifications. I look forward to discussing how my experience and passion align with the objectives of ${company}.`;

      updateCoverLetter(activeCl.id, { body: newBody });
      setAiLoading(false);
    }, 600);
  };

  const handleExportPdf = () => {
    exportResumeToPdf('cover-letter-preview-doc', `${activeCl?.title || 'CoverLetter'}.pdf`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="glass-panel p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Cover Letter Generator</span>
          </div>
          <h2 className="text-2xl font-heading font-extrabold text-slate-900 dark:text-slate-100">
            Cover Letter Builder
          </h2>
          <p className="text-xs text-slate-500">Auto-populate tailored cover letters matching your resume details.</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => createCoverLetter('New Cover Letter', 'Senior Engineer', 'Acme Corp')}
            className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Create Cover Letter</span>
          </button>

          <button
            onClick={handleExportPdf}
            className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs shadow-md flex items-center space-x-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Grid: Editor Left, Live Document Preview Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Editor Form (6 cols) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-3xl space-y-5">
          {activeCl ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Target Job Title</label>
                  <input
                    type="text"
                    value={activeCl.jobTitle}
                    onChange={(e) => updateCoverLetter(activeCl.id, { jobTitle: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Company Name</label>
                  <input
                    type="text"
                    value={activeCl.companyName}
                    onChange={(e) => updateCoverLetter(activeCl.id, { companyName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Recipient Name</label>
                  <input
                    type="text"
                    value={activeCl.recipientName}
                    onChange={(e) => updateCoverLetter(activeCl.id, { recipientName: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Recipient Title</label>
                  <input
                    type="text"
                    value={activeCl.recipientTitle}
                    onChange={(e) => updateCoverLetter(activeCl.id, { recipientTitle: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">Letter Body Paragraphs</label>
                  <button
                    onClick={handleGenerateAi}
                    disabled={aiLoading}
                    className="text-[11px] font-bold text-purple-600 dark:text-purple-400 flex items-center space-x-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{aiLoading ? 'AI Generating...' : 'Regenerate with AI'}</span>
                  </button>
                </div>
                <textarea
                  rows={10}
                  value={activeCl.body}
                  onChange={(e) => updateCoverLetter(activeCl.id, { body: e.target.value })}
                  className="w-full p-3.5 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 leading-relaxed"
                />
              </div>
            </>
          ) : (
            <div className="p-8 text-center text-slate-500">Select or create a cover letter to edit.</div>
          )}
        </div>

        {/* Live Document Preview (6 cols) */}
        <div className="lg:col-span-6 sticky top-24">
          <div 
            id="cover-letter-preview-doc"
            className="w-full bg-white text-slate-900 p-8 rounded-2xl shadow-xl border border-slate-200 font-sans space-y-6 text-left"
          >
            {/* Header */}
            <div>
              <h1 className="text-xl font-bold text-brand-600">{activeResume?.personalInfo.fullName || 'Alex R. Morgan'}</h1>
              <p className="text-xs text-slate-500">{activeResume?.personalInfo.professionalTitle || 'Software Engineer'}</p>
              <p className="text-[11px] text-slate-500 mt-1">{activeResume?.personalInfo.email} • {activeResume?.personalInfo.phone}</p>
            </div>

            <div className="border-t border-slate-200 pt-4 text-xs space-y-1 text-slate-700">
              <p className="font-semibold">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p className="font-bold text-slate-900">{activeCl?.recipientName}</p>
              <p>{activeCl?.recipientTitle}</p>
              <p className="font-semibold text-slate-800">{activeCl?.companyName}</p>
            </div>

            <div className="text-xs space-y-3 text-slate-800 leading-relaxed whitespace-pre-line">
              <p className="font-bold">{activeCl?.opening}</p>
              <p>{activeCl?.body}</p>
              <p className="pt-4 font-bold">{activeCl?.closing}</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
