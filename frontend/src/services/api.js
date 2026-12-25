import axios from 'axios';
import { clearAdminSession, getUsableAdminToken, refreshAdminToken } from './adminAuth';

export const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.PROD
  ? 'https://portfolio-4wy1.onrender.com/api'
  : 'http://localhost:5000/api');

const API_TIMEOUT_MS = 90000;

const api = axios.create({
  baseURL: API_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(async (config) => {
  try {
    const token = await getUsableAdminToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  } catch (error) {
    clearAdminSession();
    if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
      window.location.href = '/admin/login';
    }
    throw error;
  }
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const config = error.config || {};
      if (!config._adminRetried && localStorage.getItem('admin_refresh_token')) {
        config._adminRetried = true;
        try {
          const token = await refreshAdminToken();
          config.headers = { ...config.headers, Authorization: `Bearer ${token}` };
          return api(config);
        } catch { /* invalid refresh token: clear session below */ }
      }
      clearAdminSession();
      if (window.location.pathname.startsWith('/admin')) {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

export const publicApi = {
  getSkills: (params) => api.get('/skills', { params }),
  getProjects: (params) => api.get('/projects', { params }),
  getServices: (params) => api.get('/services', { params }),
  submitMessage: (data) => api.post('/messages', data)
};

export const adminApi = {
  getDashboard: () => api.get('/admin/dashboard'),

  // Skills
  getSkills: (params) => api.get('/admin/skills', { params }),
  createSkill: (data) => api.post('/admin/skills', data),
  updateSkill: (id, data) => api.put(`/admin/skills/${id}`, data),
  deleteSkill: (id) => api.delete(`/admin/skills/${id}`),

  // Projects
  getProjects: (params) => api.get('/admin/projects', { params }),
  createProject: (data) => api.post('/admin/projects', data),
  updateProject: (id, data) => api.put(`/admin/projects/${id}`, data),
  deleteProject: (id) => api.delete(`/admin/projects/${id}`),
  uploadImage: (formData) => api.post('/admin/projects/upload-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),

  // Services
  getServices: (params) => api.get('/admin/services', { params }),
  createService: (data) => api.post('/admin/services', data),
  updateService: (id, data) => api.put(`/admin/services/${id}`, data),
  deleteService: (id) => api.delete(`/admin/services/${id}`),

  // Messages
  getMessages: (params) => api.get('/admin/messages', { params }),
  getMessage: (id) => api.get(`/admin/messages/${id}`),
  updateMessage: (id, data) => api.put(`/admin/messages/${id}`, data),
  deleteMessage: (id) => api.delete(`/admin/messages/${id}`),

  // Settings
  getSettings: () => api.get('/admin/settings'),
  updateSettings: (data) => api.put('/admin/settings', data)
};

export default api;
