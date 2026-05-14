import axios from 'axios';

const API_URL = 'http://localhost:3000/entreprises/abonnements';

export const getAbonnements = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createAbonnement = async (data) => {
  const response = await axios.post(API_URL, data);
  return response.data;
};

export const updateAbonnement = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};

export const deleteAbonnement = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
export const getOffresByEntreprise = async (slug) => {
  const response = await axios.get(
    `http://localhost:3000/entreprises/slug/${slug}/abonnements`
  );
  return response.data;
};
export const archiveAbonnement = async (id) => {
  const response = await axios.patch(`${API_URL}/${id}/archive`);
  return response.data;
};