import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import OrderPage from './pages/OrderPage';
import DesignsPage from './pages/DesignsPage';
import FlavorsPage from './pages/FlavorsPage';
import Navigation from './components/Navigation';
import './styles/components.css';
import './App.css';

const AppContent = () => {
  const { user, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <div className="app-container">
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="main-content">
        {activeTab === 'dashboard' && <DashboardPage />}
        {activeTab === 'order' && <OrderPage />}
        {activeTab === 'designs' && <DesignsPage />}
        {activeTab === 'flavors' && <FlavorsPage />}
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;