import React from 'react';
import { ShieldCheck, Users, FileText, Sparkles, Activity, Server, ArrowUpRight } from 'lucide-react';
import { useResumeStore } from '../../store/useResumeStore';

export const AdminDashboard: React.FC = () => {
  const { resumes } = useResumeStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 animate-fadeIn">
      
      {/* Admin Header */}
      <div className="glass-panel p-6 rounded-3xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-400 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-heading font-extrabold text-slate-900 dark:text-slate-100">
              Admin Platform Analytics
            </h2>
            <p className="text-xs text-slate-500">System usage, AI prompts monitoring & user metrics.</p>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl glass-card space-y-1">
          <span className="text-xs font-semibold text-slate-500">Active Platform Users</span>
          <div className="text-2xl font-bold font-heading text-slate-900 dark:text-slate-100">1,482</div>
          <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">+12.4% this week</span>
        </div>

        <div className="p-5 rounded-3xl glass-card space-y-1">
          <span className="text-xs font-semibold text-slate-500">Resumes Generated</span>
          <div className="text-2xl font-bold font-heading text-slate-900 dark:text-slate-100">{resumes.length * 42}</div>
          <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">+8.1% export rate</span>
        </div>

        <div className="p-5 rounded-3xl glass-card space-y-1">
          <span className="text-xs font-semibold text-slate-500">AI Prompt Queries</span>
          <div className="text-2xl font-bold font-heading text-purple-600 dark:text-purple-400">8,920</div>
          <span className="text-[11px] text-purple-500 font-bold">100% SLA Uptime</span>
        </div>

        <div className="p-5 rounded-3xl glass-card space-y-1">
          <span className="text-xs font-semibold text-slate-500">Avg ATS Screen Score</span>
          <div className="text-2xl font-bold font-heading text-emerald-500">96.4%</div>
          <span className="text-[11px] text-slate-400 font-medium">Across 15 Templates</span>
        </div>
      </div>

      {/* Mock User Table */}
      <div className="glass-panel p-6 rounded-3xl space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Recent User Activity Logs</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold">
              <tr>
                <th className="pb-3">User</th>
                <th className="pb-3">Action</th>
                <th className="pb-3">Mode</th>
                <th className="pb-3">Timestamp</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              <tr>
                <td className="py-3 font-semibold">Alex R. Morgan</td>
                <td className="py-3">PDF Export Generated</td>
                <td className="py-3 capitalize">Advanced Mode</td>
                <td className="py-3 text-slate-400">2 mins ago</td>
                <td className="py-3 text-emerald-600 font-bold">Success</td>
              </tr>
              <tr>
                <td className="py-3 font-semibold">Sophia E. Martinez</td>
                <td className="py-3">AI Bullet Rewriter Used</td>
                <td className="py-3 capitalize">Medium Mode</td>
                <td className="py-3 text-slate-400">14 mins ago</td>
                <td className="py-3 text-emerald-600 font-bold">Success</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
