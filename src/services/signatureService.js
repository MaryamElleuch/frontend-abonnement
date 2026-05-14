// src/services/signatureService.js
import axios from 'axios';

const API_URL = 'http://localhost:3000';
const CONTRAT_API_URL = `${API_URL}/contrats`;

const getAuthHeaders = () => {
  const token = localStorage.getItem('accessToken') || localStorage.getItem('token') || localStorage.getItem('jwt');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Vérifier si le contrat est signé
export const checkContratSigned = async (contratId) => {
  try {
    const response = await axios.get(`${CONTRAT_API_URL}/${contratId}/signature-status`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur checkContratSigned:', error);
    return { signed: false, signature: null };
  }
};

// Obtenir les signatures du contrat
export const getContratSignatures = async (contratId) => {
  try {
    const response = await axios.get(`${CONTRAT_API_URL}/${contratId}/signatures`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur getContratSignatures:', error);
    return [];
  }
};

// Signer le contrat
export const signContrat = async (contratId, signatureImage, token = null) => {
  try {
    const payload = { signatureImage };
    const headers = getAuthHeaders();
    
    if (token) {
      // Signature publique avec token
      const response = await axios.post(`${CONTRAT_API_URL}/${contratId}/public-sign`, 
        { signatureImage, token },
        { headers }
      );
      return response.data;
    } else {
      // Signature authentifiée
      const response = await axios.post(`${CONTRAT_API_URL}/${contratId}/sign`, 
        payload,
        { headers }
      );
      return response.data;
    }
  } catch (error) {
    console.error('Erreur signContrat:', error.response?.data || error.message);
    throw error;
  }
};

// Générer un lien de signature
export const generateSignatureLink = async (contratId) => {
  try {
    const response = await axios.post(`${CONTRAT_API_URL}/${contratId}/signature-link`, 
      {},
      { headers: getAuthHeaders() }
    );
    return response.data;
  } catch (error) {
    console.error('Erreur generateSignatureLink:', error);
    throw error;
  }
};