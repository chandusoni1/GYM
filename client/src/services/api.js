import axios from 'axios';

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL });

// Add auth token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ==================== AUTH ====================
export const loginUser = (data) => API.post('/auth/login', data);
export const signupUser = (data) => API.post('/auth/signup', data);
export const getCurrentUser = () => API.get('/auth/me');

// ==================== WORKOUTS ====================
export const getExercises = (params) => API.get('/workouts', { params });
export const getCategories = () => API.get('/workouts/categories');
export const getExerciseById = (id) => API.get(`/workouts/${id}`);

// ==================== FAVORITES ====================
export const getFavorites = () => API.get('/favorites');
export const addFavorite = (exerciseId) => API.post(`/favorites/${exerciseId}`);
export const removeFavorite = (exerciseId) => API.delete(`/favorites/${exerciseId}`);
export const checkFavorite = (exerciseId) => API.get(`/favorites/check/${exerciseId}`);
export const getFavoriteIds = () => API.get('/favorites/all/ids');

export default API;
