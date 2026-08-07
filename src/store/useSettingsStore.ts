import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type AppTab = 'dashboard' | 'builder' | 'templates' | 'cover-letter' | 'portfolio' | 'ats-checker' | 'admin' | 'settings';

interface SettingsState {
  theme: 'dark' | 'light';
  activeTab: AppTab;
  isAiModalOpen: boolean;
  isExportModalOpen: boolean;
  isAtsDrawerOpen: boolean;
  isMobilePreviewOpen: boolean;
  notificationsEnabled: boolean;

  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
  setActiveTab: (tab: AppTab) => void;
  setIsAiModalOpen: (open: boolean) => void;
  setIsExportModalOpen: (open: boolean) => void;
  setIsAtsDrawerOpen: (open: boolean) => void;
  setIsMobilePreviewOpen: (open: boolean) => void;
  setNotificationsEnabled: (enabled: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'light',
      activeTab: 'dashboard',
      isAiModalOpen: false,
      isExportModalOpen: false,
      isAtsDrawerOpen: false,
      isMobilePreviewOpen: false,
      notificationsEnabled: true,

      setTheme: (theme) => {
        if (theme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        set({ theme });
      },

      toggleTheme: () => set((state) => {
        const next = state.theme === 'light' ? 'dark' : 'light';
        if (next === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
        return { theme: next };
      }),

      setActiveTab: (activeTab) => set({ activeTab }),
      setIsAiModalOpen: (isAiModalOpen) => set({ isAiModalOpen }),
      setIsExportModalOpen: (isExportModalOpen) => set({ isExportModalOpen }),
      setIsAtsDrawerOpen: (isAtsDrawerOpen) => set({ isAtsDrawerOpen }),
      setIsMobilePreviewOpen: (isMobilePreviewOpen) => set({ isMobilePreviewOpen }),
      setNotificationsEnabled: (notificationsEnabled) => set({ notificationsEnabled }),
    }),
    {
      name: 'my-resume-settings-storage',
    }
  )
);
