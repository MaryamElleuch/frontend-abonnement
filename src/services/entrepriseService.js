// services/entrepriseService.js
import axios from 'axios';
import { generateContratPdf, getContratPdfUrl, getContratPdfLink } from './contratService';

const API_URL = 'http://localhost:3000';
const ENTREPRISE_API_URL = `${API_URL}/entreprises`;
const STRIPE_API_URL = `${API_URL}/stripe`;

const getAuthHeaders = () => {
  const token =
    localStorage.getItem('accessToken') ||
    localStorage.getItem('token') ||
    localStorage.getItem('jwt');

  return token ? { Authorization: `Bearer ${token}` } : {};
};
export const getEntrepriseBySlug = async (slug) => {
  try {
    const response = await axios.get(`${ENTREPRISE_API_URL}/slug/${slug}`);
    return response.data;
  } catch (error) {
    console.error('Erreur getEntrepriseBySlug:', error.response?.data || error.message);
    throw error;
  }
};

export const getEntreprisesAvecAbonnement = async () => {
  try {
    const response = await axios.get(ENTREPRISE_API_URL, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur getEntreprisesAvecAbonnement:', error.response?.data || error.message);
    throw error;
  }
};

export const getEntrepriseById = async (id) => {
  try {
    const response = await axios.get(`${ENTREPRISE_API_URL}/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur getEntrepriseById:', error.response?.data || error.message);
    throw error;
  }
};

export const getEntrepriseInvoices = async (entrepriseId) => {
  try {
    const response = await axios.get(
      `${STRIPE_API_URL}/entreprise/invoices/${entrepriseId}`,
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error('Erreur getEntrepriseInvoices:', error.response?.data || error.message);
    throw error;
  }
};

export const createCheckoutSession = async ({ entrepriseId, abonnementId }) => {
  try {
    const response = await axios.post(
      `${STRIPE_API_URL}/checkout/subscription/${entrepriseId}/${abonnementId}`,
      {},
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error('Erreur createCheckoutSession:', error.response?.data || error.message);
    throw error;
  }
};

export const deleteEntreprise = async (id) => {
  try {
    const response = await axios.delete(`${ENTREPRISE_API_URL}/${id}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur deleteEntreprise:', error.response?.data || error.message);
    throw error;
  }
};

export const getEntrepriseWithContrat = async (entrepriseId) => {
  try {
    const response = await axios.get(`${ENTREPRISE_API_URL}/${entrepriseId}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur getEntrepriseWithContrat:', error.response?.data || error.message);
    throw error;
  }
};
export const listClientsOfMyEntreprise = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/entreprises/mon-entreprise/clients`,
      {
        headers: getAuthHeaders(),
      }
    );
    return response.data;
  } catch (error) {
    console.error('Erreur listClientsOfMyEntreprise:', error.response?.data || error.message);
    throw error;
  }
};
/**
 * Supprime un client final
 */
export const deleteClientFinal = async (clientId) => {
  try {
    const response = await axios.delete(
      `${API_URL}/entreprises/clients/${clientId}`,
      {
        headers: getAuthHeaders(),
      }
    );
    return response.data;
  } catch (error) {
    console.error('Erreur deleteClientFinal:', error.response?.data || error.message);
    throw error;
  }
};
export const getClientInvoices = async (clientId) => {
  try {
    const response = await axios.get(
      `${STRIPE_API_URL}/client/invoices/${clientId}`,
      {
        headers: getAuthHeaders(),
      }
    );
    return response.data;
  } catch (error) {
    console.error('Erreur getClientInvoices:', error.response?.data || error.message);
    throw error;
  }
};
 // ====================== DASHBOARD ENTREPRISE (PROPRIÉTAIRE) ======================

/**
 * Récupère toutes les données du dashboard de l'entreprise connectée
 */
export const getMyDashboard = async () => {
  try {
    const response = await axios.get(`${API_URL}/entreprises/me/dashboard`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur getMyDashboard:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Récupère les statistiques de revenus générés par les clients de l'entreprise
 */
export const getMyRevenueStats = async (type = 'MONTH') => {
  try {
    const response = await axios.get(
      `${API_URL}/entreprises/me/revenue-stats?type=${type}`,
      {
        headers: getAuthHeaders(),
      }
    );
    return response.data;
  } catch (error) {
    console.error('Erreur getMyRevenueStats:', error.response?.data || error.message);
    throw error;
  }
};

/**
 * Récupère les dernières factures Stripe de l'entreprise
 */
export const getMyInvoices = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/stripe/entreprise/invoices/me`,
      {
        headers: getAuthHeaders(),
      }
    );
    return response.data;
  } catch (error) {
    console.error('Erreur getMyInvoices:', error.response?.data || error.message);
    throw error;
  }
};

export const getMyEntreprise = async () => {
  try {
    const response = await axios.get(`${API_URL}/entreprises/me`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur getMyEntreprise:', error.response?.data || error.message);
    throw error;
  }
};
export const updateMyEntreprise = async (data) => {
  try {
    const response = await axios.patch(`${ENTREPRISE_API_URL}/me`, data, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur updateMyEntreprise:', error.response?.data || error.message);
    throw error;
  }
};
export const suspendEntreprise = async (id) => {
  try {
    const response = await axios.patch(
      `${ENTREPRISE_API_URL}/${id}/suspendre`,
      {},
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      'Erreur suspendEntreprise:',
      error.response?.data || error.message
    );
    throw error;
  }
};
export const getClientsByEntrepriseId = async (id) => {
  const response = await axios.get(
    `http://localhost:3000/entreprises/${id}/clients`,
    { headers: getAuthHeaders() }
  );
  return response.data;
};

export const getOffresByEntrepriseId = async (id) => {
  const response = await axios.get(
    `http://localhost:3000/entreprises/${id}/offres`,
    { headers: getAuthHeaders() }
  );
  return response.data;
};
export const archiveClientFinal = async (clientId) => {
  try {
    const response = await axios.patch(
      `${API_URL}/entreprises/clients/${clientId}/archive`,
      {},
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      'Erreur archiveClientFinal:',
      error.response?.data || error.message
    );
    throw error;
  }
};
export const updateMyClientInfo = async (data) => {
  try {
    const response = await axios.patch(
      `${API_URL}/entreprises/client/me`,
      data,
      {
        headers: getAuthHeaders(),
      }
    );

    return response.data;
  } catch (error) {
    console.error(
      'Erreur updateMyClientInfo:',
      error.response?.data || error.message
    );
    throw error;
  }
};
export const getMyClientInfo = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/entreprises/client/me`,
      {
        headers: getAuthHeaders(),
      }
    );
    return response.data;
  } catch (error) {
    console.error(
      'Erreur getMyClientInfo:',
      error.response?.data || error.message
    );
    throw error;
  }
};


// Re-exporter les fonctions de contrat depuis contratService
export { generateContratPdf, getContratPdfUrl, getContratPdfLink };