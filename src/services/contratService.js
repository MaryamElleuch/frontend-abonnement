// services/contratService.js
import axios from 'axios';

const API_URL = 'http://localhost:3000';
const CONTRAT_API_URL = `${API_URL}/contrats`;

const getAuthHeaders = () => {
  const token =
    localStorage.getItem('accessToken') ||
    localStorage.getItem('token') ||
    localStorage.getItem('jwt');

  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Récupérer un contrat par son ID
export const getContratById = async (contratId) => {
  try {
    const response = await axios.get(`${CONTRAT_API_URL}/${contratId}`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur getContratById:', error.response?.data || error.message);
    throw error;
  }
};

// Vérifier si le contrat est signé
export const getContratStatus = async (contratId) => {
  try {
    const response = await axios.get(`${CONTRAT_API_URL}/${contratId}/status`, {
      headers: getAuthHeaders(),
    });
    return response.data;
  } catch (error) {
    console.error('Erreur getContratStatus:', error);
    return { statut: 'DRAFT' };
  }
};

// Générer le PDF du contrat (DRAFT - sans signature)
export const generateContratPdf = async (contratId) => {
  try {
    if (!contratId) {
      throw new Error('contratId manquant');
    }

    console.log('Génération du PDF DRAFT pour contrat:', contratId);
    
    const response = await axios.post(
      `${CONTRAT_API_URL}/${contratId}/generate`,
      {},
      { 
        headers: getAuthHeaders(),
        timeout: 30000
      }
    );
    
    console.log('Génération DRAFT réussie:', response.data);
    return response.data;
  } catch (error) {
    console.error('Erreur generateContratPdf:', error.response?.data || error.message);
    throw error;
  }
};

// ⭐ NOUVEAU: Générer le PDF SIGNÉ (avec la signature)
export const generateSignedContratPdf = async (contratId) => {
  try {
    if (!contratId) {
      throw new Error('contratId manquant');
    }

    console.log('📄 Génération du PDF SIGNÉ pour contrat:', contratId);
    
    // Appeler un endpoint qui génère le PDF avec signature
    const response = await axios.post(
      `${CONTRAT_API_URL}/${contratId}/generate-signed`,
      {},
      { 
        headers: getAuthHeaders(),
        timeout: 30000
      }
    );
    
    console.log('✅ PDF SIGNÉ généré avec succès:', response.data);
    return response.data;
  } catch (error) {
    console.error('Erreur generateSignedContratPdf:', error.response?.data || error.message);
    throw error;
  }
};

// Obtenir l'URL du PDF (sans régénération)
export const getContratPdfLink = async (contratId) => {
  try {
    const response = await axios.get(`${CONTRAT_API_URL}/${contratId}/pdf-link`, {
      headers: getAuthHeaders(),
    });
    
    console.log('Lien PDF récupéré:', response.data);
    return response.data;
  } catch (error) {
    console.error('Erreur getContratPdfLink:', error.response?.data || error.message);
    throw error;
  }
};

// Obtenir l'URL directe du PDF
export const getContratPdfUrl = (contratId) => {
  return `${CONTRAT_API_URL}/${contratId}/pdf?t=${Date.now()}`;
};

// Télécharger directement le PDF
export const downloadContratPdf = async (contratId) => {
  try {
    const response = await axios.get(`${CONTRAT_API_URL}/${contratId}/pdf`, {
      headers: getAuthHeaders(),
      responseType: 'blob',
    });
    
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `contrat_${contratId}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Erreur downloadContratPdf:', error);
    throw error;
  }
};