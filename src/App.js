import React, { useState, useEffect, useCallback } from 'react';
import { Header } from './components/common/Header';
import { Sidebar } from './components/common/Sidebar';
import { ToastContainer } from './components/common/ToastContainer';
import { DashboardView } from './components/dashboard/DashboardView';
import { SeatManagementView } from './components/seats/SeatManagementView';
import { StudentsView } from './components/students/StudentsView';
import { AdmissionsView } from './components/admissions/AdmissionsView';
import { PaymentsView } from './components/payments/PaymentsView';
import { SubscriptionsView } from './components/subscriptions/SubscriptionsView';
import { ReportsView } from './components/reports/ReportsView';
import { SettingsView } from './components/settings/SettingsView';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((type, icon, message) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, icon, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleSetView = (view) => {
    setCurrentView(view);
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'seatmanagement':
        return <SeatManagementView />;
      case 'students':
        return <StudentsView />;
      case 'admissions':
        return <AdmissionsView onAddToast={addToast} />;
      case 'payments':
        return <PaymentsView />;
      case 'subscriptions':
        return <SubscriptionsView />;
      case 'reports':
        return <ReportsView />;
      case 'settings':
        return <SettingsView onAddToast={addToast} />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="app">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
        currentView={currentView}
        setView={handleSetView}
      />
      
      <div className={`main-content ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <Header onMenuToggle={toggleMobileMenu} />
        
        <div className="content">
          {renderView()}
        </div>
      </div>
      
      <ToastContainer 
        toasts={toasts} 
        onClose={(id) => setToasts(toasts.filter(t => t.id !== id))} 
      />
    </div>
  );
}

export default App;
