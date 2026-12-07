import React from 'react';
import { 
  FileText, LayoutDashboard, Sparkles, FolderKanban, 
  Briefcase, CheckCircle2, ShieldCheck, Settings, Sun, Moon, 
  UserCheck, LogIn, Menu, PlusCircle
} from 'lucide-react';
import { useSettingsStore, type AppTab } from '../../store/useSettingsStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useResumeStore } from '../../store/useResumeStore';

export const Header: React.FC = () => {
  const { theme, toggleTheme, activeTab, setActiveTab } = useSettingsStore();
  const { user, openAuthModal } = useAuthStore();
  const { createNewResume } = useResumeStore();

  const handleCreateNew = () => {
    createNewResume('New Resume', 'medium');
    setActiveTab('builder');
  };

  const navItems: { id: AppTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'dashboard', label: 'My Resumes', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'builder', label: 'Builder Wizard', icon: <FileText className="w-4 h-4" /> },
    { id: 'templates', label: 'Templates', icon: <FolderKanban className="w-4 h-4" />, badge: '15+' },
    { id: 'ats-checker', label: 'ATS Checker', icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: 'cover-letter', label: 'Cover Letter', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'portfolio', label: 'Portfolio Gen', icon: <Sparkles className="w-4 h-4" />, badge: 'AI' },
    { id: 'admin', label: 'Admin', icon: <ShieldCheck className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <header className="print:hidden sticky top-0 z-40 w-full glass-panel border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Brand */}
          <div 
            onClick={() => setActiveTab('dashboard')} 
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-brand-500/30 group-hover:scale-105 transition-transform duration-200">
              <FileText className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <span className="font-heading font-extrabold text-xl tracking-tight gradient-text">
                My Resume
              </span>
              <span className="hidden sm:inline-block ml-2 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-brand-100 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
                PRO ATS
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-600 text-white shadow-md shadow-brand-600/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-brand-100 dark:bg-brand-950 text-brand-600 dark:text-brand-400'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Utilities & Actions */}
          <div className="flex items-center space-x-2.5">
            {/* Quick Create Button */}
            <button
              onClick={handleCreateNew}
              className="hidden sm:flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 text-white shadow-md shadow-brand-500/25 transition-all duration-200 active:scale-95"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Create Resume</span>
            </button>

            {/* Dark Mode Switch */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
            </button>

            {/* Auth Profile / Login */}
            {user ? (
              <button
                onClick={() => openAuthModal('login')}
                className="flex items-center space-x-2 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <img
                  src={user.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt={user.displayName}
                  className="w-7 h-7 rounded-lg object-cover ring-2 ring-brand-500/50"
                />
                <span className="hidden md:inline-block text-xs font-bold text-slate-700 dark:text-slate-200 max-w-[90px] truncate">
                  {user.isGuest ? 'Guest' : user.displayName}
                </span>
              </button>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold text-brand-600 bg-brand-50 dark:bg-brand-950/60 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-900 transition-colors"
              >
                <LogIn className="w-4 h-4" />
                <span>Login</span>
              </button>
            )}
          </div>

        </div>
      </div>
    </header>
  );
};
