import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    console.log(`[API Response] ${response.status} ${response.config.url}`);
    return response.data;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      console.error(`[API Error] ${status}:`, data);

      switch (status) {
        case 400:
          console.error('Bad Request:', data?.message || 'Invalid request');
          break;
        case 401:
          console.error('Unauthorized: Please log in again');
          break;
        case 403:
          console.error('Forbidden: You do not have permission');
          break;
        case 404:
          console.error('Not Found:', data?.message || 'Resource not found');
          break;
        case 500:
          console.error('Server Error:', data?.message || 'Internal server error');
          break;
        default:
          console.error('Error:', data?.message || 'An error occurred');
      }
    } else if (error.request) {
      console.error('Network Error: Unable to connect to server');
    } else {
      console.error('Error:', error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
