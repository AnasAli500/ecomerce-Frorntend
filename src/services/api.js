import axios from 'axios';

// Resolves and normalizes the backend API base URL
function resolveBaseUrl() {
  const envUrl = import.meta.env.VITE_API_URL;
  if (envUrl && typeof envUrl === 'string' && envUrl.trim() !== '') {
    let url = envUrl.trim().replace(/\/+$/, '');
    // Ensure base URL ends with /api
    if (!url.endsWith('/api')) {
      url = `${url}/api`;
    }
    return url;
  }

  // Fallback for local development if VITE_API_URL is unset
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    return 'http://localhost:5000/api';
  }

  // Fallback to deployed Railway backend
  return 'https://ecomerce-backend-production-335a.up.railway.app/api';
}

export const API_BASE_URL = resolveBaseUrl();
// API origin without trailing /api for static assets (e.g. uploaded images)
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  const base = String(config.baseURL || '');
  let url = String(config.url || '');
  if (url.includes('/api/api/')) {
    url = url.replace(/\/api\/api\//g, '/api/');
  }
  if (base.endsWith('/api') && url.startsWith('/api/')) {
    url = url.slice(4);
  }
  config.url = url;

  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.code === 'ERR_NETWORK') {
      console.error(
        `[API Network Error] Could not reach backend at ${API_BASE_URL}. Verify backend status and CORS configuration.`,
        error
      );
    }

    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
