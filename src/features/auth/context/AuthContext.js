// AuthContext - Disabled (No Authentication Required)
import React, { createContext, useContext } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  // Dummy user - authentication disabled
  const dummyUser = {
    id: 1,
    username: 'admin',
    email: 'admin@crm.com',
    full_name: 'System Admin',
    role: 'admin',
    name: 'System Admin',
    phone: '+1234567890',
    position: 'Administrator',
    department: 'IT',
    bio: 'System Administrator'
  };

  const value = {
    user: dummyUser,
    loading: false,
    error: null,
    login: async () => ({ success: true, user: dummyUser }),
    register: async () => ({ success: true }),
    logout: () => {},
    updateUser: (data) => {},
    isAuthenticated: true, // Always authenticated
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
