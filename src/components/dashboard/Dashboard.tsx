import React, { useState } from 'react';
import { 
  Plus, Search, Filter, ArrowUpDown, Copy, Trash2, Star, 
  Sparkles, Clock, CheckCircle2, Award, Zap, FileText, 
  ChevronRight, BarChart2, ShieldCheck, Download, Edit3, Eye
} from 'lucide-react';
import { useResumeStore } from '../../store/useResumeStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import type { ResumeMode } from '../../types/resume';
import { TEMPLATES_DATA } from '../../data/templatesData';

export const Dashboard: React.FC = () => {
  const { 
    resumes, activeResumeId, setActiveResumeId, createNewResume, 
    duplicateResume, deleteResume, toggleFavorite,
    searchQuery, setSearchQuery, selectedModeFilter, setSelectedModeFilter,
    selectedSort, setSelectedSort
  } = useResumeStore();

  const { setActiveTab, setIsExportModalOpen } = useSettingsStore();

  const [newModalOpen, setNewModalOpen] = useState(false);
  const [resumeName, setResumeName] = useState('');
  const [selectedMode, setSelectedMode] = useState<ResumeMode>('medium');
  const [selectedTemplate, setSelectedTemplate] = useState('modern');

  const handleDownload = (id: string) => {
    setActiveResumeId(id);
    setIsExportModalOpen(true);
  };

  // Filtering and Sorting
  const filteredResumes = resumes
    .filter((r) => {
      const matchesSearch = 
        r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (r.targetRole || '').toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesMode = selectedModeFilter === 'all' || r.mode === selectedModeFilter;
      return matchesSearch && matchesMode;
    })
    .sort((a, b) => {
      if (selectedSort === 'updatedAt') {
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
      if (selectedSort === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (selectedSort === 'atsScore') {
        return b.atsScore - a.atsScore;
      }
      if (selectedSort === 'completionScore') {
        return b.completionScore - a.completionScore;
      }
      return 0;
    });

  const handleCreate = () => {
    const created = createNewResume(
      resumeName.trim() || `My ${selectedMode.toUpperCase()} Resume`,
      selectedMode,
      selectedTemplate
    );
    setNewModalOpen(false);
    setResumeName('');
    setActiveTab('builder');
  };

  const handleEdit = (id: string) => {
    setActiveResumeId(id);
    setActiveTab('builder');
  };

  // Analytics totals
  const totalResumes = resumes.length;
  const avgAtsScore = Math.round(resumes.reduce((acc, r) => acc + (r.atsScore || 90), 0) / (totalResumes || 1));
  const avgCompletion = Math.round(resumes.reduce((acc, r) => acc + (r.completionScore || 85), 0) / (totalResumes || 1));

  return (
    <div className="min-h-full pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-fadeIn pt-6">
      
      {/* Top Banner Hero */}
      <div className="relative rounded-3xl bg-gradient-to-r from-brand-900 via-indigo-900 to-purple-950 text-white p-6 sm:p-8 overflow-hidden shadow-2xl border border-brand-800/50">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.25),transparent_70%)] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 text-brand-200 text-xs font-bold backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>AI-Powered ATS Resume Platform</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-heading font-extrabold tracking-tight">
              Create Job-Winning Resumes in Minutes
            </h1>
            <p className="text-xs sm:text-sm text-slate-300">
              Build ATS-friendly resumes with step-by-step guidance, real-time preview, 15+ customizable templates, AI summary writer, and one-click PDF export.
            </p>
          </div>

          <button
            onClick={() => setNewModalOpen(true)}
            className="flex-shrink-0 flex items-center justify-center space-x-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-500 to-indigo-500 hover:from-brand-400 hover:to-indigo-400 text-white font-bold text-sm shadow-xl shadow-brand-500/40 active:scale-95 transition-all"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
            <span>Create New Resume</span>
          </button>
        </div>

        {/* Analytics Cards Bar */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-white/10">
          <div className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
            <div className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">Total Resumes</div>
            <div className="text-xl sm:text-2xl font-bold font-heading text-white mt-1">{totalResumes}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
            <div className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">Avg ATS Score</div>
            <div className="text-xl sm:text-2xl font-bold font-heading text-emerald-400 mt-1">{avgAtsScore}%</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
            <div className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">Avg Completion</div>
            <div className="text-xl sm:text-2xl font-bold font-heading text-indigo-300 mt-1">{avgCompletion}%</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">
            <div className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider">Templates Available</div>
            <div className="text-xl sm:text-2xl font-bold font-heading text-purple-300 mt-1">15+</div>
          </div>
        </div>
      </div>

      {/* Resume Types Showcase Selection */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading font-bold text-slate-900 dark:text-slate-100">
            Choose Resume Type & Complexity
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Basic Resume */}
          <div 
            onClick={() => { setSelectedMode('basic'); setNewModalOpen(true); }}
            className="p-5 rounded-2xl glass-card cursor-pointer border border-slate-200 dark:border-slate-800 hover:border-brand-500 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">1. Basic Resume</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              For Freshers, Students, and First-time Job Seekers. Quick, clean, and straightforward fields.
            </p>
            <div className="mt-3 text-[11px] font-bold text-blue-600 dark:text-blue-400 flex items-center space-x-1">
              <span>Start Basic</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Medium Resume */}
          <div 
            onClick={() => { setSelectedMode('medium'); setNewModalOpen(true); }}
            className="p-5 rounded-2xl glass-card cursor-pointer border-2 border-brand-500/80 bg-brand-50/20 dark:bg-brand-950/20 hover:border-brand-600 transition-all group relative"
          >
            <div className="absolute top-3 right-3 text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-brand-600 text-white">
              Recommended
            </div>
            <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">2. Medium Resume</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              For Mid-Level Professionals. Includes Summary, Work History, Internships, Soft & Tech Skills, Awards.
            </p>
            <div className="mt-3 text-[11px] font-bold text-brand-600 dark:text-brand-400 flex items-center space-x-1">
              <span>Start Medium</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* Advanced Resume */}
          <div 
            onClick={() => { setSelectedMode('advanced'); setNewModalOpen(true); }}
            className="p-5 rounded-2xl glass-card cursor-pointer border border-slate-200 dark:border-slate-800 hover:border-purple-500 transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-100 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">3. Advanced Resume</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              For Executives, Senior Leads & Researchers. Patents, Publications, Conferences, Clearances & Custom Sections.
            </p>
            <div className="mt-3 text-[11px] font-bold text-purple-600 dark:text-purple-400 flex items-center space-x-1">
              <span>Start Advanced</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>

        </div>
      </div>

      {/* Search, Filter & Sort Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-lg font-heading font-bold text-slate-900 dark:text-slate-100">
            My Resumes ({filteredResumes.length})
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Manage and edit your saved cloud and local drafts.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search bar */}
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or role..."
              className="w-full pl-9 pr-4 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-brand-500 outline-none"
            />
          </div>

          {/* Mode filter */}
          <select
            value={selectedModeFilter}
            onChange={(e) => setSelectedModeFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
          >
            <option value="all">All Modes</option>
            <option value="basic">Basic Mode</option>
            <option value="medium">Medium Mode</option>
            <option value="advanced">Advanced Mode</option>
          </select>

          {/* Sort selector */}
          <select
            value={selectedSort}
            onChange={(e) => setSelectedSort(e.target.value as any)}
            className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
          >
            <option value="updatedAt">Recently Edited</option>
            <option value="name">Name (A-Z)</option>
            <option value="atsScore">Highest ATS Score</option>
            <option value="completionScore">Completion %</option>
          </select>
        </div>
      </div>

      {/* Resumes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResumes.map((resume) => {
          const isSelected = activeResumeId === resume.id;
          return (
            <div
              key={resume.id}
              className={`rounded-3xl p-5 glass-card border transition-all duration-300 flex flex-col justify-between ${
                isSelected 
                  ? 'border-brand-500 ring-2 ring-brand-500/20 shadow-xl' 
                  : 'border-slate-200/80 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] uppercase font-extrabold px-2.5 py-0.5 rounded-full ${
                    resume.mode === 'basic' ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300' :
                    resume.mode === 'medium' ? 'bg-brand-100 text-brand-700 dark:bg-brand-950 dark:text-brand-300' :
                    'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300'
                  }`}>
                    {resume.mode} Mode
                  </span>
                  
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => toggleFavorite(resume.id)}
                      className="p-1 rounded-lg text-slate-400 hover:text-amber-500 transition-colors"
                    >
                      <Star className={`w-4 h-4 ${resume.isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
                    </button>
                  </div>
                </div>

                {/* Resume Title & Role */}
                <h3 className="font-heading font-bold text-base text-slate-900 dark:text-slate-100 line-clamp-1">
                  {resume.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-1">
                  {resume.targetRole || resume.personalInfo.professionalTitle || 'Target Role Not Set'}
                </p>

                {/* Score Indicators */}
                <div className="mt-4 grid grid-cols-2 gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80">
                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 uppercase">Completion</span>
                    <div className="flex items-center space-x-1.5 mt-0.5">
                      <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div 
                          className="h-full bg-brand-500 rounded-full" 
                          style={{ width: `${resume.completionScore}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{resume.completionScore}%</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-semibold text-slate-500 uppercase">ATS Score</span>
                    <div className="flex items-center space-x-1 mt-0.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{resume.atsScore}%</span>
                    </div>
                  </div>
                </div>

                {/* Meta details */}
                <div className="flex items-center space-x-2 text-[11px] text-slate-400 mt-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Edited {new Date(resume.updatedAt).toLocaleDateString()}</span>
                  <span>•</span>
                  <span className="capitalize">{resume.style.templateId} Template</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => handleEdit(resume.id)}
                  className="flex-1 py-2 px-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center justify-center space-x-1.5 shadow-sm transition-all"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Builder</span>
                </button>

                <button
                  onClick={() => handleDownload(resume.id)}
                  className="px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center justify-center space-x-1 shadow-sm transition-all"
                  title="Download / Export PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export</span>
                </button>

                <button
                  onClick={() => duplicateResume(resume.id)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  title="Duplicate Resume"
                >
                  <Copy className="w-4 h-4" />
                </button>

                <button
                  onClick={() => deleteResume(resume.id)}
                  className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/50 transition-colors"
                  title="Delete Resume"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

      {/* Create Modal */}
      {newModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5">
            <h3 className="text-xl font-heading font-extrabold text-slate-900 dark:text-slate-100">
              Create New Resume
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Resume Name</label>
              <input
                type="text"
                value={resumeName}
                onChange={(e) => setResumeName(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer Resume"
                className="w-full px-4 py-2.5 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-brand-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Resume Mode</label>
              <div className="grid grid-cols-3 gap-2">
                {(['basic', 'medium', 'advanced'] as ResumeMode[]).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setSelectedMode(mode)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold capitalize border transition-all ${
                      selectedMode === mode
                        ? 'bg-brand-600 text-white border-brand-600 shadow-md'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Starter Template</label>
              <select
                value={selectedTemplate}
                onChange={(e) => setSelectedTemplate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800 font-semibold outline-none cursor-pointer"
              >
                {TEMPLATES_DATA.map((t) => (
                  <option key={t.id} value={t.id}>{t.name} ({t.atsScore}% ATS)</option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-3">
              <button
                onClick={() => setNewModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-md shadow-brand-500/30"
              >
                Create & Edit
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
