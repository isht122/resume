import React from 'react';
import { X, Download, FileText, Printer, CheckCircle2 } from 'lucide-react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useResumeStore } from '../../store/useResumeStore';
import { ResumeRenderer } from '../templates/ResumeRenderer';
import { exportResumeToPdf, triggerPrint } from '../../lib/exportPdf';

export const MobilePreviewDrawer: React.FC = () => {
  const { isMobilePreviewOpen, setIsMobilePreviewOpen, setIsExportModalOpen } = useSettingsStore();
  const { getActiveResume } = useResumeStore();

  const resume = getActiveResume();

  if (!isMobilePreviewOpen || !resume) return null;

  const handleDownloadPdf = async () => {
    try {
      await exportResumeToPdf('resume-preview-container', `${resume.name.replace(/\s+/g, '_')}_Resume.pdf`);
    } catch (e) {
      triggerPrint();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-slate-900/80 backdrop-blur-md animate-fadeIn">
      
      {/* Top Bar */}
      <div className="p-4 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{resume.name}</span>
          <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300">
            {resume.mode} Mode
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => {
              setIsMobilePreviewOpen(false);
              setIsExportModalOpen(true);
            }}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-600 text-white font-bold text-xs shadow-md"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>

          <button
            onClick={() => setIsMobilePreviewOpen(false)}
            className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Preview Container */}
      <div className="flex-1 overflow-y-auto p-4 flex justify-center">
        <div className="w-full max-w-2xl">
          <ResumeRenderer resume={resume} />
        </div>
      </div>

      {/* Bottom Sticky Action Bar */}
      <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
        <button
          onClick={() => setIsMobilePreviewOpen(false)}
          className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold"
        >
          Back to Editing
        </button>

        <button
          onClick={handleDownloadPdf}
          className="flex-1 py-2.5 rounded-xl bg-brand-600 text-white text-xs font-bold shadow-md flex items-center justify-center space-x-1.5"
        >
          <Download className="w-4 h-4" />
          <span>Download PDF</span>
        </button>
      </div>

    </div>
  );
};
