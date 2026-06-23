

import {
  AlertCircle,
  Award,
  Badge,
  Bell,
  Bitcoin,
  Bolt,
  Book,
  Briefcase,
  Building,
  CalendarCheck,
  Captions,
  CheckCircle,
  Code,
  Codepen,
  Coffee,
  File as DocumentIcon,
  Euro,
  Eye,
  File,
  FileQuestion,
  FileText,
  Flag,
  Ghost,
  Gift,
  Grid,
  Heart,
  HelpCircle,
  Kanban,
  Key,
  Layout,
  LayoutGrid,
  LifeBuoy,
  MessageSquare,
  Monitor,
  Network,
  Users as PeopleIcon,
  Plug,
  ScrollText,
  Settings,
  Share2,
  Shield,
  ShieldOff,
  ShieldUser,
  ShoppingCart,
  SquareMousePointer,
  Star,
  Theater,
  ThumbsUp,
  TrendingUp,
  UserCheck,
  UserCircle,
  Users,
  Briefcase as WorkIcon,
  Zap,
} from 'lucide-react';

// export const MENU_SIDEBAR = [
//   {
//     title: 'Dashboards',
//     icon: LayoutGrid,
//     children: [
//       { title: 'Light Sidebar', path: '/' },
//       { title: 'Dark Sidebar', path: '/dark-sidebar' },
//     ],
//   },
//   { heading: 'User' },
//   {
//     title: 'Public Profile',
//     icon: UserCircle,
//     children: [
//       {
//         title: 'Profiles',
//         children: [
//           { title: 'Default', path: '/public-profile/profiles/default' },
//           { title: 'Creator', path: '/public-profile/profiles/creator' },
//           { title: 'Company', path: '/public-profile/profiles/company' },
//           { title: 'NFT', path: '/public-profile/profiles/nft' },
//           { title: 'Blogger', path: '/public-profile/profiles/blogger' },
//           { title: 'CRM', path: '/public-profile/profiles/crm' },
//           {
//             title: 'More',
//             collapse: true,
//             collapseTitle: 'Show less',
//             expandTitle: 'Show 4 more',
//             children: [
//               { title: 'Gamer', path: '/public-profile/profiles/gamer' },
//               { title: 'Feeds', path: '/public-profile/profiles/feeds' },
//               { title: 'Plain', path: '/public-profile/profiles/plain' },
//               { title: 'Modal', path: '/public-profile/profiles/modal' },
//             ],
//           },
//         ],
//       },
//       {
//         title: 'Projects',
//         children: [
//           { title: '3 Columns', path: '/public-profile/projects/3-columns' },
//           { title: '2 Columns', path: '/public-profile/projects/2-columns' },
//         ],
//       },
//       { title: 'Works', path: '/public-profile/works' },
//       { title: 'Teams', path: '/public-profile/teams' },
//       { title: 'Network', path: '/public-profile/network' },
//       { title: 'Activity', path: '/public-profile/activity' },
//       {
//         title: 'More',
//         collapse: true,
//         collapseTitle: 'Show less',
//         expandTitle: 'Show 3 more',
//         children: [
//           { title: 'Campaigns - Card', path: '/public-profile/campaigns/card' },
//           { title: 'Campaigns - List', path: '/public-profile/campaigns/list' },
//           { title: 'Empty', path: '/public-profile/empty' },
//         ],
//       },
//     ],
//   },
//   {
//     title: 'My Account',
//     icon: Settings,
//     children: [
//       {
//         title: 'Account',
//         children: [
//           { title: 'Get Started', path: '/account/home/get-started' },
//           { title: 'User Profile', path: '/account/home/user-profile' },
//           { title: 'Company Profile', path: '/account/home/company-profile' },
//           {
//             title: 'Settings - With Sidebar',
//             path: '/account/home/settings-sidebar',
//           },
//           {
//             title: 'Settings - Enterprise',
//             path: '/account/home/settings-enterprise',
//           },
//           { title: 'Settings - Plain', path: '/account/home/settings-plain' },
//           { title: 'Settings - Modal', path: '/account/home/settings-modal' },
//         ],
//       },
//       {
//         title: 'Billing',
//         children: [
//           { title: 'Billing - Basic', path: '/account/billing/basic' },
//           {
//             title: 'Billing - Enterprise',
//             path: '/account/billing/enterprise',
//           },
//           { title: 'Plans', path: '/account/billing/plans' ,  roles: ['ADMINISTRATEUR', 'PROPRIETAIRE' , 'CLIENT']  },
//               {
//       title: 'Gestion des abonnements',
//       path: '/account/billing/gestion-abonnements',
//       roles: ['PROPRIETAIRE'],
//     },
//     //    {
//     //   title: 'Plans',
//     //   path: '/account/billing/plans',
//     //   roles: ['PROPRIETAIRE'],
//     // },
//           { title: 'Billing History', path: '/account/billing/history' },
//         ],
//       },
//       {
//         title: 'Security',
//         children: [
//           { title: 'Get Started', path: '/account/security/get-started' },
//           { title: 'Security Overview', path: '/account/security/overview' },
//           {
//             title: 'Allowed IP Addresses',
//             path: '/account/security/allowed-ip-addresses',
//           },
//           {
//             title: 'Privacy Settings',
//             path: '/account/security/privacy-settings',
//           },
//           {
//             title: 'Device Management',
//             path: '/account/security/device-management',
//           },
//           {
//             title: 'Backup & Recovery',
//             path: '/account/security/backup-and-recovery',
//           },
//           {
//             title: 'Current Sessions',
//             path: '/account/security/current-sessions',
//           },
//           { title: 'Security Log', path: '/account/security/security-log' },
//         ],
//       },
//       {
//         title: 'Members & Roles',
//         children: [
//           { title: 'Teams Starter', path: '/account/members/team-starter' },
//           { title: 'Teams', path: '/account/members/teams' },
//           { title: 'Team Info', path: '/account/members/team-info' },
//           {
//             title: 'Members Starter',
//             path: '/account/members/members-starter',
//           },
//           { title: 'Team Members', path: '/account/members/team-members' },
//           { title: 'Import Members', path: '/account/members/import-members' },
//           { title: 'Roles', path: '/account/members/roles' },
//           {
//             title: 'Permissions - Toggler',
//             path: '/account/members/permissions-toggle',
//           },
//           {
//             title: 'Permissions - Check',
//             path: '/account/members/permissions-check',
//           },
//         ],
//       },
//       { title: 'Integrations', path: '/account/integrations' },
//       { title: 'Notifications', path: '/account/notifications' },
//       { title: 'API Keys', path: '/account/api-keys' },
//       {
//         title: 'More',
//         collapse: true,
//         collapseTitle: 'Show less',
//         expandTitle: 'Show 3 more',
//         children: [
//           { title: 'Appearance', path: '/account/appearance' },
//           { title: 'Invite a Friend', path: '/account/invite-a-friend' },
//           { title: 'Activity', path: '/account/activity' },
//         ],
//       },
//     ],
//   },
//   {
//     title: 'Network',
//     icon: Users,
//     children: [
//       { title: 'Get Started', path: '/network/get-started' },
//       {
//         title: 'User Cards',
//         children: [
//           { title: 'Mini Cards', path: '/network/user-cards/mini-cards' },
//           { title: 'Team Crew', path: '/network/user-cards/team-crew' },
//           { title: 'Author', path: '/network/user-cards/author' },
//           { title: 'NFT', path: '/network/user-cards/nft' },
//           { title: 'Social', path: '/network/user-cards/social' },
//         ],
//       },
//       {
//         title: 'User Table',
//         children: [
//           { title: 'Team Crew', path: '/network/user-table/team-crew' },
//           { title: 'App Roster', path: '/network/user-table/app-roster' },
//           {
//             title: 'Market Authors',
//             path: '/network/user-table/market-authors',
//           },
//           { title: 'SaaS Users', path: '/network/user-table/saas-users' },
//           { title: 'Store Clients', path: '/network/user-table/store-clients' },
//           { title: 'Visitors', path: '/network/user-table/visitors' },
//         ],
//       },
//       { title: 'Cooperations', path: '/network/cooperations', disabled: true },
//       { title: 'Leads', path: '/network/leads', disabled: true },
//       { title: 'Donators', path: '/network/donators', disabled: true },
//     ],
//   },
//   {
//     title: 'Authentication',
//     icon: ShieldUser,
//     children: [
//       {
//         title: 'Classic',
//         children: [
//           { title: 'Sign In', path: '/auth/classic/signin' },
//           { title: 'Sign Up', path: '/auth/classic/signup' },
//           { title: '2FA', path: '/auth/classic/2fa' },
//           { title: 'Check Email', path: '/auth/classic/check-email' },
//           {
//             title: 'Reset Password',
//             children: [
//               {
//                 title: 'Enter Email',
//                 path: '/auth/classic/request-reset',
//               },
//               {
//                 title: 'Check Email',
//                 path: '/auth/classic/reset-password/check-email',
//               },
//               {
//                 title: 'Password Changed',
//                 path: '/auth/classic/reset-password/changed',
//               },
//             ],
//           },
//         ],
//       },
//       {
//         title: 'Branded',
//         children: [
//           { title: 'Sign In', path: '/auth/signin' },
//           { title: 'Sign Up', path: '/auth/signup' },
//           { title: '2FA', path: '/auth/2fa' },
//           { title: 'Check Email', path: '/auth/check-email' },
//           {
//             title: 'Reset Password',
//             children: [
//               {
//                 title: 'Enter Email',
//                 path: '/auth/request-reset',
//               },
//               {
//                 title: 'Check Email',
//                 path: '/auth/reset-password/check-email',
//               },
//               {
//                 title: 'Password Changed',
//                 path: '/auth/reset-password/changed',
//               },
//             ],
//           },
//         ],
//       },
//       { title: 'Welcome Message', path: '/auth/welcome-message' },
//       { title: 'Account Deactivated', path: '/auth/account-deactivated' },
//       { title: 'Error 404', path: '/error/404' },
//       { title: 'Error 500', path: '/error/500' },
//     ],
//   },
//   { heading: 'Apps' },
//   {
//     title: 'Store - Client',
//     icon: Users,
//     children: [
//       { title: 'Home', path: '/store-client/home' },
//       {
//         title: 'Search Results - Grid',
//         path: '/store-client/search-results-grid',
//       },
//       {
//         title: 'Search Results - List',
//         path: '/store-client/search-results-list',
//       },
//       { title: 'Product Details', path: '/store-client/product-details' },
//       { title: 'Wishlist', path: '/store-client/wishlist' },
//       {
//         title: 'Checkout',
//         children: [
//           {
//             title: 'Order Summary',
//             path: '/store-client/checkout/order-summary',
//           },
//           {
//             title: 'Shipping Info',
//             path: '/store-client/checkout/shipping-info',
//           },
//           {
//             title: 'Payment Method',
//             path: '/store-client/checkout/payment-method',
//           },
//           {
//             title: 'Order Placed',
//             path: '/store-client/checkout/order-placed',
//           },
//         ],
//       },
//       { title: 'My Orders', path: '/store-client/my-orders' },
//       { title: 'Order Receipt', path: '/store-client/order-receipt' },
//     ],
//   },
//   {
//     title: 'Store - Admin',
//     icon: Bolt,
//     disabled: true,
//     children: [
//       { title: 'Dashboard', path: '/store-admin/dashboard' },
//       {
//         title: 'Inventory',
//         children: [
//           {
//             title: 'All Products',
//             path: '/store-admin/inventory/all-products',
//           },
//           {
//             title: 'Current Stock',
//             path: '/store-admin/inventory/current-stock',
//           },
//           {
//             title: 'Inbound Stock',
//             path: '/store-admin/inventory/inbound-stock',
//           },
//           {
//             title: 'Outbound Stock',
//             path: '/store-admin/inventory/outbound-stock',
//           },
//           {
//             title: 'Stock Planner',
//             path: '/store-admin/inventory/stock-planner',
//           },
//           { title: 'Track Shipping', path: '/' },
//           { title: 'Create Shipping Label', path: '/' },
//         ],
//       },
//     ],
//   },
//   { title: 'Store - Services', icon: Codepen, disabled: true },
//   { title: 'AI Promt', icon: Theater, disabled: true },
//   { title: 'Invoice Generator', icon: ScrollText, disabled: true },
// ];



// export const MENU_SIDEBAR = [
//   {
//     title: 'Tableau de bord',
//     icon: LayoutGrid,
//     path: '/',
//   },

//   {
//     title: 'Administration',
//     icon: ShieldUser,
//     roles: ['ADMINISTRATEUR'],
//     children: [
//       { title: 'Dashboard', path: '/admin/dashboard' },
//       { title: 'Entreprises', path: '/admin/entreprises' },
//       { title: 'Offres', path: '/admin/offres' },
//       { title: 'Paiements', path: '/admin/paiements' },
//       { title: 'Factures', path: '/admin/factures' },
//     ],
//   },

//   {
//     title: 'Entreprise',
//     icon: Building,
//     roles: ['PROPRIETAIRE'],
//     children: [
//       { title: 'Dashboard', path: '/entreprise/dashboard' },
//       {
//         title: 'Abonnement Plateforme',
//         children: [
//           { title: 'Offres disponibles', path: '/entreprise/offres-disponibles' },
//           { title: 'Mon abonnement', path: '/entreprise/mon-abonnement' },
//           { title: 'Mon contrat', path: '/entreprise/mon-contrat' },
//           { title: 'Mes factures', path: '/entreprise/mes-factures' },
//         ],
//       },
//       {
//         title: 'Mon Business',
//         children: [
//           { title: 'Mes offres', path: '/entreprise/mes-offres' },
//           { title: 'Mes clients', path: '/entreprise/mes-clients' },
//           { title: 'Abonnements clients', path: '/entreprise/abonnements-clients' },
//           { title: 'Factures clients', path: '/entreprise/factures-clients' },
//         ],
//       },
//     ],
//   },

//   {
//     title: 'Client Final',
//     icon: UserCircle,
//     roles: ['CLIENT'],
//     children: [
//       { title: 'Dashboard', path: '/client/dashboard' },
//       { title: 'Abonnements', path: '/client/abonnements' },
//       { title: 'Contrat', path: '/client/contrat' },
//       { title: 'Factures', path: '/client/factures' },
//     ],
//   },

//   {
//     title: 'Mon Compte',
//     icon: Settings,
//     children: [
//       { title: 'Profil', path: '/account/home/user-profile' },
//       { title: 'Sécurité', path: '/account/security/overview' },
//       { title: 'Notifications', path: '/account/notifications' },
//     ],
//   },
// ];
// export const MENU_SIDEBAR = [
//   {
//     title: 'Tableau de bord',
//     icon: LayoutGrid,
//     path: '/',
//     roles: ['ADMINISTRATEUR', 'PROPRIETAIRE', 'CLIENT'],
//   },
//   {
//     title: 'Administration',
//     icon: ShieldUser,
//     roles: ['ADMINISTRATEUR'],
//     children: [
//       { title: 'Dashboard', path: '/admin/dashboard' },
//       { title: 'Entreprises', path: '/admin/entreprises' },
//       { title: 'Offres', path: '/admin/offres' },
//       { title: 'Paiements', path: '/admin/paiements' },
//       { title: 'Factures', path: '/admin/factures' },
//     ],
//   },
//   {
//     title: 'Entreprise',
//     icon: Building,
//     roles: ['PROPRIETAIRE'],
//     children: [
//       { title: 'Dashboard', path: '/entreprise/dashboard' },
//       {
//         title: 'Abonnement Plateforme',
//         children: [
//           { title: 'Offres disponibles', path: '/entreprise/offres-disponibles' },
//           { title: 'Mon abonnement', path: '/entreprise/mon-abonnement' },
//           { title: 'Mon contrat', path: '/entreprise/mon-contrat' },
//           { title: 'Mes factures', path: '/entreprise/mes-factures' },
//         ],
//       },
//       {
//         title: 'Mon Business',
//         children: [
//           { title: 'Mes offres', path: '/entreprise/mes-offres' },
//           { title: 'Mes clients', path: '/entreprise/mes-clients' },
//           { title: 'Abonnements clients', path: '/entreprise/abonnements-clients' },
//           { title: 'Factures clients', path: '/entreprise/factures-clients' },
//         ],
//       },
//     ],
//   },
//   {
//     title: 'Client Final',
//     icon: UserCircle,
//     roles: ['CLIENT'],
//     children: [
//       { title: 'Dashboard', path: '/client/dashboard' },
//       { title: 'Abonnements', path: '/client/abonnements' },
//       { title: 'Contrat', path: '/client/contrat' },
//       { title: 'Factures', path: '/client/factures' },
//     ],
//   },
//   {
//     title: 'Mon Compte',
//     icon: Settings,
//     children: [
//       { title: 'Profil', path: '/account/home/user-profile' },
//       { title: 'Sécurité', path: '/account/security/overview' },
//       { title: 'Notifications', path: '/account/notifications' },
//     ],
//   },
// ];
// export const MENU_SIDEBAR = [
//   {
//     title: 'Tableau de bord',
//     icon: LayoutGrid,
//     path: '/',
//     roles: ['ADMINISTRATEUR', 'PROPRIETAIRE', 'CLIENT'],
//   },

//   {
//     title: 'Administration',
//     icon: ShieldUser,
//     roles: ['ADMINISTRATEUR'],
//     children: [
//       { title: 'Dashboard', path: '/store-admin/dashboard' },
//       { title: 'Entreprises', path: '/store-admin/entreprises' },
//       { title: 'Offres', path: '/store-admin/offres' },
//   {
//   title: 'Entreprise sélectionnée',
//   icon: Building,
//   children: [
//     {
//       title: 'Informations',
//       path: '/account/billing/enterprise',
//       roles: ['ADMINISTRATEUR'],
//     },
//     {
//       title: 'Boutique',
//       path: '/account/billing/enterprise/shop',
//       roles: ['ADMINISTRATEUR'],
//     },
//   ],
// },
//       // { title: 'Paiements', path: '/store-admin/paiements' },
//       // { title: 'Factures', path: '/store-admin/factures' },
//     ],
//   },

//   {
//     title: 'Entreprise',
//     icon: Building,
//     roles: ['PROPRIETAIRE'],
//     children: [
//       { title: 'Dashboard', path: '/entreprise/dashboard' },
//       {
//         title: 'Abonnement Plateforme',
//         children: [
//           { title: 'Offres disponibles', path: '/entreprise/offres-disponibles' },
//           { title: 'Mon abonnement', path: '/entreprise/mon-abonnement' },
//           { title: 'Mes factures', path: '/entreprise/mes-factures' },
//         ],
//       },
//       {
//         title: 'Mon Business',
//         children: [
//           { title: 'Mes offres', path: '/entreprise/mes-offres' },
//           { title: 'Mes clients', path: '/entreprise/mes-clients' },
//           { title: 'Abonnements clients', path: '/entreprise/abonnements-clients' },
//           { title: 'Factures clients', path: '/entreprise/factures-clients' },
//         ],
//       },
//     ],
//   },

//   {
//     title: 'Client Final',
//     icon: UserCircle,
//     roles: ['CLIENT'],
//     children: [
//       { title: 'Dashboard', path: '/client/dashboard' },
//       { title: 'Abonnements', path: '/client/plans' },
//       { title: 'Paiements', path: '/client/Paiements' },
//       // { title: 'Factures', path: '/client/factures' },
//     ],
//   },

//   {
//   title: 'Mon Compte',
//   icon: Settings,
//   roles: ['PROPRIETAIRE', 'CLIENT'], // ❌ PAS ADMIN
//   children: [
//     { title: 'Profile', path: '/account/notifications' },
//       {
//       title: 'Page Publique',
//       path: '/entreprise/page-publique',
//       roles: ['PROPRIETAIRE'],
//     },
//   ],
// },
// ];

const getDashboardPath = () => {
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  if (user?.role === 'CLIENT') {
    return `/${user?.entreprise?.slug || user?.entrepriseSlug || localStorage.getItem('entrepriseSlug')}`;
  }

  return '/';
};
export const MENU_SIDEBAR = [
  
  {
    title: 'Tableau de bord',
    icon: LayoutGrid,
    path: getDashboardPath(),
    roles: ['PROPRIETAIRE', 'CLIENT'],
  },

  {
    heading: 'Administration',
    roles: ['ADMINISTRATEUR'],
  },
  {
    title: 'Administration',
    icon: ShieldUser,
    roles: ['ADMINISTRATEUR'],
    children: [
      { title: 'Dashboard', path: '/store-admin/dashboard' },
      { title: 'Entreprises', path: '/store-admin/entreprises' },
      { title: 'Offres', path: '/store-admin/offres' },
      {
  title: 'Payouts',
  path: '/store-admin/payouts',
},
      // {
      //   title: 'Entreprise sélectionnée',
      //   icon: Building,
      //   children: [
      //     {
      //       title: 'Informations',
      //       path: '/account/billing/enterprise',
      //       roles: ['ADMINISTRATEUR'],
      //     },
      //     {
      //       title: 'Boutique',
      //       path: '/account/billing/enterprise/shop',
      //       roles: ['ADMINISTRATEUR'],
      //     },
      //   ],
      // },
    ],
  },

  {
    heading: 'Entreprise',
    roles: ['PROPRIETAIRE'],
  },
  {
    title: 'Entreprise',
    icon: Building,
    roles: ['PROPRIETAIRE'],
    children: [
      { title: 'Dashboard', path: '/entreprise/dashboard' },
      {
        title: 'Abonnement Plateforme',
        children: [
          {
            title: 'Offres disponibles',
            path: '/entreprise/offres-disponibles',
          },
          {
            title: 'Mon abonnement',
            path: '/entreprise/mon-abonnement',
          },
          // {
          //   title: 'Mes factures',
          //   path: '/entreprise/mes-factures',
          // },
        ],
      },
      {
        title: 'Mon Business',
        children: [
          { title: 'Mes offres', path: '/entreprise/mes-offres' },
          { title: 'Mes clients', path: '/entreprise/mes-clients' },
          {
            title: 'Abonnements clients',
            path: '/entreprise/abonnements-clients',
          },
          {
            title: 'Factures clients',
            path: '/entreprise/factures-clients',
          },
             {
      title: 'Mes payouts',
      path: '/entreprise/mes-payouts',
    },
        ],
      },
    ],
  },

  {
    heading: 'Client',
    roles: ['CLIENT'],
  },
  {
    title: 'Client Final',
    icon: UserCircle,
    roles: ['CLIENT'],
    children: [
      // { title: 'Dashboard', path: '/client/dashboard' },
      { title: 'Abonnements', path: '/client/plans' },
      { title: 'Paiements', path: '/client/Paiements' },
    ],
  },

  {
    heading: 'Compte',
    roles: ['PROPRIETAIRE', 'CLIENT'],
  },
  {
    title: 'Mon Compte',
    icon: Settings,
    roles: ['PROPRIETAIRE', 'CLIENT'],
    children: [
      { title: 'Profile', path: '/account/notifications' },
      {
  title: 'Page Publique',
  path: '/entreprise/page-publique',
  roles: ['PROPRIETAIRE'],
}
    ],
  },
];
// export const MENU_SIDEBAR = [
//   {
//     title: 'Tableau de bord',
//     icon: LayoutGrid,
//     path: '/',
//     roles: ['ADMINISTRATEUR', 'PROPRIETAIRE', 'CLIENT'],
//   },

//   {
//     section: 'Administration',
//     roles: ['ADMINISTRATEUR'],
//     children: [
//       { title: 'Entreprises', icon: Building, path: '/store-admin/entreprises' },
//       { title: 'Offres', icon: Gift, path: '/store-admin/offres' },
//       { title: 'Abonnements', icon: Badge, path: '/store-admin/abonnements' },
//       { title: 'Factures', icon: FileText, path: '/store-admin/factures' },
//       { title: 'Rapports', icon: TrendingUp, path: '/store-admin/rapports' },
//     ],
//   },

//   {
//     section: 'Business',
//     roles: ['PROPRIETAIRE'],
//     children: [
//       { title: 'Dashboard', icon: LayoutGrid, path: '/entreprise/dashboard' },
//       { title: 'Mes offres', icon: Gift, path: '/entreprise/mes-offres' },
//       { title: 'Clients', icon: Users, path: '/entreprise/mes-clients' },
//       { title: 'Abonnements clients', icon: Badge, path: '/entreprise/abonnements-clients' },
//       { title: 'Factures clients', icon: FileText, path: '/entreprise/factures-clients' },
//       { title: 'Page publique', icon: Eye, path: '/entreprise/page-publique' },
//     ],
//   },

//   {
//     section: 'Client',
//     roles: ['CLIENT'],
//     children: [
//       { title: 'Dashboard', icon: LayoutGrid, path: '/client/dashboard' },
//       { title: 'Abonnements', icon: Badge, path: '/client/plans' },
//       { title: 'Paiements', icon: Euro, path: '/client/paiements' },
//       { title: 'Factures', icon: FileText, path: '/client/factures' },
//     ],
//   },

//   {
//     section: 'Compte',
//     roles: ['PROPRIETAIRE', 'CLIENT'],
//     children: [
//       { title: 'Profil', icon: UserCircle, path: '/account/notifications' },
//       { title: 'Paramètres', icon: Settings, path: '/account/security/overview' },
//     ],
//   },
// ];
export const MENU_SIDEBAR_CUSTOM = [
  {
    title: 'Store - Client',
    icon: Users,
    children: [
      { title: 'Home', path: '/store-client/home' },
      {
        title: 'Search Results',
        children: [
          {
            title: 'Search Results - Grid',
            path: '/store-client/search-results-grid',
          },
          {
            title: 'Search Results - List',
            path: '/store-client/search-results-list',
          },
        ],
      },
      {
        title: 'Overlays',
        children: [
          { title: 'Product Details', path: '/store-client/product-details' },
          { title: 'Wishlist', path: '/store-client/wishlist' },
        ],
      },
      {
        title: 'Checkout',
        children: [
          {
            title: 'Order Summary',
            path: '/store-client/checkout/order-summary',
          },
          {
            title: 'Shipping Info',
            path: '/store-client/checkout/shipping-info',
          },
          {
            title: 'Payment Method',
            path: '/store-client/checkout/payment-method',
          },
          {
            title: 'Order Placed',
            path: '/store-client/checkout/order-placed',
          },
        ],
      },
      { title: 'My Orders', path: '/store-client/my-orders' },
      { title: 'Order Receipt', path: '/store-client/order-receipt' },
    ],
  },
];

export const MENU_SIDEBAR_COMPACT = [
  {
    title: 'Dashboards',
    icon: LayoutGrid,
    path: '/',
  },
  {
    title: 'Public Profile',
    icon: UserCircle,
    children: [
      {
        title: 'Profiles',
        children: [
          { title: 'Default', path: '/public-profile/profiles/default' },
          { title: 'Creator', path: '/public-profile/profiles/creator' },
          { title: 'Company', path: '/public-profile/profiles/company' },
          { title: 'NFT', path: '/public-profile/profiles/nft' },
          { title: 'Blogger', path: '/public-profile/profiles/blogger' },
          { title: 'CRM', path: '/public-profile/profiles/crm' },
          {
            title: 'More',
            collapse: true,
            collapseTitle: 'Show less',
            expandTitle: 'Show 4 more',
            children: [
              { title: 'Gamer', path: '/public-profile/profiles/gamer' },
              { title: 'Feeds', path: '/public-profile/profiles/feeds' },
              { title: 'Plain', path: '/public-profile/profiles/plain' },
              { title: 'Modal', path: '/public-profile/profiles/modal' },
            ],
          },
        ],
      },
      {
        title: 'Projects',
        children: [
          { title: '3 Columns', path: '/public-profile/projects/3-columns' },
          { title: '2 Columns', path: '/public-profile/projects/2-columns' },
        ],
      },
      { title: 'Works', path: '/public-profile/works' },
      { title: 'Teams', path: '/public-profile/teams' },
      { title: 'Network', path: '/public-profile/network' },
      { title: 'Activity', path: '/public-profile/activity' },
      {
        title: 'More',
        collapse: true,
        collapseTitle: 'Show less',
        expandTitle: 'Show 3 more',
        children: [
          { title: 'Campaigns - Card', path: '/public-profile/campaigns/card' },
          { title: 'Campaigns - List', path: '/public-profile/campaigns/list' },
          { title: 'Empty', path: '/public-profile/empty' },
        ],
      },
    ],
  },
  {
    title: 'My Account',
    icon: Settings,
    children: [
      {
        title: 'Account',
        children: [
          { title: 'Get Started', path: '/account/home/get-started' },
          { title: 'User Profile', path: '/account/home/user-profile' },
          { title: 'Company Profile', path: '/account/home/company-profile' },
          {
            title: 'Settings - With Sidebar',
            path: '/account/home/settings-sidebar',
          },
          {
            title: 'Settings - Enterprise',
            path: '/account/home/settings-enterprise',
          },
          { title: 'Settings - Plain', path: '/account/home/settings-plain' },
          { title: 'Settings - Modal', path: '/account/home/settings-modal' },
        ],
      },
      {
        title: 'Billing',
        children: [
          { title: 'Billing - Basic', path: '/account/billing/basic' },
          {
            title: 'Billing - Enterprise',
            path: '/account/billing/enterprise',
          },
          { title: 'Plans', path: '/account/billing/plans' , roles: ['ADMINISTRATEUR', 'PROPRIETAIRE' , 'CLIENT']  },
          {
      title: 'Gestion des abonnements',
      path: '/account/billing/gestion-abonnements',
      
    },

          { title: 'Billing History', path: '/account/billing/history' },
        ],
      },
      {
        title: 'Security',
        children: [
          { title: 'Get Started', path: '/account/security/get-started' },
          { title: 'Security Overview', path: '/account/security/overview' },
          {
            title: 'Allowed IP Addresses',
            path: '/account/security/allowed-ip-addresses',
          },
          {
            title: 'Privacy Settings',
            path: '/account/security/privacy-settings',
          },
          {
            title: 'Device Management',
            path: '/account/security/device-management',
          },
          {
            title: 'Backup & Recovery',
            path: '/account/security/backup-and-recovery',
          },
          {
            title: 'Current Sessions',
            path: '/account/security/current-sessions',
          },
          { title: 'Security Log', path: '/account/security/security-log' },
        ],
      },
      {
        title: 'Members & Roles',
        children: [
          { title: 'Teams Starter', path: '/account/members/team-starter' },
          { title: 'Teams', path: '/account/members/teams' },
          { title: 'Team Info', path: '/account/members/team-info' },
          {
            title: 'Members Starter',
            path: '/account/members/members-starter',
          },
          { title: 'Team Members', path: '/account/members/team-members' },
          { title: 'Import Members', path: '/account/members/import-members' },
          { title: 'Roles', path: '/account/members/roles' },
          {
            title: 'Permissions - Toggler',
            path: '/account/members/permissions-toggle',
          },
          {
            title: 'Permissions - Check',
            path: '/account/members/permissions-check',
          },
        ],
      },
      { title: 'Integrations', path: '/account/integrations' },
      { title: 'Notifications', path: '/account/notifications' },
      { title: 'API Keys', path: '/account/api-keys' },
      {
        title: 'More',
        collapse: true,
        collapseTitle: 'Show less',
        expandTitle: 'Show 3 more',
        children: [
          { title: 'Appearance', path: '/account/appearance' },
          { title: 'Invite a Friend', path: '/account/invite-a-friend' },
          { title: 'Activity', path: '/account/activity' },
        ],
      },
    ],
  },
  {
    title: 'Network',
    icon: Users,
    children: [
      { title: 'Get Started', path: '/network/get-started' },
      {
        title: 'User Cards',
        children: [
          { title: 'Mini Cards', path: '/network/user-cards/mini-cards' },
          { title: 'Team Crew', path: '/network/user-cards/team-crew' },
          { title: 'Author', path: '/network/user-cards/author' },
          { title: 'NFT', path: '/network/user-cards/nft' },
          { title: 'Social', path: '/network/user-cards/social' },
        ],
      },
      {
        title: 'User Table',
        children: [
          { title: 'Team Crew', path: '/network/user-table/team-crew' },
          { title: 'App Roster', path: '/network/user-table/app-roster' },
          {
            title: 'Market Authors',
            path: '/network/user-table/market-authors',
          },
          { title: 'SaaS Users', path: '/network/user-table/saas-users' },
          { title: 'Store Clients', path: '/network/user-table/store-clients' },
          { title: 'Visitors', path: '/network/user-table/visitors' },
        ],
      },
      { title: 'Cooperations', path: '/network/cooperations', disabled: true },
      { title: 'Leads', path: '/network/leads', disabled: true },
      { title: 'Donators', path: '/network/donators', disabled: true },
    ],
  },
  {
    title: 'Store - Client',
    icon: ShoppingCart,
    children: [
      { title: 'Home', path: '/store-client/home' },
      {
        title: 'Search Results - Grid',
        path: '/store-client/search-results-grid',
      },
      {
        title: 'Search Results - List',
        path: '/store-client/search-results-list',
      },
      { title: 'Product Details', path: '/store-client/product-details' },
      { title: 'Wishlist', path: '/store-client/wishlist' },
      {
        title: 'Checkout',
        children: [
          {
            title: 'Order Summary',
            path: '/store-client/checkout/order-summary',
          },
          {
            title: 'Shipping Info',
            path: '/store-client/checkout/shipping-info',
          },
          {
            title: 'Payment Method',
            path: '/store-client/checkout/payment-method',
          },
          {
            title: 'Order Placed',
            path: '/store-client/checkout/order-placed',
          },
        ],
      },
      { title: 'My Orders', path: '/store-client/my-orders' },
      { title: 'Order Receipt', path: '/store-client/order-receipt' },
    ],
  },
  {
  title: 'Client',
  icon: Users,
  children: [
    {
      title: 'Dashboard',
      path: '/client/dashboard',
    },
   
  ],
} , 
  {
    title: 'Authentication',
    icon: Shield,
    children: [
      {
        title: 'Classic',
        children: [
          { title: 'Sign In', path: '/auth/classic/signin' },
          { title: 'Sign Up', path: '/auth/classic/signup' },
          { title: '2FA', path: '/auth/classic/2fa' },
          { title: 'Check Email', path: '/auth/classic/check-email' },
          {
            title: 'Reset Password',
            children: [
              {
                title: 'Enter Email',
                path: '/auth/classic/request-reset',
              },
              {
                title: 'Check Email',
                path: '/auth/classic/reset-password/check-email',
              },
              {
                title: 'Password Changed',
                path: '/auth/classic/reset-password/changed',
              },
            ],
          },
        ],
      },
      {
        title: 'Branded',
        children: [
          { title: 'Sign In', path: '/auth/signin' },
          { title: 'Sign Up', path: '/auth/signup' },
          { title: '2FA', path: '/auth/2fa' },
          { title: 'Check Email', path: '/auth/check-email' },
          {
            title: 'Reset Password',
            children: [
              {
                title: 'Enter Email',
                path: '/auth/request-reset',
              },
              {
                title: 'Check Email',
                path: '/auth/reset-password/check-email',
              },
              {
                title: 'Password Changed',
                path: '/auth/reset-password/changed',
              },
            ],
          },
        ],
      },
      { title: 'Welcome Message', path: '/auth/welcome-message' },
      { title: 'Account Deactivated', path: '/auth/account-deactivated' },
      { title: 'Error 404', path: '/error/404' },
      { title: 'Error 500', path: '/error/500' },
    ],
  },
];

export const MENU_MEGA = [
  { title: 'Home', path: '/' },
  {
    title: 'Profiles',
    children: [
      {
        title: 'Profiles',
        children: [
          {
            children: [
              {
                title: 'Default',
                icon: Badge,
                path: '/public-profile/profiles/default',
              },
              {
                title: 'Creator',
                icon: Coffee,
                path: '/public-profile/profiles/creator',
              },
              {
                title: 'Company',
                icon: Building,
                path: '/public-profile/profiles/company',
              },
              {
                title: 'NFT',
                icon: Bitcoin,
                path: '/public-profile/profiles/nft',
              },
              {
                title: 'Blogger',
                icon: MessageSquare,
                path: '/public-profile/profiles/blogger',
              },
              {
                title: 'CRM',
                icon: Monitor,
                path: '/public-profile/profiles/crm',
              },
              {
                title: 'Gamer',
                icon: Ghost,
                path: '/public-profile/profiles/gamer',
              },
            ],
          },
          {
            children: [
              {
                title: 'Feeds',
                icon: Book,
                path: '/public-profile/profiles/feeds',
              },
              {
                title: 'Plain',
                icon: File,
                path: '/public-profile/profiles/plain',
              },
              {
                title: 'Modal',
                icon: SquareMousePointer,
                path: '/public-profile/profiles/modal',
              },
              {
                title: 'Freelancer',
                icon: Briefcase,
                path: '#',
                disabled: true,
              },
              { title: 'Developer', icon: Code, path: '#', disabled: true },
              { title: 'Team', icon: Users, path: '#', disabled: true },
              {
                title: 'Events',
                icon: CalendarCheck,
                path: '#',
                disabled: true,
              },
            ],
          },
        ],
      },
      {
        title: 'Other Pages',
        children: [
          {
            children: [
              {
                title: 'Projects - 3 Cols',
                icon: Layout,
                path: '/public-profile/projects/3-columns',
              },
              {
                title: 'Projects - 2 Cols',
                icon: Grid,
                path: '/public-profile/projects/2-columns',
              },
              { title: 'Works', icon: WorkIcon, path: '/public-profile/works' },
              {
                title: 'Teams',
                icon: PeopleIcon,
                path: '/public-profile/teams',
              },
              {
                title: 'Network',
                icon: Network,
                path: '/public-profile/network',
              },
              {
                title: 'Activity',
                icon: TrendingUp,
                path: '/public-profile/activity',
              },
              {
                title: 'Campaigns - Card',
                icon: LayoutGrid,
                path: '/public-profile/campaigns/card',
              },
            ],
          },
          {
            children: [
              {
                title: 'Campaigns - List',
                icon: Kanban,
                path: '/public-profile/campaigns/list',
              },
              { title: 'Empty', icon: FileText, path: '/public-profile/empty' },
              {
                title: 'Documents',
                icon: DocumentIcon,
                path: '#',
                disabled: true,
              },
              { title: 'Badges', icon: Award, path: '#', disabled: true },
              { title: 'Awards', icon: Gift, path: '#', disabled: true },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'My Account',
    children: [
      {
        title: 'General Pages',
        children: [
          { title: 'Integrations', icon: Plug, path: '/account/integrations' },
          {
            title: 'Notifications',
            icon: Bell,
            path: '/account/notifications',
          },
          { title: 'API Keys', icon: Key, path: '/account/api-keys' },
          { title: 'Appearance', icon: Eye, path: '/account/appearance' },
          {
            title: 'Invite a Friend',
            icon: UserCheck,
            path: '/account/invite-a-friend',
          },
          { title: 'Activity', icon: LifeBuoy, path: '/account/activity' },
          { title: 'Brand', icon: CheckCircle, disabled: true },
          { title: 'Get Paid', icon: Euro, disabled: true },
        ],
      },
      {
        title: 'Other pages',
        children: [
          {
            title: 'Account Home',
            children: [
              { title: 'Get Started', path: '/account/home/get-started' },
              { title: 'User Profile', path: '/account/home/user-profile' },
              {
                title: 'Company Profile',
                path: '/account/home/company-profile',
              },
              { title: 'With Sidebar', path: '/account/home/settings-sidebar' },
              {
                title: 'Enterprise',
                path: '/account/home/settings-enterprise',
              },
              { title: 'Plain', path: '/account/home/settings-plain' },
              { title: 'Modal', path: '/account/home/settings-modal' },
            ],
          },
          {
            title: 'Billing',
            children: [
              { title: 'Basic Billing', path: '/account/billing/basic' },
              { title: 'Enterprise', path: '/account/billing/enterprise' },
              { title: 'Plans', path: '/account/billing/plans' ,  roles: ['ADMINISTRATEUR', 'PROPRIETAIRE' , 'CLIENT'] },
              { title: 'Billing History', path: '/account/billing/history' },
              { title: 'Tax Info', disabled: true },
              { title: 'Invoices', disabled: true },
              { title: 'Gateaways', disabled: true },
            ],
          },
          {
            title: 'Security',
            children: [
              { title: 'Get Started', path: '/account/security/get-started' },
              {
                title: 'Security Overview',
                path: '/account/security/overview',
              },
              {
                title: 'IP Addresses',
                path: '/account/security/allowed-ip-addresses',
              },
              {
                title: 'Privacy Settings',
                path: '/account/security/privacy-settings',
              },
              {
                title: 'Device Management',
                path: '/account/security/device-management',
              },
              {
                title: 'Backup & Recovery',
                path: '/account/security/backup-and-recovery',
              },
              {
                title: 'Current Sessions',
                path: '/account/security/current-sessions',
              },
              { title: 'Security Log', path: '/account/security/security-log' },
            ],
          },
          {
            title: 'Members & Roles',
            children: [
              { title: 'Teams Starter', path: '/account/members/team-starter' },
              { title: 'Teams', path: '/account/members/teams' },
              { title: 'Team Info', path: '/account/members/team-info' },
              {
                title: 'Members Starter',
                path: '/account/members/members-starter',
              },
              { title: 'Team Members', path: '/account/members/team-members' },
              {
                title: 'Import Members',
                path: '/account/members/import-members',
              },
              { title: 'Roles', path: '/account/members/roles' },
              {
                title: 'Permissions - Toggler',
                path: '/account/members/permissions-toggle',
              },
              {
                title: 'Permissions - Check',
                path: '/account/members/permissions-check',
              },
            ],
          },
          {
            title: 'Other Pages',
            children: [
              { title: 'Integrations', path: '/account/integrations' },
              { title: 'Notifications', path: '/account/notifications' },
              { title: 'API Keys', path: '/account/api-keys' },
              { title: 'Appearance', path: '/account/appearance' },
              { title: 'Invite a Friend', path: '/account/invite-a-friend' },
              { title: 'Activity', path: '/account/activity' },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Network',
    children: [
      {
        title: 'General Pages',
        children: [
          { title: 'Get Started', icon: Flag, path: '/network/get-started' },
          { title: 'Colleagues', icon: Users, path: '#', disabled: true },
          { title: 'Donators', icon: Heart, path: '#', disabled: true },
          { title: 'Leads', icon: Zap, path: '#', disabled: true },
        ],
      },
      {
        title: 'Other pages',
        children: [
          {
            title: 'User Cards',
            children: [
              { title: 'Mini Cards', path: '/network/user-cards/mini-cards' },
              { title: 'Team Members', path: '/network/user-cards/team-crew' },
              { title: 'Authors', path: '/network/user-cards/author' },
              { title: 'NFT Users', path: '/network/user-cards/nft' },
              { title: 'Social Users', path: '/network/user-cards/social' },
              { title: 'Gamers', path: '#', disabled: true },
            ],
          },
          {
            title: 'User Base',
            badge: 'Datatables',
            children: [
              { title: 'Team Crew', path: '/network/user-table/team-crew' },
              { title: 'App Roster', path: '/network/user-table/app-roster' },
              {
                title: 'Market Authors',
                path: '/network/user-table/market-authors',
              },
              { title: 'SaaS Users', path: '/network/user-table/saas-users' },
              {
                title: 'Store Clients',
                path: '/network/user-table/store-clients',
              },
              { title: 'Visitors', path: '/network/user-table/visitors' },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Authentication',
    children: [
      {
        title: 'General pages',
        children: [
          {
            title: 'Classic Layout',
            children: [
              { title: 'Sign In', path: '/auth/classic/signin' },
              { title: 'Sign Up', path: '/auth/classic/signup' },
              { title: '2FA', path: '/auth/classic/2fa' },
              { title: 'Check Email', path: '/auth/classic/check-email' },
              {
                title: 'Reset Password',
                children: [
                  {
                    title: 'Enter Email',
                    path: '/auth/classic/reset-password',
                  },
                  {
                    title: 'Check Email',
                    path: '/auth/classic/reset-password/check-email',
                  },
                  {
                    title: 'Password is Changed',
                    path: '/auth/classic/reset-password/changed',
                  },
                ],
              },
            ],
          },
          {
            title: 'Branded Layout',
            children: [
              { title: 'Sign In', path: '/auth/signin' },
              { title: 'Sign Up', path: '/auth/signup' },
              { title: '2FA', path: '/auth/2fa' },
              { title: 'Check Email', path: '/auth/check-email' },
              {
                title: 'Reset Password',
                children: [
                  {
                    title: 'Enter Email',
                    path: '/auth/reset-password',
                  },
                  {
                    title: 'Check Email',
                    path: '/auth/reset-password/check-email',
                  },
                  {
                    title: 'Password is Changed',
                    path: '/auth/reset-password/changed',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        title: 'Other Pages',
        children: [
          {
            title: 'Welcome Message',
            icon: ThumbsUp,
            path: '/auth/welcome-message',
          },
          {
            title: 'Account Deactivated',
            icon: ShieldOff,
            path: '/auth/account-deactivated',
          },
          { title: 'Error 404', icon: HelpCircle, path: '/error/404' },
          { title: 'Error 500', icon: AlertCircle, path: '/error/500' },
        ],
      },
    ],
  },
  {
    title: 'Store ',
    children: [
      {
        title: 'Store - Client',
        children: [
          {
            children: [
              { title: 'Home', path: '/store-client/home' },
              {
                title: 'Search Results - Grid',
                path: '/store-client/search-results-grid',
              },
              {
                title: 'Search Results - List',
                path: '/store-client/search-results-list',
              },
              {
                title: 'Product Details',
                path: '/store-client/product-details',
              },
              { title: 'Wishlist', path: '/store-client/wishlist' },
              { title: 'My Orders', path: '/store-client/my-orders' },
            ],
          },
          {
            children: [
              {
                title: 'Checkout - Order Summary',
                path: '/store-client/checkout/order-summary',
              },
              {
                title: 'Checkout - Shipping Info',
                path: '/store-client/checkout/shipping-info',
              },
              {
                title: 'Checkout - Payment Method',
                path: '/store-client/checkout/payment-method',
              },
              {
                title: 'Checkout - Order Placed',
                path: '/store-client/checkout/order-placed',
              },
              { title: 'Order Receipt', path: '/store-client/order-receipt' },
            ],
          },
        ],
      },
    ],
  },
];

export const MENU_MEGA_MOBILE = [
  { title: 'Home', path: '/' },
  {
    title: 'Profiles',
    children: [
      {
        title: 'Profiles',
        children: [
          {
            title: 'Default',
            icon: Badge,
            path: '/public-profile/profiles/default',
          },
          {
            title: 'Creator',
            icon: Coffee,
            path: '/public-profile/profiles/creator',
          },
          {
            title: 'Company',
            icon: Building,
            path: '/public-profile/profiles/company',
          },
          { title: 'NFT', icon: Bitcoin, path: '/public-profile/profiles/nft' },
          {
            title: 'Blogger',
            icon: MessageSquare,
            path: '/public-profile/profiles/blogger',
          },
          { title: 'CRM', icon: Monitor, path: '/public-profile/profiles/crm' },
          {
            title: 'Gamer',
            icon: Ghost,
            path: '/public-profile/profiles/gamer',
          },
          {
            title: 'Feeds',
            icon: Book,
            path: '/public-profile/profiles/feeds',
          },
          {
            title: 'Plain',
            icon: File,
            path: '/public-profile/profiles/plain',
          },
          {
            title: 'Modal',
            icon: SquareMousePointer,
            path: '/public-profile/profiles/modal',
          },
          { title: 'Freelancer', icon: Briefcase, path: '#', disabled: true },
          { title: 'Developer', icon: Code, path: '#', disabled: true },
          { title: 'Team', icon: Users, path: '#', disabled: true },
          { title: 'Events', icon: CalendarCheck, path: '#', disabled: true },
        ],
      },
      {
        title: 'Other Pages',
        children: [
          {
            title: 'Projects - 3 Cols',
            icon: Layout,
            path: '/public-profile/projects/3-columns',
          },
          {
            title: 'Projects - 2 Cols',
            icon: Grid,
            path: '/public-profile/projects/2-columns',
          },
          { title: 'Works', icon: WorkIcon, path: '/public-profile/works' },
          { title: 'Teams', icon: PeopleIcon, path: '/public-profile/teams' },
          { title: 'Network', icon: Network, path: '/public-profile/network' },
          {
            title: 'Activity',
            icon: TrendingUp,
            path: '/public-profile/activity',
          },
          {
            title: 'Campaigns - Card',
            icon: LayoutGrid,
            path: '/public-profile/campaigns/card',
          },
          {
            title: 'Campaigns - List',
            icon: Kanban,
            path: '/public-profile/campaigns/list',
          },
          { title: 'Empty', icon: FileText, path: '/public-profile/empty' },
          { title: 'Documents', icon: DocumentIcon, path: '#', disabled: true },
          { title: 'Badges', icon: Award, path: '#', disabled: true },
          { title: 'Awards', icon: Gift, path: '#', disabled: true },
        ],
      },
    ],
  },
  {
    title: 'My Account',
    children: [
      {
        title: 'General Pages',
        children: [
          { title: 'Integrations', icon: Plug, path: '/account/integrations' },
          {
            title: 'Notifications',
            icon: Bell,
            path: '/account/notifications',
          },
          { title: 'API Keys', icon: Key, path: '/account/api-keys' },
          { title: 'Appearance', icon: Eye, path: '/account/appearance' },
          {
            title: 'Invite a Friend',
            icon: UserCheck,
            path: '/account/invite-a-friend',
          },
          { title: 'Activity', icon: LifeBuoy, path: '/account/activity' },
          { title: 'Brand', icon: CheckCircle, disabled: true },
          { title: 'Get Paid', icon: Euro, disabled: true },
        ],
      },
      {
        title: 'Other pages',
        children: [
          {
            title: 'Account Home',
            children: [
              { title: 'Get Started', path: '/account/home/get-started' },
              { title: 'User Profile', path: '/account/home/user-profile' },
              {
                title: 'Company Profile',
                path: '/account/home/company-profile',
              },
              { title: 'With Sidebar', path: '/account/home/settings-sidebar' },
              {
                title: 'Enterprise',
                path: '/account/home/settings-enterprise',
              },
              { title: 'Plain', path: '/account/home/settings-plain' },
              { title: 'Modal', path: '/account/home/settings-modal' },
            ],
          },
          {
            title: 'Billing',
            children: [
              { title: 'Basic Billing', path: '/account/billing/basic' },
              { title: 'Enterprise', path: '/account/billing/enterprise' },
              { title: 'Plans', path: '/account/billing/plans' , roles: ['ADMINISTRATEUR', 'PROPRIETAIRE' , 'CLIENT'] },
              { title: 'Billing History', path: '/account/billing/history' },
              { title: 'Tax Info', disabled: true },
              { title: 'Invoices', disabled: true },
              { title: 'Gateaways', disabled: true },
            ],
          },
          {
            title: 'Security',
            children: [
              { title: 'Get Started', path: '/account/security/get-started' },
              {
                title: 'Security Overview',
                path: '/account/security/overview',
              },
              {
                title: 'IP Addresses',
                path: '/account/security/allowed-ip-addresses',
              },
              {
                title: 'Privacy Settings',
                path: '/account/security/privacy-settings',
              },
              {
                title: 'Device Management',
                path: '/account/security/device-management',
              },
              {
                title: 'Backup & Recovery',
                path: '/account/security/backup-and-recovery',
              },
              {
                title: 'Current Sessions',
                path: '/account/security/current-sessions',
              },
              { title: 'Security Log', path: '/account/security/security-log' },
            ],
          },
          {
            title: 'Members & Roles',
            children: [
              { title: 'Teams Starter', path: '/account/members/team-starter' },
              { title: 'Teams', path: '/account/members/teams' },
              { title: 'Team Info', path: '/account/members/team-info' },
              {
                title: 'Members Starter',
                path: '/account/members/members-starter',
              },
              { title: 'Team Members', path: '/account/members/team-members' },
              {
                title: 'Import Members',
                path: '/account/members/import-members',
              },
              { title: 'Roles', path: '/account/members/roles' },
              {
                title: 'Permissions - Toggler',
                path: '/account/members/permissions-toggle',
              },
              {
                title: 'Permissions - Check',
                path: '/account/members/permissions-check',
              },
            ],
          },
          {
            title: 'Other Pages',
            children: [
              { title: 'Integrations', path: '/account/integrations' },
              { title: 'Notifications', path: '/account/notifications' },
              { title: 'API Keys', path: '/account/api-keys' },
              { title: 'Appearance', path: '/account/appearance' },
              { title: 'Invite a Friend', path: '/account/invite-a-friend' },
              { title: 'Activity', path: '/account/activity' },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Network',
    children: [
      {
        title: 'General Pages',
        children: [
          { title: 'Get Started', icon: Flag, path: '/network/get-started' },
          { title: 'Colleagues', icon: Users, path: '#', disabled: true },
          { title: 'Donators', icon: Heart, path: '#', disabled: true },
          { title: 'Leads', icon: Zap, path: '#', disabled: true },
        ],
      },
      {
        title: 'Other pages',
        children: [
          {
            title: 'User Cards',
            children: [
              { title: 'Mini Cards', path: '/network/user-cards/mini-cards' },
              { title: 'Team Members', path: '/network/user-cards/team-crew' },
              { title: 'Authors', path: '/network/user-cards/author' },
              { title: 'NFT Users', path: '/network/user-cards/nft' },
              { title: 'Social Users', path: '/network/user-cards/social' },
              { title: 'Gamers', path: '#', disabled: true },
            ],
          },
          {
            title: 'User Base',
            badge: 'Datatables',
            children: [
              { title: 'Team Crew', path: '/network/user-table/team-crew' },
              { title: 'App Roster', path: '/network/user-table/app-roster' },
              {
                title: 'Market Authors',
                path: '/network/user-table/market-authors',
              },
              { title: 'SaaS Users', path: '/network/user-table/saas-users' },
              {
                title: 'Store Clients',
                path: '/network/user-table/store-clients',
              },
              { title: 'Visitors', path: '/network/user-table/visitors' },
            ],
          },
        ],
      },
    ],
  },
  {
    title: 'Store - Client',
    children: [
      { title: 'Home', path: '/store-client/home' },
      {
        title: 'Search Results - Grid',
        path: '/store-client/search-results-grid',
      },
      {
        title: 'Search Results - List',
        path: '/store-client/search-results-list',
      },
      { title: 'Product Details', path: '/store-client/product-details' },
      { title: 'Wishlist', path: '/store-client/wishlist' },
      {
        title: 'Checkout',
        children: [
          {
            title: 'Order Summary',
            path: '/store-client/checkout/order-summary',
          },
          {
            title: 'Shipping Info',
            path: '/store-client/checkout/shipping-info',
          },
          {
            title: 'Payment Method',
            path: '/store-client/checkout/payment-method',
          },
          {
            title: 'Order Placed',
            path: '/store-client/checkout/order-placed',
          },
        ],
      },
      { title: 'My Orders', path: '/store-client/my-orders' },
      { title: 'Order Receipt', path: '/store-client/order-receipt' },
    ],
  },
  {
    title: 'Authentication',
    children: [
      {
        title: 'General pages',
        children: [
          {
            title: 'Classic Layout',
            children: [
              { title: 'Sign In', path: '/auth/classic/signin' },
              { title: 'Sign Up', path: '/auth/classic/signup' },
              { title: '2FA', path: '/auth/classic/2fa' },
              { title: 'Check Email', path: '/auth/classic/check-email' },
              {
                title: 'Reset Password',
                children: [
                  {
                    title: 'Enter Email',
                    path: '/auth/classic/request-reset',
                  },
                  {
                    title: 'Check Email',
                    path: '/auth/classic/reset-password/check-email',
                  },
                  {
                    title: 'Password is Changed',
                    path: '/auth/classic/reset-password/changed',
                  },
                ],
              },
            ],
          },
          {
            title: 'Branded Layout',
            children: [
              { title: 'Sign In', path: '/auth/signin' },
              { title: 'Sign Up', path: '/auth/signup' },
              { title: '2FA', path: '/auth/2fa' },
              { title: 'Check Email', path: '/auth/check-email' },
              {
                title: 'Reset Password',
                children: [
                  {
                    title: 'Enter Email',
                    path: '/auth/request-reset',
                  },
                  {
                    title: 'Check Email',
                    path: '/auth/reset-password/check-email',
                  },
                  {
                    title: 'Password is Changed',
                    path: '/auth/reset-password/changed',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        title: 'Other Pages',
        children: [
          {
            title: 'Welcome Message',
            icon: ThumbsUp,
            path: '/auth/welcome-message',
          },
          {
            title: 'Account Deactivated',
            icon: ShieldOff,
            path: '/auth/account-deactivated',
          },
          { title: 'Error 404', icon: HelpCircle, path: '/error/404' },
          { title: 'Error 500', icon: AlertCircle, path: '/error/500' },
        ],
      },
    ],
  },
  {
    title: 'Help',
    children: [
      {
        title: 'Getting Started',
        icon: Coffee,
        path: 'https://keenthemes.com/metronic/tailwind/docs/getting-started/installation',
      },
      {
        title: 'Support Forum',
        icon: AlertCircle,
        children: [
          {
            title: 'All Questions',
            icon: FileQuestion,
            path: 'https://devs.keenthemes.com',
          },
          {
            title: 'Popular Questions',
            icon: Star,
            path: 'https://devs.keenthemes.com/popular',
          },
          {
            title: 'Ask Question',
            icon: HelpCircle,
            path: 'https://devs.keenthemes.com/question/create',
          },
        ],
      },
      {
        title: 'Licenses & FAQ',
        icon: Captions,
        path: 'https://keenthemes.com/metronic/tailwind/docs/getting-started/license',
      },
      {
        title: 'Documentation',
        icon: FileQuestion,
        path: 'https://keenthemes.com/metronic/tailwind/docs',
      },
      { separator: true },
      {
        title: 'Contact Us',
        icon: Share2,
        path: 'https://keenthemes.com/contact',
      },
    ],
  },
];

export const MENU_HELP = [
  {
    title: 'Getting Started',
    icon: Coffee,
    path: 'https://keenthemes.com/metronic/tailwind/docs/getting-started/installation',
  },
  {
    title: 'Support Forum',
    icon: AlertCircle,
    children: [
      {
        title: 'All Questions',
        icon: FileQuestion,
        path: 'https://devs.keenthemes.com',
      },
      {
        title: 'Popular Questions',
        icon: Star,
        path: 'https://devs.keenthemes.com/popular',
      },
      {
        title: 'Ask Question',
        icon: HelpCircle,
        path: 'https://devs.keenthemes.com/question/create',
      },
    ],
  },
  {
    title: 'Licenses & FAQ',
    icon: Captions,
    path: 'https://keenthemes.com/metronic/tailwind/docs/getting-started/license',
  },
  {
    title: 'Documentation',
    icon: FileQuestion,
    path: 'https://keenthemes.com/metronic/tailwind/docs',
  },
  { separator: true },
  { title: 'Contact Us', icon: Share2, path: 'https://keenthemes.com/contact' },
];

export const MENU_ROOT = [
  {
    title: 'Public Profile',
    icon: UserCircle,
    rootPath: '/public-profile/',
    path: 'public-profile/profiles/default',
    childrenIndex: 2,
  },
  {
    title: 'Account',
    icon: Settings,
    rootPath: '/account/',
    path: '/',
    childrenIndex: 3,
  },
  {
    title: 'Network',
    icon: Users,
    rootPath: '/network/',
    path: 'network/get-started',
    childrenIndex: 4,
  },
  {
    title: 'Store - Client',
    icon: ShoppingCart,
    rootPath: '/store-client/',
    path: 'store-client/home',
    childrenIndex: 4,
  },
  {
    title: 'Authentication',
    icon: Shield,
    rootPath: '/authentication/',
    path: 'authentication/get-started',
    childrenIndex: 5,
  },
];

