// Authentication service for CRM - AUTHENTICATION DISABLED

class AuthService {
  // Login - BYPASSED (always success)
  login = async (email, password) => {
    // Auth disabled - always return success
    const user = {
      id: 1,
      email: email || 'user@example.com',
      name: 'Demo User',
      role: 'admin',
      token: 'no-auth-needed'
    };

    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', 'no-auth-needed');
    return { success: true, user };
  };

  // Check if user is logged in - BYPASSED
  isAuthenticated = () => {
    // Auth disabled - always return true
    return true;
  };

  // Get current user - BYPASSED
  getCurrentUser = () => {
    const user = localStorage.getItem('user');
    if (user) {
      return JSON.parse(user);
    }
    // Return default user if none exists
    return {
      id: 1,
      email: 'user@example.com',
      name: 'Demo User',
      role: 'admin',
      token: 'no-auth-needed'
    };
  };

  // Logout
  logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  // Register user - BYPASSED
  register = async (userData) => {
    // Auth disabled - always return success
    const newUser = {
      id: 1,
      email: userData.email || 'user@example.com',
      name: userData.name || 'Demo User',
      role: 'user',
      token: 'no-auth-needed'
    };

    localStorage.setItem('user', JSON.stringify(newUser));
    localStorage.setItem('token', 'no-auth-needed');
    return { success: true, user: newUser };
  };

  // Forgot password - BYPASSED
  forgotPassword = async (email) => {
    // Auth disabled - always return success
    return { success: true, message: 'Auth disabled - no password reset needed' };
  };

  // Reset password - BYPASSED
  resetPassword = async (token, newPassword) => {
    // Auth disabled - always return success
    return { success: true, message: 'Auth disabled - no password reset needed' };
  };
}

export default new AuthService();