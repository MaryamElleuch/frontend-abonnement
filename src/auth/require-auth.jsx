// // Dans auth/require-auth.jsx (ou similaire)
// import { Navigate, Outlet } from 'react-router-dom';
// import { useAuth } from './providers/AuthProvider';

// export default function RequireAuth({ allowedRoles = [] }) {
//   const { isAuthenticated, role, loading } = useAuth();
  
//   console.log('RequireAuth - isAuthenticated:', isAuthenticated);
//   console.log('RequireAuth - role:', role);
//   console.log('RequireAuth - allowedRoles:', allowedRoles);
  
//   if (loading) {
//     return <div>Loading...</div>; // ou votre spinner
//   }
  
//   if (!isAuthenticated) {
//     return <Navigate to="/auth/signin" replace />;
//   }
  
//   // Si des rôles sont spécifiés, vérifiez que l'utilisateur a le bon rôle
//   if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
//     console.log('Rôle non autorisé, redirection vers signin');
//     return <Navigate to="/auth/signin" replace />;
//   }
  
//   return <Outlet />;
// }
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from './providers/AuthProvider';

export default function RequireAuth({ allowedRoles = [] }) {
  const { isAuthenticated, role, loading } = useAuth();

  const entrepriseSlug = localStorage.getItem('entrepriseSlug');

  const signinPath = entrepriseSlug
    ? `/${entrepriseSlug}/auth/signin`
    : '/auth/signin';

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to={signinPath} replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return <Navigate to={signinPath} replace />;
  }

  return <Outlet />;
}