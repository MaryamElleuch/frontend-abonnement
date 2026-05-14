import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { getAbonnementsEntrepriseForClient } from '@/services/abonnementEntrepriseService';
import { createCheckoutSessionClient } from '@/services/clientService';

const PlansClient = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subscribingId, setSubscribingId] = useState(null);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      setError('');

      const plansData = await getAbonnementsEntrepriseForClient();
      setPlans(Array.isArray(plansData) ? plansData : []);
    } catch (err) {
      console.error('Erreur chargement abonnements entreprise:', err);
      console.error('Status:', err?.response?.status);
      console.error('Data:', err?.response?.data);

      const status = err?.response?.status;
      const backendMessage =
        err?.response?.data?.message ||
        err?.response?.data?.error;

      if (status === 400) {
        setError(backendMessage || "Aucune entreprise sélectionnée dans votre session.");
      } else if (status === 401) {
        setError("Utilisateur non authentifié.");
      } else if (status === 403) {
        setError(backendMessage || "Accès refusé ou entreprise inactive.");
      } else if (status === 404) {
        setError(backendMessage || "Entreprise introuvable.");
      } else {
        setError(backendMessage || "Impossible de charger les offres de cette entreprise.");
      }

      setPlans([]);
    } finally {
      setLoading(false);
    }
  };

 const handleSubscribe = async (planId) => {
  try {
    setError('');
    setSubscribingId(planId);

    const data = await createCheckoutSessionClient(planId);

    if (data?.url) {
      window.location.href = data.url;
    } else {
      setError("URL Stripe introuvable dans la réponse.");
    }
  } catch (err) {
    console.error('Erreur paiement client:', err?.response?.data || err);

    const backendMessage =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      'Impossible de lancer le paiement.';

    setError(Array.isArray(backendMessage) ? backendMessage.join(', ') : backendMessage);
  } finally {
    setSubscribingId(null);
  }
};

  const handleViewBilling = () => {
    navigate('/account/billing/history');
  };

  const formatInterval = (interval) => {
    switch (interval) {
      case 'DAY':
        return 'jour';
      case 'MONTH':
        return 'mois';
      case 'YEAR':
        return 'an';
      default:
        return '-';
    }
  };

  const formatCycleLabel = (interval) => {
    switch (interval) {
      case 'DAY':
        return 'Journalier';
      case 'MONTH':
        return 'Mensuel';
      case 'YEAR':
        return 'Annuel';
      default:
        return 'Standard';
    }
  };

  const formatDuration = (plan) => {
    const unit = formatInterval(plan.interval);
    if (unit === 'mois') return `${plan.duree} mois`;
    return `${plan.duree} ${unit}${plan.duree > 1 ? 's' : ''}`;
  };

  const getIntervalBadge = (interval) => {
    switch (interval) {
      case 'DAY':
        return (
          <Badge variant="warning" appearance="light">
            Journalier
          </Badge>
        );
      case 'MONTH':
        return (
          <Badge variant="primary" appearance="light">
            Mensuel
          </Badge>
        );
      case 'YEAR':
        return (
          <Badge variant="success" appearance="light">
            Annuel
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" appearance="light">
            Standard
          </Badge>
        );
    }
  };

  const comparisonRows = [
    { label: 'Description', render: (plan) => plan.description || 'Aucune description' },
    { label: 'Prix', render: (plan) => `${plan.prix} € / ${formatInterval(plan.interval)}` },
    { label: 'Cycle de facturation', render: (plan) => formatCycleLabel(plan.interval) },
    { label: 'Validité', render: (plan) => formatDuration(plan) },
    { label: "Nom de l'offre", render: (plan) => plan.nom },
  ];

  if (loading) {
    return (
      <div className="rounded-2xl border border-border bg-card px-6 py-8 text-sm text-muted-foreground">
        Chargement des offres...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-8 text-sm text-red-600">
        {error}
      </div>
    );
  }

  if (!plans.length) {
    return (
      <div className="rounded-2xl border border-border bg-card px-6 py-8 text-sm text-muted-foreground">
        Aucune offre disponible pour cette entreprise.
      </div>
    );
  }

  return (
    <>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[30px] font-semibold leading-tight text-mono">
            Offres disponibles
          </h2>
          <p className="mt-2 text-sm text-secondary-foreground">
            Choisissez une offre et procédez au paiement.
          </p>
        </div>

        <Button variant="outline" onClick={handleViewBilling}>
          Mes factures
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table className="min-w-[1180px] table-fixed border-separate border-spacing-0">
          <TableBody>
            <TableRow className="[&:has(td)]:hover:bg-transparent">
              <TableCell className="w-[270px] border-y border-l bg-muted/20 p-6 ltr:rounded-tl-2xl rtl:rounded-tr-2xl" />

              {plans.map((plan, index) => (
                <TableCell
                  key={plan.id}
                  className={`border-t border-b border-l bg-card p-7 align-top ${
                    index === plans.length - 1
                      ? 'border-r ltr:rounded-tr-2xl rtl:rounded-tl-2xl'
                      : ''
                  }`}
                >
                  <div className="mb-6">{getIntervalBadge(plan.interval)}</div>

                  <h3 className="mb-4 text-[22px] font-semibold text-mono">
                    {plan.nom}
                  </h3>

                  <p className="mb-6 min-h-[64px] text-[15px] leading-7 text-foreground">
                    {plan.description || 'Aucune description'}
                  </p>

                  <div className="mb-6 flex items-end gap-2">
                    <span className="text-[28px] font-semibold leading-none text-mono">
                      {plan.prix}
                    </span>
                    <span className="pb-1 text-sm text-secondary-foreground">
                      € / {formatInterval(plan.interval)}
                    </span>
                  </div>

                  <Button
                    className="w-full"
                    onClick={() => handleSubscribe(plan.id)}
                    disabled={subscribingId === plan.id}
                  >
                    {subscribingId === plan.id ? 'Redirection...' : 'Choisir ce plan'}
                  </Button>
                </TableCell>
              ))}
            </TableRow>

            {comparisonRows.map((row, rowIndex) => (
              <TableRow key={rowIndex} className="[&:has(td)]:hover:bg-transparent">
                <TableCell
                  className={`border-b border-l bg-muted/20 p-5 text-[15px] font-semibold text-mono ${
                    rowIndex === comparisonRows.length - 1
                      ? 'ltr:rounded-bl-2xl rtl:rounded-br-2xl'
                      : ''
                  }`}
                >
                  {row.label}
                </TableCell>

                {plans.map((plan, index) => (
                  <TableCell
                    key={`${plan.id}-${rowIndex}`}
                    className={`border-b border-l bg-background p-5 text-[15px] text-foreground ${
                      index === plans.length - 1 ? 'border-r' : ''
                    } ${
                      rowIndex === comparisonRows.length - 1 && index === plans.length - 1
                        ? 'ltr:rounded-br-2xl rtl:rounded-bl-2xl'
                        : ''
                    }`}
                  >
                    {row.render(plan)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

export default PlansClient;