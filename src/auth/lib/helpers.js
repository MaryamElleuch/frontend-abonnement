import { getData, setData } from '@/lib/storage';

const AUTH_LOCAL_STORAGE_KEY = `${import.meta.env.VITE_APP_NAME}-auth-v${
  import.meta.env.VITE_APP_VERSION || '1.0'
}`;

export const getAuth = () => {
  try {
    const auth = getData(AUTH_LOCAL_STORAGE_KEY);
    console.log('getAuth - returning:', auth);
    return auth;
  } catch (error) {
    console.error('AUTH LOCAL STORAGE PARSE ERROR', error);
    return null;
  }
};

export const setAuth = (auth) => {
  console.log('setAuth - saving:', auth);
  setData(AUTH_LOCAL_STORAGE_KEY, auth);
};

export const removeAuth = () => {
  if (!localStorage) {
    return;
  }

  try {
    console.log('removeAuth - removing key:', AUTH_LOCAL_STORAGE_KEY);
    localStorage.removeItem(AUTH_LOCAL_STORAGE_KEY);
    console.log('removeAuth - after removal, item exists?', localStorage.getItem(AUTH_LOCAL_STORAGE_KEY));
  } catch (error) {
    console.error('AUTH LOCAL STORAGE REMOVE ERROR', error);
  }
};
/**
 * Récupère l'utilisateur courant depuis le token
 */
export const getCurrentUser = () => {
  const auth = getAuth();
  return auth?.user || null;
};

/**
 * Récupère le rôle de l'utilisateur courant
 */
export const getUserRole = () => {
  const user = getCurrentUser();
  const role = user?.role || null;
  console.log('getUserRole - returning:', role);
  return role;
};

/**
 * Récupère l'ID de l'entreprise (pour PROPRIETAIRE et ADMINSTRATEUR)
 */
export const getEntrepriseId = () => {
  const user = getCurrentUser();
  const entrepriseId = user?.entrepriseId || user?.entreprise?.id || null;
  console.log('getEntrepriseId - returning:', entrepriseId);
  return entrepriseId;
};

/**
 * Récupère l'ID du client (pour CLIENT)
 */
export const getClientId = () => {
  const user = getCurrentUser();
  const clientId = user?.clientId || user?.client?.id || null;
  console.log('getClientId - returning:', clientId);
  return clientId;
};

/**
 * Vérifie si l'utilisateur est authentifié
 */
export const isAuthenticated = () => {
  const auth = getAuth();
  return !!(auth?.access_token && auth?.user);
};

/**
 * Récupère le token d'accès
 */
export const getAccessToken = () => {
  const auth = getAuth();
  return auth?.access_token || null;
};

export { AUTH_LOCAL_STORAGE_KEY };