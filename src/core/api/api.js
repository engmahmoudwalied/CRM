import axios from 'axios';

// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';
const API_TIMEOUT = process.env.REACT_APP_TIMEOUT || 30000;

// Create axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: parseInt(API_TIMEOUT),
  headers: {
    'Content-Type': 'application/json',
  }
});

// Request interceptor - Add language preference only
axiosInstance.interceptors.request.use(
  (config) => {
    // Add language preference
    config.headers['Accept-Language'] = localStorage.getItem('language') || 'ar';
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle network errors
    if (!error.response) {
      console.error('Network Error: Unable to connect to API');
    }

    return Promise.reject(error);
  }
);

// API methods
export const api = {
  get: (url, config = {}) => axiosInstance.get(url, config).then(res => res.data),

  post: (url, data, config = {}) => axiosInstance.post(url, data, config).then(res => res.data),

  put: (url, data, config = {}) => axiosInstance.put(url, data, config).then(res => res.data),

  delete: (url, config = {}) => axiosInstance.delete(url, config).then(res => res.data),

  patch: (url, data, config = {}) => axiosInstance.patch(url, data, config).then(res => res.data)
};

export default api;
