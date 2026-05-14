// import { useEffect, useMemo, useState } from 'react';
// import { HexagonBadge } from '@/partials/common/hexagon-badge';
// import { CalendarDays, Check } from 'lucide-react';
// import { Link } from 'react-router';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { getEntrepriseInvoices } from '@/services/entrepriseService';

// const NextPayment = ({ entreprise }) => {
//   const [factures, setFactures] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchFactures = async () => {
//       try {
//         setLoading(true);

//         if (!entreprise?.id) {
//           setFactures([]);
//           return;
//         }

//         const data = await getEntrepriseInvoices(entreprise.id);
//         setFactures(Array.isArray(data) ? data : []);
//       } catch (error) {
//         console.error('Erreur chargement des factures :', error);
//         setFactures([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchFactures();
//   }, [entreprise?.id]);

//   const derniereFacturePayee = useMemo(() => {
//     return [...factures]
//       .filter((facture) => (facture.status || '').toLowerCase() === 'paid')
//       .sort((a, b) => (b.created || 0) - (a.created || 0))[0] || null;
//   }, [factures]);

//   const prochaineDate = useMemo(() => {
//     if (entreprise?.abonnementExpireLe) {
//       return new Date(entreprise.abonnementExpireLe);
//     }

//     if (derniereFacturePayee?.created) {
//       const d = new Date(derniereFacturePayee.created * 1000);
//       d.setDate(d.getDate() + 1);
//       return d;
//     }

//     return null;
//   }, [entreprise?.abonnementExpireLe, derniereFacturePayee]);

//   return (
//     <Card className="grow">
//       <CardHeader>
//         <CardTitle>Prochain paiement</CardTitle>
//       </CardHeader>

//       <CardContent className="lg:7.5">
//         <div className="flex flex-col gap-5">
//           <div className="flex items-center justify-between flex-wrap border border-border rounded-xl gap-2 px-4 py-4 bg-secondary-clarity">
//             <div className="flex items-center gap-3.5">
//               <HexagonBadge
//                 stroke="stroke-orange-200 dark:stroke-orange-950"
//                 fill="fill-orange-50 dark:fill-orange-950/30"
//                 size="size-[50px]"
//                 badge={<CalendarDays className="text-xl text-orange-400" />}
//               />

//               <div className="flex flex-col">
//                 <Link
//                   to="#"
//                   className="text-sm font-medium hover:text-primary text-mono"
//                 >
//                   {loading
//                     ? 'Chargement...'
//                     : prochaineDate
//                     ? `Le ${prochaineDate.toLocaleDateString('fr-FR')}`
//                     : 'Date indisponible'}
//                 </Link>

//                 <p className="text-sm text-secondary-foreground">
//                   Date d’échéance
//                 </p>
//               </div>
//             </div>

//             <Button
//               variant="outline"
//               shape="circle"
//               mode="icon"
//               className="bg-green-200 dark:border-green-950 dark:bg-green-950/30"
//             >
//               <Check className="text-green-600" />
//             </Button>
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export { NextPayment }; 
import { useEffect, useMemo, useState } from 'react';
import { HexagonBadge } from '@/partials/common/hexagon-badge';
import { CalendarDays, Check } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getEntrepriseInvoices } from '@/services/entrepriseService';

const NextPayment = ({ entreprise }) => {
  const [factures, setFactures] = useState([]);
  const [loading, setLoading] = useState(true);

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
    return (
      [...factures]
        .filter((facture) => (facture.status || '').toLowerCase() === 'paid')
        .sort((a, b) => (b.created || 0) - (a.created || 0))[0] || null
    );
  }, [factures]);

  const prochaineDate = useMemo(() => {
    if (isSuspended) {
      return null;
    }

    if (entreprise?.abonnementExpireLe) {
      return new Date(entreprise.abonnementExpireLe);
    }

    if (derniereFacturePayee?.created) {
      const d = new Date(derniereFacturePayee.created * 1000);
      d.setDate(d.getDate() + 1);
      return d;
    }

    return null;
  }, [isSuspended, entreprise?.abonnementExpireLe, derniereFacturePayee]);

  return (
    <Card className="grow">
      <CardHeader>
        <CardTitle>Prochain paiement</CardTitle>
      </CardHeader>

      <CardContent className="lg:7.5">
        <div className="flex flex-col gap-5">
          <div className="flex items-center justify-between flex-wrap border border-border rounded-xl gap-2 px-4 py-4 bg-secondary-clarity">
            <div className="flex items-center gap-3.5">
              <HexagonBadge
                stroke="stroke-orange-200 dark:stroke-orange-950"
                fill="fill-orange-50 dark:fill-orange-950/30"
                size="size-[50px]"
                badge={<CalendarDays className="text-xl text-orange-400" />}
              />

              <div className="flex flex-col">
                <Link
                  to="#"
                  className="text-sm font-medium hover:text-primary text-mono"
                >
                  {isSuspended
                    ? 'Paiement stoppé'
                    : loading
                    ? 'Chargement...'
                    : prochaineDate
                    ? `Le ${prochaineDate.toLocaleDateString('fr-FR')}`
                    : 'Date indisponible'}
                </Link>

                <p className="text-sm text-secondary-foreground">
                  {isSuspended ? 'Entreprise suspendue' : 'Date d’échéance'}
                </p>
              </div>
            </div>

            <Button
              variant="outline"
              shape="circle"
              mode="icon"
              className="bg-green-200 dark:border-green-950 dark:bg-green-950/30"
            >
              <Check className="text-green-600" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export { NextPayment };