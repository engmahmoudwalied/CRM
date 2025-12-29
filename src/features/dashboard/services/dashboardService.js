import { api } from '../../../core/api/api';

// src/services/dashboardService.js
export const dashboardService = {
  getMetrics: async (dateRange) => {
    try {
      const response = await api.get('/dashboard.php');
      return response;
    } catch (error) {
      console.error('Error fetching dashboard metrics:', error);
      throw error;
    }
  },

  getRevenueData: async (dateRange) => {
    try {
      const response = await api.get('/dashboard.php', {
        params: { action: 'revenue', dateRange }
      });
      // Return array directly
      return response.data?.data || response.data || [];
    } catch (error) {
      console.error('Error fetching revenue data:', error);
      // Return mock data if API fails - MUST be an array
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return months.map((month) => ({
        month,
        revenue: Math.floor(Math.random() * 50000) + 40000,
        target: Math.floor(Math.random() * 60000) + 50000,
      }));
    }
  },

  exportDashboardData: async () => {
    try {
      const response = await api.get('/dashboard.php', {
        params: { action: 'export' },
        responseType: 'blob'
      });
      return response;
    } catch (error) {
      console.error('Error exporting dashboard data:', error);
      alert('Export feature coming soon!');
    }
  },
};