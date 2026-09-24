import axios from 'axios';

/**
 * Base URL configuration:
 * - Reads VITE_API_URL from environment variables (e.g. .env.development or production settings).
 * - Falls back to an empty string to allow relative path proxying via Vite or reverse proxies (Nginx/Vercel).
 */
const baseURL = import.meta.env.VITE_API_URL || '';

const axiosClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request interceptor: Attach authorization token if stored
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: Extract response data directly
axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.message || error.message || 'An unexpected error occurred';
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;