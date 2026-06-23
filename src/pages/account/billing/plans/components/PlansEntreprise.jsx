import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, ReceiptText, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import { getAbonnements } from '@/services/abonnementService';
import { createCheckoutSession } from '@/services/entrepriseService';

const PlansEntreprise = () => {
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

      const plansData = await getAbonnements();
      setPlans(Array.isArray(plansData) ? plansData : []);
    } catch (err) {
      console.error('Erreur chargement abonnements:', err);
      setError('Impossible de charger les abonnements.');
      setPlans([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (planId) => {
    try {
      setError('');
      setSubscribingId(planId);

      const entrepriseId = localStorage.getItem('entrepriseId');

      if (!entrepriseId) {
        setError("Entreprise introuvable dans la session.");
        return;
      }

      const data = await createCheckoutSession({
        entrepriseId,
        abonnementId: planId,
      });

      if (data?.url) {
        sessionStorage.setItem('open_contrat_after_payment', 'true');
        window.location.href = data.url;
      } else {
        setError("URL Stripe introuvable dans la réponse.");
      }
    } catch (err) {
      console.error('Erreur paiement complète:', err.response?.data || err);

      const backendMessage =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        'Impossible de lancer le paiement Stripe.';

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
          <Badge variant="warning" appearance="light" className="rounded-full px-3 py-1">
            Journalier
          </Badge>
        );
      case 'MONTH':
        return (
          <Badge variant="primary" appearance="light" className="rounded-full px-3 py-1">
            Mensuel
          </Badge>
        );
      case 'YEAR':
        return (
          <Badge variant="success" appearance="light" className="rounded-full px-3 py-1">
            Annuel
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" appearance="light" className="rounded-full px-3 py-1">
            Standard
          </Badge>
        );
    }
  };

  const comparisonRows = [
    {
      label: 'Description',
      render: (plan) => plan.description || 'Aucune description',
    },
    {
      label: 'Prix',
      render: (plan) => `${plan.prix} € / ${formatInterval(plan.interval)}`,
    },
    {
      label: 'Cycle de facturation',
      render: (plan) => formatCycleLabel(plan.interval),
    },
    {
      label: 'Validité',
      render: (plan) => formatDuration(plan),
    },
    {
      label: "Nom de l’offre",
      render: (plan) => plan.nom,
    },
  ];

  if (loading) {
    return (
      <div className="rounded-3xl border border-border/60 bg-card px-6 py-10 text-sm text-muted-foreground shadow-sm">
        Chargement des offres...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-10 text-sm text-red-600 shadow-sm">
        {error}
      </div>
    );
  }

  if (!plans.length) {
    return (
      <div className="rounded-3xl border border-border/60 bg-card px-6 py-10 text-sm text-muted-foreground shadow-sm">
        Aucune offre disponible.
      </div>
    );
  }

  return (
    <>
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            <h2 className="text-3xl font-semibold tracking-tight text-mono">
              Offres disponibles
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-secondary-foreground">
            Choisissez l’offre la plus adaptée à votre entreprise et procédez au paiement en toute simplicité.
          </p>
        </div>

        {/* <Button
          variant="outline"
          onClick={handleViewBilling}
          className="h-11 rounded-xl px-5 shadow-sm"
        >
          <ReceiptText className="size-4" />
          Historique de facturation
        </Button> */}
      </div>

      <div className="overflow-x-auto rounded-3xl border border-border/60 bg-card shadow-sm">
        <Table className="min-w-[1180px] table-fixed border-separate border-spacing-0">
          <TableBody>
            <TableRow className="[&:has(td)]:hover:bg-transparent">
              <TableCell className="w-[270px] border-b border-r bg-muted/20 p-6 align-top ltr:rounded-tl-3xl rtl:rounded-tr-3xl">
                <div className="space-y-2">
                  <div className="text-sm font-semibold text-mono">
                    Comparatif des offres
                  </div>
                  <div className="text-sm leading-6 text-secondary-foreground">
                    Comparez les tarifs, les cycles de facturation et la durée de chaque offre avant de choisir.
                  </div>
                </div>
              </TableCell>

              {plans.map((plan, index) => (
                <TableCell
                  key={plan.id}
                  className={`border-b border-r bg-card p-7 align-top ${
                    index === plans.length - 1
                      ? 'ltr:rounded-tr-3xl rtl:rounded-tl-3xl'
                      : ''
                  }`}
                >
                  <div className="flex h-full flex-col">
                    <div className="mb-5 flex items-start justify-between">
                      {getIntervalBadge(plan.interval)}
                    </div>

                    <h3 className="mb-4 text-[22px] font-semibold leading-snug text-mono">
                      {plan.nom}
                    </h3>

                    <p className="mb-6 min-h-[72px] text-[15px] leading-7 text-foreground">
                      {plan.description || 'Aucune description'}
                    </p>

                    <div className="mb-6 flex items-end gap-2">
                      <span className="text-[34px] font-semibold leading-none text-mono">
                        {plan.prix}
                      </span>
                      <span className="pb-1 text-sm text-secondary-foreground">
                        € / {formatInterval(plan.interval)}
                      </span>
                    </div>

                    <Button
                      className="mt-auto h-11 w-full rounded-xl"
                      onClick={() => handleSubscribe(plan.id)}
                      disabled={subscribingId === plan.id}
                    >
                      <CreditCard className="size-4" />
                      {subscribingId === plan.id
                        ? 'Redirection...'
                        : 'Choisir cette offre'}
                    </Button>
                  </div>
                </TableCell>
              ))}
            </TableRow>

            {comparisonRows.map((row, rowIndex) => (
              <TableRow
                key={rowIndex}
                className="[&:has(td)]:hover:bg-transparent"
              >
                <TableCell
                  className={`border-r border-b bg-muted/20 p-5 text-[15px] font-semibold text-mono ${
                    rowIndex === comparisonRows.length - 1
                      ? 'ltr:rounded-bl-3xl rtl:rounded-br-3xl'
                      : ''
                  }`}
                >
                  {row.label}
                </TableCell>

                {plans.map((plan, index) => (
                  <TableCell
                    key={`${plan.id}-${rowIndex}`}
                    className={`border-r border-b bg-background p-5 text-[15px] leading-7 text-foreground ${
                      rowIndex === comparisonRows.length - 1 &&
                      index === plans.length - 1
                        ? 'ltr:rounded-br-3xl rtl:rounded-bl-3xl'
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

export default PlansEntreprise;