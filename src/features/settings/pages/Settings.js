


























// src/pages/Settings/Settings.js
import React, { useState, useEffect } from 'react';
import Layout from '../../../shared/components/Layout';
import { useAuth } from '../../auth/context/AuthContext';
import '../../../app/App.css';
const Settings = () => {
  const { user, updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  // Profile Form State
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    department: '',
    bio: ''
  });

  // Company Settings State
  const [companyData, setCompanyData] = useState({
    companyName: 'Your Company',
    industry: 'Technology',
    address: '',
    city: '',
    country: '',
    timezone: 'UTC+0',
    currency: 'USD',
    dateFormat: 'MM/DD/YYYY'
  });

  // Notification Settings State
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    dealUpdates: true,
    customerUpdates: true,
    weeklyReports: true,
    marketingEmails: false
  });

  // Security Settings State
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: false,
    sessionTimeout: 30
  });

  // Integration Settings State
  const [integrations, setIntegrations] = useState({
    googleCalendar: false,
    slack: false,
    mailchimp: false,
    zapier: false,
    stripe: false
  });

  // Initialize form data
  useEffect(() => {
    if (user) {
      setProfileData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        position: user.position || 'Manager',
        department: user.department || 'Sales',
        bio: user.bio || ''
      });
    }
  }, [user]);

  // Handle Profile Form Change
  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({ ...prev, [name]: value }));
  };

  // Handle Company Settings Change
  const handleCompanyChange = (e) => {
    const { name, value } = e.target;
    setCompanyData(prev => ({ ...prev, [name]: value }));
  };

  // Handle Notification Toggle
  const handleNotificationToggle = (name) => {
    setNotifications(prev => ({ ...prev, [name]: !prev[name] }));
  };

  // Handle Security Change
  const handleSecurityChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSecurityData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  // Handle Integration Toggle
  const handleIntegrationToggle = (name) => {
    setIntegrations(prev => ({ ...prev, [name]: !prev[name] }));
  };

  // Save Profile
  const saveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSaveStatus('');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Update user in context and localStorage
      const updatedUser = { ...user, ...profileData };
      updateUser(updatedUser);
      
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      setSaveStatus('error');
    } finally {
      setLoading(false);
    }
  };

  // Save Company Settings
  const saveCompanySettings = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      localStorage.setItem('companySettings', JSON.stringify(companyData));
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      setSaveStatus('error');
    } finally {
      setLoading(false);
    }
  };

  // Save Notification Settings
  const saveNotificationSettings = async () => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      localStorage.setItem('notificationSettings', JSON.stringify(notifications));
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      setSaveStatus('error');
    } finally {
      setLoading(false);
    }
  };

  // Save Security Settings
  const saveSecuritySettings = async (e) => {
    e.preventDefault();
    
    if (securityData.newPassword !== securityData.confirmPassword) {
      setSaveStatus('password_mismatch');
      return;
    }
    
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Reset password fields
      setSecurityData(prev => ({
        ...prev,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }));
      
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      setSaveStatus('error');
    } finally {
      setLoading(false);
    }
  };

  // Save Integration Settings
  const saveIntegrationSettings = async () => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      localStorage.setItem('integrationSettings', JSON.stringify(integrations));
      setSaveStatus('success');
      setTimeout(() => setSaveStatus(''), 3000);
    } catch (error) {
      setSaveStatus('error');
    } finally {
      setLoading(false);
    }
  };

  // Export Data
  const exportData = () => {
    const data = {
      profile: profileData,
      company: companyData,
      notifications,
      integrations
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `crm-settings-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout>
      <div className="settings-container">
        <div className="settings-header">
          <h1>Settings</h1>
          <p className="settings-subtitle">Manage your CRM preferences and configurations</p>
        </div>

        {saveStatus === 'success' && (
          <div className="alert alert-success">
            Settings saved successfully!
          </div>
        )}
        
        {saveStatus === 'error' && (
          <div className="alert alert-danger">
            Failed to save settings. Please try again.
          </div>
        )}
        
        {saveStatus === 'password_mismatch' && (
          <div className="alert alert-danger">
            New passwords do not match. Please try again.
          </div>
        )}

        <div className="settings-layout">
          {/* Sidebar Navigation */}
          <div className="settings-sidebar">
            <div className="settings-nav">
              <button
                className={`settings-nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <span className="nav-icon">👤</span>
                <span>Profile</span>
              </button>
              
              <button
                className={`settings-nav-item ${activeTab === 'company' ? 'active' : ''}`}
                onClick={() => setActiveTab('company')}
              >
                <span className="nav-icon">🏢</span>
                <span>Company</span>
              </button>
              
              <button
                className={`settings-nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
                onClick={() => setActiveTab('notifications')}
              >
                <span className="nav-icon">🔔</span>
                <span>Notifications</span>
              </button>
              
              <button
                className={`settings-nav-item ${activeTab === 'security' ? 'active' : ''}`}
                onClick={() => setActiveTab('security')}
              >
                <span className="nav-icon">🔒</span>
                <span>Security</span>
              </button>
              
              <button
                className={`settings-nav-item ${activeTab === 'integrations' ? 'active' : ''}`}
                onClick={() => setActiveTab('integrations')}
              >
                <span className="nav-icon">🔄</span>
                <span>Integrations</span>
              </button>
              
              <button
                className={`settings-nav-item ${activeTab === 'preferences' ? 'active' : ''}`}
                onClick={() => setActiveTab('preferences')}
              >
                <span className="nav-icon">⚙️</span>
                <span>Preferences</span>
              </button>
            </div>

            <div className="settings-actions">
              <button 
                className="btn btn-outline w-100"
                onClick={exportData}
              >
                Export Settings
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="settings-content">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="settings-tab">
                <h2>Profile Settings</h2>
                <p className="tab-description">Update your personal information</p>
                
                <form onSubmit={saveProfile}>
                  <div className="settings-grid">
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={profileData.name}
                        onChange={handleProfileChange}
                        className="form-control"
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={profileData.email}
                        onChange={handleProfileChange}
                        className="form-control"
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={profileData.phone}
                        onChange={handleProfileChange}
                        className="form-control"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Position</label>
                      <input
                        type="text"
                        name="position"
                        value={profileData.position}
                        onChange={handleProfileChange}
                        className="form-control"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Department</label>
                      <select
                        name="department"
                        value={profileData.department}
                        onChange={handleProfileChange}
                        className="form-control"
                      >
                        <option value="Sales">Sales</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Support">Support</option>
                        <option value="Management">Management</option>
                        <option value="Development">Development</option>
                      </select>
                    </div>
                    
                    <div className="form-group full-width">
                      <label className="form-label">Bio/Description</label>
                      <textarea
                        name="bio"
                        value={profileData.bio}
                        onChange={handleProfileChange}
                        className="form-control"
                        rows="4"
                        placeholder="Tell us about yourself..."
                      />
                    </div>
                  </div>
                  
                  <div className="form-actions">
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? 'Saving...' : 'Save Profile'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Company Tab */}
            {activeTab === 'company' && (
              <div className="settings-tab">
                <h2>Company Settings</h2>
                <p className="tab-description">Configure your company information</p>
                
                <form onSubmit={saveCompanySettings}>
                  <div className="settings-grid">
                    <div className="form-group">
                      <label className="form-label">Company Name</label>
                      <input
                        type="text"
                        name="companyName"
                        value={companyData.companyName}
                        onChange={handleCompanyChange}
                        className="form-control"
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Industry</label>
                      <select
                        name="industry"
                        value={companyData.industry}
                        onChange={handleCompanyChange}
                        className="form-control"
                      >
                        <option value="Technology">Technology</option>
                        <option value="Finance">Finance</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Retail">Retail</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Education">Education</option>
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Currency</label>
                      <select
                        name="currency"
                        value={companyData.currency}
                        onChange={handleCompanyChange}
                        className="form-control"
                      >
                        <option value="USD">USD ($)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                        <option value="JPY">JPY (¥)</option>
                        <option value="CAD">CAD (C$)</option>
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Timezone</label>
                      <select
                        name="timezone"
                        value={companyData.timezone}
                        onChange={handleCompanyChange}
                        className="form-control"
                      >
                        <option value="UTC+0">UTC+0 (GMT)</option>
                        <option value="UTC-5">UTC-5 (EST)</option>
                        <option value="UTC-8">UTC-8 (PST)</option>
                        <option value="UTC+1">UTC+1 (CET)</option>
                        <option value="UTC+5.5">UTC+5.5 (IST)</option>
                      </select>
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Date Format</label>
                      <select
                        name="dateFormat"
                        value={companyData.dateFormat}
                        onChange={handleCompanyChange}
                        className="form-control"
                      >
                        <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                        <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                        <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                      </select>
                    </div>
                    
                    <div className="form-group full-width">
                      <label className="form-label">Company Address</label>
                      <input
                        type="text"
                        name="address"
                        value={companyData.address}
                        onChange={handleCompanyChange}
                        className="form-control"
                        placeholder="Street address"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        name="city"
                        value={companyData.city}
                        onChange={handleCompanyChange}
                        className="form-control"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Country</label>
                      <input
                        type="text"
                        name="country"
                        value={companyData.country}
                        onChange={handleCompanyChange}
                        className="form-control"
                      />
                    </div>
                  </div>
                  
                  <div className="form-actions">
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? 'Saving...' : 'Save Company Settings'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <div className="settings-tab">
                <h2>Notification Settings</h2>
                <p className="tab-description">Control how and when you receive notifications</p>
                
                <div className="notifications-list">
                  <div className="notification-item">
                    <div className="notification-info">
                      <h4>Email Notifications</h4>
                      <p>Receive notifications via email</p>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="emailNotifications"
                        checked={notifications.emailNotifications}
                        onChange={() => handleNotificationToggle('emailNotifications')}
                        className="toggle-input"
                      />
                      <label htmlFor="emailNotifications" className="toggle-label"></label>
                    </div>
                  </div>
                  
                  <div className="notification-item">
                    <div className="notification-info">
                      <h4>Push Notifications</h4>
                      <p>Receive browser push notifications</p>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="pushNotifications"
                        checked={notifications.pushNotifications}
                        onChange={() => handleNotificationToggle('pushNotifications')}
                        className="toggle-input"
                      />
                      <label htmlFor="pushNotifications" className="toggle-label"></label>
                    </div>
                  </div>
                  
                  <div className="notification-item">
                    <div className="notification-info">
                      <h4>Deal Updates</h4>
                      <p>Get notified about deal status changes</p>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="dealUpdates"
                        checked={notifications.dealUpdates}
                        onChange={() => handleNotificationToggle('dealUpdates')}
                        className="toggle-input"
                      />
                      <label htmlFor="dealUpdates" className="toggle-label"></label>
                    </div>
                  </div>
                  
                  <div className="notification-item">
                    <div className="notification-info">
                      <h4>Customer Updates</h4>
                      <p>Notifications about customer activities</p>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="customerUpdates"
                        checked={notifications.customerUpdates}
                        onChange={() => handleNotificationToggle('customerUpdates')}
                        className="toggle-input"
                      />
                      <label htmlFor="customerUpdates" className="toggle-label"></label>
                    </div>
                  </div>
                  
                  <div className="notification-item">
                    <div className="notification-info">
                      <h4>Weekly Reports</h4>
                      <p>Receive weekly performance reports</p>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="weeklyReports"
                        checked={notifications.weeklyReports}
                        onChange={() => handleNotificationToggle('weeklyReports')}
                        className="toggle-input"
                      />
                      <label htmlFor="weeklyReports" className="toggle-label"></label>
                    </div>
                  </div>
                  
                  <div className="notification-item">
                    <div className="notification-info">
                      <h4>Marketing Emails</h4>
                      <p>Receive marketing and promotional emails</p>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="marketingEmails"
                        checked={notifications.marketingEmails}
                        onChange={() => handleNotificationToggle('marketingEmails')}
                        className="toggle-input"
                      />
                      <label htmlFor="marketingEmails" className="toggle-label"></label>
                    </div>
                  </div>
                </div>
                
                <div className="form-actions">
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    onClick={saveNotificationSettings}
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save Notification Settings'}
                  </button>
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="settings-tab">
                <h2>Security Settings</h2>
                <p className="tab-description">Manage your account security and privacy</p>
                
                <form onSubmit={saveSecuritySettings}>
                  <div className="settings-grid">
                    <div className="form-group">
                      <label className="form-label">Current Password</label>
                      <input
                        type="password"
                        name="currentPassword"
                        value={securityData.currentPassword}
                        onChange={handleSecurityChange}
                        className="form-control"
                        placeholder="Enter current password"
                      />
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">New Password</label>
                      <input
                        type="password"
                        name="newPassword"
                        value={securityData.newPassword}
                        onChange={handleSecurityChange}
                        className="form-control"
                        placeholder="Enter new password"
                      />
                      <small className="form-text">Minimum 8 characters with letters and numbers</small>
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Confirm New Password</label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={securityData.confirmPassword}
                        onChange={handleSecurityChange}
                        className="form-control"
                        placeholder="Confirm new password"
                      />
                    </div>
                  </div>
                  
                  <div className="security-options">
                    <div className="security-item">
                      <div className="security-info">
                        <h4>Two-Factor Authentication</h4>
                        <p>Add an extra layer of security to your account</p>
                      </div>
                      <div className="toggle-switch">
                        <input
                          type="checkbox"
                          id="twoFactorEnabled"
                          name="twoFactorEnabled"
                          checked={securityData.twoFactorEnabled}
                          onChange={handleSecurityChange}
                          className="toggle-input"
                        />
                        <label htmlFor="twoFactorEnabled" className="toggle-label"></label>
                      </div>
                    </div>
                    
                    <div className="security-item">
                      <div className="security-info">
                        <h4>Session Timeout</h4>
                        <p>Automatically log out after inactivity</p>
                      </div>
                      <select
                        name="sessionTimeout"
                        value={securityData.sessionTimeout}
                        onChange={handleSecurityChange}
                        className="form-control select-sm"
                      >
                        <option value="15">15 minutes</option>
                        <option value="30">30 minutes</option>
                        <option value="60">1 hour</option>
                        <option value="120">2 hours</option>
                        <option value="0">Never</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-actions">
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={loading}
                    >
                      {loading ? 'Updating...' : 'Update Security Settings'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Integrations Tab */}
            {activeTab === 'integrations' && (
              <div className="settings-tab">
                <h2>Integrations</h2>
                <p className="tab-description">Connect your CRM with other services</p>
                
                <div className="integrations-list">
                  <div className="integration-item">
                    <div className="integration-logo">
                      <span className="logo-text">📅</span>
                    </div>
                    <div className="integration-info">
                      <h4>Google Calendar</h4>
                      <p>Sync meetings and events with Google Calendar</p>
                      <span className="integration-status">
                        {integrations.googleCalendar ? 'Connected' : 'Not Connected'}
                      </span>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="googleCalendar"
                        checked={integrations.googleCalendar}
                        onChange={() => handleIntegrationToggle('googleCalendar')}
                        className="toggle-input"
                      />
                      <label htmlFor="googleCalendar" className="toggle-label"></label>
                    </div>
                  </div>
                  
                  <div className="integration-item">
                    <div className="integration-logo">
                      <span className="logo-text">💬</span>
                    </div>
                    <div className="integration-info">
                      <h4>Slack</h4>
                      <p>Get notifications and updates in Slack</p>
                      <span className="integration-status">
                        {integrations.slack ? 'Connected' : 'Not Connected'}
                      </span>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="slack"
                        checked={integrations.slack}
                        onChange={() => handleIntegrationToggle('slack')}
                        className="toggle-input"
                      />
                      <label htmlFor="slack" className="toggle-label"></label>
                    </div>
                  </div>
                  
                  <div className="integration-item">
                    <div className="integration-logo">
                      <span className="logo-text">📧</span>
                    </div>
                    <div className="integration-info">
                      <h4>Mailchimp</h4>
                      <p>Sync contacts with Mailchimp for email campaigns</p>
                      <span className="integration-status">
                        {integrations.mailchimp ? 'Connected' : 'Not Connected'}
                      </span>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="mailchimp"
                        checked={integrations.mailchimp}
                        onChange={() => handleIntegrationToggle('mailchimp')}
                        className="toggle-input"
                      />
                      <label htmlFor="mailchimp" className="toggle-label"></label>
                    </div>
                  </div>
                  
                  <div className="integration-item">
                    <div className="integration-logo">
                      <span className="logo-text">⚡</span>
                    </div>
                    <div className="integration-info">
                      <h4>Zapier</h4>
                      <p>Connect with 3000+ apps through Zapier</p>
                      <span className="integration-status">
                        {integrations.zapier ? 'Connected' : 'Not Connected'}
                      </span>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="zapier"
                        checked={integrations.zapier}
                        onChange={() => handleIntegrationToggle('zapier')}
                        className="toggle-input"
                      />
                      <label htmlFor="zapier" className="toggle-label"></label>
                    </div>
                  </div>
                  
                  <div className="integration-item">
                    <div className="integration-logo">
                      <span className="logo-text">💳</span>
                    </div>
                    <div className="integration-info">
                      <h4>Stripe</h4>
                      <p>Process payments and invoices through Stripe</p>
                      <span className="integration-status">
                        {integrations.stripe ? 'Connected' : 'Not Connected'}
                      </span>
                    </div>
                    <div className="toggle-switch">
                      <input
                        type="checkbox"
                        id="stripe"
                        checked={integrations.stripe}
                        onChange={() => handleIntegrationToggle('stripe')}
                        className="toggle-input"
                      />
                      <label htmlFor="stripe" className="toggle-label"></label>
                    </div>
                  </div>
                </div>
                
                <div className="form-actions">
                  <button 
                    type="button" 
                    className="btn btn-primary"
                    onClick={saveIntegrationSettings}
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : 'Save Integration Settings'}
                  </button>
                </div>
              </div>
            )}

            {/* Preferences Tab */}
            {activeTab === 'preferences' && (
              <div className="settings-tab">
                <h2>Preferences</h2>
                <p className="tab-description">Customize your CRM experience</p>
                
                <div className="preferences-grid">
                  <div className="preference-card">
                    <h4>Theme</h4>
                    <p>Choose your preferred theme</p>
                    <div className="theme-options">
                      <button className="theme-option active">Light</button>
                      <button className="theme-option">Dark</button>
                      <button className="theme-option">Auto</button>
                    </div>
                  </div>
                  
                  <div className="preference-card">
                    <h4>Dashboard Layout</h4>
                    <p>Customize your dashboard widgets</p>
                    <button className="btn btn-outline">Customize Layout</button>
                  </div>
                  
                  <div className="preference-card">
                    <h4>Default View</h4>
                    <p>Set default page on login</p>
                    <select className="form-control">
                      <option value="dashboard">Dashboard</option>
                      <option value="customers">Customers</option>
                      <option value="deals">Deals</option>
                      <option value="pipeline">Pipeline</option>
                    </select>
                  </div>
                  
                  <div className="preference-card">
                    <h4>Language</h4>
                    <p>Choose your preferred language</p>
                    <select className="form-control">
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="ja">Japanese</option>
                    </select>
                  </div>
                </div>
                
                <div className="preference-actions">
                  <button className="btn btn-primary">Save Preferences</button>
                  <button className="btn btn-outline">Reset to Defaults</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;