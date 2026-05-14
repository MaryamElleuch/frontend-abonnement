// import { Fragment } from 'react';
// import { Engage } from '@/partials/common/engage';
// import { Faq } from '@/partials/common/faq';
// import { HighlightedPosts } from '@/partials/common/highlighted-posts';
// import { BellDot, BellRing, MessageSquareText } from 'lucide-react';
// import { toAbsoluteUrl } from '@/lib/helpers';
// import { Channels, DoNotDistrub, OtherNotifications } from './components';

// export function AccountNotificationsContent() {
//   const posts = [
//     {
//       icon: BellRing,
//       title: 'Streamlined Alerts Setup: Custom Notification Preferences',
//       summary:
//         'Tailor your alert preferences with our streamlined setup. Stay informed with notifications that matter to you most.',
//       path: '#',
//     },
//     {
//       icon: MessageSquareText,
//       title: 'Effective Communication: Instant Notification Tools',
//       summary:
//         'Ensure timely communication with our instant notification tools. Customize alerts to stay ahead in real-time collaboration.',
//       path: '#',
//     },
//     {
//       icon: BellDot,
//       title: 'Personalized Updates: Smart Alert System',
//       summary:
//         'Control how you receive updates with our smart alert system. Personalize notifications for a more efficient workflow.',
//       path: '#',
//     },
//   ];

//   return (
//     <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 lg:gap-7.5">
//       <div className="col-span-2">
//         <div className="flex flex-col gap-5 lg:gap-7.5">
//           <Channels />
//           <OtherNotifications />
//           <Faq />
//           <Engage
//             title="Contact Support"
//             description="Need assistance? Contact our support team for prompt, personalized help your queries & concerns."
//             image={
//               <Fragment>
//                 <img
//                   src={toAbsoluteUrl('/media/illustrations/31.svg')}
//                   className="dark:hidden max-h-[150px]"
//                   alt="image"
//                 />

//                 <img
//                   src={toAbsoluteUrl('/media/illustrations/31-dark.svg')}
//                   className="light:hidden max-h-[150px]"
//                   alt="image"
//                 />
//               </Fragment>
//             }
//             more={{
//               title: 'Contact Support',
//               url: '',
//             }}
//           />
//         </div>
//       </div>
//       <div className="col-span-1">
//         <div className="flex flex-col gap-5 lg:gap-7.5">
//           <DoNotDistrub />
//           <HighlightedPosts posts={posts} />
//         </div>
//       </div>
//     </div>
//   );
// }
// src/pages/account/notifications/index.jsx (ou AccountNotificationsContent.jsx)
// src/pages/account/notifications/account-basic-content.jsx
import { useEffect, useState } from 'react';
import { getUserRole, isAuthenticated } from '@/auth/lib/helpers';
import { Channels } from "./components/channels";
import { ChannelsEntreprise } from "./components/ChannelsEntreprise";
import { Card } from "@/components/ui/card";

export function AccountNotificationsContent() {
  const [role, setRole] = useState(null);
  const [isAuth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const authStatus = isAuthenticated();
    const userRole = getUserRole();
    
    console.log('AccountNotificationsContent - auth status:', { authStatus, userRole });
    
    setIsAuth(authStatus);
    setRole(userRole);
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <Card className="rounded-2xl shadow-sm border p-6">
        <p className="text-center text-muted-foreground">Chargement...</p>
      </Card>
    );
  }

  if (!isAuth) {
    return (
      <Card className="rounded-2xl shadow-sm border p-6">
        <p className="text-center text-muted-foreground">
          Veuillez vous connecter pour accéder à vos informations.
        </p>
      </Card>
    );
  }

  const normalizedRole = role?.toUpperCase()?.replace('ROLE_', '');
  
  console.log('AccountNotificationsContent - role affiché:', normalizedRole);
  console.log('AccountNotificationsContent - comparaison:', {
    isAdmin: normalizedRole === 'ADMINSTRATEUR',
    isProprietaire: normalizedRole === 'PROPRIETAIRE',
    isClient: normalizedRole === 'CLIENT'
  });

  return (
    <div className="grid grid-cols-1 gap-5 lg:gap-7.5">
      {/* Ajout d'un texte de débogage */}
      {/* <div className="bg-yellow-100 p-2 text-center text-sm">
        DEBUG: Rôle détecté = {normalizedRole}
      </div> */}
      
      {/* {normalizedRole === 'ADMINSTRATEUR' && (
        <div>
          <div className="bg-green-100 p-2 mb-2 text-center text-sm">
            Affichage du composant ChannelsAdmin
          </div>
          <ChannelsAdmin />
        </div>
      )} */}
      
      {normalizedRole === 'PROPRIETAIRE' && <ChannelsEntreprise />}
      {normalizedRole === 'CLIENT' && <Channels />}

      {!normalizedRole && (
        <Card className="rounded-2xl shadow-sm border p-6">
          <p className="text-center text-muted-foreground">
            Aucun rôle valide détecté. Valeur reçue: {role}
          </p>
        </Card>
      )}
    </div>
  );
}