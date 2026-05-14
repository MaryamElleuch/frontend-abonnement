import { createContext, useContext, useState, useEffect } from 'react';
import { getAuth, removeAuth } from '@/auth/lib/helpers';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getAuth());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedAuth = getAuth();
    console.log('AuthProvider - storedAuth:', storedAuth);
    setAuth(storedAuth);
    setLoading(false);
  }, []);

  const login = (authData) => {
    console.log('AuthProvider - login:', authData);
    setAuth(authData);
  };

  // const logout = () => {
  //   console.log('AuthProvider - logout called');
  //   removeAuth();
  //   setAuth(null);
  //   // Force la redirection après logout
  //   window.location.href = '/auth/signin';
  // };
const logout = () => {
  removeAuth();

  localStorage.removeItem('accessToken');
  localStorage.removeItem('entrepriseId');
  localStorage.removeItem('clientId');
  localStorage.removeItem('entrepriseSlug');
  localStorage.removeItem('entrepriseNom');
  localStorage.removeItem('currentEntrepriseNom');
  localStorage.removeItem('entrepriseColor');
  localStorage.removeItem('couleurPrincipale');

  setAuth(null);
};

  const value = {
    auth,
    user: auth?.user || null,
    role: auth?.user?.role || null,
    isAuthenticated: !!auth,
    loading,
    login,
    logout,
  };

  console.log('AuthProvider - value:', {
    isAuthenticated: value.isAuthenticated,
    role: value.role,
    loading: value.loading,
    hasLogout: !!value.logout
  });

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}