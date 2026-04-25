import axios from 'axios';
import { useAuthStore } from '../stores/authStore';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const { token } = useAuthStore.getState();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      useAuthStore.setState({ isAuthenticated: false, token: null });
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (email, password) => api.post('/auth/login', { email, password }),
  getCurrentUser: () => api.get('/auth/me'),
};

// Volunteer API
export const volunteerAPI = {
  register: (data) => api.post('/volunteers/register', data),
  getProfile: (volunteerId) => api.get(`/volunteers/${volunteerId}`),
  updateProfile: (volunteerId, data) => api.put(`/volunteers/${volunteerId}`, data),
  getMatches: (volunteerId) => api.get(`/volunteers/${volunteerId}/matches`),
  getImpact: (volunteerId) => api.get(`/volunteers/${volunteerId}/impact`),
};

// NGO API
export const ngoAPI = {
  register: (data) => api.post('/ngos/register', data),
  getProfile: (ngoId) => api.get(`/ngos/${ngoId}`),
  getTasks: (ngoId) => api.get(`/ngos/${ngoId}/tasks`),
  getDashboard: (ngoId) => api.get(`/ngos/${ngoId}/dashboard`),
};

// Tasks API
export const tasksAPI = {
  create: (data) => api.post('/tasks', data),
  getTask: (taskId) => api.get(`/tasks/${taskId}`),
  getVolunteers: (taskId) => api.get(`/tasks/${taskId}/volunteers`),
  updateStatus: (taskId, status) => api.put(`/tasks/${taskId}`, { status }),
};

// Matching API
export const matchingAPI = {
  suggestVolunteers: (taskId) => api.post('/matching/suggest', { taskId }),
  getSuggestedTasks: (volunteerId) => api.get(`/matching/${volunteerId}/suggested-tasks`),
};

// Heatmap API
export const heatmapAPI = {
  getData: (category, region) => api.get('/heatmap/data', { params: { category, region } }),
  getSummary: () => api.get('/heatmap/summary'),
  addData: (data) => api.post('/heatmap/add', data),
};

// Disaster API
export const disasterAPI = {
  create: (data) => api.post('/disasters', data),
  getActive: () => api.get('/disasters/active'),
  getDetails: (disasterId) => api.get(`/disasters/${disasterId}`),
};

// Food API
export const foodAPI = {
  list: (category, status) => api.get('/food', { params: { category, status } }),
  create: (data) => api.post('/food', data),
  assignVolunteer: (donationId, volunteerId) => api.put(`/food/${donationId}/assign-volunteer`, { volunteerId }),
  markDelivered: (donationId, data) => api.put(`/food/${donationId}/deliver`, data),
};

// Events API
export const eventsAPI = {
  create: (data) => api.post('/events', data),
  list: (status, eventType) => api.get('/events', { params: { status, eventType } }),
  getDetails: (eventId) => api.get(`/events/${eventId}`),
  register: (eventId) => api.post(`/events/${eventId}/register`),
};
