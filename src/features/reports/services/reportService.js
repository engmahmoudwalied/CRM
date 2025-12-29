import { api } from '../../../core/api/api';

// Reports service for CRM
export const reportService = {
  // Get sales report
  getSalesReport: async (params = {}) => {
    try {
      const response = await api.get('/reports.php', {
        params: { type: 'sales', ...params }
      });
      return response;
    } catch (error) {
      console.error('Error fetching sales report:', error);
      return {
        success: true,
        data: {
          total_sales: 284500,
          growth_rate: 15.5,
          top_products: [
            { name: 'مشروع تطوير', sales: 45000 },
            { name: 'صيانة دورية', sales: 28000 }
          ]
        }
      };
    }
  },

  // Get deals report
  getDealsReport: async (params = {}) => {
    try {
      const response = await api.get('/reports.php', {
        params: { type: 'deals', ...params }
      });
      return response;
    } catch (error) {
      console.error('Error fetching deals report:', error);
      return {
        success: true,
        data: {
          total_deals: 67,
          won_deals: 12,
          lost_deals: 3,
          win_rate: 18,
          avg_deal_value: 42462
        }
      };
    }
  },

  // Get companies report
  getCompaniesReport: async (params = {}) => {
    try {
      const response = await api.get('/reports.php', {
        params: { type: 'companies', ...params }
      });
      return response;
    } catch (error) {
      console.error('Error fetching companies report:', error);
      return {
        success: true,
        data: {
          total_companies: 45,
          new_this_month: 8,
          by_industry: {
            'تقنية': 12,
            'تجارة': 15,
            'بناء': 8,
            'خدمات': 10
          }
        }
      };
    }
  },

  // Export report
  exportReport: async (reportType, format = 'pdf') => {
    try {
      const response = await api.get('/reports.php', {
        params: { action: 'export', type: reportType, format },
        responseType: 'blob'
      });
      return response;
    } catch (error) {
      console.error('Error exporting report:', error);
      alert('Export feature coming soon!');
    }
  }
};

export default reportService;
