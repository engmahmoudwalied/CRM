import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from '../hooks/useTranslation';
import './Layout.css';

const Layout = ({ children }) => {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { path: '/', label: t('dashboard'), icon: '📊' },
    { path: '/deals', label: t('deals'), icon: '💼' },
    { path: '/customers', label: t('customers'), icon: '👥' },
    { path: '/reports', label: t('reports'), icon: '📈' },
    { path: '/settings', label: t('settings'), icon: '⚙️' },
  ];

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className={`layout`} dir="ltr">
      <aside className={`sidebar ${!isSidebarOpen ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <h2>CRM</h2>
          <button 
            className="toggle-btn"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? '◀' : '▶'}
          </button>
        </div>
        
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {isSidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
        
        <div className="sidebar-footer">
          <div className="language-selector">
            <button 
              className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
              onClick={() => handleLanguageChange('en')}
            >
              🇺🇸 {isSidebarOpen && t('english')}
            </button>
            <button 
              className={`lang-btn ${i18n.language === 'ar' ? 'active' : ''}`}
              onClick={() => handleLanguageChange('ar')}
            >
              🇸🇦 {isSidebarOpen && t('arabic')}
            </button>
          </div>
          <button className="logout-btn">
            <span className="nav-icon">🚪</span>
            {isSidebarOpen && <span>{t('logout')}</span>}
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="main-header">
          <h1>{t('welcome')}</h1>
          <div className="header-user-info">
            <span>👤 Admin</span>
          </div>
        </header>
        
        <div className="content-area">
          {children || (
            <div className="default-content">
              <h2>Dashboard Overview</h2>
              <p>Select a menu item to get started</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Layout;