import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

console.log('API Base URL:', API_BASE_URL); // Debug log

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    console.log('Making API request:', config.method?.toUpperCase(), config.url, config.data); // Debug log
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    console.log('API response:', response.status, response.data); // Debug log
    return response;
  },
  (error) => {
    console.error('API error:', error.response?.status, error.response?.data || error.message);
    
    // Handle network errors with fallback to port 50001 if dev server moved
    if (!error.response) {
      const originalConfig = error.config || {};
      if (!originalConfig.__retried && typeof originalConfig.baseURL === 'string' && originalConfig.baseURL.includes('http://localhost:5000')) {
        originalConfig.__retried = true;
        const fallback = originalConfig.baseURL.replace('http://localhost:5000', 'http://localhost:50001');
        console.warn('Retrying request on fallback base URL:', fallback);
        const retry = axios.create({ ...api.defaults, baseURL: fallback });
        return retry.request({ ...originalConfig, baseURL: fallback });
      }
      console.error('Network error - backend might not be running');
      return Promise.reject({
        message: 'Network error. Please check if the backend server is running.',
        isNetworkError: true
      });
    }
    
    // Handle 401 unauthorized
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;
