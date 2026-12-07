import React, { useState } from 'react';
import { X, Download, FileText, Image, Printer, Share2, CheckCircle2, Loader2 } from 'lucide-react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useResumeStore } from '../../store/useResumeStore';
import { exportResumeToPdf, exportResumeToPng, triggerPrint } from '../../lib/exportPdf';
import { ResumeRenderer } from '../templates/ResumeRenderer';

export const ExportModal: React.FC = () => {
  const { isExportModalOpen, setIsExportModalOpen } = useSettingsStore();
  const { getActiveResume } = useResumeStore();

  const resume = getActiveResume();
  const [downloading, setDownloading] = useState(false);
  const [downloadingPng, setDownloadingPng] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!isExportModalOpen || !resume) return null;

  const handleExportPdf = async () => {
    setDownloading(true);
    try {
      // Priority 1: Use export-modal-resume-container
      await exportResumeToPdf('export-modal-resume-container', `${resume.name.replace(/\s+/g, '_')}_Resume.pdf`);
    } catch (e) {
      console.error(e);
      triggerPrint();
    } finally {
      setDownloading(false);
      setIsExportModalOpen(false);
    }
  };

  const handleExportPng = async () => {
    setDownloadingPng(true);
    try {
      await exportResumeToPng('export-modal-resume-container', `${resume.name.replace(/\s+/g, '_')}_Resume.png`);
    } catch (e) {
      console.error(e);
    } finally {
      setDownloadingPng(false);
      setIsExportModalOpen(false);
    }
  };

  const handlePrint = () => {
    setIsExportModalOpen(false);
    setTimeout(() => {
      triggerPrint();
    }, 200);
  };

  const handleShareJson = () => {
    const jsonStr = JSON.stringify(resume, null, 2);
    navigator.clipboard.writeText(jsonStr);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      
      {/* Hidden offscreen target element ensuring 100% reliable export */}
      <div className="fixed -left-[9999px] top-0 w-[794px] z-[-9999] block bg-white text-slate-900">
        <div id="export-modal-resume-container" className="bg-white text-slate-900 p-8">
          <ResumeRenderer resume={resume} />
        </div>
      </div>

      <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-6">
        
        {/* Top Title Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-brand-100 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-slate-100">
                Export & Download Resume
              </h3>
              <p className="text-xs text-slate-500">{resume.name} ({resume.style.templateId} template)</p>
            </div>
          </div>
          <button
            onClick={() => setIsExportModalOpen(false)}
            className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Export Options Grid */}
        <div className="space-y-3">
          
          {/* PDF Download Option */}
          <button
            onClick={handleExportPdf}
            disabled={downloading}
            className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-900/60 bg-slate-50/50 dark:bg-slate-950/40 hover:bg-slate-100/60 dark:hover:bg-slate-900/60 text-left transition-all flex items-center justify-between group disabled:opacity-50"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-md shadow-brand-500/30">
                {downloading ? <Loader2 className="w-5 h-5 animate-spin" /> : <FileText className="w-5 h-5" />}
              </div>
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-slate-100">
                  {downloading ? 'Generating PDF...' : 'Download High-Res PDF'}
                </div>
                <div className="text-[11px] text-slate-500">Vector PDF ready for job applications & ATS scanners</div>
              </div>
            </div>
            <Download className="w-4 h-4 text-brand-600 dark:text-brand-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* PNG Image Download Option */}
          <button
            onClick={handleExportPng}
            disabled={downloading}
            className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-all flex items-center justify-between group disabled:opacity-50"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-md shadow-purple-500/30">
                <Image className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-slate-100">Download PNG Image</div>
                <div className="text-[11px] text-slate-500">High-definition PNG graphic for portfolios & online profiles</div>
              </div>
            </div>
            <Download className="w-4 h-4 text-purple-600 dark:text-purple-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Direct Print Option */}
          <button
            onClick={handlePrint}
            className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-all flex items-center justify-between group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-slate-700 text-white flex items-center justify-center shadow-md">
                <Printer className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-slate-100">Print / Save as Browser PDF</div>
                <div className="text-[11px] text-slate-500">Uses browser native `@media print` formatting</div>
              </div>
            </div>
            <Printer className="w-4 h-4 text-slate-600 dark:text-slate-300 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Backup / Copy JSON Data */}
          <button
            onClick={handleShareJson}
            className="w-full p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-all flex items-center justify-between group"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                {copied ? <CheckCircle2 className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
              </div>
              <div>
                <div className="font-bold text-xs text-slate-900 dark:text-slate-100">
                  {copied ? 'Resume JSON Data Copied!' : 'Copy Resume Backup Data'}
                </div>
                <div className="text-[11px] text-slate-500">Copy structured JSON data for backup or transfer</div>
              </div>
            </div>
          </button>

        </div>

      </div>
    </div>
  );
};
