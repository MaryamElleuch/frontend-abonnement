import axios from 'axios';

const API_URL = 'http://localhost:3000/abonnements-entreprise';

const getAuthHeaders = () => {
  const token =
    localStorage.getItem('accessToken') ||
    localStorage.getItem('token') ||
    localStorage.getItem('jwt');

  return token ? { Authorization: `Bearer ${token}` } : {};
};

// 📥 Abonnements de MON entreprise
export const getAbonnementsEntreprise = async () => {
  const response = await axios.get(`${API_URL}/mes-offres`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};


// ➕ Créer un abonnement entreprise
export const createAbonnementEntreprise = async (data) => {
  const response = await axios.post(`${API_URL}`, data, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

// ✏️ Modifier un abonnement entreprise
export const updateAbonnementEntreprise = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

// ❌ Supprimer un abonnement entreprise
export const deleteAbonnementEntreprise = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};

// 👤 Pour les clients : voir les abonnements de l’entreprise choisie
export const getAbonnementsEntrepriseForClient = async () => {
  const response = await axios.get(`${API_URL}/choisie`, {
    headers: getAuthHeaders(),
  });
  return response.data;
};
export const archiveAbonnementEntreprise = async (id) => {
  const response = await axios.patch(`${API_URL}/${id}/archive`, null, {
    headers: getAuthHeaders(),
  });
  return response.data;
};