import { api } from '../../../core/api/api';

// Company service for CRM
export const companyService = {
  // Get all companies with pagination and filters
  getCompanies: async (params = {}) => {
    try {
      const response = await api.get('/companies.php', { params });
      return response;
    } catch (error) {
      console.error('Error fetching companies:', error);
      throw error;
    }
  },

  // Get single company by ID
  getCompanyById: async (id) => {
    try {
      const response = await api.get(`/companies.php`, {
        params: { action: 'single', id }
      });
      return response;
    } catch (error) {
      console.error('Error fetching company:', error);
      throw error;
    }
  },

  // Create new company
  createCompany: async (companyData) => {
    try {
      const response = await api.post('/companies.php', {
        action: 'create',
        ...companyData
      });
      return response;
    } catch (error) {
      console.error('Error creating company:', error);
      throw error;
    }
  },

  // Update company
  updateCompany: async (id, companyData) => {
    try {
      const response = await api.put('/companies.php', {
        action: 'update',
        id,
        ...companyData
      });
      return response;
    } catch (error) {
      console.error('Error updating company:', error);
      throw error;
    }
  },

  // Delete company
  deleteCompany: async (id) => {
    try {
      const response = await api.delete('/companies.php', {
        params: { id }
      });
      return response;
    } catch (error) {
      console.error('Error deleting company:', error);
      throw error;
    }
  },

  // Search companies
  searchCompanies: async (searchTerm) => {
    try {
      const response = await api.get('/companies.php', {
        params: { action: 'search', search: searchTerm }
      });
      return response;
    } catch (error) {
      console.error('Error searching companies:', error);
      throw error;
    }
  },

  // Get company statistics
  getCompanyStats: async () => {
    try {
      const response = await api.get('/companies.php', {
        params: { action: 'stats' }
      });
      return response;
    } catch (error) {
      console.error('Error fetching company stats:', error);
      throw error;
    }
  }
};

export default companyService;
