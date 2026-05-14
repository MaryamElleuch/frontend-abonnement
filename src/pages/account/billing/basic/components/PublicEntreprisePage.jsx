// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import {
//   ArrowRight,
//   BadgeCheck,
//   CreditCard,
//   FileText,
//   PenTool,
//   ShieldCheck,
//   BarChart3,
//   Users,
//   Receipt,
//   Sparkles,
//   CheckCircle2,
//   Star,
//   TrendingUp,
//   Zap,
//   Calendar,
//   Clock,
//   Building2,
//   Mail,
//   Phone,
//   MapPin,
// } from 'lucide-react';
// import { Card, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { getEntrepriseBySlug } from '@/services/entrepriseService';
// import { getOffresByEntreprise } from '@/services/abonnementService';

// const steps = [
//   {
//     icon: FileText,
//     title: 'Choisissez',
//     description: 'Sélectionnez l’offre adaptée.',
//     color: 'from-blue-500 to-blue-600',
//   },
//   {
//     icon: CreditCard,
//     title: 'Payez',
//     description: 'Paiement sécurisé via Stripe.',
//     color: 'from-purple-500 to-purple-600',
//   },
//   {
//     icon: BadgeCheck,
//     title: 'Contrat auto',
//     description: 'Contrat généré automatiquement.',
//     color: 'from-green-500 to-green-600',
//   },
//   {
//     icon: PenTool,
//     title: 'Signez',
//     description: 'Signature électronique finale.',
//     color: 'from-orange-500 to-orange-600',
//   },
// ];

// const highlights = [
//   {
//     icon: ShieldCheck,
//     title: 'Paiement sécurisé',
//     description: 'Transactions sécurisées avec Stripe.',
//   },
//   {
//     icon: FileText,
//     title: 'Contrats automatiques',
//     description: 'Documents générés instantanément.',
//   },
//   {
//     icon: PenTool,
//     title: 'Signature intégrée',
//     description: 'Signature électronique simple.',
//   },
//   {
//     icon: Receipt,
//     title: 'Factures automatiques',
//     description: 'Factures générées sans effort.',
//   },
//   {
//     icon: Users,
//     title: 'Gestion clients',
//     description: 'Suivi simple de vos abonnés.',
//   },
//   {
//     icon: BarChart3,
//     title: 'Suivi en temps réel',
//     description: 'Vue claire sur votre activité.',
//   },
// ];

// const formatInterval = (interval) => {
//   switch (interval) {
//     case 'DAY':
//       return 'jour';
//     case 'MONTH':
//       return 'mois';
//     case 'YEAR':
//       return 'an';
//     default:
//       return 'mois';
//   }
// };

// const formatCycleLabel = (interval) => {
//   switch (interval) {
//     case 'DAY':
//       return 'Journalier';
//     case 'MONTH':
//       return 'Mensuel';
//     case 'YEAR':
//       return 'Annuel';
//     default:
//       return 'Standard';
//   }
// };

// const normalizePlans = (plans) => {
//   if (!Array.isArray(plans)) return [];

//   return plans.map((plan, index) => ({
//     ...plan,
//     id: plan?.id ?? index,
//     title: plan?.nom || 'Offre',
//     description: plan?.description || 'Offre adaptée à vos besoins',
//     price: plan?.prix ?? 0,
//     period: `/ ${formatInterval(plan?.interval)}`,
//     cycleLabel: formatCycleLabel(plan?.interval),
//     highlighted: index === 1,
//   }));
// };

// const faqItems = [
//   {
//     question: 'Quand le contrat est-il généré ?',
//     answer:
//       'Le contrat est généré automatiquement après la validation du paiement.',
//   },
//   {
//     question: 'La signature électronique est-elle obligatoire ?',
//     answer:
//       'Oui, elle permet de finaliser le document signé entre les parties.',
//   },
//   {
//     question: 'Comment accéder à mes factures ?',
//     answer:
//       'Les factures sont générées automatiquement et consultables depuis votre espace.',
//   },
//   {
//     question: 'Puis-je changer d’offre plus tard ?',
//     answer:
//       'Oui, selon les règles définies par l’entreprise.',
//   },
// ];

// const chartPoints = [
//   { x: 30, y: 150 },
//   { x: 95, y: 118 },
//   { x: 160, y: 126 },
//   { x: 225, y: 78 },
//   { x: 290, y: 126 },
//   { x: 355, y: 92 },
//   { x: 420, y: 70 },
//   { x: 485, y: 92 },
//   { x: 550, y: 48 },
//   { x: 615, y: 62 },
//   { x: 680, y: 36 },
// ];

// const linePath = chartPoints
//   .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
//   .join(' ');

// const areaPath = `
//   ${linePath}
//   L 680 210
//   L 30 210
//   Z
// `;

// const PublicEntreprisePage = () => {
//   const { entrepriseSlug } = useParams();
//   const navigate = useNavigate();

//   const [entreprise, setEntreprise] = useState(null);
//   const [plans, setPlans] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [openFaq, setOpenFaq] = useState(null);

// //   const primaryColor = entreprise?.couleurPrincipale || '#2563eb';
// //   const secondaryColor = entreprise?.couleurSecondaire || '#7c3aed';
// const primaryColor = entreprise?.couleurPrincipale || '#2563eb';

// const hexToRgba = (hex, opacity = 1) => {
//   const cleanHex = hex.replace('#', '');
//   const r = parseInt(cleanHex.substring(0, 2), 16);
//   const g = parseInt(cleanHex.substring(2, 4), 16);
//   const b = parseInt(cleanHex.substring(4, 6), 16);
//   return `rgba(${r}, ${g}, ${b}, ${opacity})`;
// };

// const gradientColor = `linear-gradient(135deg, ${hexToRgba(primaryColor, 0.95)}, ${hexToRgba(primaryColor, 0.65)})`;
// const API_URL = 'http://localhost:3000';

// const getLogoSrc = (logo) => {
//   if (!logo) return '/media/app/bws.jpg';
//   if (logo.startsWith('http')) return logo;
//   if (logo.startsWith('/uploads')) return `${API_URL}${logo}`;
//   return logo;
// };

// const logoSrc = getLogoSrc(entreprise?.logo);
//   useEffect(() => {
//     fetchData();
//   }, [entrepriseSlug]);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       setError('');

//       const slug = entrepriseSlug?.trim();

//       const entrepriseData = await getEntrepriseBySlug(slug);
//       console.log('ENTREPRISE PUBLIQUE:', entrepriseData);
//       setEntreprise(entrepriseData);

//       try {
//         const plansData = await getOffresByEntreprise(slug);
//         setPlans(normalizePlans(plansData));
//       } catch (plansError) {
//         console.error('Erreur chargement offres:', plansError);
//         setPlans([]);
//       }
//     } catch (error) {
//       console.error(error);
//       setError("Impossible de charger la page de l'entreprise.");
//       setEntreprise(null);
//       setPlans([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const goToSignin = () => {
//     localStorage.setItem('selectedEntrepriseSlug', entrepriseSlug);
//     navigate(`/${entrepriseSlug}/auth/signin`);
//   };

//   const goToOffers = () => {
//     const section = document.getElementById('offres');
//     if (section) {
//       section.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   const handleChooseOffer = (plan) => {
//     localStorage.setItem('selectedEntrepriseSlug', entrepriseSlug);
//     localStorage.setItem('selectedPlanId', String(plan.id));

//     navigate(`/${entrepriseSlug}/auth/signin`, {
//       state: {
//         entrepriseSlug,
//         selectedPlanId: plan.id,
//         selectedPlanName: plan.title,
//       },
//     });
//   };

//   if (loading) {
//     return (
//       <div className="flex h-screen items-center justify-center bg-gradient-to-b from-slate-50 to-white">
//         <div className="text-center">
//           <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
//           <p className="mt-4 text-slate-500">Chargement...</p>
//         </div>
//       </div>
//     );
//   }

//   if (entreprise?.statut === 'SUSPENDUE') {
//     return (
//       <div className="flex h-screen items-center justify-center bg-gradient-to-b from-slate-50 to-white">
//         <div className="text-center">
//           <div className="mb-4 inline-flex rounded-full bg-red-100 p-4">
//             <ShieldCheck className="h-12 w-12 text-red-600" />
//           </div>
//           <h1 className="text-3xl font-bold text-red-600">
//             Entreprise suspendue
//           </h1>
//           <p className="mt-2 text-slate-500">
//             Ce service est temporairement indisponible.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (error || !entreprise) {
//     return (
//       <div className="flex h-screen items-center justify-center bg-gradient-to-b from-slate-50 to-white">
//         <div className="text-center">
//           <div className="mb-4 inline-flex rounded-full bg-slate-100 p-4">
//             <Building2 className="h-12 w-12 text-slate-400" />
//           </div>
//           <h1 className="text-3xl font-bold text-slate-900">
//             Page indisponible
//           </h1>
//           <p className="mt-2 text-slate-500">
//             {error || "Impossible d'afficher cette entreprise."}
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900">
//       {/* Header amélioré */}
//       <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-sm">
//         <div className="w-full px-6 py-4 lg:px-10 xl:px-16">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3 group cursor-pointer" onClick={goToSignin}>
//               <div className="relative">
//                 <img
//                 //   src={entreprise?.logo || '/media/app/bws.jpg'}
//                 src={logoSrc}
//                   alt={entreprise?.nom}
//                   className="h-12 w-auto rounded-xl object-contain transition-transform group-hover:scale-105"
//                 />
//                 <div className="absolute -top-1 -right-1">
//                   <Sparkles className="h-3 w-3" style={{ color: primaryColor }} />
//                 </div>
//               </div>
//               <div>
//                 <p className="text-lg font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
//                   {entreprise?.nom}
//                 </p>
//                 <p className="text-xs text-slate-500">Plateforme officielle</p>
//               </div>
//             </div>

//             <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
//               {[
//                 { label: 'Accueil', href: '#accueil' },
//                 { label: 'Offres', href: '#offres' },
//                 { label: 'Process', href: '#process' },
//                 { label: 'FAQ', href: '#faq' },
//               ].map((item, idx) => (
//                 <a
//                   key={idx}
//                   href={item.href}
//                   className="group relative px-4 py-2 text-slate-600 transition-all hover:text-orange-600"
//                 >
//                   {item.label}
//                   <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-gradient-to-r from-orange-500 to-orange-600 transition-all group-hover:w-full group-hover:left-0" />
//                 </a>
//               ))}
//             </nav>

//             <div className="flex items-center gap-3">
//               <Button
//                 variant="ghost"
//                 className="rounded-xl transition-all duration-300 hover:scale-105"
//                 style={{ color: primaryColor }}
//                 onClick={goToSignin}
//               >
//                 Connexion
//               </Button>

//               <Button
//                 className="rounded-xl shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
//                 style={{
//                   background: `gradientColor`,
//                   color: 'white',
//                 }}
//                 onClick={goToSignin}
//               >
//                 S'inscrire
//                 <ArrowRight className="ml-2 h-4 w-4" />
//               </Button>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* Section Héro améliorée */}
//       <section id="accueil" className="relative overflow-hidden">
//         <div 
//           className="absolute inset-0 pointer-events-none"
//           style={{
//             background: `radial-gradient(circle at 0% 0%, ${primaryColor}08, transparent 50%)`
//           }}
//         />
//         <div className="absolute top-20 -left-20 h-72 w-72 rounded-full blur-3xl" style={{ backgroundColor: `${primaryColor}20` }} />
//         <div className="absolute bottom-20 -right-20 h-96 w-96 rounded-full blur-3xl" style={{ backgroundColor: `${secondaryColor}20` }} />
        
//         <div className="relative w-full px-6 py-20 lg:px-10 xl:px-16 lg:py-28">
//           <div className="grid items-center gap-12 lg:grid-cols-2">
//             <div className="flex flex-col justify-center">
//               <div className="mb-4 inline-flex w-fit animate-fade-in items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm"
//                 style={{
//                   background: `linear-gradient(135deg, ${primaryColor}15, ${primaryColor}08)`,
//                   color: primaryColor,
//                 }}
//               >
//                 <Zap className="h-3.5 w-3.5" />
//                 Présentation de {entreprise?.nom}
//               </div>

//               <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 lg:text-6xl animate-slide-up">
//                 Découvrez les offres de
//                 <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent"> {entreprise?.nom}</span>
//               </h1>

//               <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 lg:text-lg animate-slide-up animation-delay-100">
//                 {entreprise?.description || "Choisissez l’offre qui vous convient et profitez d’un parcours simple : paiement sécurisé, contrat automatique et signature électronique."}
//               </p>

//               <div className="mt-8 flex flex-wrap gap-4 animate-slide-up animation-delay-200">
//                 <Button
//                   className="rounded-xl px-8 text-white shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
//                   style={{
//                     background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
//                   }}
//                   onClick={goToOffers}
//                 >
//                   Voir les offres
//                   <ArrowRight className="ml-2 h-4 w-4" />
//                 </Button>
//               </div>

//               <div className="mt-8 grid gap-4 sm:grid-cols-3 animate-slide-up animation-delay-300">
//                 {[
//                   { icon: ShieldCheck, title: 'Paiement sécurisé', desc: 'Stripe' },
//                   { icon: FileText, title: 'Contrat auto', desc: 'Sans paperasse' },
//                   { icon: PenTool, title: 'Signature', desc: 'Rapide et simple' },
//                 ].map((item, idx) => (
//                   <div key={idx} className="group flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition-all hover:shadow-md hover:scale-105">
//                     <div className="rounded-xl p-2 group-hover:scale-110 transition-transform"
//                       style={{
//                         background: `linear-gradient(135deg, ${primaryColor}15, ${primaryColor}08)`,
//                       }}
//                     >
//                       <item.icon className="h-5 w-5" style={{ color: primaryColor }} />
//                     </div>
//                     <div>
//                       <p className="text-sm font-semibold">{item.title}</p>
//                       <p className="text-xs text-slate-500">{item.desc}</p>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="relative flex justify-center lg:justify-end animate-fade-in">
//               <Card className="w-full max-w-[920px] overflow-hidden rounded-[32px] border-0 bg-gradient-to-br from-white via-white to-slate-50/50 shadow-2xl">
//                 <CardContent className="p-0">
//                   <div className="relative p-6">
//                     <div className="mb-5 grid grid-cols-4 gap-4">
//                       {[
//                         { label: 'Clients', value: '128', change: '+12%' },
//                         { label: 'Abonnements', value: '842', change: '+16%' },
//                         { label: 'Contrats', value: '1,245', change: '+15%' },
//                         { label: 'Revenus', value: '24,850 €', change: '+20%' },
//                       ].map((stat, idx) => (
//                         <div key={idx} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition-all hover:shadow-md hover:scale-105">
//                           <p className="text-xs text-slate-500">{stat.label}</p>
//                           <div className="mt-2 flex items-center justify-between">
//                             <p className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
//                               {stat.value}
//                             </p>
//                             <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-600">
//                               {stat.change}
//                             </span>
//                           </div>
//                         </div>
//                       ))}
//                     </div>

//                     <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
//                       <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
//                         <div className="mb-4 flex items-center justify-between">
//                           <h3 className="text-lg font-semibold flex items-center gap-2">
//                             <TrendingUp className="h-5 w-5" style={{ color: primaryColor }} />
//                             Évolution de l'activité
//                           </h3>
//                           <div className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
//                             12 derniers mois
//                           </div>
//                         </div>

//                         <div className="relative h-[260px] overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50 to-white">
//                           <svg
//                             viewBox="0 0 720 240"
//                             className="absolute inset-0 h-full w-full"
//                             preserveAspectRatio="none"
//                           >
//                             <defs>
//                               <linearGradient id="areaEntreprise" x1="0" x2="0" y1="0" y2="1">
//                                 <stop offset="0%" stopColor={primaryColor} stopOpacity="0.2" />
//                                 <stop offset="100%" stopColor={primaryColor} stopOpacity="0.02" />
//                               </linearGradient>
//                             </defs>

//                             <line x1="30" y1="40" x2="690" y2="40" stroke="#e5e7eb" strokeDasharray="4 4" />
//                             <line x1="30" y1="95" x2="690" y2="95" stroke="#e5e7eb" strokeDasharray="4 4" />
//                             <line x1="30" y1="150" x2="690" y2="150" stroke="#e5e7eb" strokeDasharray="4 4" />
//                             <line x1="30" y1="210" x2="690" y2="210" stroke="#e5e7eb" />

//                             <path d={areaPath} fill="url(#areaEntreprise)" />
//                             <path
//                               d={linePath}
//                               fill="none"
//                               stroke={primaryColor}
//                               strokeWidth="3"
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                             />

//                             {chartPoints.map((point, index) => (
//                               <g key={index}>
//                                 <circle cx={point.x} cy={point.y} r="5.5" fill={primaryColor} />
//                                 <circle cx={point.x} cy={point.y} r="2.5" fill="#ffffff" />
//                               </g>
//                             ))}
//                           </svg>

//                           <div className="absolute left-4 top-8 flex h-[170px] flex-col justify-between text-xs text-slate-400">
//                             <span>500</span>
//                             <span>300</span>
//                             <span>100</span>
//                             <span>0</span>
//                           </div>

//                           <div className="absolute bottom-3 left-[52px] right-6 flex justify-between text-xs text-slate-400">
//                             {['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'].map((month) => (
//                               <span key={month}>{month}</span>
//                             ))}
//                           </div>
//                         </div>
//                       </div>

//                       <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
//                         <h3 className="mb-5 text-lg font-semibold flex items-center gap-2">
//                           <Clock className="h-5 w-5" style={{ color: primaryColor }} />
//                           Activités récentes
//                         </h3>

//                         <div className="space-y-5">
//                           {[
//                             { title: 'Nouveau contrat signé', company: entreprise?.nom, time: 'Il y a 2h' },
//                             { title: 'Paiement reçu', company: 'Client premium', time: 'Il y a 6h' },
//                             { title: 'Nouvel abonnement', company: 'Offre mensuelle', time: 'Il y a 8h' },
//                           ].map((activity, idx) => (
//                             <div key={idx} className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0">
//                               <div className="flex gap-3">
//                                 <div className="mt-1 h-2 w-2 rounded-full ring-4"
//                                   style={{
//                                     backgroundColor: primaryColor,
//                                     ringColor: `${primaryColor}20`,
//                                   }}
//                                 />
//                                 <div>
//                                   <p className="text-sm font-medium text-slate-900">{activity.title}</p>
//                                   <p className="text-sm text-slate-500">{activity.company}</p>
//                                 </div>
//                               </div>
//                               <span className="text-xs text-slate-400">{activity.time}</span>
//                             </div>
//                           ))}
//                         </div>

//                         <Button
//                           variant="ghost"
//                           className="mt-6 w-full rounded-xl transition-all"
//                           style={{ color: primaryColor }}
//                         >
//                           Voir toutes les activités
//                           <ArrowRight className="ml-2 h-4 w-4" />
//                         </Button>
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Section Process améliorée */}
//       <section id="process" className="relative py-20 bg-white">
//         <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 via-transparent to-transparent pointer-events-none" />
//         <div className="relative w-full px-6 lg:px-10 xl:px-16">
//           <div className="mb-12 text-center">
//             <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
//               style={{
//                 background: `linear-gradient(135deg, ${primaryColor}15, ${primaryColor}08)`,
//                 color: primaryColor,
//               }}
//             >
//               <Sparkles className="h-3.5 w-3.5" />
//               Processus simplifié
//             </div>
//             <h2 className="mt-4 text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
//               Un processus simple en 4 étapes
//             </h2>
//             <p className="mt-3 text-slate-600">De la sélection à la signature, tout est automatisé</p>
//           </div>

//           <div className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
//             {steps.map((step, index) => {
//               const Icon = step.icon;
//               return (
//                 <div key={index} className="group relative">
//                   <div className="absolute -inset-0.5 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 blur"
//                     style={{
//                       background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
//                     }}
//                   />
//                   <Card className="relative rounded-3xl border-0 bg-white shadow-lg transition-all group-hover:shadow-xl group-hover:scale-105">
//                     <CardContent className="p-6 text-center">
//                       <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform"
//                         style={{
//                           background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
//                         }}
//                       >
//                         <Icon className="h-7 w-7" />
//                       </div>
//                       <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-slate-700 to-slate-800 text-sm font-bold text-white shadow-lg">
//                         {index + 1}
//                       </div>
//                       <h3 className="text-lg font-semibold mt-4">{step.title}</h3>
//                       <p className="mt-2 text-sm leading-6 text-slate-600">
//                         {step.description}
//                       </p>
//                     </CardContent>
//                   </Card>
//                   {index < steps.length - 1 && (
//                     <div className="hidden xl:block absolute top-1/2 -right-4 transform -translate-y-1/2"
//                       style={{ color: primaryColor }}
//                     >
//                       <ArrowRight className="h-6 w-6" />
//                     </div>
//                   )}
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Section Offres améliorée */}
//       <section id="offres" className="relative py-20 bg-gradient-to-b from-slate-50 to-white">
//         <div className="relative w-full px-6 lg:px-10 xl:px-16">
//           <div className="mb-12 text-center">
//             <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
//               style={{
//                 background: `linear-gradient(135deg, ${primaryColor}15, ${primaryColor}08)`,
//                 color: primaryColor,
//               }}
//             >
//               <Star className="h-3.5 w-3.5" />
//               Nos solutions
//             </div>
//             <h2 className="mt-4 text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
//               Choisissez l’offre adaptée
//             </h2>
//             <p className="mt-3 text-slate-600">Des formules flexibles pour tous les besoins</p>
//           </div>

//           {plans.length === 0 ? (
//             <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white p-16 text-center shadow-lg">
//               <div className="inline-flex rounded-full bg-slate-100 p-4 mb-4">
//                 <FileText className="h-8 w-8 text-slate-400" />
//               </div>
//               <p className="text-slate-500">Aucune offre disponible pour le moment.</p>
//             </div>
//           ) : (
//             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//               {plans.map((plan, index) => (
//                 <Card
//                   key={plan.id ?? index}
//                   className={`group relative overflow-hidden rounded-3xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
//                     plan.highlighted
//                       ? 'border-2 shadow-xl'
//                       : 'border border-slate-200 shadow-lg'
//                   }`}
//                   style={{
//                     borderColor: plan.highlighted ? primaryColor : '#e2e8f0',
//                   }}
//                 >
//                   {plan.highlighted && (
//                     <div className="absolute top-0 right-0">
//                       <div className="absolute -top-8 -right-8 h-20 w-20 rotate-45"
//                         style={{
//                           background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
//                         }}
//                       />
//                       <div className="absolute top-3 right-3 text-[10px] font-bold text-white">POPULAIRE</div>
//                     </div>
//                   )}
//                   <CardContent className="p-6">
//                     <div className="mb-4">
//                       <div className="inline-flex rounded-full px-3 py-1 text-xs font-medium"
//                         style={{
//                           background: `linear-gradient(135deg, ${primaryColor}15, ${primaryColor}08)`,
//                           color: primaryColor,
//                         }}
//                       >
//                         {plan.cycleLabel}
//                       </div>
//                     </div>

//                     <h3 className="text-2xl font-bold">{plan.title}</h3>
//                     <p className="mt-2 text-sm text-slate-500 line-clamp-2">{plan.description}</p>

//                     <div className="mt-4 flex items-baseline gap-1">
//                       <span className="text-4xl font-bold">{plan.price}</span>
//                       <span className="text-slate-500">€</span>
//                       <span className="text-sm text-slate-500">{plan.period}</span>
//                     </div>

//                     <div className="mt-6 space-y-3">
//                       {[
//                         'Contrat automatique',
//                         'Paiement sécurisé Stripe',
//                         'Signature électronique',
//                         'Factures automatiques',
//                       ].map((feature, idx) => (
//                         <div key={idx} className="flex items-center gap-2 text-sm">
//                           <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: primaryColor }} />
//                           <span className="text-slate-600">{feature}</span>
//                         </div>
//                       ))}
//                     </div>

//                     <Button
//                       className="mt-8 w-full rounded-xl transition-all duration-300 hover:scale-105"
//                       style={{
//                         background: plan.highlighted
//                           ? `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`
//                           : 'white',
//                         color: plan.highlighted ? 'white' : primaryColor,
//                         border: plan.highlighted ? 'none' : `2px solid ${primaryColor}40`,
//                       }}
//                       onClick={() => handleChooseOffer(plan)}
//                     >
//                       Choisir cette offre
//                       <ArrowRight className="ml-2 h-4 w-4" />
//                     </Button>
//                   </CardContent>
//                 </Card>
//               ))}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Section Highlights améliorée */}
//       <section className="relative py-20 bg-white">
//         <div className="absolute inset-0 bg-gradient-to-t from-slate-50/50 via-transparent to-transparent pointer-events-none" />
//         <div className="relative w-full px-6 lg:px-10 xl:px-16">
//           <div className="mb-12 text-center">
//             <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
//               style={{
//                 background: `linear-gradient(135deg, ${primaryColor}15, ${primaryColor}08)`,
//                 color: primaryColor,
//               }}
//             >
//               <Sparkles className="h-3.5 w-3.5" />
//               Avantages exclusifs
//             </div>
//             <h2 className="mt-4 text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
//               Pourquoi choisir {entreprise?.nom} ?
//             </h2>
//             <p className="mt-3 text-slate-600">Une solution complète et fiable</p>
//           </div>

//           <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
//             {highlights.map((item, index) => {
//               const Icon = item.icon;
//               return (
//                 <Card key={index} className="group rounded-3xl border-0 bg-white shadow-lg transition-all hover:shadow-xl hover:scale-105">
//                   <CardContent className="p-6 text-center">
//                     <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform"
//                       style={{
//                         background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
//                       }}
//                     >
//                       <Icon className="h-7 w-7" />
//                     </div>
//                     <h3 className="text-xl font-semibold mt-4">{item.title}</h3>
//                     <p className="mt-2 text-sm leading-6 text-slate-600">
//                       {item.description}
//                     </p>
//                   </CardContent>
//                 </Card>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Section FAQ améliorée */}
//       <section id="faq" className="relative py-20 bg-gradient-to-b from-slate-50 to-white">
//         <div className="relative w-full px-6 lg:px-10 xl:px-16">
//           <div className="mb-12 text-center">
//             <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
//               style={{
//                 background: `linear-gradient(135deg, ${primaryColor}15, ${primaryColor}08)`,
//                 color: primaryColor,
//               }}
//             >
//               <Sparkles className="h-3.5 w-3.5" />
//               Questions fréquentes
//             </div>
//             <h2 className="mt-4 text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
//               Besoin d'aide ?
//             </h2>
//             <p className="mt-3 text-slate-600">Tout ce que vous devez savoir</p>
//           </div>

//           <div className="mx-auto max-w-3xl">
//             <div className="grid gap-4">
//               {faqItems.map((item, index) => {
//                 const isOpen = openFaq === index;
//                 return (
//                   <Card
//                     key={index}
//                     className={`rounded-2xl border-0 bg-white shadow-lg transition-all duration-300 ${
//                       isOpen ? 'shadow-xl' : 'hover:shadow-xl'
//                     }`}
//                   >
//                     <CardContent className="p-0">
//                       <button
//                         type="button"
//                         onClick={() => setOpenFaq(isOpen ? null : index)}
//                         className="flex w-full items-center justify-between px-6 py-5 text-left"
//                       >
//                         <span className="font-semibold text-slate-900">
//                           {item.question}
//                         </span>
//                         <div className="rounded-full p-1 transition-transform duration-300"
//                           style={{
//                             background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
//                             transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
//                           }}
//                         >
//                           <ArrowRight className="h-4 w-4 text-white" />
//                         </div>
//                       </button>
//                       {isOpen && (
//                         <div className="border-t border-slate-100 px-6 pb-5 pt-4">
//                           <p className="text-sm leading-7 text-slate-600">
//                             {item.answer}
//                           </p>
//                         </div>
//                       )}
//                     </CardContent>
//                   </Card>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer amélioré */}
//       <footer className="relative overflow-hidden"
//         style={{
//           background: `linear-gradient(135deg, #0f172a, #0f172a)`,
//         }}
//       >
//         <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
//         <div className="relative w-full px-6 py-16 lg:px-10 xl:px-16">
//           <div className="grid gap-10 lg:grid-cols-4">
//             <div>
//               <div className="flex items-center gap-3">
//                 <img
//                   src={entreprise?.logo || '/media/app/bws.jpg'}
//                   alt={entreprise?.nom}
//                   className="h-12 w-auto rounded-xl object-contain"
//                 />
//                 <span className="text-xl font-bold text-white">{entreprise?.nom}</span>
//               </div>

//               <p className="mt-5 text-sm leading-6 text-slate-400">
//                 Découvrez nos offres et profitez d’une expérience simple, moderne et sécurisée.
//               </p>
//             </div>

//             <div>
//               <p className="mb-4 font-semibold text-white">Navigation</p>
//               <ul className="space-y-3 text-sm">
//                 {[
//                   { label: 'Accueil', href: '#accueil' },
//                   { label: 'Offres', href: '#offres' },
//                   { label: 'FAQ', href: '#faq' },
//                 ].map((item) => (
//                   <li key={item.label}>
//                     <a href={item.href} className="text-slate-400 transition-colors hover:text-orange-400">
//                       {item.label}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div>
//               <p className="mb-4 font-semibold text-white">Contact</p>
//               <ul className="space-y-3 text-sm text-slate-400">
//                 <li className="flex items-center gap-2">
//                   <Mail className="h-4 w-4" />
//                   <span>contact@{entreprise?.slug}.com</span>
//                 </li>
//                 <li className="flex items-center gap-2">
//                   <Phone className="h-4 w-4" />
//                   <span>+33 1 23 45 67 89</span>
//                 </li>
//               </ul>
//             </div>

//             <div>
//               <p className="mb-4 font-semibold text-white">Newsletter</p>
//               <p className="mb-4 text-sm text-slate-400">
//                 Recevez nos dernières actualités.
//               </p>

//               <div className="flex items-center gap-2">
//                 <input
//                   type="email"
//                   placeholder="Votre email"
//                   className="flex-1 rounded-lg bg-slate-800 px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition-all"
//                   style={{ focusRingColor: primaryColor }}
//                 />
//                 <button
//                   className="rounded-lg px-4 py-2 text-sm font-medium text-white shadow-lg transition-all hover:shadow-xl"
//                   style={{
//                     background: `linear-gradient(135deg, ${primaryColor}, ${secondaryColor})`,
//                   }}
//                 >
//                   OK
//                 </button>
//               </div>
//             </div>
//           </div>

//           <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-sm text-slate-500 md:flex-row">
//             <p>© {new Date().getFullYear()} {entreprise?.nom}. Tous droits réservés.</p>
//             <div className="flex gap-6">
//               <span className="cursor-pointer transition-colors hover:text-orange-400">Confidentialité</span>
//               <span className="cursor-pointer transition-colors hover:text-orange-400">Conditions</span>
//             </div>
//           </div>
//         </div>
//       </footer>

//       <style>{`
//         @keyframes fade-in {
//           from {
//             opacity: 0;
//           }
//           to {
//             opacity: 1;
//           }
//         }
        
//         @keyframes slide-up {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
        
//         .animate-fade-in {
//           animation: fade-in 0.6s ease-out;
//         }
        
//         .animate-slide-up {
//           animation: slide-up 0.6s ease-out;
//         }
        
//         .animation-delay-100 {
//           animation-delay: 0.1s;
//         }
        
//         .animation-delay-200 {
//           animation-delay: 0.2s;
//         }
        
//         .animation-delay-300 {
//           animation-delay: 0.3s;
//         }
//       `}</style>
//     </div>
//   );
// };

// export default PublicEntreprisePage;
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CreditCard,
  FileText,
  PenTool,
  ShieldCheck,
  BarChart3,
  Users,
  Receipt,
  Sparkles,
  CheckCircle2,
  Star,
  TrendingUp,
  Zap,
  Clock,
  Building2,
  Mail,
  Phone,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getEntrepriseBySlug } from '@/services/entrepriseService';
import { getOffresByEntreprise } from '@/services/abonnementService';

const API_URL = 'http://localhost:3000';

const steps = [
  {
    icon: FileText,
    title: 'Choisissez',
    description: 'Sélectionnez l’offre adaptée.',
  },
  {
    icon: CreditCard,
    title: 'Payez',
    description: 'Paiement sécurisé via Stripe.',
  },
  {
    icon: BadgeCheck,
    title: 'Contrat auto',
    description: 'Contrat généré automatiquement.',
  },
  {
    icon: PenTool,
    title: 'Signez',
    description: 'Signature électronique finale.',
  },
];

const highlights = [
  {
    icon: ShieldCheck,
    title: 'Paiement sécurisé',
    description: 'Transactions sécurisées avec Stripe.',
  },
  {
    icon: FileText,
    title: 'Contrats automatiques',
    description: 'Documents générés instantanément.',
  },
  {
    icon: PenTool,
    title: 'Signature intégrée',
    description: 'Signature électronique simple.',
  },
  {
    icon: Receipt,
    title: 'Factures automatiques',
    description: 'Factures générées sans effort.',
  },
  {
    icon: Users,
    title: 'Gestion clients',
    description: 'Suivi simple de vos abonnés.',
  },
  {
    icon: BarChart3,
    title: 'Suivi en temps réel',
    description: 'Vue claire sur votre activité.',
  },
];

const faqItems = [
  {
    question: 'Quand le contrat est-il généré ?',
    answer: 'Le contrat est généré automatiquement après la validation du paiement.',
  },
  {
    question: 'La signature électronique est-elle obligatoire ?',
    answer: 'Oui, elle permet de finaliser le document signé entre les parties.',
  },
  {
    question: 'Comment accéder à mes factures ?',
    answer: 'Les factures sont générées automatiquement et consultables depuis votre espace.',
  },
  {
    question: 'Puis-je changer d’offre plus tard ?',
    answer: 'Oui, selon les règles définies par l’entreprise.',
  },
];

const chartPoints = [
  { x: 30, y: 150 },
  { x: 95, y: 118 },
  { x: 160, y: 126 },
  { x: 225, y: 78 },
  { x: 290, y: 126 },
  { x: 355, y: 92 },
  { x: 420, y: 70 },
  { x: 485, y: 92 },
  { x: 550, y: 48 },
  { x: 615, y: 62 },
  { x: 680, y: 36 },
];

const linePath = chartPoints
  .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
  .join(' ');

const areaPath = `
  ${linePath}
  L 680 210
  L 30 210
  Z
`;

const formatInterval = (interval) => {
  switch (interval) {
    case 'DAY':
      return 'jour';
    case 'MONTH':
      return 'mois';
    case 'YEAR':
      return 'an';
    default:
      return 'mois';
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

const normalizePlans = (plans) => {
  if (!Array.isArray(plans)) return [];

  return plans.map((plan, index) => ({
    ...plan,
    id: plan?.id ?? index,
    title: plan?.nom || 'Offre',
    description: plan?.description || 'Offre adaptée à vos besoins',
    price: plan?.prix ?? 0,
    period: `/ ${formatInterval(plan?.interval)}`,
    cycleLabel: formatCycleLabel(plan?.interval),
    highlighted: index === 1,
  }));
};

const hexToRgba = (hex, opacity = 1) => {
  if (!hex || typeof hex !== 'string') {
    return `rgba(37, 99, 235, ${opacity})`;
  }

  const cleanHex = hex.replace('#', '');

  if (cleanHex.length !== 6) {
    return `rgba(37, 99, 235, ${opacity})`;
  }

  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

const getLogoSrc = (logo) => {
  if (!logo) return '/media/app/bws.jpg';
  if (logo.startsWith('http')) return logo;
  if (logo.startsWith('/uploads')) return `${API_URL}${logo}`;
  return logo;
};

const PublicEntreprisePage = () => {
  const { entrepriseSlug } = useParams();
  const navigate = useNavigate();

  const [entreprise, setEntreprise] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const primaryColor = entreprise?.couleurPrincipale || '#2563eb';
  const gradientColor = `linear-gradient(135deg, ${hexToRgba(primaryColor, 0.95)}, ${hexToRgba(primaryColor, 0.65)})`;
  const softGradient = `linear-gradient(135deg, ${hexToRgba(primaryColor, 0.15)}, ${hexToRgba(primaryColor, 0.05)})`;
  const logoSrc = getLogoSrc(entreprise?.logo);

  useEffect(() => {
    fetchData();
  }, [entrepriseSlug]);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');

      const slug = entrepriseSlug?.trim();

      const entrepriseData = await getEntrepriseBySlug(slug);
      setEntreprise(entrepriseData);
      if (entrepriseData?.couleurPrincipale) {
  localStorage.setItem('entrepriseColor', entrepriseData.couleurPrincipale);
  localStorage.setItem('couleurPrincipale', entrepriseData.couleurPrincipale);
}
      try {
        const plansData = await getOffresByEntreprise(slug);
        setPlans(normalizePlans(plansData));
      } catch (plansError) {
        console.error('Erreur chargement offres:', plansError);
        setPlans([]);
      }
    } catch (error) {
      console.error(error);
      setError("Impossible de charger la page de l'entreprise.");
      setEntreprise(null);
      setPlans([]);
    } finally {
      setLoading(false);
    }
  };

  const goToSignin = () => {
    localStorage.setItem('selectedEntrepriseSlug', entrepriseSlug);
    navigate(`/${entrepriseSlug}/auth/signin`);
  };

  const goToOffers = () => {
    const section = document.getElementById('offres');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChooseOffer = (plan) => {
    localStorage.setItem('selectedEntrepriseSlug', entrepriseSlug);
    localStorage.setItem('selectedPlanId', String(plan.id));

    navigate(`/${entrepriseSlug}/auth/signin`, {
      state: {
        entrepriseSlug,
        selectedPlanId: plan.id,
        selectedPlanName: plan.title,
      },
    });
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gradient-to-b from-slate-50 to-white">
        <div className="text-center">
          <div
            className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-t-transparent"
            style={{
              borderColor: primaryColor,
              borderTopColor: 'transparent',
            }}
          />
          <p className="mt-4 text-slate-500">Chargement...</p>
        </div>
      </div>
    );
  }

  if (entreprise?.statut === 'SUSPENDUE') {
    return (
      <div className="flex h-screen items-center justify-center bg-gradient-to-b from-slate-50 to-white">
        <div className="text-center">
          <div className="mb-4 inline-flex rounded-full bg-red-100 p-4">
            <ShieldCheck className="h-12 w-12 text-red-600" />
          </div>
          <h1 className="text-3xl font-bold text-red-600">
            Entreprise suspendue
          </h1>
          <p className="mt-2 text-slate-500">
            Ce service est temporairement indisponible.
          </p>
        </div>
      </div>
    );
  }

  if (error || !entreprise) {
    return (
      <div className="flex h-screen items-center justify-center bg-gradient-to-b from-slate-50 to-white">
        <div className="text-center">
          <div className="mb-4 inline-flex rounded-full bg-slate-100 p-4">
            <Building2 className="h-12 w-12 text-slate-400" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">
            Page indisponible
          </h1>
          <p className="mt-2 text-slate-500">
            {error || "Impossible d'afficher cette entreprise."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-xl">
        <div className="w-full px-6 py-4 lg:px-10 xl:px-16">
          <div className="flex items-center justify-between">
            <div
              className="group flex cursor-pointer items-center gap-3"
              onClick={goToSignin}
            >
              <div className="relative">
                <img
                  src={logoSrc}
                  alt={entreprise?.nom}
                  className="h-12 w-auto rounded-xl object-contain transition-transform group-hover:scale-105"
                />
                <div className="absolute -right-1 -top-1">
                  <Sparkles className="h-3 w-3" style={{ color: primaryColor }} />
                </div>
              </div>
              <div>
                <p className="bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-lg font-bold text-transparent">
                  {entreprise?.nom}
                </p>
                <p className="text-xs text-slate-500">Plateforme officielle</p>
              </div>
            </div>

            <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
              {[
                { label: 'Accueil', href: '#accueil' },
                { label: 'Offres', href: '#offres' },
                { label: 'Process', href: '#process' },
                { label: 'FAQ', href: '#faq' },
              ].map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  className="group relative px-4 py-2 text-slate-600 transition-all"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = primaryColor;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '';
                  }}
                >
                  {item.label}
                  <span
                    className="absolute bottom-0 left-1/2 h-0.5 w-0 transition-all group-hover:left-0 group-hover:w-full"
                    style={{ background: gradientColor }}
                  />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                className="rounded-xl transition-all duration-300 hover:scale-105"
                style={{ color: primaryColor }}
                onClick={goToSignin}
              >
                Connexion
              </Button>

              <Button
                className="rounded-xl text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                style={{ background: gradientColor }}
                onClick={goToSignin}
              >
                S'inscrire
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <section id="accueil" className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 0% 0%, ${hexToRgba(primaryColor, 0.08)}, transparent 50%)`,
          }}
        />
        <div
          className="absolute -left-20 top-20 h-72 w-72 rounded-full blur-3xl"
          style={{ backgroundColor: hexToRgba(primaryColor, 0.12) }}
        />
        <div
          className="absolute -right-20 bottom-20 h-96 w-96 rounded-full blur-3xl"
          style={{ backgroundColor: hexToRgba(primaryColor, 0.08) }}
        />

        <div className="relative w-full px-6 py-20 lg:px-10 lg:py-28 xl:px-16">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col justify-center">
              <div
                className="mb-4 inline-flex w-fit animate-fade-in items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm"
                style={{
                  background: softGradient,
                  color: primaryColor,
                }}
              >
                <Zap className="h-3.5 w-3.5" />
                Présentation de {entreprise?.nom}
              </div>

              <h1 className="animate-slide-up max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 lg:text-6xl">
                Découvrez les offres de{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: gradientColor }}
                >
                  {entreprise?.nom}
                </span>
              </h1>

              <p className="animation-delay-100 animate-slide-up mt-5 max-w-xl text-base leading-7 text-slate-600 lg:text-lg">
                {entreprise?.description ||
                  "Choisissez l’offre qui vous convient et profitez d’un parcours simple : paiement sécurisé, contrat automatique et signature électronique."}
              </p>

              <div className="animation-delay-200 animate-slide-up mt-8 flex flex-wrap gap-4">
                <Button
                  className="rounded-xl px-8 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
                  style={{ background: gradientColor }}
                  onClick={goToOffers}
                >
                  Voir les offres
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="animation-delay-300 animate-slide-up mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  { icon: ShieldCheck, title: 'Paiement sécurisé', desc: 'Stripe' },
                  { icon: FileText, title: 'Contrat auto', desc: 'Sans paperasse' },
                  { icon: PenTool, title: 'Signature', desc: 'Rapide et simple' },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="group flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition-all hover:scale-105 hover:shadow-md"
                  >
                    <div
                      className="rounded-xl p-2 transition-transform group-hover:scale-110"
                      style={{ background: softGradient }}
                    >
                      <item.icon className="h-5 w-5" style={{ color: primaryColor }} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex animate-fade-in justify-center lg:justify-end">
              <Card className="w-full max-w-[920px] overflow-hidden rounded-[32px] border-0 bg-gradient-to-br from-white via-white to-slate-50/50 shadow-2xl">
                <CardContent className="p-0">
                  <div className="relative p-6">
                    <div className="mb-5 grid grid-cols-4 gap-4">
                      {[
                        { label: 'Clients', value: '128', change: '+12%' },
                        { label: 'Abonnements', value: '842', change: '+16%' },
                        { label: 'Contrats', value: '1,245', change: '+15%' },
                        { label: 'Revenus', value: '24,850 €', change: '+20%' },
                      ].map((stat, idx) => (
                        <div
                          key={idx}
                          className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition-all hover:scale-105 hover:shadow-md"
                        >
                          <p className="text-xs text-slate-500">{stat.label}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <p className="bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-2xl font-bold text-transparent">
                              {stat.value}
                            </p>
                            <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-semibold text-green-600">
                              {stat.change}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
                      <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
                        <div className="mb-4 flex items-center justify-between">
                          <h3 className="flex items-center gap-2 text-lg font-semibold">
                            <TrendingUp className="h-5 w-5" style={{ color: primaryColor }} />
                            Évolution de l'activité
                          </h3>
                          <div className="rounded-xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
                            12 derniers mois
                          </div>
                        </div>

                        <div className="relative h-[260px] overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50 to-white">
                          <svg
                            viewBox="0 0 720 240"
                            className="absolute inset-0 h-full w-full"
                            preserveAspectRatio="none"
                          >
                            <defs>
                              <linearGradient id="areaEntreprise" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stopColor={primaryColor} stopOpacity="0.2" />
                                <stop offset="100%" stopColor={primaryColor} stopOpacity="0.02" />
                              </linearGradient>
                            </defs>

                            <line x1="30" y1="40" x2="690" y2="40" stroke="#e5e7eb" strokeDasharray="4 4" />
                            <line x1="30" y1="95" x2="690" y2="95" stroke="#e5e7eb" strokeDasharray="4 4" />
                            <line x1="30" y1="150" x2="690" y2="150" stroke="#e5e7eb" strokeDasharray="4 4" />
                            <line x1="30" y1="210" x2="690" y2="210" stroke="#e5e7eb" />

                            <path d={areaPath} fill="url(#areaEntreprise)" />
                            <path
                              d={linePath}
                              fill="none"
                              stroke={primaryColor}
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />

                            {chartPoints.map((point, index) => (
                              <g key={index}>
                                <circle cx={point.x} cy={point.y} r="5.5" fill={primaryColor} />
                                <circle cx={point.x} cy={point.y} r="2.5" fill="#ffffff" />
                              </g>
                            ))}
                          </svg>

                          <div className="absolute left-4 top-8 flex h-[170px] flex-col justify-between text-xs text-slate-400">
                            <span>500</span>
                            <span>300</span>
                            <span>100</span>
                            <span>0</span>
                          </div>

                          <div className="absolute bottom-3 left-[52px] right-6 flex justify-between text-xs text-slate-400">
                            {['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'].map((month) => (
                              <span key={month}>{month}</span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
                        <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">
                          <Clock className="h-5 w-5" style={{ color: primaryColor }} />
                          Activités récentes
                        </h3>

                        <div className="space-y-5">
                          {[
                            { title: 'Nouveau contrat signé', company: entreprise?.nom, time: 'Il y a 2h' },
                            { title: 'Paiement reçu', company: 'Client premium', time: 'Il y a 6h' },
                            { title: 'Nouvel abonnement', company: 'Offre mensuelle', time: 'Il y a 8h' },
                          ].map((activity, idx) => (
                            <div
                              key={idx}
                              className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0"
                            >
                              <div className="flex gap-3">
                                <div
                                  className="mt-1 h-2 w-2 rounded-full ring-4"
                                  style={{
                                    backgroundColor: primaryColor,
                                    '--tw-ring-color': hexToRgba(primaryColor, 0.15),
                                  }}
                                />
                                <div>
                                  <p className="text-sm font-medium text-slate-900">
                                    {activity.title}
                                  </p>
                                  <p className="text-sm text-slate-500">{activity.company}</p>
                                </div>
                              </div>
                              <span className="text-xs text-slate-400">{activity.time}</span>
                            </div>
                          ))}
                        </div>

                        <Button
                          variant="ghost"
                          className="mt-6 w-full rounded-xl transition-all"
                          style={{ color: primaryColor }}
                        >
                          Voir toutes les activités
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="relative bg-white py-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-50/50 via-transparent to-transparent" />
        <div className="relative w-full px-6 lg:px-10 xl:px-16">
          <div className="mb-12 text-center">
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
              style={{ background: softGradient, color: primaryColor }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Processus simplifié
            </div>
            <h2 className="mt-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-4xl font-bold text-transparent">
              Un processus simple en 4 étapes
            </h2>
            <p className="mt-3 text-slate-600">
              De la sélection à la signature, tout est automatisé
            </p>
          </div>

          <div className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="group relative">
                  <div
                    className="absolute -inset-0.5 rounded-3xl opacity-0 blur transition duration-300 group-hover:opacity-100"
                    style={{ background: gradientColor }}
                  />
                  <Card className="relative rounded-3xl border-0 bg-white shadow-lg transition-all group-hover:scale-105 group-hover:shadow-xl">
                    <CardContent className="p-6 text-center">
                      <div
                        className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg transition-transform group-hover:scale-110"
                        style={{ background: gradientColor }}
                      >
                        <Icon className="h-7 w-7" />
                      </div>
                      <div className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-slate-700 to-slate-800 text-sm font-bold text-white shadow-lg">
                        {index + 1}
                      </div>
                      <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>

                  {index < steps.length - 1 && (
                    <div
                      className="absolute -right-4 top-1/2 hidden -translate-y-1/2 transform xl:block"
                      style={{ color: primaryColor }}
                    >
                      <ArrowRight className="h-6 w-6" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="offres" className="relative bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="relative w-full px-6 lg:px-10 xl:px-16">
          <div className="mb-12 text-center">
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
              style={{ background: softGradient, color: primaryColor }}
            >
              <Star className="h-3.5 w-3.5" />
              Nos solutions
            </div>
            <h2 className="mt-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-4xl font-bold text-transparent">
              Choisissez l’offre adaptée
            </h2>
            <p className="mt-3 text-slate-600">
              Des formules flexibles pour tous les besoins
            </p>
          </div>

          {plans.length === 0 ? (
            <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white p-16 text-center shadow-lg">
              <div className="mb-4 inline-flex rounded-full bg-slate-100 p-4">
                <FileText className="h-8 w-8 text-slate-400" />
              </div>
              <p className="text-slate-500">Aucune offre disponible pour le moment.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {plans.map((plan, index) => (
                <Card
                  key={plan.id ?? index}
                  className={`group relative overflow-hidden rounded-3xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                    plan.highlighted ? 'border-2 shadow-xl' : 'border border-slate-200 shadow-lg'
                  }`}
                  style={{
                    borderColor: plan.highlighted ? primaryColor : '#e2e8f0',
                  }}
                >
                  {plan.highlighted && (
                    <div className="absolute right-0 top-0">
                      <div
                        className="absolute -right-8 -top-8 h-20 w-20 rotate-45"
                        style={{ background: gradientColor }}
                      />
                      <div className="absolute right-3 top-3 text-[10px] font-bold text-white">
                        POPULAIRE
                      </div>
                    </div>
                  )}

                  <CardContent className="p-6">
                    <div className="mb-4">
                      <div
                        className="inline-flex rounded-full px-3 py-1 text-xs font-medium"
                        style={{ background: softGradient, color: primaryColor }}
                      >
                        {plan.cycleLabel}
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold">{plan.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                      {plan.description}
                    </p>

                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-slate-500">€</span>
                      <span className="text-sm text-slate-500">{plan.period}</span>
                    </div>

                    <div className="mt-6 space-y-3">
                      {[
                        'Contrat automatique',
                        'Paiement sécurisé Stripe',
                        'Signature électronique',
                        'Factures automatiques',
                      ].map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: primaryColor }} />
                          <span className="text-slate-600">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      className="mt-8 w-full rounded-xl transition-all duration-300 hover:scale-105"
                      style={{
                        background: plan.highlighted ? gradientColor : 'white',
                        color: plan.highlighted ? 'white' : primaryColor,
                        border: plan.highlighted ? 'none' : `2px solid ${hexToRgba(primaryColor, 0.25)}`,
                      }}
                      onClick={() => handleChooseOffer(plan)}
                    >
                      Choisir cette offre
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="relative bg-white py-20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-50/50 via-transparent to-transparent" />
        <div className="relative w-full px-6 lg:px-10 xl:px-16">
          <div className="mb-12 text-center">
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
              style={{ background: softGradient, color: primaryColor }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Avantages exclusifs
            </div>
            <h2 className="mt-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-4xl font-bold text-transparent">
              Pourquoi choisir {entreprise?.nom} ?
            </h2>
            <p className="mt-3 text-slate-600">Une solution complète et fiable</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  key={index}
                  className="group rounded-3xl border-0 bg-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
                >
                  <CardContent className="p-6 text-center">
                    <div
                      className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg transition-transform group-hover:scale-110"
                      style={{ background: gradientColor }}
                    >
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="faq" className="relative bg-gradient-to-b from-slate-50 to-white py-20">
        <div className="relative w-full px-6 lg:px-10 xl:px-16">
          <div className="mb-12 text-center">
            <div
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
              style={{ background: softGradient, color: primaryColor }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Questions fréquentes
            </div>
            <h2 className="mt-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-4xl font-bold text-transparent">
              Besoin d'aide ?
            </h2>
            <p className="mt-3 text-slate-600">Tout ce que vous devez savoir</p>
          </div>

          <div className="mx-auto max-w-3xl">
            <div className="grid gap-4">
              {faqItems.map((item, index) => {
                const isOpen = openFaq === index;

                return (
                  <Card
                    key={index}
                    className={`rounded-2xl border-0 bg-white shadow-lg transition-all duration-300 ${
                      isOpen ? 'shadow-xl' : 'hover:shadow-xl'
                    }`}
                  >
                    <CardContent className="p-0">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="flex w-full items-center justify-between px-6 py-5 text-left"
                      >
                        <span className="font-semibold text-slate-900">
                          {item.question}
                        </span>
                        <div
                          className="rounded-full p-1 transition-transform duration-300"
                          style={{
                            background: gradientColor,
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          }}
                        >
                          <ArrowRight className="h-4 w-4 text-white" />
                        </div>
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-100 px-6 pb-5 pt-4">
                          <p className="text-sm leading-7 text-slate-600">
                            {item.answer}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-slate-950">
        <div className="relative w-full px-6 py-16 lg:px-10 xl:px-16">
          <div className="grid gap-10 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src={logoSrc}
                  alt={entreprise?.nom}
                  className="h-12 w-auto rounded-xl object-contain"
                />
                <span className="text-xl font-bold text-white">
                  {entreprise?.nom}
                </span>
              </div>

              <p className="mt-5 text-sm leading-6 text-slate-400">
                Découvrez nos offres et profitez d’une expérience simple, moderne et sécurisée.
              </p>
            </div>

            <div>
              <p className="mb-4 font-semibold text-white">Navigation</p>
              <ul className="space-y-3 text-sm">
                {[
                  { label: 'Accueil', href: '#accueil' },
                  { label: 'Offres', href: '#offres' },
                  { label: 'FAQ', href: '#faq' },
                ].map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-slate-400 transition-colors"
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = primaryColor;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = '';
                      }}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-4 font-semibold text-white">Contact</p>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>contact@{entreprise?.slug}.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>+33 1 23 45 67 89</span>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-4 font-semibold text-white">Newsletter</p>
              <p className="mb-4 text-sm text-slate-400">
                Recevez nos dernières actualités.
              </p>

              <div className="flex items-center gap-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 rounded-lg bg-slate-800 px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none"
                />
                <button
                  className="rounded-lg px-4 py-2 text-sm font-medium text-white shadow-lg transition-all hover:shadow-xl"
                  style={{ background: gradientColor }}
                >
                  OK
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-sm text-slate-500 md:flex-row">
            <p>
              © {new Date().getFullYear()} {entreprise?.nom}. Tous droits réservés.
            </p>
            <div className="flex gap-6">
              <span className="cursor-pointer transition-colors">Confidentialité</span>
              <span className="cursor-pointer transition-colors">Conditions</span>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }

        .animation-delay-100 {
          animation-delay: 0.1s;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  );
};

export default PublicEntreprisePage;