import { useAuth } from '@/auth/providers/AuthProvider';
import { BillingEnterprisePage } from './components/BillingEnterprisePage';
import BillingClientPage from './components/BillingClientPage';

export function AccountEnterpriseContent() {
  const { role } = useAuth();

  if (role === 'CLIENT') {
    return <BillingClientPage />;
  }

  return (
    <div className="p-6 text-sm text-muted-foreground">
      Sélectionnez une entreprise depuis la liste pour consulter ses informations.
    </div>
  );
}