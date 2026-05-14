// clientService.js - CORRECTION

import axios from 'axios';

const API_URL = 'http://localhost:3000';
const STRIPE_API_URL = `${API_URL}/stripe`;

const CLIENT_API_URL = `${API_URL}/clients`;
const ABONNEMENT_ENTREPRISE_API_URL = `${API_URL}/abonnements-entreprise`;
const CONTRAT_CLIENT_API_URL = `${API_URL}/contrats-client`; 

const getAuthHeaders = () => {
  const token =
    localStorage.getItem('accessToken') ||
    localStorage.getItem('token') ||
    localStorage.getItem('jwt');

  return token ? { Authorization: `Bearer ${token}` } : {};
};

// CORRECTION: Utiliser la route qui fonctionne
export const getClientContractByClientId = async (clientId) => {
  try {
    // Utiliser la route existante: /contrats-client/by-client/{clientId}
    const response = await axios.get(`${CONTRAT_CLIENT_API_URL}/by-client/${clientId}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(
      'Erreur getClientContractByClientId:',
      error.response?.data || error.message
    );
    throw error;
  }
};

// Gardez cette fonction pour compatibilité, mais utilisez la nouvelle
export const getClientById = async (clientId) => {
  try {
    // Rediriger vers la bonne route
    const response = await axios.get(`${CONTRAT_CLIENT_API_URL}/by-client/${clientId}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error(
      'Erreur getClientById:',
      error.response?.data || error.message
    );
    throw error;
  }
};

// Le reste de votre code reste identique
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
    console.error(
      'Erreur getClientInvoices:',
      error.response?.data || error.message
    );
    throw error;
  }
};

export const createCheckoutSessionClient = async (abonnementEntrepriseId) => {
  try {
    const response = await axios.post(
      `${ABONNEMENT_ENTREPRISE_API_URL}/${abonnementEntrepriseId}/checkout`,
      {},
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error(
      'Erreur createCheckoutSessionClient:',
      error.response?.data || error.message
    );
    throw error;
  }
};

export const checkClientContratSigned = async (contratClientId) => {
  try {
    const response = await axios.get(
      `${CONTRAT_CLIENT_API_URL}/${contratClientId}`,
      { headers: getAuthHeaders() }
    );

    const data = response.data;

    return {
      signed: data?.statut === 'SIGNED',
      contrat: data,
    };
  } catch (error) {
    console.error(
      'Erreur checkClientContratSigned:',
      error.response?.data || error.message
    );
    return { signed: false, contrat: null };
  }
};

export const signClientContrat = async (contratClientId, signatureImage) => {
  try {
    // Obtenir un token de signature
    const tokenResponse = await axios.get(
      `${CONTRAT_CLIENT_API_URL}/${contratClientId}/sign-link`,
      { headers: getAuthHeaders() }
    );
    
    const token = tokenResponse.data.token;
    
    // Signer avec le token
    const response = await axios.post(
      `${CONTRAT_CLIENT_API_URL}/${contratClientId}/public-sign?token=${token}`,
      { signature: signatureImage },
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error('Erreur signClientContrat:', error.response?.data || error.message);
    throw error;
  }
};

export const getClientContratPdfUrl = async (contratClientId) => {
  try {
    const response = await axios.get(
      `${CONTRAT_CLIENT_API_URL}/${contratClientId}/pdf-link`,
      { headers: getAuthHeaders() }
    );
    return response.data.url;
  } catch (error) {
    console.error('Erreur getClientContratPdfUrl:', error.response?.data || error.message);
    throw error;
  }
};

export const generateClientContratPdf = async (contratClientId) => {
  try {
    const response = await axios.post(
      `${CONTRAT_CLIENT_API_URL}/${contratClientId}/generate`,
      {},
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error('Erreur generateClientContratPdf:', error.response?.data || error.message);
    throw error;
  }
};

export const createOrGetClientContratFromAchat = async (achatClientId) => {
  try {
    const response = await axios.post(
      `${CONTRAT_CLIENT_API_URL}/from-achat/${achatClientId}`,
      {},
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error(
      'Erreur createOrGetClientContratFromAchat:',
      error.response?.data || error.message
    );
    throw error;
  }
};