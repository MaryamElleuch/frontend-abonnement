// import { FileText } from 'lucide-react';
// import { Card, CardContent } from '@/components/ui/card';

// const Plan = ({ entreprise, loading }) => {
//   if (loading) {
//     return (
//       <Card className="rounded-2xl shadow-sm border">
//         <CardContent className="p-6">
//           <div className="text-sm text-muted-foreground">
//             Chargement des informations d’abonnement...
//           </div>
//         </CardContent>
//       </Card>
//     );
//   }

//   const abonnementNom =
//     entreprise?.abonnement?.nom ||
//     entreprise?.subscription?.name ||
//     entreprise?.plan?.nom ||
//     'Aucun abonnement';

//   const entrepriseNom =
//     entreprise?.nom ||
//     entreprise?.name ||
//     'Mon Entreprise';

//   return (
//     <Card className="rounded-2xl shadow-sm border overflow-hidden">
//       <CardContent className="p-0">
//         <div className="flex items-center gap-4 p-6">
//           <div className="flex items-start gap-4">
            
//             <div className="flex h-14 w-14 items-center justify-center rounded-2xl border bg-blue-50">
//               <FileText className="h-7 w-7 text-blue-500" />
//             </div>

//             <div className="space-y-1">
//               <h3 className="text-2xl font-semibold text-foreground">
//                 {abonnementNom}
//               </h3>

//               <p className="text-lg text-muted-foreground">
//                 {entrepriseNom}
//               </p>
//             </div>

//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export { Plan };
import { FileText, CheckCircle2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Plan = ({ entreprise, loading }) => {
  if (loading) {
    return (
      <Card className="rounded-3xl border bg-white shadow-sm">
        <CardContent className="p-6 text-sm text-muted-foreground">
          Chargement des informations d’abonnement...
        </CardContent>
      </Card>
    );
  }

  const abonnementNom =
    entreprise?.abonnement?.nom ||
    entreprise?.subscription?.name ||
    entreprise?.plan?.nom ||
    'Aucun abonnement';

  const entrepriseNom = entreprise?.nom || entreprise?.name || 'Mon Entreprise';
  const hasSubscription = !!entreprise?.abonnementId || !!entreprise?.abonnement;

  return (
    <Card className="overflow-hidden rounded-3xl border bg-gradient-to-br from-slate-50 to-white shadow-sm">
      <CardContent className="p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-900 shadow-sm">
              <FileText className="h-8 w-8 text-white" />
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2">
                <h3 className="text-2xl font-bold tracking-tight text-slate-900">
                  {abonnementNom}
                </h3>

                {hasSubscription && (
                  <Badge variant="success" appearance="light" className="rounded-full">
                    Actif
                  </Badge>
                )}
              </div>

              <p className="text-sm font-medium text-slate-500">
                {entrepriseNom}
              </p>
            </div>
          </div>

          {hasSubscription && (
            <div className="flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Abonnement actif
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export { Plan };