import { SquarePlus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const PaymentMethods = ({ entreprise, loading }) => {
  if (loading) {
    return (
      <Card className="grow">
        <CardHeader>
          <CardTitle>Payment Methods</CardTitle>
        </CardHeader>
        <CardContent className="lg:pb-7.5">
          <div className="text-sm text-muted-foreground">
            Chargement des moyens de paiement...
          </div>
        </CardContent>
      </Card>
    );
  }

  const hasStripeCustomer = !!entreprise?.stripeCustomerId;

  return (
    <Card className="grow">
      <CardHeader>
        <CardTitle>Payment Methods</CardTitle>
        {/* <Button variant="outline">
          <SquarePlus size={16} />
          Add New
        </Button> */}
      </CardHeader>

      <CardContent className="lg:pb-7.5">
        <div className="flex items-center justify-between border border-border rounded-xl gap-2 px-4 py-4 bg-secondary-clarity">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-mono">
              Stripe Customer
            </span>
            <span className="text-sm text-secondary-foreground">
              {entreprise?.stripeCustomerId || 'Aucun moyen de paiement enregistré'}
            </span>
          </div>

          {hasStripeCustomer ? (
            <Badge variant="success" appearance="light">
              Active
            </Badge>
          ) : (
            <Badge variant="warning" appearance="light">
              Non configuré
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export { PaymentMethods };