
// import { useEffect, useState } from 'react';
// import { useAuth } from '@/auth/providers/AuthProvider';
// import { loginRequest } from '@/auth/lib/authService';
// import { zodResolver } from '@hookform/resolvers/zod';
// import {
//   AlertCircle, Check, Eye, EyeOff, LoaderCircleIcon,
//   Building2, Users, TrendingUp, ShieldCheck, ArrowRight,
//   CheckCircle2, Clock, Smartphone, Lock, Mail,
// } from 'lucide-react';
// import { useForm } from 'react-hook-form';
// import { Link, useNavigate, useSearchParams, useParams } from 'react-router-dom';
// import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
// import { Button } from '@/components/ui/button';
// import { Checkbox } from '@/components/ui/checkbox';
// import {
//   Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
// } from '@/components/ui/form';
// import { Input } from '@/components/ui/input';
// import { getSigninSchema } from '../forms/signin-schema';
// import { getEntrepriseBySlug } from '@/services/entrepriseService';

// const BWS_LOGO = 'data:image/png;base64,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';

// const API_URL = 'http://localhost:3000';

// // ─── Helpers ──────────────────────────────────────────────────────────────────
// const hexToRgba = (hex, opacity = 1) => {
//   if (!hex || typeof hex !== 'string') return `rgba(37,99,235,${opacity})`;
//   const c = hex.replace('#', '');
//   if (c.length !== 6) return `rgba(37,99,235,${opacity})`;
//   const r = parseInt(c.slice(0, 2), 16);
//   const g = parseInt(c.slice(2, 4), 16);
//   const b = parseInt(c.slice(4, 6), 16);
//   return `rgba(${r},${g},${b},${opacity})`;
// };

// const getLogoSrc = (logo) => {
//   if (!logo) return null;
//   if (logo.startsWith('http')) return logo;
//   if (logo.startsWith('/uploads')) return `${API_URL}${logo}`;
//   return logo;
// };

// // ─── Shared visual atoms ──────────────────────────────────────────────────────
// const LeftPanel = ({ children, bg = '#0f172a' }) => (
//   <div
//     className="hidden lg:flex w-[52%] min-w-[52%] relative overflow-hidden flex-col justify-between p-14"
//     style={{ background: bg }}
//   >
//     {/* subtle grid overlay */}
//     <div
//       className="pointer-events-none absolute inset-0"
//       style={{
//         backgroundImage:
//           'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)',
//         backgroundSize: '40px 40px',
//       }}
//     />
//     {children}
//   </div>
// );

// const RightPanel = ({ children }) => (
//   <div className="flex flex-1 items-center justify-center overflow-y-auto bg-[#f8fafc] p-8 lg:p-12">
//     <div className="w-full max-w-[420px]">
//       {children}
//     </div>
//   </div>
// );

// const FormCard = ({ children }) => (
//   <div
//     className="rounded-2xl bg-white p-8 lg:p-10"
//     style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e8eaf0' }}
//   >
//     {children}
//   </div>
// );

// // ─── CLIENT LAYOUT ────────────────────────────────────────────────────────────
// const ClientLoginLayout = ({ children, entreprise, primaryColor }) => {
//   const logoSrc = getLogoSrc(entreprise?.logo);
//   const c = primaryColor || '#2563eb';

//   const features = [
//     { icon: ShieldCheck,   label: 'Paiement sécurisé',  sub: 'Stripe PCI-DSS' },
//     { icon: CheckCircle2,  label: 'Contrats auto',       sub: 'Sans paperasse'  },
//     { icon: Clock,         label: 'Accès 24 / 7',        sub: 'À vos documents' },
//     { icon: Smartphone,    label: 'Mobile ready',        sub: 'Accessible partout' },
//   ];

//   const stats = [
//     { value: '+250',  label: 'Clients actifs'     },
//     { value: '50 k+', label: 'Transactions / mois' },
//     { value: '99.9 %',label: 'Disponibilité'       },
//   ];

//   return (
//     <div className="fixed inset-0 z-50 flex min-h-screen w-screen overflow-hidden">
//       {/* ── Left ── */}
//       <LeftPanel bg={`linear-gradient(150deg, ${c} 0%, ${hexToRgba(c, 0.75)} 100%)`}>
//         {/* Logo */}
//         <div className="flex items-center gap-3 relative z-10">
//           {logoSrc ? (
//             <img
//               src={logoSrc}
//               alt={entreprise?.nom}
//               className="h-11 w-auto rounded-xl object-contain"
//               style={{ background: 'rgba(255,255,255,0.15)', padding: 6 }}
//             />
//           ) : (
//             <div
//               className="flex h-11 w-11 items-center justify-center rounded-xl"
//               style={{ background: 'rgba(255,255,255,0.15)' }}
//             >
//               <Building2 className="h-5 w-5 text-white" />
//             </div>
//           )}
//           <span className="text-xl font-semibold text-white tracking-tight">
//             {entreprise?.nom || 'Espace client'}
//           </span>
//         </div>

//         {/* Copy */}
//         <div className="relative z-10 space-y-6">
//           <div>
//             <div
//               className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium"
//               style={{ background: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.9)' }}
//             >
//               <span
//                 className="h-1.5 w-1.5 rounded-full"
//                 style={{ background: 'rgba(255,255,255,0.7)' }}
//               />
//               Espace client sécurisé
//             </div>
//             <h2 className="text-3xl font-bold text-white leading-snug">
//               Bienvenue sur<br />
//               l'espace client de<br />
//               <span style={{ opacity: .8 }}>{entreprise?.nom}</span>
//             </h2>
//             <p className="mt-4 text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>
//               Accédez à vos abonnements, gérez vos contrats et suivez vos paiements.
//             </p>
//           </div>

//           {/* Feature grid */}
//           <div className="grid grid-cols-2 gap-3">
//             {features.map(({ icon: Icon, label, sub }, i) => (
//               <div
//                 key={i}
//                 className="flex items-center gap-3 rounded-xl p-3"
//                 style={{ background: 'rgba(255,255,255,0.1)' }}
//               >
//                 <div
//                   className="flex h-8 w-8 items-center justify-center rounded-lg shrink-0"
//                   style={{ background: 'rgba(255,255,255,0.15)' }}
//                 >
//                   <Icon className="h-4 w-4 text-white" />
//                 </div>
//                 <div>
//                   <p className="text-xs font-semibold text-white">{label}</p>
//                   <p className="text-[11px]" style={{ color: 'rgba(255,255,255,0.55)' }}>{sub}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Stats */}
//         <div
//           className="relative z-10 flex gap-8 pt-6"
//           style={{ borderTop: '1px solid rgba(255,255,255,0.15)' }}
//         >
//           {stats.map((s, i) => (
//             <div key={i}>
//               <p className="text-xl font-bold text-white">{s.value}</p>
//               <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.55)' }}>{s.label}</p>
//             </div>
//           ))}
//         </div>
//       </LeftPanel>

//       {/* ── Right ── */}
//       <RightPanel>
//         {/* Mobile logo */}
//         <div className="mb-6 flex items-center gap-3 lg:hidden">
//           {logoSrc
//             ? <img src={logoSrc} alt={entreprise?.nom} className="h-9 w-auto rounded-lg" />
//             : <div className="flex h-9 w-9 items-center justify-center rounded-lg" style={{ background: c }}><Building2 className="h-4 w-4 text-white" /></div>
//           }
//           <div>
//             <p className="text-sm font-semibold text-slate-900">{entreprise?.nom}</p>
//             <p className="text-xs text-slate-400">Espace client</p>
//           </div>
//         </div>

//         <FormCard>{children}</FormCard>
//         <p className="mt-5 text-center text-xs text-slate-400">
//           En vous connectant, vous acceptez nos conditions d'utilisation.
//         </p>
//       </RightPanel>
//     </div>
//   );
// };

// // ─── ADMIN / ENTERPRISE LAYOUT ────────────────────────────────────────────────
// const AdminLoginLayout = ({ children }) => {
//   const stats = [
//     { icon: Building2, value: '+250',  label: 'Entreprises'   },
//     { icon: Users,     value: '+10 k', label: 'Clients'        },
//     { icon: TrendingUp,value: '99.9 %',label: 'Disponibilité'  },
//   ];

//   return (
//     <div className="fixed inset-0 z-50 flex min-h-screen w-screen overflow-hidden">
//       {/* ── Left ── */}
//       <LeftPanel>
//         {/* Logo BWS */}
//         <div className="relative z-10">
//           <img src={BWS_LOGO} alt="BWS" className="h-10 w-auto object-contain" />
//         </div>

//         {/* Copy */}
//         <div className="relative z-10 space-y-6">
//           <div>
//             <div
//               className="mb-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium"
//               style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.7)' }}
//             >
//               <ShieldCheck className="h-3 w-3" />
//               Plateforme sécurisée
//             </div>
//             <h2 className="text-3xl font-bold text-white leading-snug">
//               Gérez vos abonnements<br />
//               en toute simplicité
//             </h2>
//             <p className="mt-4 text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)' }}>
//               Solution complète pour la gestion d'abonnements, paiements et contrats électroniques.
//             </p>
//           </div>

//           {/* Stat cards */}
//           <div className="grid grid-cols-3 gap-3">
//             {stats.map(({ icon: Icon, value, label }, i) => (
//               <div
//                 key={i}
//                 className="rounded-xl p-4"
//                 style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}
//               >
//                 <Icon className="h-5 w-5 text-orange-400 mb-3" />
//                 <p className="text-xl font-bold text-white">{value}</p>
//                 <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>{label}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Trust strip */}
//         <div
//           className="relative z-10 flex items-center gap-3 text-xs pt-6"
//           style={{ borderTop: '1px solid rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.35)' }}
//         >
//           <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Paiement sécurisé</span>
//           <span>·</span>
//           <span>Contrats automatiques</span>
//           <span>·</span>
//           <span>Signature électronique</span>
//         </div>
//       </LeftPanel>

//       {/* ── Right ── */}
//       <RightPanel>
//         {/* Mobile logo */}
//         <div className="mb-6 flex justify-center lg:hidden">
//           <img src={BWS_LOGO} alt="BWS" className="h-9 w-auto" />
//         </div>

//         <FormCard>{children}</FormCard>
//         <p className="mt-5 text-center text-xs text-slate-400">
//           En vous connectant, vous acceptez nos conditions d'utilisation.
//         </p>
//       </RightPanel>
//     </div>
//   );
// };

// // ─── LOGIN FORM ───────────────────────────────────────────────────────────────
// const LoginForm = ({
//   onSubmit, isProcessing, error, successMessage,
//   setError, setSuccessMessage, isClientLogin,
//   entrepriseSlug, primaryColor = '#2563eb',
// }) => {
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const accent = isClientLogin ? primaryColor : '#ea580c';

//   const form = useForm({
//     resolver: zodResolver(getSigninSchema()),
//     defaultValues: { email: '', password: '', rememberMe: true },
//   });

//   return (
//     <Form {...form}>
//       <form onSubmit={form.handleSubmit(onSubmit)} className="block w-full space-y-5">

//         {/* Heading */}
//         <div className="pb-2">
//           <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
//             {isClientLogin ? 'Espace client' : 'Connexion'}
//           </h1>
//           <p className="mt-1 text-sm text-slate-500">
//             {isClientLogin
//               ? 'Connectez-vous à votre espace personnel'
//               : 'Connectez-vous avec vos identifiants'}
//           </p>
//         </div>

//         {/* Divider */}
//         <div className="h-px bg-slate-100" />

//         {/* Alerts */}
//         {error && (
//           <Alert variant="destructive" appearance="light" onClose={() => setError(null)}>
//             <AlertIcon><AlertCircle /></AlertIcon>
//             <AlertTitle>{error}</AlertTitle>
//           </Alert>
//         )}
//         {successMessage && (
//           <Alert appearance="light" onClose={() => setSuccessMessage(null)}>
//             <AlertIcon><Check /></AlertIcon>
//             <AlertTitle>{successMessage}</AlertTitle>
//           </Alert>
//         )}

//         {/* Email */}
//         <FormField
//           control={form.control}
//           name="email"
//           render={({ field }) => (
//             <FormItem>
//               <FormLabel className="flex items-center gap-1.5 text-slate-700 text-xs font-medium">
//                 <Mail className="h-3.5 w-3.5 text-slate-400" /> Adresse email
//               </FormLabel>
//               <FormControl>
//                 <Input placeholder="exemple@email.com" {...field} />
//               </FormControl>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         {/* Password */}
//         <FormField
//           control={form.control}
//           name="password"
//           render={({ field }) => (
//             <FormItem>
//               <div className="flex items-center justify-between">
//                 <FormLabel className="flex items-center gap-1.5 text-slate-700 text-xs font-medium">
//                   <Lock className="h-3.5 w-3.5 text-slate-400" /> Mot de passe
//                 </FormLabel>
//                 <Link
//                   to={isClientLogin ? `/${entrepriseSlug}/auth/reset-password` : '/auth/reset-password'}
//                   className="text-xs font-medium hover:underline"
//                   style={{ color: accent }}
//                 >
//                   Mot de passe oublié ?
//                 </Link>
//               </div>
//               <div className="relative">
//                 <Input
//                   placeholder="Votre mot de passe"
//                   type={passwordVisible ? 'text' : 'password'}
//                   {...field}
//                 />
//                 <Button
//                   type="button" variant="ghost" mode="icon"
//                   onClick={() => setPasswordVisible(!passwordVisible)}
//                   className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
//                 >
//                   {passwordVisible
//                     ? <EyeOff className="text-muted-foreground" />
//                     : <Eye className="text-muted-foreground" />}
//                 </Button>
//               </div>
//               <FormMessage />
//             </FormItem>
//           )}
//         />

//         {/* Remember me */}
//         <FormField
//           control={form.control}
//           name="rememberMe"
//           render={({ field }) => (
//             <FormItem className="flex flex-row items-center gap-2.5">
//               <FormControl>
//                 <Checkbox checked={field.value} onCheckedChange={field.onChange} />
//               </FormControl>
//               <FormLabel className="cursor-pointer text-sm font-normal text-slate-600 !mt-0">
//                 Se souvenir de moi
//               </FormLabel>
//             </FormItem>
//           )}
//         />

//         {/* Submit */}
//         <Button
//           type="submit"
//           className="w-full h-11 text-sm font-semibold text-white border-none transition-opacity hover:opacity-90"
//           style={{ background: isClientLogin ? accent : 'linear-gradient(135deg,#f97316,#ea580c)', boxShadow: `0 4px 14px ${hexToRgba(accent, 0.35)}` }}
//           disabled={isProcessing}
//         >
//           {isProcessing ? (
//             <span className="flex items-center gap-2">
//               <LoaderCircleIcon className="h-4 w-4 animate-spin" /> Connexion en cours…
//             </span>
//           ) : (
//             <span className="flex items-center gap-2">
//               Se connecter <ArrowRight className="h-4 w-4" />
//             </span>
//           )}
//         </Button>

//         {/* Sign-up link */}
//         <p className="text-center text-sm text-slate-500">
//           Vous n'avez pas de compte ?{' '}
//           <Link
//             to={isClientLogin ? `/${entrepriseSlug}/auth/signup` : '/auth/signup'}
//             className="font-semibold hover:underline"
//             style={{ color: accent }}
//           >
//             Créer un compte
//           </Link>
//         </p>
//       </form>
//     </Form>
//   );
// };

// // ─── MAIN PAGE ────────────────────────────────────────────────────────────────
// export function SignInPage() {
//   const [searchParams] = useSearchParams();
//   const { entrepriseSlug: entrepriseSlugFromUrl } = useParams();
//   const isClientLogin = !!entrepriseSlugFromUrl;
//   const navigate = useNavigate();
//   const { login, logout } = useAuth();

//   const [isProcessing, setIsProcessing] = useState(false);
//   const [error, setError] = useState(null);
//   const [successMessage, setSuccessMessage] = useState(null);
//   const [entreprise, setEntreprise] = useState(null);
//   const [loadingEntreprise, setLoadingEntreprise] = useState(false);

//   useEffect(() => {
//     if (isClientLogin && entrepriseSlugFromUrl) {
//       setLoadingEntreprise(true);
//       getEntrepriseBySlug(entrepriseSlugFromUrl)
//         .then((data) => {
//           setEntreprise(data);
//           if (data?.couleurPrincipale) localStorage.setItem('entrepriseColor', data.couleurPrincipale);
//         })
//         .catch(console.error)
//         .finally(() => setLoadingEntreprise(false));
//     }
//   }, [isClientLogin, entrepriseSlugFromUrl]);

//   useEffect(() => {
//     const pwdReset = searchParams.get('pwd_reset');
//     const errorParam = searchParams.get('error');
//     const errorDescription = searchParams.get('error_description');
//     if (pwdReset === 'success') setSuccessMessage('Votre mot de passe a été réinitialisé avec succès.');
//     if (errorParam) setError(errorDescription || "Erreur d'authentification.");
//   }, [searchParams]);

//   const primaryColor = entreprise?.couleurPrincipale || '#2563eb';

//   async function onSubmit(values) {
//     try {
//       setIsProcessing(true);
//       setError(null);

//       const entrepriseSlug = isClientLogin ? entrepriseSlugFromUrl : undefined;
//       const auth = await loginRequest({ email: values.email, motDePasse: values.password, entrepriseSlug });

//       const userRole = auth.user?.role;
//       const couleurEntreprise = auth.user?.entreprise?.couleurPrincipale || auth.entreprise?.couleurPrincipale || auth.user?.couleurPrincipale;
//       if (couleurEntreprise) { localStorage.setItem('entrepriseColor', couleurEntreprise); localStorage.setItem('couleurPrincipale', couleurEntreprise); }

//       const userEntrepriseSlug = auth.user?.entreprise?.slug || auth.entreprise?.slug || auth.user?.entrepriseSlug;
//       if (userEntrepriseSlug) localStorage.setItem('entrepriseSlug', userEntrepriseSlug);
//       if (userEntrepriseSlug || entrepriseSlugFromUrl) localStorage.setItem('lastEntrepriseSlug', userEntrepriseSlug || entrepriseSlugFromUrl);

//       if (isClientLogin) {
//         if (userRole !== 'CLIENT' && userRole !== 'PROPRIETAIRE') {
//           const lastSlug = localStorage.getItem('lastEntrepriseSlug');
//           localStorage.clear(); if (lastSlug) localStorage.setItem('lastEntrepriseSlug', lastSlug);
//           setError('Cette page est réservée aux clients.'); return;
//         }
//         if (userEntrepriseSlug !== entrepriseSlugFromUrl) {
//           const lastSlug = localStorage.getItem('lastEntrepriseSlug');
//           localStorage.clear(); if (lastSlug) localStorage.setItem('lastEntrepriseSlug', lastSlug);
//           setError(`Vous ne pouvez pas vous connecter depuis la page de ${entrepriseSlugFromUrl}.`); return;
//         }
//       }

//       if (!isClientLogin && userRole === 'CLIENT') {
//         const lastSlug = localStorage.getItem('lastEntrepriseSlug');
//         localStorage.clear(); if (lastSlug) localStorage.setItem('lastEntrepriseSlug', lastSlug);
//         setError('Les clients doivent se connecter depuis la page de leur entreprise.'); return;
//       }

//       const token = auth.access_token || auth.token || auth.accessToken;
//       if (token) localStorage.setItem('accessToken', token);

//       if (userRole === 'PROPRIETAIRE') {
//         const entrepriseId = auth.user?.entrepriseId || auth.user?.entreprise?.id || auth.user?.id || auth.user?.sub;
//         if (entrepriseId) localStorage.setItem('entrepriseId', entrepriseId);
//       }
//       if (userRole === 'CLIENT') {
//         const clientId = auth.user?.id || auth.user?.sub || auth.user?.userId;
//         if (clientId) localStorage.setItem('clientId', clientId);
//       }

//       login(auth);

//       if (userRole === 'ADMINISTRATEUR') navigate('/store-admin/dashboard', { replace: true });
//       else if (userRole === 'PROPRIETAIRE') navigate('/entreprise/dashboard', { replace: true });
//       else if (userRole === 'CLIENT') navigate('/client/plans', { replace: true });
//       else navigate('/auth/signin', { replace: true });
//     } catch (err) {
//       const message = err?.response?.data?.message || err?.message || 'Une erreur est survenue';
//       setError(Array.isArray(message) ? message.join(', ') : message);
//     } finally {
//       setIsProcessing(false);
//     }
//   }

//   const formProps = { onSubmit, isProcessing, error, successMessage, setError, setSuccessMessage };

//   if (isClientLogin && loadingEntreprise) {
//     return (
//       <div className="flex h-screen items-center justify-center bg-[#f8fafc]">
//         <div className="text-center">
//           <div className="inline-block h-10 w-10 animate-spin rounded-full border-[3px] border-orange-500 border-t-transparent" />
//           <p className="mt-4 text-sm text-slate-400">Chargement…</p>
//         </div>
//       </div>
//     );
//   }

//   if (isClientLogin) {
//     return (
//       <ClientLoginLayout entreprise={entreprise} primaryColor={primaryColor}>
//         <LoginForm {...formProps} isClientLogin={true} entrepriseSlug={entrepriseSlugFromUrl} primaryColor={primaryColor} />
//       </ClientLoginLayout>
//     );
//   }

//   return (
//     <AdminLoginLayout>
//       <LoginForm {...formProps} isClientLogin={false} entrepriseSlug={null} primaryColor="#f97316" />
//     </AdminLoginLayout>
//   );
// }
import { useEffect, useState } from 'react';
import { useAuth } from '@/auth/providers/AuthProvider';
import { loginRequest } from '@/auth/lib/authService';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle, Check, Eye, EyeOff, LoaderCircleIcon,
  Building2, Users, TrendingUp, ShieldCheck, ArrowRight,
  CheckCircle2, Clock, Smartphone, Lock, Mail,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams, useParams } from 'react-router-dom';
import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { getSigninSchema } from '../forms/signin-schema';
import { getEntrepriseBySlug } from '@/services/entrepriseService';


const API_URL = 'http://localhost:3000';

// ─── Helpers ──────────────────────────────────────────────────────────────────
const hexToRgba = (hex, opacity = 1) => {
  if (!hex || typeof hex !== 'string') return `rgba(37,99,235,${opacity})`;
  const c = hex.replace('#', '');
  if (c.length !== 6) return `rgba(37,99,235,${opacity})`;
  const r = parseInt(c.slice(0, 2), 16);
  const g = parseInt(c.slice(2, 4), 16);
  const b = parseInt(c.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${opacity})`;
};

const getLogoSrc = (logo) => {
  if (!logo) return null;
  if (logo.startsWith('http')) return logo;
  if (logo.startsWith('/uploads')) return `${API_URL}${logo}`;
  return logo;
};

// ─── COMPOSANT CLIENT - DESIGN CENTRÉ PARFAIT ─────────────────────────────────
const ClientLoginLayout = ({ children, entreprise, primaryColor }) => {
  const logoSrc = getLogoSrc(entreprise?.logo);
  const c = primaryColor || '#2563eb';

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 overflow-auto">
      <div className="w-full max-w-md mx-auto p-4 sm:p-6">
        {/* Logo et branding */}
        <div className="text-center mb-8">
          {logoSrc ? (
            <img     src="/media/app/bws.jpg"
 alt={entreprise?.nom} className="h-12 w-auto mx-auto" />
          ) : (
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 shadow-lg">
              <Building2 className="h-6 w-6 text-white" />
            </div>
          )}
          <h1 className="mt-4 text-2xl font-bold text-slate-800">{entreprise?.nom || 'Espace client'}</h1>
          <p className="mt-1 text-sm text-slate-500">Connectez-vous à votre espace sécurisé</p>
        </div>

        {/* Carte du formulaire */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          {children}
        </div>
        
        {/* Footer */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Sécurisé</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> 24/7</span>
            <span>•</span>
            <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Conforme RGPD</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── COMPOSANT ADMIN - DESIGN CENTRÉ PARFAIT ───────────────────────────────────
const AdminLoginLayout = ({ children }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50 overflow-auto">
      <div className="w-full max-w-md mx-auto p-4 sm:p-6">
        {/* Logo BWS */}
        <div className="text-center mb-8">
          <img  src="/media/app/bws.jpg" alt="BWS" className="h-12 w-auto mx-auto" />
          <h1 className="mt-4 text-2xl font-bold text-slate-800">BWS Platform</h1>
          <p className="mt-1 text-sm text-slate-500">Gestion complète des abonnements</p>
        </div>

        {/* Carte du formulaire */}
        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          {children}
        </div>
        
        {/* Footer */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Paiement sécurisé</span>
            <span>•</span>
            <span className="flex items-center gap-1"><Smartphone className="h-3 w-3" /> Mobile ready</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── FORMULAIRE DE CONNEXION OPTIMISÉ ──────────────────────────────────────────
const LoginForm = ({
  onSubmit, isProcessing, error, successMessage,
  setError, setSuccessMessage, isClientLogin,
  entrepriseSlug, primaryColor = '#2563eb',
}) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const accent = isClientLogin ? primaryColor : '#f97316';

  const form = useForm({
    resolver: zodResolver(getSigninSchema()),
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        {/* En-tête du formulaire */}
        <div className="text-center pb-2">
          <h2 className="text-xl font-semibold text-slate-800">
            {isClientLogin ? 'Bon retour !' : 'Connexion'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isClientLogin 
              ? 'Connectez-vous à votre espace personnel'
              : 'Connectez-vous pour gérer votre plateforme'}
          </p>
        </div>

        {/* Alertes */}
        {error && (
          <Alert variant="destructive" className="border-red-200 bg-red-50">
            <AlertIcon><AlertCircle className="h-4 w-4 text-red-600" /></AlertIcon>
            <AlertTitle className="text-sm text-red-800">{error}</AlertTitle>
          </Alert>
        )}
        {successMessage && (
          <Alert className="border-green-200 bg-green-50">
            <AlertIcon><Check className="h-4 w-4 text-green-600" /></AlertIcon>
            <AlertTitle className="text-sm text-green-800">{successMessage}</AlertTitle>
          </Alert>
        )}

        {/* Email */}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-slate-700">
                Adresse email
              </FormLabel>
              <FormControl>
                <Input 
                  placeholder="exemple@email.com" 
                  className="h-10 border-slate-200 focus:border-blue-400 focus:ring-blue-400"
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Mot de passe */}
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <div className="flex items-center justify-between">
                <FormLabel className="text-sm font-medium text-slate-700">
                  Mot de passe
                </FormLabel>
                <Link
                  to={isClientLogin ? `/${entrepriseSlug}/auth/reset-password` : '/auth/reset-password'}
                  className="text-xs text-blue-600 hover:underline"
                  style={{ color: accent }}
                >
                  Mot de passe oublié ?
                </Link>
              </div>
              <div className="relative">
                <Input
                  type={passwordVisible ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="h-10 border-slate-200 pr-10 focus:border-blue-400 focus:ring-blue-400"
                  {...field}
                />
                <button
                  type="button"
                  onClick={() => setPasswordVisible(!passwordVisible)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {passwordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Remember me */}
        <div className="flex items-center gap-2">
          <Checkbox 
            id="remember" 
            checked={form.watch('rememberMe')}
            onCheckedChange={(checked) => form.setValue('rememberMe', checked)}
            className="border-slate-300"
          />
          <label htmlFor="remember" className="text-sm text-slate-600 cursor-pointer">
            Se souvenir de moi
          </label>
        </div>

        {/* Bouton de connexion */}
        <Button
          type="submit"
          disabled={isProcessing}
          className="h-10 w-full text-sm font-semibold text-white transition-all hover:opacity-90 shadow-md"
          style={{ background: `linear-gradient(135deg, ${accent}, ${hexToRgba(accent, 0.8)})` }}
        >
          {isProcessing ? (
            <span className="flex items-center justify-center gap-2">
              <LoaderCircleIcon className="h-4 w-4 animate-spin" />
              Connexion en cours...
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              Se connecter
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </Button>

        {/* Lien création compte */}
        <p className="text-center text-sm text-slate-500 pt-2">
          Vous n'avez pas de compte ?{' '}
          <Link
            to={isClientLogin ? `/${entrepriseSlug}/auth/signup` : '/auth/signup'}
            className="font-semibold hover:underline"
            style={{ color: accent }}
          >
            Créer un compte
          </Link>
        </p>
      </form>
    </Form>
  );
};

// ─── PAGE PRINCIPALE ──────────────────────────────────────────────────────────
export function SignInPage() {
  const [searchParams] = useSearchParams();
  const { entrepriseSlug: entrepriseSlugFromUrl } = useParams();
  const isClientLogin = !!entrepriseSlugFromUrl;
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [entreprise, setEntreprise] = useState(null);
  const [loadingEntreprise, setLoadingEntreprise] = useState(false);

  useEffect(() => {
    if (isClientLogin && entrepriseSlugFromUrl) {
      setLoadingEntreprise(true);
      getEntrepriseBySlug(entrepriseSlugFromUrl)
        .then((data) => {
          setEntreprise(data);
          if (data?.couleurPrincipale) {
            localStorage.setItem('entrepriseColor', data.couleurPrincipale);
          }
        })
        .catch((err) => {
          console.error('Erreur chargement entreprise:', err);
          setError('Impossible de charger l\'espace entreprise');
        })
        .finally(() => setLoadingEntreprise(false));
    }
  }, [isClientLogin, entrepriseSlugFromUrl]);

  useEffect(() => {
    const pwdReset = searchParams.get('pwd_reset');
    const errorParam = searchParams.get('error');
    const errorDescription = searchParams.get('error_description');
    if (pwdReset === 'success') {
      setSuccessMessage('Votre mot de passe a été réinitialisé avec succès.');
    }
    if (errorParam) {
      setError(errorDescription || "Erreur d'authentification.");
    }
  }, [searchParams]);

  const primaryColor = entreprise?.couleurPrincipale || '#2563eb';

  async function onSubmit(values) {
    try {
      setIsProcessing(true);
      setError(null);

      const entrepriseSlug = isClientLogin ? entrepriseSlugFromUrl : undefined;
      const auth = await loginRequest({ 
        email: values.email, 
        motDePasse: values.password, 
        entrepriseSlug 
      });

      const userRole = auth.user?.role;
      const couleurEntreprise = auth.user?.entreprise?.couleurPrincipale || 
                               auth.entreprise?.couleurPrincipale || 
                               auth.user?.couleurPrincipale;
      
      if (couleurEntreprise) {
        localStorage.setItem('entrepriseColor', couleurEntreprise);
        localStorage.setItem('couleurPrincipale', couleurEntreprise);
      }

      const userEntrepriseSlug = auth.user?.entreprise?.slug || 
                                auth.entreprise?.slug || 
                                auth.user?.entrepriseSlug;
      
      if (userEntrepriseSlug) {
        localStorage.setItem('entrepriseSlug', userEntrepriseSlug);
      }
      if (userEntrepriseSlug || entrepriseSlugFromUrl) {
        localStorage.setItem('lastEntrepriseSlug', userEntrepriseSlug || entrepriseSlugFromUrl);
      }

      // Validation des droits d'accès
      if (isClientLogin) {
        if (userRole !== 'CLIENT' && userRole !== 'PROPRIETAIRE') {
          setError('Cette page est réservée aux clients.');
          setIsProcessing(false);
          return;
        }
        if (userEntrepriseSlug !== entrepriseSlugFromUrl) {
          setError(`Vous ne pouvez pas vous connecter depuis la page de ${entrepriseSlugFromUrl}.`);
          setIsProcessing(false);
          return;
        }
      }

      if (!isClientLogin && userRole === 'CLIENT') {
        setError('Les clients doivent se connecter depuis la page de leur entreprise.');
        setIsProcessing(false);
        return;
      }

      // Stockage du token
      const token = auth.access_token || auth.token || auth.accessToken;
      if (token) {
        localStorage.setItem('accessToken', token);
      }

      // Stockage des IDs spécifiques
      if (userRole === 'PROPRIETAIRE') {
        const entrepriseId = auth.user?.entrepriseId || 
                            auth.user?.entreprise?.id || 
                            auth.user?.id;
        if (entrepriseId) {
          localStorage.setItem('entrepriseId', entrepriseId);
        }
      }
      
      if (userRole === 'CLIENT') {
        const clientId = auth.user?.id || auth.user?.sub || auth.user?.userId;
        if (clientId) {
          localStorage.setItem('clientId', clientId);
        }
      }

      login(auth);

      // Redirection selon le rôle
      if (userRole === 'ADMINISTRATEUR') {
        navigate('/store-admin/dashboard', { replace: true });
      } else if (userRole === 'PROPRIETAIRE') {
        navigate('/entreprise/dashboard', { replace: true });
      } else if (userRole === 'CLIENT') {
        navigate('/client/plans', { replace: true });
      } else {
        navigate('/auth/signin', { replace: true });
      }
    } catch (err) {
      const message = err?.response?.data?.message || err?.message || 'Une erreur est survenue';
      setError(Array.isArray(message) ? message.join(', ') : message);
    } finally {
      setIsProcessing(false);
    }
  }

  const formProps = { 
    onSubmit, 
    isProcessing, 
    error, 
    successMessage, 
    setError, 
    setSuccessMessage 
  };

  // État de chargement
  if (isClientLogin && loadingEntreprise) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="text-center">
          <div className="relative">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
          </div>
          <p className="mt-4 text-sm text-slate-500">Chargement de votre espace...</p>
        </div>
      </div>
    );
  }

  // Rendu Client
  if (isClientLogin) {
    return (
      <ClientLoginLayout entreprise={entreprise} primaryColor={primaryColor}>
        <LoginForm 
          {...formProps} 
          isClientLogin={true} 
          entrepriseSlug={entrepriseSlugFromUrl} 
          primaryColor={primaryColor} 
        />
      </ClientLoginLayout>
    );
  }

  // Rendu Admin
  return (
    <AdminLoginLayout>
      <LoginForm 
        {...formProps} 
        isClientLogin={false} 
        entrepriseSlug={null} 
        primaryColor="#f97316" 
      />
    </AdminLoginLayout>
  );
}