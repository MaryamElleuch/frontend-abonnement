import { useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { getEntrepriseInvoices } from '@/services/entrepriseService';

const LatestPayment = ({ entreprise }) => {
  const [factures, setFactures] = useState([]);
  const [loading, setLoading] = useState(true);

  const owner = entreprise?.utilisateurs?.[0];
  const abonnement = entreprise?.abonnement;
  const isSuspended =
  entreprise?.statut === 'SUSPENDUE' || entreprise?.statut === 'SUSPENDU';

  useEffect(() => {
    const fetchFactures = async () => {
      try {
        setLoading(true);

        if (!entreprise?.id) {
          setFactures([]);
          return;
        }

        const data = await getEntrepriseInvoices(entreprise.id);
        setFactures(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Erreur chargement des factures :', error);
        setFactures([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFactures();
  }, [entreprise?.id]);

  const derniereFacturePayee = useMemo(() => {
    return [...factures]
      .filter((facture) => (facture.status || '').toLowerCase() === 'paid')
      .sort((a, b) => (b.created || 0) - (a.created || 0))[0] || null;
  }, [factures]);

  const dateDernierPaiement = derniereFacturePayee?.created
    ? new Date(derniereFacturePayee.created * 1000).toLocaleDateString('fr-FR')
    : '-';

  const montantDernierPaiement =
    derniereFacturePayee?.amountPaid != null
      ? `${(derniereFacturePayee.amountPaid / 100).toFixed(2)} ${
          derniereFacturePayee.currency || 'EUR'
        }`
      : abonnement?.prix
      ? `${abonnement.prix} EUR`
      : '-';

//   const tables = [
//     {
//       status: 'Type d’abonnement',
//       info: abonnement?.nom || 'Aucun abonnement',
//     },
//     {
//       status: 'Date de paiement',
//       info: loading ? 'Chargement...' : dateDernierPaiement,
//     },
//     {
//   status: 'Type d’abonnement',
//   info: isSuspended ? 'Abonnement suspendu' : abonnement?.nom || 'Aucun abonnement',
// },
//     {
//       status: 'Propriétaire',
//       info: owner?.nomComplet || owner?.email || 'Non défini',
//     },
//     {
//       status: 'Montant total',
//       info: loading ? 'Chargement...' : montantDernierPaiement,
//     },
//     {
//   status: 'Montant total',
//   info: isSuspended ? 'Paiement stoppé' : loading ? 'Chargement...' : montantDernierPaiement,
// },
//   ];
const tables = [
  {
    status: 'Type d’abonnement',
    info: isSuspended
      ? 'Abonnement suspendu'
      : abonnement?.nom || 'Aucun abonnement',
  },
  {
    status: 'Date de paiement',
    info: loading ? 'Chargement...' : dateDernierPaiement,
  },
  {
    status: 'Propriétaire',
    info: owner?.nomComplet || owner?.email || 'Non défini',
  },
  {
    status: 'Montant total',
    info: isSuspended
      ? 'Paiement stoppé'
      : loading
      ? 'Chargement...'
      : montantDernierPaiement,
  },
];
  return (
    <Card className="grow">
      <CardHeader>
        <CardTitle>Dernier paiement</CardTitle>
      </CardHeader>

      <CardContent className="pt-4 pb-3 p-0">
        <Table>
          <TableBody>
            {tables.map((table, index) => (
              <TableRow key={index} className="border-0">
                <TableCell className="text-sm text-secondary-foreground min-w-36 pb-5 pe-6 py-2">
                  {table.status}
                </TableCell>
                <TableCell className="text-sm text-foreground py-2">
                  {table.info}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};

export { LatestPayment };