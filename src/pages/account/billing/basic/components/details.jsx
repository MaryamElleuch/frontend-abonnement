// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// const Details = ({ entreprise, loading }) => {
//   if (loading) {
//     return (
//       <Card className="rounded-2xl shadow-sm">
//         <CardHeader>
//           <CardTitle>Détails de facturation</CardTitle>
//         </CardHeader>
//         <CardContent className="pt-2 pb-6">
//           <div className="text-sm text-muted-foreground">
//             Chargement des détails...
//           </div>
//         </CardContent>
//       </Card>
//     );
//   }

//   const entrepriseNom =
//     entreprise?.nom ||
//     entreprise?.name ||
//     localStorage.getItem('entrepriseNom') ||
//     localStorage.getItem('currentEntrepriseNom') ||
//     'Mon Entreprise';

//   const hasSubscription = !!entreprise?.abonnementId;
//   const hasStripeCustomer = !!entreprise?.stripeCustomerId;

//   const rows = [
//     {
//       label: "Nom de l'entreprise",
//       value: entrepriseNom,
//       valueClassName: 'font-medium text-foreground',
//     },
//     {
//       label: 'Entreprise ID',
//       value: entreprise?.id || '-',
//       valueClassName: 'font-mono text-xs sm:text-sm break-all text-foreground',
//     },
//     {
//       label: 'Statut abonnement',
//       value: hasSubscription ? (
//         <Badge variant="success" appearance="light">Actif</Badge>
//       ) : (
//         <Badge variant="secondary" appearance="light">Aucun abonnement</Badge>
//       ),
//     },
//     // {
//     //   label: 'Stripe Customer',
//     //   value: hasStripeCustomer ? (
//     //     <Badge variant="success" appearance="light">Configuré</Badge>
//     //   ) : (
//     //     <Badge variant="warning" appearance="light">Non configuré</Badge>
//     //   ),
//     // },
//   ];

//   return (
//     <Card className="rounded-2xl shadow-sm border">
//       <CardHeader className="border-b pb-4">
//         <CardTitle className="text-xl">Détails de facturation</CardTitle>
//       </CardHeader>

//       <CardContent className="pt-4 pb-6">
//         <div className="divide-y divide-border rounded-xl border bg-background">
//           {rows.map((row, index) => (
//             <div
//               key={index}
//               className="flex flex-col gap-2 px-4 py-4 md:flex-row md:items-center md:justify-between"
//             >
//               <span className="text-sm text-muted-foreground md:w-1/3">
//                 {row.label}
//               </span>

//               <div className={`text-sm md:w-2/3 ${row.valueClassName || 'text-foreground'}`}>
//                 {row.value}
//               </div>
//             </div>
//           ))}
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export { Details };
import { Building2, Hash, ShieldCheck } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Details = ({ entreprise, loading }) => {
  if (loading) {
    return (
      <Card className="rounded-3xl border bg-white shadow-sm">
        <CardHeader>
          <CardTitle>Détails de facturation</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Chargement des détails...
        </CardContent>
      </Card>
    );
  }

  const entrepriseNom =
    entreprise?.nom ||
    entreprise?.name ||
    localStorage.getItem('entrepriseNom') ||
    localStorage.getItem('currentEntrepriseNom') ||
    'Mon Entreprise';

  const hasSubscription = !!entreprise?.abonnementId || !!entreprise?.abonnement;

  const rows = [
    {
      icon: Building2,
      label: "Nom de l'entreprise",
      value: entrepriseNom,
    },
    {
      icon: Hash,
      label: 'Entreprise ID',
      value: entreprise?.id || '-',
      mono: true,
    },
    {
      icon: ShieldCheck,
      label: 'Statut abonnement',
      value: hasSubscription ? (
        <Badge variant="success" appearance="light" className="rounded-full">
          Actif
        </Badge>
      ) : (
        <Badge variant="secondary" appearance="light" className="rounded-full">
          Aucun abonnement
        </Badge>
      ),
    },
  ];

  return (
    <Card className="overflow-hidden rounded-3xl border bg-white shadow-sm">
      <CardHeader className="border-b bg-slate-50/70 px-6 py-5">
        <CardTitle className="text-xl font-bold tracking-tight text-slate-900">
          Détails de facturation
        </CardTitle>
      </CardHeader>

      <CardContent className="p-6">
        <div className="grid gap-4">
          {rows.map((row, index) => {
            const Icon = row.icon;

            return (
              <div
                key={index}
                className="flex flex-col gap-3 rounded-2xl border bg-white p-4 transition hover:bg-slate-50 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                    <Icon className="h-5 w-5 text-slate-500" />
                  </div>

                  <span className="text-sm font-medium text-slate-500">
                    {row.label}
                  </span>
                </div>

                <div
                  className={
                    row.mono
                      ? 'max-w-full break-all font-mono text-sm font-semibold text-slate-900 md:text-right'
                      : 'text-sm font-semibold text-slate-900 md:text-right'
                  }
                >
                  {row.value}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export { Details };