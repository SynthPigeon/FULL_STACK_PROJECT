import api from './api';

export const loanService = {
  getAllLoans: async () => {
    try {
      const response = await api.get('/loans');
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch loans';
    }
  },

  getLoanById: async (id) => {
    try {
      const response = await api.get(`/loans/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to fetch loan';
    }
  },

  createLoan: async (loanData) => {
    try {
      const response = await api.post('/loans', loanData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to create loan';
    }
  },

  updateLoan: async (id, loanData) => {
    try {
      const response = await api.put(`/loans/${id}`, loanData);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to update loan';
    }
  },

  deleteLoan: async (id) => {
    try {
      const response = await api.delete(`/loans/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to delete loan';
    }
  },
};
