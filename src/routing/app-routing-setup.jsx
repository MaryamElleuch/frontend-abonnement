import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/auth/providers/AuthProvider';
import PlansClient from '@/pages/account/billing/plans/components/PlansClient';
import { AuthRouting } from '@/auth/auth-routing';
import RequireAuth from '@/auth/require-auth';
import { ErrorRouting } from '@/errors/error-routing';
import { Demo1Layout } from '@/layouts/demo1/layout';
import ClientDashboard from '@/pages/client-dashboard';
import EntrepriseDashboard from '@/pages/entreprise-dashboard';
import { DashboardPage, AllProductsPage } from '@/pages/store-admin';
import BillingClientPage from '@/pages/account/billing/enterprise/components/BillingClientPage';
import { Plans } from '@/pages/account/billing/plans/components/Plans';
import PlansEntreprise from '@/pages/account/billing/plans/components/PlansEntreprise';
import EntreprisePagePubliqueEdit from '@/pages/account/billing/basic/components/EntreprisePagePubliqueEdit';
import {
  StoreClientPage,
  SearchResultsGridPage,
  SearchResultsListPage,
  ProductDetailsPage,
  WishlistPage,
  OrderSummaryPage,
  ShippingInfoPage,
  PaymentMethodPage,
  OrderPlacedPage,
  MyOrdersPage,
  OrderReceiptPage,
} from '@/pages/store-client'; 
import EntrepriseShop from '@/pages/account/members/team-members/components/EntrepriseShop';
import PublicPricingPage from '@/pages/account/billing/basic/components/PublicPricingPage';
import PublicEntreprisePage  from '@/pages/account/billing/basic/components/PublicEntreprisePage';
import { TeamInfo } from '@/pages/account/members/team-info/components/team-info';
import { ClientInvoices } from '@/pages/account/members/team-info/components/ClientInvoices';
import {
  AccountGetStartedPage,
  AccountUserProfilePage,
  AccountCompanyProfilePage,
  AccountSettingsSidebarPage,
  AccountSettingsEnterprisePage,
  AccountSettingsPlainPage,
  AccountSettingsModalPage,
  AccountBasicPage,
  AccountEnterprisePage,
  AccountPlansPage,
  AccountHistoryPage,
  AccountSecurityGetStartedPage,
  AccountOverviewPage,
  AccountAllowedIPAddressesPage,
  AccountPrivacySettingsPage,
  AccountDeviceManagementPage,
  AccountBackupAndRecoveryPage,
  AccountCurrentSessionsPage,
  AccountSecurityLogPage,
  AccountTeamsStarterPage,
  AccountTeamsPage,
  AccountTeamInfoPage,
  AccountMembersStarterPage,
  AccountTeamMembersPage,
  AccountImportMembersPage,
  AccountRolesPage,
  AccountPermissionsTogglePage,
  AccountPermissionsCheckPage,
  AccountIntegrationsPage,
  AccountNotificationsPage,
  AccountApiKeysPage,
  AccountAppearancePage,
  AccountInviteAFriendPage,
  AccountActivityPage,
} from '@/pages/account';
import AbonnementsEntreprise from '@/pages/account/billing/basic/components/AbonnementsEntreprise';
import { BillingEnterprisePage } from '@/pages/account/billing/enterprise/components/BillingEnterprisePage';

import { ProfileDefaultPage as PublicProfileDefaultPage } from '@/pages/public-profile/profiles/default';
import { ProfileCompanyPage as PublicProfileCompanyPage } from '@/pages/public-profile/profiles/company';
import { ProjectColumn2Page as PublicProfileProjectsPage } from '@/pages/public-profile/projects';
import { CampaignsCardPage as PublicProfileCampaignsPage } from '@/pages/public-profile/campaigns';
import PayoutsPage from '@/pages/store-admin/dashboard/PayoutsPage';
import { NetworkGetStartedPage } from '@/pages/network';
import {
  NetworkAuthorPage,
  NetworkMiniCardsPage,
  NetworkNFTPage,
  NetworkSocialPage,
  NetworkUserCardsTeamCrewPage,
} from '@/pages/network/user-cards';
import { Upgrade } from '../pages/account/billing/enterprise/components/Upgrade';
import { Invoicing, Plan } from '../pages/account/billing/basic/components';
import { AccountTeamInfoContent } from '../pages/account/members/team-info/account-basic-content';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import PayoutDetailPage from '../pages/store-admin/dashboard/PayoutDetailPage';
import MesPayoutsPage from '../pages/store-admin/dashboard/MesPayouts';

function RoleHomeRedirect() {
  const { role } = useAuth();

  switch (role) {
    case 'ADMINISTRATEUR':
      return <Navigate to="/store-admin/dashboard" replace />;
    case 'PROPRIETAIRE':
      return <Navigate to="/entreprise/dashboard" replace />;
    case 'CLIENT':
      return <Navigate to="/client/dashboard" replace />;
    default:
      return <Navigate to="/auth/signin" replace />;
  }
}
// function AbonnementsClientsPage() {
//   const { state } = useLocation();

//   return (
//     <TeamInfo
//       selectedClient={state?.client}
//       isClientMode={true}
//     />
//   );
// }
function AbonnementsClientsPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="space-y-4">

      {/* 🔙 bouton retour */}
      <Button
        variant="outline"
        onClick={() => navigate('/entreprise/mes-clients')}
      >
        <ArrowLeft className="mr-2 size-4" />
        Retour
      </Button>

      <TeamInfo
        selectedClient={state?.client}
        isClientMode={true}
      />
    </div>
  );
}

// function FacturesClientsPage() {
//   const { state } = useLocation();

//   return <ClientInvoices client={state?.client} />;
// }
function FacturesClientsPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div className="space-y-4">

      {/* 🔙 bouton retour */}
      <Button
        variant="outline"
        onClick={() => navigate('/entreprise/mes-clients')}
      >
        <ArrowLeft className="mr-2 size-4" />
        Retour
      </Button>

      <ClientInvoices client={state?.client} />
    </div>
  );
}

export function AppRoutingSetup() {
//   function HomePageRedirect() {
//   const { role, user } = useAuth();

//   if (role === 'CLIENT') {
//     const slug =
//       user?.entreprise?.slug ||
//       user?.entrepriseSlug ||
//       localStorage.getItem('entrepriseSlug');

//     if (slug) {
//       return <Navigate to={`/${slug}`} replace />;
//     }
//   }

//   return <PublicPricingPage plans={[]} loading={false} companyName="BWS" />;
// }
function HomePageRedirect() {
  const { role, user } = useAuth();

  // 🔵 CLIENT connecté → slug entreprise
  if (role === 'CLIENT') {
    const slug =
      user?.entreprise?.slug ||
      user?.entrepriseSlug ||
      localStorage.getItem('entrepriseSlug');

    if (slug) {
      return <Navigate to={`/${slug}`} replace />;
    }
  }

  // 🟢 TOUS les autres (ou pas connecté)
  return <PublicPricingPage plans={[]} loading={false} companyName="BWS" />;
}
  return (
    <Routes>
      {/* Redirection après login selon rôle */}
      {/* <Route element={<RequireAuth />}>
        <Route path="/" element={<RoleHomeRedirect />} />
      </Route> */}
      {/* <Route
  path="/"
  element={<PublicPricingPage plans={[]} loading={false} companyName="BWS" />}
  
/> */}
<Route path="/" element={<HomePageRedirect />} />
      {/* ================= ADMINISTRATEUR ================= */}
      <Route
        path="/store-admin"
        element={<RequireAuth allowedRoles={['ADMINISTRATEUR']} />}
      >
        <Route element={<Demo1Layout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="entreprises" element={<AccountTeamMembersPage />} />
          <Route path="offres" element={<Plans />} />
          <Route path="payouts" element={<PayoutsPage />} />
          <Route path="payouts/:id" element={<PayoutDetailPage />} />

          <Route path="inventory/all-products" element={<AllProductsPage />} />
        </Route>
      </Route>

      {/* ================= PROPRIETAIRE ================= */}
      <Route
        path="/entreprise"
        element={<RequireAuth allowedRoles={['PROPRIETAIRE']} />}
      >
        <Route element={<Demo1Layout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<EntrepriseDashboard />} />
          <Route path="offres-disponibles" element={<PlansEntreprise />} />
          <Route path="mon-abonnement" element={<AccountBasicPage />} />
<Route path="mes-factures" element={<Navigate to="/account/billing/basic" replace />} />  
       <Route path="mes-offres" element={<AbonnementsEntreprise/>} />
         <Route path="mes-clients" element={<AccountTeamInfoContent />} />
<Route path="abonnements-clients" element={<AbonnementsClientsPage />} />
<Route path="factures-clients" element={<FacturesClientsPage />} />
<Route path="mes-payouts" element={<MesPayoutsPage />} />
<Route path="page-publique" element={<EntreprisePagePubliqueEdit />} />
        </Route>
      </Route>

      {/* ================= CLIENT ================= */}
      {/* <Route
        path="/store-client"
        element={<RequireAuth allowedRoles={['CLIENT']} />}
      >
        <Route element={<Demo1Layout />}>
          <Route index element={<Navigate to="home" replace />} />
          <Route path="home" element={<StoreClientPage />} />
          <Route path="search-results-grid" element={<SearchResultsGridPage />} />
          <Route path="search-results-list" element={<SearchResultsListPage />} />
          <Route path="product-details" element={<ProductDetailsPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="checkout/order-summary" element={<OrderSummaryPage />} />
          <Route path="checkout/shipping-info" element={<ShippingInfoPage />} />
          <Route path="checkout/payment-method" element={<PaymentMethodPage />} />
          <Route path="checkout/order-placed" element={<OrderPlacedPage />} />
          <Route path="my-orders" element={<MyOrdersPage />} />
          <Route path="order-receipt" element={<OrderReceiptPage />} />
        </Route>
      </Route> */}
      <Route
  path="/client"
  element={<RequireAuth allowedRoles={['CLIENT']} />}
>
  <Route element={<Demo1Layout />}>
<Route index element={<Navigate to="plans" replace />} />
    <Route path="dashboard" element={<ClientDashboard />} />
    <Route path="plans" element={<PlansClient />} />
    <Route path="Paiements" element={<BillingClientPage />} />
    <Route path="factures" element={<Upgrade />} /> 
  </Route>
</Route>

      {/* ================= ROUTES GLOBALES DU TEMPLATE ================= */}
      <Route element={<RequireAuth />}>
        <Route element={<Demo1Layout />}>
          {/* ACCOUNT / HOME */}
          <Route path="/account/home/get-started" element={<AccountGetStartedPage />} />
          <Route path="/account/home/user-profile" element={<AccountUserProfilePage />} />
          <Route path="/account/home/company-profile" element={<AccountCompanyProfilePage />} />
          <Route path="/account/home/settings-sidebar" element={<AccountSettingsSidebarPage />} />
          <Route path="/account/home/settings-enterprise" element={<AccountSettingsEnterprisePage />} />
          <Route path="/account/home/settings-plain" element={<AccountSettingsPlainPage />} />
          <Route path="/account/home/settings-modal" element={<AccountSettingsModalPage />} />

          {/* ACCOUNT / BILLING */}
          <Route path="/account/billing/basic" element={<AccountBasicPage />} />
          <Route path="/account/billing/enterprise" element={<AccountEnterprisePage />} />
          <Route
            path="/account/billing/enterprise/:id"
            element={<BillingEnterprisePage />}
          />
          <Route
  path="/account/billing/enterprise/:id/shop"
  element={<EntrepriseShop />}
/>
          <Route
  path="/account/billing/gestion-abonnements"
  element={<RequireAuth allowedRoles={['PROPRIETAIRE']} />}
>
  <Route index element={<AbonnementsEntreprise />} />
</Route>
<Route
  path="/account/billing/plans"
  element={
    <RequireAuth allowedRoles={['ADMINISTRATEUR', 'PROPRIETAIRE' , 'CLIENT' ]} />
  }
>
  <Route index element={<AccountPlansPage />} />
</Route>
          <Route path="/account/billing/history" element={<AccountHistoryPage />} />

          {/* ACCOUNT / SECURITY */}
          <Route path="/account/security/get-started" element={<AccountSecurityGetStartedPage />} />
          <Route path="/account/security/overview" element={<AccountOverviewPage />} />
          <Route path="/account/security/allowed-ip-addresses" element={<AccountAllowedIPAddressesPage />} />
          <Route path="/account/security/privacy-settings" element={<AccountPrivacySettingsPage />} />
          <Route path="/account/security/device-management" element={<AccountDeviceManagementPage />} />
          <Route path="/account/security/backup-and-recovery" element={<AccountBackupAndRecoveryPage />} />
          <Route path="/account/security/current-sessions" element={<AccountCurrentSessionsPage />} />
          <Route path="/account/security/security-log" element={<AccountSecurityLogPage />} />

          {/* ACCOUNT / MEMBERS */}
          <Route path="/account/members/team-starter" element={<AccountTeamsStarterPage />} />
          <Route path="/account/members/teams" element={<AccountTeamsPage />} />
          <Route path="/account/members/team-info" element={<AccountTeamInfoPage />} />
          <Route path="/account/members/members-starter" element={<AccountMembersStarterPage />} />
          <Route path="/account/members/team-members" element={<AccountTeamMembersPage />} />
          <Route path="/account/members/import-members" element={<AccountImportMembersPage />} />
          <Route path="/account/members/roles" element={<AccountRolesPage />} />
          <Route path="/account/members/permissions-toggle" element={<AccountPermissionsTogglePage />} />
          <Route path="/account/members/permissions-check" element={<AccountPermissionsCheckPage />} />

          {/* ACCOUNT / AUTRES */}
          <Route path="/account/integrations" element={<AccountIntegrationsPage />} />
          <Route path="/account/notifications" element={<AccountNotificationsPage />} />
          <Route path="/account/api-keys" element={<AccountApiKeysPage />} />
          <Route path="/account/appearance" element={<AccountAppearancePage />} />
          <Route path="/account/invite-a-friend" element={<AccountInviteAFriendPage />} />
          <Route path="/account/activity" element={<AccountActivityPage />} />

          {/* PUBLIC PROFILE */}
          <Route path="/public-profile/profiles/default" element={<PublicProfileDefaultPage />} />
          <Route path="/public-profile/profiles/company" element={<PublicProfileCompanyPage />} />
          <Route path="/public-profile/projects" element={<PublicProfileProjectsPage />} />
          <Route path="/public-profile/campaigns" element={<PublicProfileCampaignsPage />} />

          {/* NETWORK */}
          <Route path="/network/get-started" element={<NetworkGetStartedPage />} />
          <Route path="/network/author" element={<NetworkAuthorPage />} />
          <Route path="/network/mini-cards" element={<NetworkMiniCardsPage />} />
          <Route path="/network/nft" element={<NetworkNFTPage />} />
          <Route path="/network/social" element={<NetworkSocialPage />} />
          <Route path="/network/team-crew" element={<NetworkUserCardsTeamCrewPage />} />
        </Route>
      </Route>

      {/* Routes publiques */}
      <Route path="/auth/*" element={<AuthRouting />} />
      <Route path="/:entrepriseSlug/auth/*" element={<AuthRouting />} />
      <Route path="/:entrepriseSlug" element={<PublicEntreprisePage />} />

      <Route path="/error/*" element={<ErrorRouting />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/error/404" replace />} />
    </Routes>
  );
}