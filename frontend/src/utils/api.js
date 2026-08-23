import axios from 'axios';

// For production, use environment variable or fallback to localhost
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

API.interceptors.request.use((req) => {
  if (localStorage.getItem('token')) {
    req.headers.Authorization = `Bearer ${localStorage.getItem('token')}`;
  }
  return req;
});

export const signup = (formData) => API.post('/users/signup', formData);
export const login = (formData) => API.post('/users/login', formData);
export const getProfile = () => API.get('/users/profile');
export const updateProfile = (data) => API.put('/users/profile', data);
export const updateProgress = (data) => API.put('/users/progress', data);
export const getLeaderboard = () => API.get('/users/leaderboard');

export const analyzeResume = (data) => {
  return API.post('/resume/analyze', data);
};

// Admin endpoints
export const getAdminStats = () => API.get('/admin/stats');
export const getAdminUsers = (params) => API.get('/admin/users', { params });
export const getAdminUser = (id) => API.get(`/admin/users/${id}`);
export const updateAdminUser = (id, data) => API.put(`/admin/users/${id}`, data);
export const deleteAdminUser = (id) => API.delete(`/admin/users/${id}`);
export const toggleAdminRole = (id) => API.put(`/admin/users/${id}/toggle-admin`);

export default API;
