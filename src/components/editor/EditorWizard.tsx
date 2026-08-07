import React, { useState } from 'react';
import {
  User, BookOpen, Briefcase, Code, Award, Sparkles,
  FolderKanban, ChevronRight, ChevronLeft, Plus, Trash2,
  Check, MoveUp, MoveDown, Layers, Zap, Eye, Download, ShieldCheck, HelpCircle
} from 'lucide-react';
import { useResumeStore } from '../../store/useResumeStore';
import { useSettingsStore } from '../../store/useSettingsStore';
import { TEMPLATES_DATA, COLOR_PALETTES, FONT_OPTIONS } from '../../data/templatesData';
import { SKILLS_LIBRARY } from '../../data/skillsLibrary';
import { generateAiSummary, improveBulletPoint, getRecommendedSkillsForRole } from '../../lib/aiEngine';
import { ResumeRenderer } from '../templates/ResumeRenderer';

export const EditorWizard: React.FC = () => {
  const { getActiveResume, updateActiveResume, activeStep, setActiveStep, updateResumeStyle, reorderSections } = useResumeStore();
  const { setIsMobilePreviewOpen, setIsAtsDrawerOpen, setIsAiModalOpen, setIsExportModalOpen } = useSettingsStore();

  const resume = getActiveResume();

  const [aiGenerating, setAiGenerating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Programming');
  const [customSkillName, setCustomSkillName] = useState('');

  if (!resume) {
    return (
      <div className="p-8 text-center text-slate-500">
        No active resume selected. Please go to Dashboard to create or select a resume.
      </div>
    );
  }

  const steps = [
    { id: 0, label: 'Personal Info', icon: <User className="w-4 h-4" /> },
    { id: 1, label: 'Education', icon: <BookOpen className="w-4 h-4" /> },
    { id: 2, label: 'Experience', icon: <Briefcase className="w-4 h-4" /> },
    { id: 3, label: 'Skills', icon: <Code className="w-4 h-4" /> },
    { id: 4, label: 'Projects', icon: <Sparkles className="w-4 h-4" /> },
    { id: 5, label: 'Certifications & Extras', icon: <Award className="w-4 h-4" /> },
    { id: 6, label: 'Templates & Design', icon: <FolderKanban className="w-4 h-4" /> },
  ];

  const handleAiSummary = () => {
    setAiGenerating(true);
    setTimeout(() => {
      const generated = generateAiSummary(
        resume.targetRole || resume.personalInfo.professionalTitle,
        resume.mode === 'basic' ? 'Fresher' : resume.mode === 'advanced' ? 'Executive' : 'Mid-level'
      );
      updateActiveResume((draft) => {
        if (draft.mode === 'basic') {
          draft.personalInfo.careerObjective = generated;
        } else {
          draft.personalInfo.professionalSummary = generated;
        }
      });
      setAiGenerating(false);
    }, 600);
  };

  const handleAddSkill = (skillName: string) => {
    if (!skillName.trim()) return;
    updateActiveResume((draft) => {
      const exists = draft.skills.some((s) => s.name.toLowerCase() === skillName.toLowerCase());
      if (!exists) {
        draft.skills.push({
          id: 'sk-' + Date.now(),
          name: skillName.trim(),
          level: 4,
          category: selectedCategory as any,
        });
      }
    });
    setCustomSkillName('');
  };

  const handleRemoveSkill = (id: string) => {
    updateActiveResume((draft) => {
      draft.skills = draft.skills.filter((s) => s.id !== id);
    });
  };

  const handleAddExperience = () => {
    updateActiveResume((draft) => {
      draft.experience.push({
        id: 'exp-' + Date.now(),
        company: 'New Company Inc.',
        position: 'Software Engineer',
        location: 'City, Country',
        type: 'Full-time',
        startDate: '2023-01',
        endDate: 'Present',
        current: true,
        summary: '',
        highlights: ['Spearheaded key development initiatives resulting in 30% performance gain.'],
      });
    });
  };

  const handleAddEducation = () => {
    updateActiveResume((draft) => {
      draft.education.push({
        id: 'edu-' + Date.now(),
        school: 'State University',
        degree: 'Bachelor of Science',
        fieldOfStudy: 'Computer Science',
        location: 'City, State',
        startDate: '2020-08',
        endDate: '2024-05',
        current: false,
        gpa: '3.8',
      });
    });
  };

  const handleAddProject = () => {
    updateActiveResume((draft) => {
      draft.projects.push({
        id: 'proj-' + Date.now(),
        title: 'New Innovation Project',
        subtitle: 'Lead Developer',
        liveUrl: 'project-demo.com',
        highlights: ['Designed and deployed cloud microservices architecture.'],
      });
    });
  };

  const handleAddCertification = () => {
    updateActiveResume((draft) => {
      draft.certifications.push({
        id: 'cert-' + Date.now(),
        name: 'AWS Certified Cloud Practitioner',
        issuer: 'Amazon Web Services',
        issueDate: '2024-01',
        credentialId: 'AWS-9021',
      });
    });
  };

  return (
    <div className="min-h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

      {/* Wizard Header Bar & Step Tabs */}
      <div className="glass-panel p-4 rounded-3xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-heading font-extrabold text-slate-900 dark:text-slate-100">
                {resume.name}
              </h2>
              <span className="text-[10px] uppercase font-bold px-2.5 py-0.5 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300">
                {resume.mode} Mode
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">Step {activeStep + 1} of {steps.length}: {steps[activeStep].label}</p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsAtsDrawerOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>ATS Score: {resume.atsScore}%</span>
            </button>

            {/* Prominent Export / Download Button */}
            <button
              onClick={() => setIsExportModalOpen(true)}
              className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white shadow-md shadow-brand-500/30 active:scale-95 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download / Export</span>
            </button>

            <button
              onClick={() => setIsMobilePreviewOpen(true)}
              className="lg:hidden flex items-center space-x-1 px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            >
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>
          </div>
        </div>

        {/* Horizontal Step Tabs */}
        <div className="flex items-center space-x-1 overflow-x-auto pb-1 scrollbar-none">
          {steps.map((step) => {
            const isActive = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`flex-shrink-0 flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
              >
                {step.icon}
                <span>{step.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Layout: Form on Left, Live Preview on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* Form Wizard Section (7 cols) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-3xl space-y-6">

          {/* STEP 0: PERSONAL INFO */}
          {activeStep === 0 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Personal Information</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
                  <input
                    type="text"
                    value={resume.personalInfo.fullName}
                    onChange={(e) => updateActiveResume((d) => { d.personalInfo.fullName = e.target.value; })}
                    placeholder="Alex R. Morgan"
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Professional Title *</label>
                  <input
                    type="text"
                    value={resume.personalInfo.professionalTitle}
                    onChange={(e) => updateActiveResume((d) => { d.personalInfo.professionalTitle = e.target.value; })}
                    placeholder="Senior Full Stack Engineer"
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={resume.personalInfo.email}
                    onChange={(e) => updateActiveResume((d) => { d.personalInfo.email = e.target.value; })}
                    placeholder="alex.morgan@email.com"
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Phone Number *</label>
                  <input
                    type="text"
                    value={resume.personalInfo.phone}
                    onChange={(e) => updateActiveResume((d) => { d.personalInfo.phone = e.target.value; })}
                    placeholder="+1 (555) 234-5678"
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Location / Address</label>
                  <input
                    type="text"
                    value={resume.personalInfo.address}
                    onChange={(e) => updateActiveResume((d) => { d.personalInfo.address = e.target.value; })}
                    placeholder="Austin, TX"
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">LinkedIn Profile</label>
                  <input
                    type="text"
                    value={resume.personalInfo.linkedin}
                    onChange={(e) => updateActiveResume((d) => { d.personalInfo.linkedin = e.target.value; })}
                    placeholder="linkedin.com/in/alexmorgan"
                    className="w-full px-3.5 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500"
                  />
                </div>
              </div>

              {/* AI Summary Writer Box */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {resume.mode === 'basic' ? 'Career Objective' : 'Professional Summary'}
                  </label>
                  <button
                    onClick={handleAiSummary}
                    disabled={aiGenerating}
                    className="flex items-center space-x-1 text-[11px] font-bold text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-purple-500" />
                    <span>{aiGenerating ? 'AI Writing...' : 'AI Generate Summary'}</span>
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={resume.mode === 'basic' ? resume.personalInfo.careerObjective : resume.personalInfo.professionalSummary}
                  onChange={(e) => updateActiveResume((d) => {
                    if (d.mode === 'basic') d.personalInfo.careerObjective = e.target.value;
                    else d.personalInfo.professionalSummary = e.target.value;
                  })}
                  placeholder="Describe your background, core strengths, and career achievements..."
                  className="w-full p-3 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

            </div>
          )}

          {/* STEP 1: EDUCATION */}
          {activeStep === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Education History</h3>
                <button
                  onClick={handleAddEducation}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300 font-bold text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Education</span>
                </button>
              </div>

              {resume.education.map((edu, idx) => (
                <div key={edu.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500">Education #{idx + 1}</span>
                    <button
                      onClick={() => updateActiveResume((d) => { d.education = d.education.filter(e => e.id !== edu.id); })}
                      className="text-red-500 hover:bg-red-50 p-1 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={edu.school}
                      onChange={(e) => updateActiveResume((d) => { d.education[idx].school = e.target.value; })}
                      placeholder="University / School"
                      className="px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => updateActiveResume((d) => { d.education[idx].degree = e.target.value; })}
                      placeholder="Degree (e.g. B.S.)"
                      className="px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                    <input
                      type="text"
                      value={edu.fieldOfStudy}
                      onChange={(e) => updateActiveResume((d) => { d.education[idx].fieldOfStudy = e.target.value; })}
                      placeholder="Field of Study (Computer Science)"
                      className="px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                    <input
                      type="text"
                      value={edu.gpa || ''}
                      onChange={(e) => updateActiveResume((d) => { d.education[idx].gpa = e.target.value; })}
                      placeholder="GPA (e.g. 3.8/4.0)"
                      className="px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 2: EXPERIENCE */}
          {activeStep === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Work Experience</h3>
                <button
                  onClick={handleAddExperience}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300 font-bold text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Experience</span>
                </button>
              </div>

              {resume.experience.map((exp, idx) => (
                <div key={exp.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-500">Position #{idx + 1}</span>
                    <button
                      onClick={() => updateActiveResume((d) => { d.experience = d.experience.filter(e => e.id !== exp.id); })}
                      className="text-red-500 p-1 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => updateActiveResume((d) => { d.experience[idx].company = e.target.value; })}
                      placeholder="Company Name"
                      className="px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                    <input
                      type="text"
                      value={exp.position}
                      onChange={(e) => updateActiveResume((d) => { d.experience[idx].position = e.target.value; })}
                      placeholder="Job Title / Role"
                      className="px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>

                  {/* Highlights Bullet points */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Key Achievements & Bullet Points</label>
                    {exp.highlights.map((bullet, hIdx) => (
                      <div key={hIdx} className="flex items-center space-x-2 mb-2">
                        <input
                          type="text"
                          value={bullet}
                          onChange={(e) => updateActiveResume((d) => { d.experience[idx].highlights[hIdx] = e.target.value; })}
                          placeholder="Architected..."
                          className="flex-1 px-3 py-1.5 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                        />
                        <button
                          onClick={() => {
                            const improved = improveBulletPoint(bullet);
                            updateActiveResume((d) => { d.experience[idx].highlights[hIdx] = improved; });
                          }}
                          className="px-2 py-1 rounded-lg bg-purple-100 dark:bg-purple-950 text-purple-600 text-[10px] font-bold"
                          title="AI Improve Bullet"
                        >
                          AI Fix
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => updateActiveResume((d) => { d.experience[idx].highlights.push('Optimized workflow efficiency by 20%.'); })}
                      className="text-[11px] font-bold text-brand-600 hover:underline"
                    >
                      + Add Bullet Point
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 3: SKILLS LIBRARY */}
          {activeStep === 3 && (
            <div className="space-y-4 animate-fadeIn">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Categorized Skills Library</h3>

              {/* Category selector */}
              <div className="flex items-center space-x-1 overflow-x-auto pb-1">
                {SKILLS_LIBRARY.map((cat) => (
                  <button
                    key={cat.category}
                    onClick={() => setSelectedCategory(cat.category)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex-shrink-0 ${selectedCategory === cat.category
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                  >
                    {cat.category}
                  </button>
                ))}
              </div>

              {/* Skills preset pills */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 space-y-2">
                <span className="text-xs font-bold text-slate-500">1-Click Add {selectedCategory} Skills:</span>
                <div className="flex flex-wrap gap-1.5">
                  {SKILLS_LIBRARY.find(c => c.category === selectedCategory)?.skills.map((skName) => (
                    <button
                      key={skName}
                      onClick={() => handleAddSkill(skName)}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-brand-500 text-slate-700 dark:text-slate-200 transition-colors flex items-center space-x-1"
                    >
                      <span>+ {skName}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Added skills */}
              <div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Added Resume Skills ({resume.skills.length})</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {resume.skills.map((sk) => (
                    <span
                      key={sk.id}
                      className="px-3 py-1 rounded-xl text-xs font-bold bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 flex items-center space-x-1.5"
                    >
                      <span>{sk.name}</span>
                      <button onClick={() => handleRemoveSkill(sk.id)} className="text-brand-500 hover:text-brand-700">×</button>
                    </span>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* STEP 4: PROJECTS */}
          {activeStep === 4 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Projects & Portfolio</h3>
                <button
                  onClick={handleAddProject}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-300 font-bold text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Project</span>
                </button>
              </div>

              {resume.projects.map((proj, idx) => (
                <div key={proj.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) => updateActiveResume((d) => { d.projects[idx].title = e.target.value; })}
                      placeholder="Project Title"
                      className="px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                    <input
                      type="text"
                      value={proj.liveUrl || ''}
                      onChange={(e) => updateActiveResume((d) => { d.projects[idx].liveUrl = e.target.value; })}
                      placeholder="Live Demo URL"
                      className="px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* STEP 5: CERTIFICATIONS */}
          {activeStep === 5 && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Certifications & Extra Sections</h3>
                <button
                  onClick={handleAddCertification}
                  className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 text-brand-300 font-bold text-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Certification</span>
                </button>
              </div>

              {resume.certifications.map((cert, idx) => (
                <div key={cert.id} className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) => updateActiveResume((d) => { d.certifications[idx].name = e.target.value; })}
                    placeholder="Certification Name"
                    className="w-full px-3 py-2 rounded-xl text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                  />
                </div>
              ))}
            </div>
          )}

          {/* STEP 6: TEMPLATES & DESIGN */}
          {activeStep === 6 && (
            <div className="space-y-6 animate-fadeIn">

              {/* Template grid */}
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-3">15+ Pre-Built Templates</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {TEMPLATES_DATA.map((tmpl) => {
                    const isSelected = resume.style.templateId === tmpl.id;
                    return (
                      <button
                        key={tmpl.id}
                        onClick={() => updateResumeStyle((s) => { s.templateId = tmpl.id; })}
                        className={`p-3 rounded-2xl text-left border transition-all ${isSelected ? 'border-brand-600 ring-2 ring-brand-500/20 bg-brand-50/40 dark:bg-brand-950/40' : 'border-slate-200 dark:border-slate-800'
                          }`}
                      >
                        <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{tmpl.name}</div>
                        <div className="text-[10px] text-emerald-600 font-bold mt-1">{tmpl.atsScore}% ATS Score</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Color palette */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Color Palette Swatches</h4>
                <div className="flex flex-wrap gap-2">
                  {COLOR_PALETTES.map((pal) => (
                    <button
                      key={pal.name}
                      onClick={() => updateResumeStyle((s) => { s.primaryColor = pal.primary; })}
                      className="w-8 h-8 rounded-full border-2 border-white dark:border-slate-800 shadow-md flex items-center justify-center transition-transform hover:scale-110"
                      style={{ backgroundColor: pal.primary }}
                      title={pal.name}
                    />
                  ))}
                </div>
              </div>

              {/* Typography options */}
              <div>
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Typography & Font</h4>
                <div className="grid grid-cols-2 gap-2">
                  {FONT_OPTIONS.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => updateResumeStyle((s) => { s.fontId = f.id; })}
                      className={`p-2.5 rounded-xl text-xs font-semibold text-left border ${resume.style.fontId === f.id ? 'border-brand-600 text-brand-600' : 'border-slate-200 dark:border-slate-800'
                        }`}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* Navigation Controls bottom bar */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
              disabled={activeStep === 0}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-800 disabled:opacity-40 flex items-center space-x-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
              disabled={activeStep === steps.length - 1}
              className="px-5 py-2 rounded-xl bg-brand-600 text-white text-xs font-bold shadow-md flex items-center space-x-1"
            >
              <span>Next Step</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Live Resume Preview (6 cols on Desktop) */}
        <div className="hidden lg:block lg:col-span-6 sticky top-24">
          <div className="flex items-center justify-between mb-3 px-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Live Real-time Preview</span>
            <div className="flex items-center space-x-3">
              <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Auto Saved
              </span>
              <button
                onClick={() => setIsExportModalOpen(true)}
                className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-extrabold text-xs shadow-md"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          <div id="export-modal-resume-container" className="max-h-[calc(100vh-140px)] overflow-y-auto pr-1">
            <ResumeRenderer resume={resume} />
          </div>
        </div>

      </div>

    </div>
  );
};
