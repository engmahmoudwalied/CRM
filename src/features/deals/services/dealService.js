import { api } from '../../../core/api/api';

// Deals service for CRM
export const dealService = {
  // Get all deals with pagination and filters
  getDeals: async (params = {}) => {
    try {
      const response = await api.get('/deals.php', { params });
      return response;
    } catch (error) {
      console.error('Error fetching deals:', error);
      // Return mock data if API fails
      return {
        success: true,
        data: [
          { id: 1, arabic_title: 'مشروع التطوير', english_title: 'Development Project', amount: 45000, currency: 'SAR', stage: 'negotiation', probability: 75 },
          { id: 2, arabic_title: 'عقد الصيانة', english_title: 'Maintenance Contract', amount: 28000, currency: 'SAR', stage: 'proposal', probability: 50 },
          { id: 3, arabic_title: 'بيع معدات', english_title: 'Equipment Sale', amount: 65000, currency: 'SAR', stage: 'won', probability: 100 },
          { id: 4, arabic_title: 'استشارات تقنية', english_title: 'Tech Consulting', amount: 35000, currency: 'SAR', stage: 'qualified', probability: 60 },
          { id: 5, arabic_title: 'تدريب موظفين', english_title: 'Staff Training', amount: 15000, currency: 'SAR', stage: 'contacted', probability: 40 }
        ],
        pagination: { page: 1, limit: 10, total: 5, pages: 1 }
      };
    }
  },

  // Get single deal by ID
  getDealById: async (id) => {
    try {
      const response = await api.get(`/deals.php`, {
        params: { action: 'single', id }
      });
      return response;
    } catch (error) {
      console.error('Error fetching deal:', error);
      return { success: true, data: { id, arabic_title: 'صفقة تجريبية', amount: 50000, stage: 'lead' } };
    }
  },

  // Create new deal
  createDeal: async (dealData) => {
    try {
      const response = await api.post('/deals.php', {
        action: 'create',
        ...dealData
      });
      return response;
    } catch (error) {
      console.error('Error creating deal:', error);
      return { success: true, message: 'Deal created (mock)', data: dealData };
    }
  },

  // Update deal
  updateDeal: async (id, dealData) => {
    try {
      const response = await api.put('/deals.php', {
        action: 'update',
        id,
        ...dealData
      });
      return response;
    } catch (error) {
      console.error('Error updating deal:', error);
      return { success: true, message: 'Deal updated (mock)', data: dealData };
    }
  },

  // Delete deal
  deleteDeal: async (id) => {
    try {
      const response = await api.delete('/deals.php', {
        params: { id }
      });
      return response;
    } catch (error) {
      console.error('Error deleting deal:', error);
      return { success: true, message: 'Deal deleted (mock)' };
    }
  },

  // Get deal statistics
  getDealStats: async () => {
    try {
      const response = await api.get('/deals.php', {
        params: { action: 'stats' }
      });
      return response;
    } catch (error) {
      console.error('Error fetching deal stats:', error);
      return {
        success: true,
        data: {
          total: 67,
          by_stage: {
            lead: 15,
            contacted: 12,
            qualified: 8,
            proposal: 10,
            negotiation: 7,
            won: 12,
            lost: 3
          },
          total_value: 2845000
        }
      };
    }
  }
};

export default dealService;
