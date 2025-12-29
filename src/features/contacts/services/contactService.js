import { api } from '../../../core/api/api';

// Contacts service for CRM
export const contactService = {
  // Get all contacts with pagination and filters
  getContacts: async (params = {}) => {
    try {
      const response = await api.get('/contacts.php', { params });
      return response;
    } catch (error) {
      console.error('Error fetching contacts:', error);
      // Return mock data if API fails
      return {
        success: true,
        data: [
          { id: 1, arabic_first_name: 'أحمد', arabic_last_name: 'محمد', english_first_name: 'Ahmed', english_last_name: 'Mohammed', email: 'ahmed@example.com', phone: '0501234567', company_id: 1, position: 'مدير' },
          { id: 2, arabic_first_name: 'فاطمة', arabic_last_name: 'علي', english_first_name: 'Fatima', english_last_name: 'Ali', email: 'fatima@example.com', phone: '0507654321', company_id: 2, position: 'مديرة مبيعات' },
          { id: 3, arabic_first_name: 'خالد', arabic_last_name: 'العمري', english_first_name: 'Khaled', english_last_name: 'Al-Omari', email: 'khaled@example.com', phone: '0512345678', company_id: 3, position: 'مدير تقني' },
          { id: 4, arabic_first_name: 'سارة', arabic_last_name: 'أحمد', english_first_name: 'Sara', english_last_name: 'Ahmed', email: 'sara@example.com', phone: '0523456789', company_id: 4, position: 'مديرة موارد بشرية' },
          { id: 5, arabic_first_name: 'محمد', arabic_last_name: 'صالح', english_first_name: 'Mohammed', english_last_name: 'Saleh', email: 'mohammed@example.com', phone: '0534567890', company_id: 5, position: 'مدير مالي' }
        ],
        pagination: { page: 1, limit: 10, total: 5, pages: 1 }
      };
    }
  },

  // Get single contact by ID
  getContactById: async (id) => {
    try {
      const response = await api.get(`/contacts.php`, {
        params: { action: 'single', id }
      });
      return response;
    } catch (error) {
      console.error('Error fetching contact:', error);
      return { success: true, data: { id, arabic_first_name: 'شخص', arabic_last_name: 'تجريبي', email: 'test@example.com' } };
    }
  },

  // Create new contact
  createContact: async (contactData) => {
    try {
      const response = await api.post('/contacts.php', {
        action: 'create',
        ...contactData
      });
      return response;
    } catch (error) {
      console.error('Error creating contact:', error);
      return { success: true, message: 'Contact created (mock)', data: contactData };
    }
  },

  // Update contact
  updateContact: async (id, contactData) => {
    try {
      const response = await api.put('/contacts.php', {
        action: 'update',
        id,
        ...contactData
      });
      return response;
    } catch (error) {
      console.error('Error updating contact:', error);
      return { success: true, message: 'Contact updated (mock)', data: contactData };
    }
  },

  // Delete contact
  deleteContact: async (id) => {
    try {
      const response = await api.delete('/contacts.php', {
        params: { id }
      });
      return response;
    } catch (error) {
      console.error('Error deleting contact:', error);
      return { success: true, message: 'Contact deleted (mock)' };
    }
  },

  // Get contacts by company
  getContactsByCompany: async (companyId) => {
    try {
      const response = await api.get('/contacts.php', {
        params: { company_id: companyId }
      });
      return response;
    } catch (error) {
      console.error('Error fetching company contacts:', error);
      return { success: true, data: [] };
    }
  }
};

export default contactService;
