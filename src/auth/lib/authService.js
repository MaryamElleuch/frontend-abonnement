import axios from 'axios';
import { setAuth, removeAuth, getAuth } from './helpers';
import { jwtDecode } from 'jwt-decode';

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
  (error) => Promise.reject(error),
);

export const loginRequest = async ({ email, motDePasse, entrepriseSlug }) => {
  const payload = {
    email,
    motDePasse,
  };

  if (entrepriseSlug && entrepriseSlug.trim()) {
    payload.entrepriseSlug = entrepriseSlug.trim();
  }

  console.log('payload envoyé au backend =', payload);

  try {
    const { data } = await api.post('/auth/login', payload);
    console.log('=== BACKEND RESPONSE ===');
    console.log('Full response:', data);
    
    const access_token = data.access_token;
    const decodedUser = jwtDecode(access_token);
    console.log('Decoded token:', decodedUser);
    console.log('Role from token:', decodedUser.role);
    console.log('========================');
    
    const auth = {
      access_token,
      user: decodedUser,
    };
    
    setAuth(auth);
    return auth;
  } catch (error) {
    console.error('Login error:', error.response?.data || error.message);
    throw error;
  }
};
export const registerRequest = async (payload) => {
  console.log('REGISTER PAYLOAD =', payload);

  try {
    const { data } = await api.post('/auth/register', payload);
    return data;
  } catch (error) {
    console.error('Register error status:', error.response?.status);
    console.error('Register error data:', error.response?.data);
    throw error;
  }
};

export const logoutRequest = () => {
  removeAuth();
};

export const getCurrentAuth = () => {
  return getAuth();
};