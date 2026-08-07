import React, { useEffect } from 'react';
import { Header } from './components/common/Header';
import { BottomNav } from './components/common/BottomNav';
import { Dashboard } from './components/dashboard/Dashboard';
import { EditorWizard } from './components/editor/EditorWizard';
import { TemplatesShowcase } from './components/templates/TemplatesShowcase';
import { CoverLetterBuilder } from './components/cover-letter/CoverLetterBuilder';
import { PortfolioGenerator } from './components/portfolio/PortfolioGenerator';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { SettingsPage } from './components/settings/SettingsPage';
import { AuthModal } from './components/auth/AuthModal';
import { AtsCheckerModal } from './components/ai/AtsCheckerModal';
import { ExportModal } from './components/common/ExportModal';
import { MobilePreviewDrawer } from './components/common/MobilePreviewDrawer';
import { useSettingsStore } from './store/useSettingsStore';

export const App: React.FC = () => {
  const { activeTab, theme } = useSettingsStore();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'builder':
        return <EditorWizard />;
      case 'templates':
        return <TemplatesShowcase />;
      case 'cover-letter':
        return <CoverLetterBuilder />;
      case 'portfolio':
        return <PortfolioGenerator />;
      case 'admin':
        return <AdminDashboard />;
      case 'settings':
        return <SettingsPage />;
      case 'ats-checker':
        return <EditorWizard />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 pb-20 lg:pb-12">
        {renderActiveTab()}
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav />

      {/* Modals & Drawers */}
      <AuthModal />
      <AtsCheckerModal />
      <ExportModal />
      <MobilePreviewDrawer />

    </div>
  );
};

export default App;
