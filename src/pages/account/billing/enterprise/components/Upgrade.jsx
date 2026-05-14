// import { Fragment } from 'react';
// import { HexagonBadge } from '@/partials/common/hexagon-badge';
// import { ScrollText } from 'lucide-react';
// import { Link } from 'react-router';
// import { toAbsoluteUrl } from '@/lib/helpers';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Card } from '@/components/ui/card';

// const Upgrade = ({ entreprise, onViewContrat, openingContract }) => {
//   const abonnement = entreprise?.abonnement;
//   const signature = entreprise?.contrat?.signatures?.[0]?.signatureImage;
//   const signedAt = entreprise?.contrat?.signatures?.[0]?.signedAt;

//   return (
//     <Fragment>
//       <style>
//         {`
//           .upgrade-bg {
//             background-image: url('${toAbsoluteUrl('/media/images/2600x1200/bg-14.png')}');
//           }
//           .dark .upgrade-bg {
//             background-image: url('${toAbsoluteUrl('/media/images/2600x1200/bg-14-dark.png')}');
//           }
//         `}
//       </style>

//       <Card className="rounded-xl">
//         <div className="flex flex-col gap-5 p-5 rtl:bg-[center_left_-8rem] bg-[center_right_-8rem] bg-no-repeat bg-[length:700px] upgrade-bg">
//           <div className="flex items-center justify-between grow gap-5">
//             <div className="flex items-center gap-4">
//               <HexagonBadge
//                 stroke="stroke-blue-200 dark:stroke-blue-950"
//                 fill="fill-blue-50 dark:fill-blue-950/30"
//                 size="size-[50px]"
//                 badge={<ScrollText className="text-xl text-blue-400" />}
//               />

//               <div className="flex flex-col gap-2">
//                 <div className="flex items-center gap-2.5 flex-wrap">
//                   <Link
//                     to="#"
//                     className="text-base font-medium text-mono hover:text-primary-active"
//                   >
//                     {abonnement?.nom || entreprise?.nom || 'Entreprise'}
//                   </Link>

//                   <Badge variant="success" appearance="light">
//                     {entreprise?.statut || 'ACTIVE'}
//                   </Badge>
//                 </div>

//                 <div className="text-sm text-secondary-foreground">
//                   {entreprise?.nom || '-'} {entreprise?.slug ? `(${entreprise.slug})` : ''}
//                 </div>
//               </div>
//             </div>

//             <div className="flex items-center gap-2 shrink-0">
//               <Button variant="outline" onClick={onViewContrat} disabled={openingContract}>
//                 {openingContract ? 'Ouverture...' : 'Voir contrat'}
//               </Button>

//               {/* <Button variant="mono" onClick={onViewContrat} disabled={openingContract}>
//                 {openingContract ? 'Ouverture...' : 'Upgrade Now'}
//               </Button> */}
//             </div>
//           </div>

//           {signature && (
//             <div className="border rounded-lg bg-white/80 dark:bg-gray-900/60 p-4">
//               <p className="text-sm font-medium mb-2">Signature</p>

//               <img
//                 src={signature}
//                 alt="Signature"
//                 className="h-20 object-contain bg-white rounded border p-2"
//               />

//               {signedAt && (
//                 <p className="text-xs text-secondary-foreground mt-2">
//                   Signé le {new Date(signedAt).toLocaleString()}
//                 </p>
//               )}
//             </div>
//           )}
//         </div>
//       </Card>
//     </Fragment>
//   );
// };

// export { Upgrade };
import { Fragment } from 'react';
import { HexagonBadge } from '@/partials/common/hexagon-badge';
import { ScrollText } from 'lucide-react';
import { Link } from 'react-router';
import { toAbsoluteUrl } from '@/lib/helpers';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Upgrade = ({ entreprise, onViewContrat, openingContract }) => {
  const abonnement = entreprise?.abonnement;
  const signature = entreprise?.contrat?.signatures?.[0]?.signatureImage;
  const signedAt = entreprise?.contrat?.signatures?.[0]?.signedAt;

  const getStatutVariant = (statut) => {
    if (statut === 'SUSPENDUE' || statut === 'SUSPENDU') {
      return 'destructive';
    }

    if (statut === 'ACTIVE' || statut === 'ACTIF') {
      return 'success';
    }

    return 'secondary';
  };

  return (
    <Fragment>
      <style>
        {`
          .upgrade-bg {
            background-image: url('${toAbsoluteUrl('/media/images/2600x1200/bg-14.png')}');
          }
          .dark .upgrade-bg {
            background-image: url('${toAbsoluteUrl('/media/images/2600x1200/bg-14-dark.png')}');
          }
        `}
      </style>

      <Card className="rounded-xl">
        <div className="flex flex-col gap-5 p-5 rtl:bg-[center_left_-8rem] bg-[center_right_-8rem] bg-no-repeat bg-[length:700px] upgrade-bg">
          <div className="flex items-center justify-between grow gap-5">
            <div className="flex items-center gap-4">
              <HexagonBadge
                stroke="stroke-blue-200 dark:stroke-blue-950"
                fill="fill-blue-50 dark:fill-blue-950/30"
                size="size-[50px]"
                badge={<ScrollText className="text-xl text-blue-400" />}
              />

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <Link
                    to="#"
                    className="text-base font-medium text-mono hover:text-primary-active"
                  >
                    {abonnement?.nom || entreprise?.nom || 'Entreprise'}
                  </Link>

                  <Badge
                    variant={getStatutVariant(entreprise?.statut)}
                    appearance="light"
                  >
                    {entreprise?.statut || 'ACTIVE'}
                  </Badge>
                </div>

                <div className="text-sm text-secondary-foreground">
                  {entreprise?.nom || '-'}{' '}
                  {entreprise?.slug ? `(${entreprise.slug})` : ''}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                variant="outline"
                onClick={onViewContrat}
                disabled={openingContract}
              >
                {openingContract ? 'Ouverture...' : 'Voir contrat'}
              </Button>
            </div>
          </div>

          {signature && (
            <div className="border rounded-lg bg-white/80 dark:bg-gray-900/60 p-4">
              <p className="text-sm font-medium mb-2">Signature</p>

              <img
                src={signature}
                alt="Signature"
                className="h-20 object-contain bg-white rounded border p-2"
              />

              {signedAt && (
                <p className="text-xs text-secondary-foreground mt-2">
                  Signé le {new Date(signedAt).toLocaleString()}
                </p>
              )}
            </div>
          )}
        </div>
      </Card>
    </Fragment>
  );
};

export { Upgrade };