import React, { useState } from 'react';
import { 
  Sparkles, Globe, Mail, ExternalLink, 
  Code, CheckCircle2, Share2 
} from 'lucide-react';
import { useResumeStore } from '../../store/useResumeStore';

export const PortfolioGenerator: React.FC = () => {
  const { getActiveResume } = useResumeStore();
  const resume = getActiveResume();

  const [copied, setCopied] = useState(false);
  const [activeNav, setActiveNav] = useState<'about' | 'experience' | 'projects' | 'skills' | 'contact'>('about');

  if (!resume) {
    return <div className="p-8 text-center text-slate-500">No active resume available for portfolio generation.</div>;
  }

  const { personalInfo, experience, skills, projects, education } = resume;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://${personalInfo.fullName.toLowerCase().replace(/\s+/g, '')}.myresume.app`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      
      {/* Portfolio Header Bar */}
      <div className="glass-panel p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Portfolio Page Generator</span>
          </div>
          <h2 className="text-2xl font-heading font-extrabold text-slate-900 dark:text-slate-100">
            {personalInfo.fullName}'s Live Portfolio Webpage
          </h2>
          <p className="text-xs text-slate-500">Auto-generated responsive web portfolio built from your resume data.</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleCopyLink}
            className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs shadow-md flex items-center space-x-1.5"
          >
            {copied ? <CheckCircle2 className="w-4 h-4 text-emerald-300" /> : <Share2 className="w-4 h-4" />}
            <span>{copied ? 'Portfolio URL Copied!' : 'Share Portfolio Link'}</span>
          </button>
        </div>
      </div>

      {/* Live Generated Portfolio Frame */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 overflow-hidden shadow-2xl">
        
        {/* Navigation Navbar */}
        <nav className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center font-bold text-white text-xs">
              {personalInfo.fullName.charAt(0)}
            </div>
            <span className="font-heading font-bold text-sm text-white">{personalInfo.fullName}</span>
          </div>

          <div className="flex items-center space-x-4 text-xs font-semibold">
            {(['about', 'skills', 'experience', 'projects', 'contact'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveNav(tab)}
                className={`capitalize transition-colors ${activeNav === tab ? 'text-brand-400 font-bold' : 'text-slate-400 hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </nav>

        {/* Hero Banner Section */}
        <div className="p-8 sm:p-12 max-w-4xl mx-auto space-y-6 text-center">
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-brand-500 to-purple-500">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
              alt={personalInfo.fullName}
              className="w-24 h-24 rounded-full object-cover border-2 border-slate-950"
            />
          </div>

          <div>
            <h1 className="text-3xl sm:text-5xl font-heading font-extrabold text-white">
              Hi, I'm <span className="gradient-text">{personalInfo.fullName}</span>
            </h1>
            <p className="text-base sm:text-lg font-semibold text-brand-300 mt-2">
              {personalInfo.professionalTitle}
            </p>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto mt-3 leading-relaxed">
              {personalInfo.professionalSummary || personalInfo.careerObjective}
            </p>
          </div>

          <div className="flex justify-center items-center gap-3 pt-2">
            {personalInfo.github && (
              <a href={`https://${personalInfo.github}`} target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors" title="GitHub">
                <Globe className="w-5 h-5" />
              </a>
            )}
            {personalInfo.linkedin && (
              <a href={`https://${personalInfo.linkedin}`} target="_blank" rel="noreferrer" className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors" title="LinkedIn">
                <Globe className="w-5 h-5" />
              </a>
            )}
            {personalInfo.email && (
              <a href={`mailto:${personalInfo.email}`} className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        {/* Skills Section */}
        <div className="p-8 border-t border-slate-800 bg-slate-900/40">
          <div className="max-w-4xl mx-auto space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Code className="w-5 h-5 text-brand-400" />
              <span>Technical Skills & Expertise</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((sk) => (
                <span key={sk.id} className="px-3.5 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-200">
                  {sk.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Showcase Grid */}
        <div className="p-8 border-t border-slate-800">
          <div className="max-w-4xl mx-auto space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span>Featured Projects</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((p) => (
                <div key={p.id} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 hover:border-slate-700 transition-colors">
                  <div className="flex justify-between items-start">
                    <h4 className="font-bold text-sm text-white">{p.title}</h4>
                    {p.liveUrl && (
                      <a href={`https://${p.liveUrl}`} target="_blank" rel="noreferrer" className="text-brand-400 hover:underline text-xs flex items-center gap-1">
                        <span>Live</span> <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  {p.subtitle && <p className="text-xs text-slate-400">{p.subtitle}</p>}
                  {p.highlights && (
                    <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                      {p.highlights.map((h, i) => <li key={i}>{h}</li>)}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
