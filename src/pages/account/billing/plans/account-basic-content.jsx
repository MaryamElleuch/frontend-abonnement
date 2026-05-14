import { useAuth } from '@/auth/providers/AuthProvider';
import { Plans } from './components';
import PlansEntreprise from './components/PlansEntreprise';
import PlansClient from './components/PlansClient';

export function AccountPlansContent() {
  const { role } = useAuth();

  return (
    <div className="grid gap-5 lg:gap-7.5">
      {role === 'ADMINISTRATEUR' && <Plans />}
      {role === 'PROPRIETAIRE' && <PlansEntreprise />}
      {role === 'CLIENT' && <PlansClient />}  
    </div>
  );
}