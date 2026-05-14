// src/lib/axios.js
import axios from 'axios';
import { getAuth } from '@/auth/lib/helpers';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
});

api.interceptors.request.use(
  (config) => {
    const auth = getAuth();

    if (auth?.access_token) {
      config.headers.Authorization = `Bearer ${auth.access_token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;