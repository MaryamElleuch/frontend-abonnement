import { useAuth } from '@/auth/providers/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export function LogoutButton({ variant = "ghost", className = "" }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  // const handleLogout = () => {
  //   console.log('Logout button clicked');
  //   logout();
  //   // Rediriger vers la page de login
  //   navigate('/auth/signin', { replace: true });
  // };
const handleLogout = () => {
  const role = user?.role;

  const entrepriseSlug =
    localStorage.getItem('entrepriseSlug') ||
    localStorage.getItem('lastEntrepriseSlug') ||
    user?.entrepriseSlug ||
    user?.entreprise?.slug;

  logout();

  if (role === 'CLIENT' && entrepriseSlug) {
    window.location.href = `/${entrepriseSlug}/auth/signin`;
    return;
  }

  window.location.href = '/auth/signin';
};

  return (
    <Button 
      variant={variant} 
      className={className}
      onClick={handleLogout}
    >
      <LogOut className="h-4 w-4 mr-2" />
      Logout
    </Button>
  );
}