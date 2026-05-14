import axios from 'axios';

const API = 'http://localhost:3000';

// 🔐 Centralisation du token
const getAuthHeaders = () => {
  const token =
    localStorage.getItem('accessToken') ||
    localStorage.getItem('token') ||
    localStorage.getItem('jwt');

  return token ? { Authorization: `Bearer ${token}` } : {};
};

// 📊 Dashboard stats admin
export const getDashboardStats = async () => {
  try {
    const res = await axios.get(`${API}/entreprises/admin/dashboard`, {
      headers: getAuthHeaders(),
    });

    return res.data;
  } catch (error) {
    console.error('Erreur getDashboardStats:', error.response?.data || error.message);
    throw error;
  }
};

// 📊 Revenue by Month
export const getRevenueByMonth = async () => {
  try {
    const res = await axios.get(
      `${API}/entreprises/admin/revenue-stats?type=MONTH`,
      {
        headers: getAuthHeaders(),
      }
    );

    return res.data;
  } catch (error) {
    console.error('Erreur getRevenueByMonth:', error.response?.data || error.message);
    throw error;
  }
};

// 📊 Revenue by Day
export const getRevenueByDay = async () => {
  try {
    const res = await axios.get(`${API}/entreprises/revenue-by-day`, {
      headers: getAuthHeaders(),
    });

    return res.data;
  } catch (error) {
    console.error('Erreur getRevenueByDay:', error.response?.data || error.message);
    throw error;
  }
};