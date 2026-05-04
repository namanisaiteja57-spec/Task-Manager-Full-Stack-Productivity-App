import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8000/api',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const register = (data) => API.post('/auth/register/', data);
export const login    = (data) => API.post('/auth/login/', data);
export const getMe    = ()     => API.get('/auth/me/');

// Tasks
export const getTasks   = (params)    => API.get('/tasks/', { params });
export const createTask = (data)      => API.post('/tasks/', data);
export const updateTask = (id, data)  => API.put(`/tasks/${id}/`, data);
export const deleteTask = (id)        => API.delete(`/tasks/${id}/`);

// Categories
export const getCategories  = ()     => API.get('/categories/');
export const createCategory = (data) => API.post('/categories/', data);
