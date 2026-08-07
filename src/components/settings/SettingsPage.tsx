import React from 'react';
import { Settings, User, Moon, Sun, Download, Bell, LogOut, CheckCircle } from 'lucide-react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { useAuthStore } from '../../store/useAuthStore';

export const SettingsPage: React.FC = () => {
  const { theme, toggleTheme, notificationsEnabled, setNotificationsEnabled } = useSettingsStore();
  const { user, logout } = useAuthStore();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      
      <div className="glass-panel p-6 rounded-3xl flex items-center space-x-3">
        <div className="w-10 h-10 rounded-2xl bg-brand-100 dark:bg-brand-950 text-brand-600 dark:text-brand-400 flex items-center justify-center">
          <Settings className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-heading font-extrabold text-slate-900 dark:text-slate-100">
            Account & Application Settings
          </h2>
          <p className="text-xs text-slate-500">Configure theme, preferences, and account details.</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* User Profile Info */}
        <div className="glass-panel p-6 rounded-3xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
            <User className="w-4 h-4 text-brand-500" />
            <span>Profile Information</span>
          </h3>
          <div className="flex items-center space-x-4">
            <img
              src={user?.photoURL || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
              alt={user?.displayName}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-brand-500/50"
            />
            <div>
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">{user?.displayName}</h4>
              <p className="text-xs text-slate-500">{user?.email}</p>
              <span className="text-[10px] uppercase font-extrabold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 mt-1 inline-block">
                {user?.isGuest ? 'Guest Session' : 'Cloud Sync Active'}
              </span>
            </div>
          </div>
        </div>

        {/* Theme Preferences */}
        <div className="glass-panel p-6 rounded-3xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
            <Sun className="w-4 h-4 text-amber-500" />
            <span>Theme & Dark Mode</span>
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Current Theme: <span className="capitalize">{theme}</span></div>
              <p className="text-xs text-slate-500">Switch between sleek light and dark glassmorphic styling.</p>
            </div>
            <button
              onClick={toggleTheme}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 flex items-center space-x-2"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
              <span>Toggle Theme</span>
            </button>
          </div>
        </div>

        {/* Notification preferences */}
        <div className="glass-panel p-6 rounded-3xl space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center space-x-2">
            <Bell className="w-4 h-4 text-purple-500" />
            <span>Notifications & Auto-Save</span>
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Instant Local Auto-Save</div>
              <p className="text-xs text-slate-500">Saves your resume edits automatically every few seconds.</p>
            </div>
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
              <CheckCircle className="w-4 h-4" /> Enabled
            </span>
          </div>
        </div>

        {/* Account Logout */}
        <div className="glass-panel p-6 rounded-3xl">
          <button
            onClick={logout}
            className="w-full py-3 rounded-2xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 font-bold text-xs flex items-center justify-center space-x-2 hover:bg-red-100 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Reset Account / Log Out</span>
          </button>
        </div>

      </div>

    </div>
  );
};
