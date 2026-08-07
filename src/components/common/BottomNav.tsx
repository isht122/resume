import React from 'react';
import { LayoutDashboard, Edit3, Sparkles, FolderKanban, CheckCircle2, Eye, Plus } from 'lucide-react';
import { useSettingsStore, type AppTab } from '../../store/useSettingsStore';
import { useResumeStore } from '../../store/useResumeStore';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, setIsMobilePreviewOpen } = useSettingsStore();
  const { createNewResume } = useResumeStore();

  const handleMobileCreate = () => {
    createNewResume('New Mobile Resume', 'medium');
    setActiveTab('builder');
  };

  const navItems: { id: AppTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Resumes', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'builder', label: 'Builder', icon: <Edit3 className="w-5 h-5" /> },
    { id: 'templates', label: 'Templates', icon: <FolderKanban className="w-5 h-5" /> },
    { id: 'ats-checker', label: 'ATS Score', icon: <CheckCircle2 className="w-5 h-5" /> },
    { id: 'portfolio', label: 'Portfolio', icon: <Sparkles className="w-5 h-5" /> },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 pb-safe">
      
      {/* Floating Action Button for Mobile Preview or Quick Add */}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center space-x-2">
        {activeTab === 'builder' ? (
          <button
            onClick={() => setIsMobilePreviewOpen(true)}
            className="flex items-center space-x-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-brand-600 to-indigo-600 text-white font-bold text-xs shadow-lg shadow-brand-500/40 active:scale-95 transition-all"
          >
            <Eye className="w-4 h-4" />
            <span>Live Preview</span>
          </button>
        ) : (
          <button
            onClick={handleMobileCreate}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white shadow-xl shadow-brand-600/40 active:scale-95 transition-transform"
          >
            <Plus className="w-6 h-6 stroke-[3]" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-5 h-16 max-w-md mx-auto items-center px-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center space-y-1 py-1 rounded-xl transition-all ${
                isActive ? 'text-brand-600 dark:text-brand-400 font-bold scale-105' : 'text-slate-500 dark:text-slate-400 font-medium'
              }`}
            >
              {item.icon}
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
