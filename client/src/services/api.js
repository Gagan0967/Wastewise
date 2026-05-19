import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

export const pickupAPI = {
  create: (data) => api.post('/pickup/create', data),
  getUserPickups: () => api.get('/pickup/user'),
  getCollectorPickups: () => api.get('/pickup/collector'),
  updateStatus: (id, status) => api.put(`/pickup/${id}/update`, { status }),
  getPricing: () => api.get('/pickup/pricing'),
};

export default api;
