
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
//   Clock,
//   Building2,
//   Mail,
//   Phone,
// } from 'lucide-react';
// import { Card, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { getEntrepriseBySlug } from '@/services/entrepriseService';
// import { getOffresByEntreprise } from '@/services/abonnementService';

// const API_URL = 'http://localhost:3000';

// const steps = [
//   {
//     icon: FileText,
//     title: 'Choisissez',
//     description: 'Sélectionnez l’offre adaptée.',
//   },
//   {
//     icon: CreditCard,
//     title: 'Payez',
//     description: 'Paiement sécurisé via Stripe.',
//   },
//   {
//     icon: BadgeCheck,
//     title: 'Contrat auto',
//     description: 'Contrat généré automatiquement.',
//   },
//   {
//     icon: PenTool,
//     title: 'Signez',
//     description: 'Signature électronique finale.',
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

// const faqItems = [
//   {
//     question: 'Quand le contrat est-il généré ?',
//     answer: 'Le contrat est généré automatiquement après la validation du paiement.',
//   },
//   {
//     question: 'La signature électronique est-elle obligatoire ?',
//     answer: 'Oui, elle permet de finaliser le document signé entre les parties.',
//   },
//   {
//     question: 'Comment accéder à mes factures ?',
//     answer: 'Les factures sont générées automatiquement et consultables depuis votre espace.',
//   },
//   {
//     question: 'Puis-je changer d’offre plus tard ?',
//     answer: 'Oui, selon les règles définies par l’entreprise.',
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

// const hexToRgba = (hex, opacity = 1) => {
//   if (!hex || typeof hex !== 'string') {
//     return `rgba(37, 99, 235, ${opacity})`;
//   }

//   const cleanHex = hex.replace('#', '');

//   if (cleanHex.length !== 6) {
//     return `rgba(37, 99, 235, ${opacity})`;
//   }

//   const r = parseInt(cleanHex.substring(0, 2), 16);
//   const g = parseInt(cleanHex.substring(2, 4), 16);
//   const b = parseInt(cleanHex.substring(4, 6), 16);

//   return `rgba(${r}, ${g}, ${b}, ${opacity})`;
// };

// const getLogoSrc = (logo) => {
//   if (!logo) return '/media/app/bws.jpg';
//   if (logo.startsWith('http')) return logo;
//   if (logo.startsWith('/uploads')) return `${API_URL}${logo}`;
//   return logo;
// };

// const PublicEntreprisePage = () => {
//   const { entrepriseSlug } = useParams();
//   const navigate = useNavigate();

//   const [entreprise, setEntreprise] = useState(null);
//   const [plans, setPlans] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [openFaq, setOpenFaq] = useState(null);

//   const primaryColor = entreprise?.couleurPrincipale || '#2563eb';
//   const gradientColor = `linear-gradient(135deg, ${hexToRgba(primaryColor, 0.95)}, ${hexToRgba(primaryColor, 0.65)})`;
//   const softGradient = `linear-gradient(135deg, ${hexToRgba(primaryColor, 0.15)}, ${hexToRgba(primaryColor, 0.05)})`;
//   const logoSrc = getLogoSrc(entreprise?.logo);

//   useEffect(() => {
//     fetchData();
//   }, [entrepriseSlug]);

//   const fetchData = async () => {
//     try {
//       setLoading(true);
//       setError('');

//       const slug = entrepriseSlug?.trim();

//       const entrepriseData = await getEntrepriseBySlug(slug);
//       setEntreprise(entrepriseData);
//       if (entrepriseData?.couleurPrincipale) {
//   localStorage.setItem('entrepriseColor', entrepriseData.couleurPrincipale);
//   localStorage.setItem('couleurPrincipale', entrepriseData.couleurPrincipale);
// }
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
//           <div
//             className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-t-transparent"
//             style={{
//               borderColor: primaryColor,
//               borderTopColor: 'transparent',
//             }}
//           />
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
//       <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-xl">
//         <div className="w-full px-6 py-4 lg:px-10 xl:px-16">
//           <div className="flex items-center justify-between">
//             <div
//               className="group flex cursor-pointer items-center gap-3"
//               onClick={goToSignin}
//             >
//               <div className="relative">
//                 <img
//                   src={logoSrc}
//                   alt={entreprise?.nom}
//                   className="h-12 w-auto rounded-xl object-contain transition-transform group-hover:scale-105"
//                 />
//                 <div className="absolute -right-1 -top-1">
//                   <Sparkles className="h-3 w-3" style={{ color: primaryColor }} />
//                 </div>
//               </div>
//               <div>
//                 <p className="bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-lg font-bold text-transparent">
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
//                   className="group relative px-4 py-2 text-slate-600 transition-all"
//                   onMouseEnter={(e) => {
//                     e.currentTarget.style.color = primaryColor;
//                   }}
//                   onMouseLeave={(e) => {
//                     e.currentTarget.style.color = '';
//                   }}
//                 >
//                   {item.label}
//                   <span
//                     className="absolute bottom-0 left-1/2 h-0.5 w-0 transition-all group-hover:left-0 group-hover:w-full"
//                     style={{ background: gradientColor }}
//                   />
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
//                 className="rounded-xl text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
//                 style={{ background: gradientColor }}
//                 onClick={goToSignin}
//               >
//                 S'inscrire
//                 <ArrowRight className="ml-2 h-4 w-4" />
//               </Button>
//             </div>
//           </div>
//         </div>
//       </header>

//       <section id="accueil" className="relative overflow-hidden">
//         <div
//           className="pointer-events-none absolute inset-0"
//           style={{
//             background: `radial-gradient(circle at 0% 0%, ${hexToRgba(primaryColor, 0.08)}, transparent 50%)`,
//           }}
//         />
//         <div
//           className="absolute -left-20 top-20 h-72 w-72 rounded-full blur-3xl"
//           style={{ backgroundColor: hexToRgba(primaryColor, 0.12) }}
//         />
//         <div
//           className="absolute -right-20 bottom-20 h-96 w-96 rounded-full blur-3xl"
//           style={{ backgroundColor: hexToRgba(primaryColor, 0.08) }}
//         />

//         <div className="relative w-full px-6 py-20 lg:px-10 lg:py-28 xl:px-16">
//           <div className="grid items-center gap-12 lg:grid-cols-2">
//             <div className="flex flex-col justify-center">
//               <div
//                 className="mb-4 inline-flex w-fit animate-fade-in items-center gap-2 rounded-full px-4 py-2 text-sm font-medium shadow-sm"
//                 style={{
//                   background: softGradient,
//                   color: primaryColor,
//                 }}
//               >
//                 <Zap className="h-3.5 w-3.5" />
//                 Présentation de {entreprise?.nom}
//               </div>

//               <h1 className="animate-slide-up max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 lg:text-6xl">
//                 Découvrez les offres de{' '}
//                 <span
//                   className="bg-clip-text text-transparent"
//                   style={{ backgroundImage: gradientColor }}
//                 >
//                   {entreprise?.nom}
//                 </span>
//               </h1>

//               <p className="animation-delay-100 animate-slide-up mt-5 max-w-xl text-base leading-7 text-slate-600 lg:text-lg">
//                 {entreprise?.description ||
//                   "Choisissez l’offre qui vous convient et profitez d’un parcours simple : paiement sécurisé, contrat automatique et signature électronique."}
//               </p>

//               <div className="animation-delay-200 animate-slide-up mt-8 flex flex-wrap gap-4">
//                 <Button
//                   className="rounded-xl px-8 text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
//                   style={{ background: gradientColor }}
//                   onClick={goToOffers}
//                 >
//                   Voir les offres
//                   <ArrowRight className="ml-2 h-4 w-4" />
//                 </Button>
//               </div>

//               <div className="animation-delay-300 animate-slide-up mt-8 grid gap-4 sm:grid-cols-3">
//                 {[
//                   { icon: ShieldCheck, title: 'Paiement sécurisé', desc: 'Stripe' },
//                   { icon: FileText, title: 'Contrat auto', desc: 'Sans paperasse' },
//                   { icon: PenTool, title: 'Signature', desc: 'Rapide et simple' },
//                 ].map((item, idx) => (
//                   <div
//                     key={idx}
//                     className="group flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition-all hover:scale-105 hover:shadow-md"
//                   >
//                     <div
//                       className="rounded-xl p-2 transition-transform group-hover:scale-110"
//                       style={{ background: softGradient }}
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

//             <div className="relative flex animate-fade-in justify-center lg:justify-end">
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
//                         <div
//                           key={idx}
//                           className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition-all hover:scale-105 hover:shadow-md"
//                         >
//                           <p className="text-xs text-slate-500">{stat.label}</p>
//                           <div className="mt-2 flex items-center justify-between">
//                             <p className="bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-2xl font-bold text-transparent">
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
//                           <h3 className="flex items-center gap-2 text-lg font-semibold">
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
//                         <h3 className="mb-5 flex items-center gap-2 text-lg font-semibold">
//                           <Clock className="h-5 w-5" style={{ color: primaryColor }} />
//                           Activités récentes
//                         </h3>

//                         <div className="space-y-5">
//                           {[
//                             { title: 'Nouveau contrat signé', company: entreprise?.nom, time: 'Il y a 2h' },
//                             { title: 'Paiement reçu', company: 'Client premium', time: 'Il y a 6h' },
//                             { title: 'Nouvel abonnement', company: 'Offre mensuelle', time: 'Il y a 8h' },
//                           ].map((activity, idx) => (
//                             <div
//                               key={idx}
//                               className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0"
//                             >
//                               <div className="flex gap-3">
//                                 <div
//                                   className="mt-1 h-2 w-2 rounded-full ring-4"
//                                   style={{
//                                     backgroundColor: primaryColor,
//                                     '--tw-ring-color': hexToRgba(primaryColor, 0.15),
//                                   }}
//                                 />
//                                 <div>
//                                   <p className="text-sm font-medium text-slate-900">
//                                     {activity.title}
//                                   </p>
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

//       <section id="process" className="relative bg-white py-20">
//         <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-50/50 via-transparent to-transparent" />
//         <div className="relative w-full px-6 lg:px-10 xl:px-16">
//           <div className="mb-12 text-center">
//             <div
//               className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
//               style={{ background: softGradient, color: primaryColor }}
//             >
//               <Sparkles className="h-3.5 w-3.5" />
//               Processus simplifié
//             </div>
//             <h2 className="mt-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-4xl font-bold text-transparent">
//               Un processus simple en 4 étapes
//             </h2>
//             <p className="mt-3 text-slate-600">
//               De la sélection à la signature, tout est automatisé
//             </p>
//           </div>

//           <div className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
//             {steps.map((step, index) => {
//               const Icon = step.icon;
//               return (
//                 <div key={index} className="group relative">
//                   <div
//                     className="absolute -inset-0.5 rounded-3xl opacity-0 blur transition duration-300 group-hover:opacity-100"
//                     style={{ background: gradientColor }}
//                   />
//                   <Card className="relative rounded-3xl border-0 bg-white shadow-lg transition-all group-hover:scale-105 group-hover:shadow-xl">
//                     <CardContent className="p-6 text-center">
//                       <div
//                         className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg transition-transform group-hover:scale-110"
//                         style={{ background: gradientColor }}
//                       >
//                         <Icon className="h-7 w-7" />
//                       </div>
//                       <div className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-slate-700 to-slate-800 text-sm font-bold text-white shadow-lg">
//                         {index + 1}
//                       </div>
//                       <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
//                       <p className="mt-2 text-sm leading-6 text-slate-600">
//                         {step.description}
//                       </p>
//                     </CardContent>
//                   </Card>

//                   {index < steps.length - 1 && (
//                     <div
//                       className="absolute -right-4 top-1/2 hidden -translate-y-1/2 transform xl:block"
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

//       <section id="offres" className="relative bg-gradient-to-b from-slate-50 to-white py-20">
//         <div className="relative w-full px-6 lg:px-10 xl:px-16">
//           <div className="mb-12 text-center">
//             <div
//               className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
//               style={{ background: softGradient, color: primaryColor }}
//             >
//               <Star className="h-3.5 w-3.5" />
//               Nos solutions
//             </div>
//             <h2 className="mt-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-4xl font-bold text-transparent">
//               Choisissez l’offre adaptée
//             </h2>
//             <p className="mt-3 text-slate-600">
//               Des formules flexibles pour tous les besoins
//             </p>
//           </div>

//           {plans.length === 0 ? (
//             <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white p-16 text-center shadow-lg">
//               <div className="mb-4 inline-flex rounded-full bg-slate-100 p-4">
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
//                     plan.highlighted ? 'border-2 shadow-xl' : 'border border-slate-200 shadow-lg'
//                   }`}
//                   style={{
//                     borderColor: plan.highlighted ? primaryColor : '#e2e8f0',
//                   }}
//                 >
//                   {plan.highlighted && (
//                     <div className="absolute right-0 top-0">
//                       <div
//                         className="absolute -right-8 -top-8 h-20 w-20 rotate-45"
//                         style={{ background: gradientColor }}
//                       />
//                       <div className="absolute right-3 top-3 text-[10px] font-bold text-white">
//                         POPULAIRE
//                       </div>
//                     </div>
//                   )}

//                   <CardContent className="p-6">
//                     <div className="mb-4">
//                       <div
//                         className="inline-flex rounded-full px-3 py-1 text-xs font-medium"
//                         style={{ background: softGradient, color: primaryColor }}
//                       >
//                         {plan.cycleLabel}
//                       </div>
//                     </div>

//                     <h3 className="text-2xl font-bold">{plan.title}</h3>
//                     <p className="mt-2 line-clamp-2 text-sm text-slate-500">
//                       {plan.description}
//                     </p>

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
//                         background: plan.highlighted ? gradientColor : 'white',
//                         color: plan.highlighted ? 'white' : primaryColor,
//                         border: plan.highlighted ? 'none' : `2px solid ${hexToRgba(primaryColor, 0.25)}`,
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

//       <section className="relative bg-white py-20">
//         <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-50/50 via-transparent to-transparent" />
//         <div className="relative w-full px-6 lg:px-10 xl:px-16">
//           <div className="mb-12 text-center">
//             <div
//               className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
//               style={{ background: softGradient, color: primaryColor }}
//             >
//               <Sparkles className="h-3.5 w-3.5" />
//               Avantages exclusifs
//             </div>
//             <h2 className="mt-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-4xl font-bold text-transparent">
//               Pourquoi choisir {entreprise?.nom} ?
//             </h2>
//             <p className="mt-3 text-slate-600">Une solution complète et fiable</p>
//           </div>

//           <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
//             {highlights.map((item, index) => {
//               const Icon = item.icon;
//               return (
//                 <Card
//                   key={index}
//                   className="group rounded-3xl border-0 bg-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
//                 >
//                   <CardContent className="p-6 text-center">
//                     <div
//                       className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-lg transition-transform group-hover:scale-110"
//                       style={{ background: gradientColor }}
//                     >
//                       <Icon className="h-7 w-7" />
//                     </div>
//                     <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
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

//       <section id="faq" className="relative bg-gradient-to-b from-slate-50 to-white py-20">
//         <div className="relative w-full px-6 lg:px-10 xl:px-16">
//           <div className="mb-12 text-center">
//             <div
//               className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold"
//               style={{ background: softGradient, color: primaryColor }}
//             >
//               <Sparkles className="h-3.5 w-3.5" />
//               Questions fréquentes
//             </div>
//             <h2 className="mt-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-4xl font-bold text-transparent">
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
//                         <div
//                           className="rounded-full p-1 transition-transform duration-300"
//                           style={{
//                             background: gradientColor,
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

//       <footer className="relative overflow-hidden bg-slate-950">
//         <div className="relative w-full px-6 py-16 lg:px-10 xl:px-16">
//           <div className="grid gap-10 lg:grid-cols-4">
//             <div>
//               <div className="flex items-center gap-3">
//                 <img
//                   src={logoSrc}
//                   alt={entreprise?.nom}
//                   className="h-12 w-auto rounded-xl object-contain"
//                 />
//                 <span className="text-xl font-bold text-white">
//                   {entreprise?.nom}
//                 </span>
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
//                     <a
//                       href={item.href}
//                       className="text-slate-400 transition-colors"
//                       onMouseEnter={(e) => {
//                         e.currentTarget.style.color = primaryColor;
//                       }}
//                       onMouseLeave={(e) => {
//                         e.currentTarget.style.color = '';
//                       }}
//                     >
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
//                   className="flex-1 rounded-lg bg-slate-800 px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none"
//                 />
//                 <button
//                   className="rounded-lg px-4 py-2 text-sm font-medium text-white shadow-lg transition-all hover:shadow-xl"
//                   style={{ background: gradientColor }}
//                 >
//                   OK
//                 </button>
//               </div>
//             </div>
//           </div>

//           <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-sm text-slate-500 md:flex-row">
//             <p>
//               © {new Date().getFullYear()} {entreprise?.nom}. Tous droits réservés.
//             </p>
//             <div className="flex gap-6">
//               <span className="cursor-pointer transition-colors">Confidentialité</span>
//               <span className="cursor-pointer transition-colors">Conditions</span>
//             </div>
//           </div>
//         </div>
//       </footer>

//       <style>{`
//         @keyframes fade-in {
//           from { opacity: 0; }
//           to { opacity: 1; }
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
  ArrowRight, BadgeCheck, CreditCard, FileText, PenTool,
  ShieldCheck, Users, Receipt, CheckCircle2, Zap,
  Building2, Mail, Phone, ChevronDown, Lock, RefreshCw,
  TrendingUp, Wallet, Bell, PenLine,
} from 'lucide-react';
import { getEntrepriseBySlug } from '@/services/entrepriseService';
import { getOffresByEntreprise } from '@/services/abonnementService';

const API_URL = 'http://localhost:3000';

/* ─── helpers ─── */
const fmtInt = (i) => ({ DAY: 'jour', MONTH: 'mois', YEAR: 'an' }[i] ?? 'mois');
const fmtLabel = (i) => ({ DAY: 'Journalier', MONTH: 'Mensuel', YEAR: 'Annuel' }[i] ?? 'Standard');

const hexToRgb = (hex) => {
  const c = (hex || '#2563eb').replace('#', '');
  if (c.length !== 6) return { r: 37, g: 99, b: 235 };
  return { r: parseInt(c.slice(0, 2), 16), g: parseInt(c.slice(2, 4), 16), b: parseInt(c.slice(4, 6), 16) };
};
const rgba = (hex, a) => { const { r, g, b } = hexToRgb(hex); return `rgba(${r},${g},${b},${a})`; };

const getLogoSrc = (logo) => {
  if (!logo) return '/media/app/bws.jpg';
  if (logo.startsWith('http')) return logo;
  if (logo.startsWith('/uploads')) return `${API_URL}${logo}`;
  return logo;
};

const normalizePlans = (plans) =>
  Array.isArray(plans) ? plans.map((p, i) => ({
    ...p, id: p?.id ?? i,
    title: p?.nom || 'Abonnement',
    description: p?.description || 'Offre adaptée à vos besoins',
    price: p?.prix ?? 0,
    period: `/ ${fmtInt(p?.interval)}`,
    cycleLabel: fmtLabel(p?.interval),
    highlighted: i === 1 || p?.populaire || false,
  })) : [];

const steps = [
  { icon: FileText, n: '01', title: 'Choisissez', desc: 'Sélectionnez la formule adaptée à votre besoin.' },
  { icon: CreditCard, n: '02', title: 'Payez', desc: 'Paiement sécurisé via Stripe, activé immédiatement.' },
  { icon: BadgeCheck, n: '03', title: 'Contrat généré', desc: 'Votre contrat est créé automatiquement après paiement.' },
  { icon: PenTool, n: '04', title: 'Signez', desc: 'Apposez votre signature électronique pour finaliser.' },
];

const faqItems = [
  { q: 'Quand mon contrat est-il disponible ?', a: 'Immédiatement après la validation du paiement, votre contrat est généré automatiquement et accessible depuis votre espace.' },
  { q: 'La signature électronique est-elle obligatoire ?', a: 'Oui. Elle valide juridiquement le document entre vous et l\'entreprise. Le processus prend moins d\'une minute.' },
  { q: 'Comment accéder à mes factures ?', a: 'Chaque paiement génère automatiquement une facture téléchargeable depuis votre tableau de bord.' },
  { q: 'Puis-je changer d\'offre plus tard ?', a: 'Oui, selon les conditions définies par l\'entreprise. Contactez le support pour toute demande d\'évolution.' },
];

/* ─── Hero visual ─── */
const HeroVisual = ({ color }) => (
  <div style={{ position: 'relative', userSelect: 'none' }}>
    <div style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', boxShadow: `0 24px 64px ${rgba(color, 0.12)}, 0 2px 8px rgba(0,0,0,0.06)`, border: `1px solid ${rgba(color, 0.10)}` }}>
      {/* Top bar */}
      <div style={{ background: `linear-gradient(135deg, #0f172a 0%, #1e293b 100%)`, padding: '14px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Building2 size={14} style={{ color }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#fff', letterSpacing: '0.03em' }}>Espace client</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 20, padding: '3px 10px' }}>
          <div style={{ width: 5, height: 5, borderRadius: '50%', background: '#4ade80' }} />
          <span style={{ fontSize: 10, fontWeight: 600, color: '#4ade80' }}>Actif</span>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', borderBottom: '1px solid #f1f5f9' }}>
        {[
          { l: 'Mon abonnement', v: 'Plan Pro', icon: Wallet },
          { l: 'Prochain paiement', v: '15 juillet', icon: Bell },
          { l: 'Contrat', v: '✓ Signé', icon: FileText },
        ].map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} style={{ padding: '14px 16px', borderRight: i < 2 ? '1px solid #f1f5f9' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
                <Icon size={11} style={{ color }} />
                <p style={{ margin: 0, fontSize: 9, color: '#94a3b8', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.l}</p>
              </div>
              <p style={{ margin: 0, fontSize: 15, fontWeight: 800, color: '#0f172a' }}>{s.v}</p>
            </div>
          );
        })}
      </div>

      {/* Timeline */}
      <div style={{ padding: '16px 20px' }}>
        <p style={{ margin: '0 0 12px', fontSize: 11, fontWeight: 700, color: '#0f172a', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Mon parcours</p>
        {[
          { l: 'Abonnement souscrit', d: '1 juin 2025', done: true },
          { l: 'Paiement validé via Stripe', d: '1 juin 2025', done: true },
          { l: 'Contrat généré & signé', d: '1 juin 2025', done: true },
          { l: 'Prochain renouvellement', d: '1 juillet 2025', done: false },
        ].map((ev, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: i < 3 ? 10 : 0 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
              <div style={{ width: 18, height: 18, borderRadius: '50%', background: ev.done ? color : '#e2e8f0', border: `2px solid ${ev.done ? color : '#e2e8f0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {ev.done && <CheckCircle2 size={10} style={{ color: '#fff' }} />}
              </div>
              {i < 3 && <div style={{ width: 1, height: 10, background: ev.done ? rgba(color, 0.3) : '#e2e8f0', margin: '2px 0' }} />}
            </div>
            <div>
              <p style={{ margin: 0, fontSize: 11, fontWeight: ev.done ? 600 : 400, color: ev.done ? '#0f172a' : '#94a3b8' }}>{ev.l}</p>
              <p style={{ margin: 0, fontSize: 10, color: '#94a3b8' }}>{ev.d}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div style={{ margin: '0 20px 16px', background: rgba(color, 0.06), border: `1px solid ${rgba(color, 0.15)}`, borderRadius: 10, padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <PenLine size={13} style={{ color }} />
          <span style={{ fontSize: 11, fontWeight: 600, color: '#0f172a' }}>Signature en attente</span>
        </div>
        <div style={{ background: color, color: '#fff', fontSize: 10, fontWeight: 700, borderRadius: 6, padding: '4px 10px', cursor: 'pointer' }}>Signer →</div>
      </div>
    </div>

    {/* Badges */}
    <div style={{ position: 'absolute', top: -12, left: -12, background: '#fff', border: '1px solid #bbf7d0', borderRadius: 9, padding: '6px 12px', boxShadow: '0 4px 14px rgba(0,0,0,0.07)', display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
      <span style={{ fontSize: 10, fontWeight: 700, color: '#166534' }}>Stripe Verified</span>
    </div>
    <div style={{ position: 'absolute', bottom: -12, right: -12, background: rgba(color, 0.06), border: `1px solid ${rgba(color, 0.20)}`, borderRadius: 9, padding: '6px 12px', boxShadow: '0 4px 14px rgba(0,0,0,0.07)', display: 'flex', alignItems: 'center', gap: 6 }}>
      <RefreshCw size={11} style={{ color }} />
      <span style={{ fontSize: 10, fontWeight: 700, color }}>100 % automatisé</span>
    </div>
  </div>
);

/* ─── MAIN PAGE ─── */
const PublicEntreprisePage = () => {
  const { entrepriseSlug } = useParams();
  const navigate = useNavigate();
  const [entreprise, setEntreprise] = useState(null);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { fetchData(); }, [entrepriseSlug]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const slug = entrepriseSlug?.trim();
      const e = await getEntrepriseBySlug(slug);
      setEntreprise(e);
      if (e?.couleurPrincipale) {
        localStorage.setItem('entrepriseColor', e.couleurPrincipale);
        localStorage.setItem('couleurPrincipale', e.couleurPrincipale);
      }
      try { setPlans(normalizePlans(await getOffresByEntreprise(slug))); } catch { setPlans([]); }
    } catch { setError("Impossible de charger cette page."); }
    finally { setLoading(false); }
  };

  const color = entreprise?.couleurPrincipale || '#2563eb';
  const logoSrc = getLogoSrc(entreprise?.logo);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const goToSignin = () => { localStorage.setItem('selectedEntrepriseSlug', entrepriseSlug); navigate(`/${entrepriseSlug}/auth/signin`); };

  const S = { maxWidth: 1600, margin: '0 auto', padding: '0 12px' };

  if (loading) return (
    <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: '#fafaf9' }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ width: 40, height: 40, borderRadius: '50%', border: `3px solid ${color}`, borderTopColor: 'transparent', animation: 'spin 0.7s linear infinite', margin: '0 auto 12px' }} />
        <p style={{ color: '#94a3b8', fontSize: 13 }}>Chargement…</p>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  if (entreprise?.statut === 'SUSPENDUE') return (
    <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: '#fafaf9', flexDirection: 'column', gap: 12 }}>
      <ShieldCheck size={48} style={{ color: '#ef4444' }} />
      <h1 style={{ fontSize: 24, fontWeight: 800, color: '#ef4444', margin: 0 }}>Service suspendu</h1>
      <p style={{ color: '#94a3b8', margin: 0 }}>Ce service est temporairement indisponible.</p>
    </div>
  );

  if (error || !entreprise) return (
    <div style={{ display: 'flex', height: '100vh', alignItems: 'center', justifyContent: 'center', background: '#fafaf9', flexDirection: 'column', gap: 12 }}>
      <Building2 size={48} style={{ color: '#cbd5e1' }} />
      <h1 style={{ fontSize: 24, fontWeight: 800, color: '#0f172a', margin: 0 }}>Page introuvable</h1>
      <p style={{ color: '#94a3b8', margin: 0 }}>{error || "Cette entreprise n'existe pas."}</p>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: '#fafaf9', fontFamily: "'Inter', system-ui, sans-serif", color: '#0f172a', overflowX: 'hidden' }}>

      {/* ══ HEADER ══ */}
      <header style={{ position: 'sticky', top: 0, zIndex: 50, height: 60, background: scrolled ? 'rgba(255,255,255,0.92)' : 'transparent', backdropFilter: scrolled ? 'blur(16px)' : 'none', borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : '1px solid transparent', transition: 'all 0.25s' }}>
        <div style={{ ...S, height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div onClick={goToSignin} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src={logoSrc} alt={entreprise.nom} style={{ height: 34, objectFit: 'contain', borderRadius: 8 }} />
            <div>
              <p style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#0f172a', lineHeight: 1.2 }}>{entreprise.nom}</p>
              <p style={{ margin: 0, fontSize: 10, color: '#94a3b8' }}>Plateforme officielle</p>
            </div>
          </div>
          <nav style={{ display: 'flex', gap: 2 }}>
            {[{ l: 'Accueil', id: 'accueil' }, { l: 'Process', id: 'process' }, { l: 'Offres', id: 'offres' }, { l: 'FAQ', id: 'faq' }].map(n => (
              <button key={n.id} onClick={() => scrollTo(n.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '6px 12px', borderRadius: 6, fontSize: 13, fontWeight: 500, color: '#64748b', transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = color} onMouseLeave={e => e.target.style.color = '#64748b'}>{n.l}</button>
            ))}
          </nav>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={goToSignin} style={{ background: 'none', border: `1px solid rgba(0,0,0,0.12)`, borderRadius: 8, padding: '7px 16px', fontSize: 13, fontWeight: 500, color: '#374151', cursor: 'pointer', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.color = color; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.12)'; e.currentTarget.style.color = '#374151'; }}>
              Connexion
            </button>
            <button onClick={goToSignin} style={{ background: color, border: 'none', borderRadius: 8, padding: '7px 18px', fontSize: 13, fontWeight: 600, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, boxShadow: `0 2px 12px ${rgba(color, 0.30)}`, transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1'; e.currentTarget.style.transform = 'translateY(0)'; }}>
              S'inscrire <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </header>

      {/* ══ HERO ══ */}
      <section id="accueil" style={{ position: 'relative', padding: '32px  0 40px', overflow: 'hidden' }}>
        {/* Background grid */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: `linear-gradient(${rgba(color, 0.03)} 1px, transparent 1px), linear-gradient(90deg, ${rgba(color, 0.03)} 1px, transparent 1px)`, backgroundSize: '48px 48px' }} />
        {/* Glow blobs */}
        <div style={{ position: 'absolute', top: -60, left: -60, width: 320, height: 320, borderRadius: '50%', background: rgba(color, 0.06), filter: 'blur(60px)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, right: -40, width: 260, height: 260, borderRadius: '50%', background: rgba(color, 0.05), filter: 'blur(50px)', pointerEvents: 'none' }} />

        <div style={{ ...S, display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 40, alignItems: 'center', position: 'relative' }}>
          {/* Left */}
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: rgba(color, 0.07), border: `1px solid ${rgba(color, 0.16)}`, borderRadius: 20, padding: '5px 13px', fontSize: 11, fontWeight: 600, color, marginBottom: 22 }}>
              <Zap size={11} /> {entreprise.nom}
            </div>
            <h1 style={{ fontSize: 44, fontWeight: 800, lineHeight: 1.08, letterSpacing: '-0.03em', color: '#0f172a', margin: '0 0 18px', maxWidth: 480 }}>
              Vos abonnements,<br />contrats et paiements<br />
              <span style={{ color }}>en un seul endroit.</span>
            </h1>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: '#64748b', margin: '0 0 28px', maxWidth: 420 }}>
              {entreprise.description || `Souscrivez à une offre ${entreprise.nom}, réglez en ligne, obtenez votre contrat signé — le tout en quelques minutes.`}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 36 }}>
              <button onClick={() => scrollTo('offres')} style={{ background: color, border: 'none', borderRadius: 9, padding: '11px 24px', fontSize: 14, fontWeight: 600, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7, boxShadow: `0 4px 16px ${rgba(color, 0.32)}`, transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${rgba(color, 0.38)}`; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 4px 16px ${rgba(color, 0.32)}`; }}>
                Voir les offres <ArrowRight size={14} />
              </button>
              <button onClick={goToSignin} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.10)', borderRadius: 9, padding: '11px 22px', fontSize: 14, fontWeight: 500, color: '#374151', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.color = color; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(0,0,0,0.10)'; e.currentTarget.style.color = '#374151'; }}>
                Se connecter →
              </button>
            </div>

            {/* Trust pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              {[{ icon: Lock, t: 'Paiement sécurisé' }, { icon: FileText, t: 'Contrat auto' }, { icon: ShieldCheck, t: 'Signature légale' }].map(({ icon: I, t }, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#fff', border: '1px solid #e2e8f0', borderRadius: 20, padding: '5px 12px' }}>
                  <I size={12} style={{ color }} />
                  <span style={{ fontSize: 12, fontWeight: 500, color: '#374151' }}>{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual */}
          <HeroVisual color={color} />
        </div>
      </section>

      {/* ══ STATS BAR ══ */}
      <div style={{ background: '#0f172a', padding: '28px 0', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div style={{ ...S, display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 0 }}>
          {[{ v: '100 %', l: 'Automatisé' }, { v: '< 5 min', l: 'Pour souscrire' }, { v: 'Stripe', l: 'Paiement certifié' }, { v: 'SSL', l: 'Données chiffrées' }].map((s, i) => (
            <div key={i} style={{ textAlign: 'center', borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none', padding: '0 20px' }}>
              <p style={{ margin: '0 0 3px', fontSize: 24, fontWeight: 800, color, letterSpacing: '-0.02em' }}>{s.v}</p>
              <p style={{ margin: 0, fontSize: 11, color: '#64748b' }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ══ PROCESS ══ */}
      <section id="process" style={{ padding: '50px 0', background: '#fff' }}>
        <div style={S}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <p style={{ margin: '0 0 8px', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color, textTransform: 'uppercase' }}>Comment ça marche</p>
            <h2 style={{ margin: '0 0 10px', fontSize: 34, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>De la souscription à la signature</h2>
            <p style={{ margin: 0, fontSize: 14, color: '#64748b' }}>4 étapes, entièrement automatisées.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 2, position: 'relative' }}>
            {/* connector line */}
            <div style={{ position: 'absolute', top: 44, left: '13%', right: '13%', height: 1, background: `linear-gradient(90deg, ${color}, ${rgba(color, 0.2)}, ${color})`, zIndex: 0 }} />
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} style={{ position: 'relative', zIndex: 1, background: '#fff', borderRadius: 16, border: '1px solid #f1f5f9', padding: '28px 20px 22px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = rgba(color, 0.3); e.currentTarget.style.boxShadow = `0 8px 24px ${rgba(color, 0.08)}`; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#f1f5f9'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.03)'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                  <div style={{ width: 88, height: 88, borderRadius: '50%', background: i === 0 ? color : '#f8fafc', border: `2px solid ${i === 0 ? color : '#e2e8f0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', boxShadow: i === 0 ? `0 6px 20px ${rgba(color, 0.25)}` : 'none', transition: 'all 0.2s' }}>
                    <Icon size={26} style={{ color: i === 0 ? '#fff' : color }} />
                  </div>
                  <div style={{ position: 'absolute', top: 12, right: 16, fontSize: 10, fontWeight: 800, color: rgba(color, 0.4), letterSpacing: '0.06em' }}>{s.n}</div>
                  <h3 style={{ margin: '0 0 6px', fontSize: 14, fontWeight: 700, color: '#0f172a' }}>{s.title}</h3>
                  <p style={{ margin: 0, fontSize: 12, color: '#64748b', lineHeight: 1.55 }}>{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ OFFRES ══ */}
      <section id="offres" style={{ padding: '50px 0', background: '#fafaf9' }}>
        <div style={S}>
          <div style={{ textAlign: 'center', marginBottom: 52 }}>
            <p style={{ margin: '0 0 8px', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color, textTransform: 'uppercase' }}>Tarification</p>
            <h2 style={{ margin: '0 0 10px', fontSize: 34, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>Choisissez votre formule</h2>
            <p style={{ margin: 0, fontSize: 14, color: '#64748b' }}>Des plans flexibles, sans engagement caché.</p>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: 48 }}>
              <div style={{ width: 28, height: 28, borderRadius: '50%', border: `3px solid ${color}`, borderTopColor: 'transparent', animation: 'spin 0.7s linear infinite', margin: '0 auto' }} />
            </div>
          ) : plans.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 48, background: '#fff', borderRadius: 16, border: '1px solid #e2e8f0' }}>
              <FileText size={32} style={{ color: '#cbd5e1', margin: '0 auto 10px' }} />
              <p style={{ color: '#94a3b8', fontSize: 13 }}>Aucune offre disponible pour le moment.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(plans.length, 4)}, 1fr)`, gap: 16 }}>
              {plans.map((plan, idx) => (
                <div key={plan.id ?? idx}
                  style={{ background: plan.highlighted ? '#0f172a' : '#fff', border: plan.highlighted ? `2px solid ${color}` : '1px solid #e2e8f0', borderRadius: 18, padding: 24, position: 'relative', overflow: 'hidden', transition: 'all 0.2s', boxShadow: plan.highlighted ? `0 16px 48px rgba(15,23,42,0.22), 0 0 0 1px ${rgba(color, 0.3)}` : '0 2px 8px rgba(0,0,0,0.04)' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = plan.highlighted ? `0 24px 56px rgba(15,23,42,0.28)` : `0 10px 28px ${rgba(color, 0.10)}`; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = plan.highlighted ? `0 16px 48px rgba(15,23,42,0.22)` : '0 2px 8px rgba(0,0,0,0.04)'; }}>

                  {plan.highlighted && (
                    <>
                      <div style={{ position: 'absolute', top: -28, right: -28, width: 80, height: 80, borderRadius: '50%', background: rgba(color, 0.15) }} />
                      <div style={{ position: 'absolute', top: 12, right: 12, background: color, color: '#fff', fontSize: 9, fontWeight: 800, borderRadius: 5, padding: '3px 8px', letterSpacing: '0.06em' }}>POPULAIRE</div>
                    </>
                  )}

                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: plan.highlighted ? rgba(color, 0.85) : color, textTransform: 'uppercase', marginBottom: 6 }}>{plan.cycleLabel}</div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: plan.highlighted ? '#fff' : '#0f172a', margin: '0 0 6px' }}>{plan.title}</h3>
                  <p style={{ fontSize: 12, color: plan.highlighted ? 'rgba(255,255,255,0.44)' : '#94a3b8', margin: '0 0 16px', lineHeight: 1.45 }}>{plan.description}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 3, marginBottom: 20 }}>
                    <span style={{ fontSize: 38, fontWeight: 800, color: plan.highlighted ? '#fff' : '#0f172a', letterSpacing: '-0.03em' }}>{plan.price}</span>
                    <span style={{ fontSize: 12, color: plan.highlighted ? 'rgba(255,255,255,0.4)' : '#94a3b8' }}>€ {plan.period}</span>
                  </div>
                  <div style={{ borderTop: `1px solid ${plan.highlighted ? 'rgba(255,255,255,0.07)' : '#f1f5f9'}`, paddingTop: 16, marginBottom: 20 }}>
                    {['Contrat automatique', 'Paiement Stripe', 'Signature électronique', 'Factures automatiques', 'Espace client dédié'].map((f, fi) => (
                      <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <CheckCircle2 size={13} style={{ color: plan.highlighted ? color : '#22c55e', flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: plan.highlighted ? 'rgba(255,255,255,0.65)' : '#475569' }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => { localStorage.setItem('selectedEntrepriseSlug', entrepriseSlug); localStorage.setItem('selectedPlanId', String(plan.id)); navigate(`/${entrepriseSlug}/auth/signin`, { state: { entrepriseSlug, selectedPlanId: plan.id, selectedPlanName: plan.title } }); }}
                    style={{ width: '100%', padding: '11px 0', borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, transition: 'all 0.2s', background: plan.highlighted ? color : 'transparent', border: plan.highlighted ? 'none' : `1.5px solid #e2e8f0`, color: plan.highlighted ? '#fff' : '#374151', boxShadow: plan.highlighted ? `0 4px 14px ${rgba(color, 0.35)}` : 'none' }}
                    onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                    onMouseLeave={e => e.currentTarget.style.opacity = '1'}>
                    Choisir cette offre <ArrowRight size={13} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══ TRUST ══ */}
      <div style={{ background: '#fff', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9', padding: '26px 0' }}>
        <div style={{ ...S, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 44, flexWrap: 'wrap' }}>
          {[{ icon: Lock, t: 'SSL & PCI DSS', s: 'Données chiffrées' }, { icon: RefreshCw, t: 'Renouvellement auto', s: 'Aucune interruption' }, { icon: Bell, t: 'Webhooks Stripe', s: 'Alertes en temps réel' }, { icon: Users, t: 'Support inclus', s: 'Réponse rapide' }].map(({ icon: I, t, s }, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: rgba(color, 0.06), border: `1px solid ${rgba(color, 0.14)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <I size={16} style={{ color }} />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#0f172a' }}>{t}</p>
                <p style={{ margin: 0, fontSize: 11, color: '#94a3b8' }}>{s}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ FAQ ══ */}
      <section id="faq" style={{ padding: '50px 0', background: '#fafaf9' }}>
        <div style={{ maxWidth: 660, margin: '0 auto', padding: '0 28px' }}>
          <div style={{ textAlign: 'center', marginBottom: 44 }}>
            <p style={{ margin: '0 0 8px', fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', color, textTransform: 'uppercase' }}>FAQ</p>
            <h2 style={{ margin: '0 0 10px', fontSize: 34, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>Questions fréquentes</h2>
            <p style={{ margin: 0, fontSize: 14, color: '#64748b' }}>Tout ce que vous devez savoir avant de commencer.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {faqItems.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} style={{ background: '#fff', border: `1px solid ${isOpen ? rgba(color, 0.25) : '#e2e8f0'}`, borderRadius: 12, overflow: 'hidden', transition: 'border-color 0.2s' }}>
                  <button onClick={() => setOpenFaq(isOpen ? null : i)} style={{ width: '100%', background: 'none', border: 'none', padding: '14px 18px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, textAlign: 'left' }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#0f172a', flex: 1 }}>{item.q}</span>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: isOpen ? color : '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s' }}>
                      <ChevronDown size={13} style={{ color: isOpen ? '#fff' : '#64748b', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                    </div>
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 18px 14px', borderTop: `1px solid ${rgba(color, 0.08)}` }}>
                      <p style={{ margin: 0, fontSize: 13, color: '#64748b', lineHeight: 1.65 }}>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section style={{ padding: '40px 0', background: '#0f172a', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -50, right: -50, width: 240, height: 240, borderRadius: '50%', background: rgba(color, 0.08), pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -40, width: 180, height: 180, borderRadius: '50%', background: rgba(color, 0.05), pointerEvents: 'none' }} />
        <div style={{ maxWidth: 540, margin: '0 auto', padding: '0 28px', textAlign: 'center', position: 'relative' }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: rgba(color, 0.12), border: `1px solid ${rgba(color, 0.22)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
            <Building2 size={24} style={{ color }} />
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: '#fff', margin: '0 0 10px', letterSpacing: '-0.02em' }}>Prêt à commencer avec {entreprise.nom} ?</h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.42)', margin: '0 0 24px' }}>Souscrivez en quelques minutes. Contrat et accès immédiats.</p>
          <button onClick={goToSignin} style={{ background: color, border: 'none', borderRadius: 10, padding: '13px 30px', fontSize: 15, fontWeight: 600, color: '#fff', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, boxShadow: `0 6px 22px ${rgba(color, 0.38)}`, transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 10px 28px ${rgba(color, 0.45)}`; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 6px 22px ${rgba(color, 0.38)}`; }}>
            Démarrer maintenant <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: '#070d18', padding: '44px 0 20px' }}>
        <div style={S}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: 36, marginBottom: 32 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <img src={logoSrc} alt={entreprise.nom} style={{ height: 30, objectFit: 'contain', borderRadius: 6 }} />
                <span style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{entreprise.nom}</span>
              </div>
              <p style={{ fontSize: 12, lineHeight: 1.65, color: 'rgba(255,255,255,0.3)', margin: 0, maxWidth: 220 }}>Gestion d'abonnements, paiements et contrats automatisés.</p>
            </div>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#fff', margin: '0 0 12px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Navigation</p>
              {['Accueil', 'Process', 'Offres', 'FAQ'].map(l => (
                <div key={l} style={{ marginBottom: 7 }}>
                  <button onClick={() => scrollTo(l === 'Accueil' ? 'accueil' : l.toLowerCase())} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: 'rgba(255,255,255,0.35)', padding: 0, transition: 'color 0.15s' }}
                    onMouseEnter={e => e.target.style.color = color} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.35)'}>{l}</button>
                </div>
              ))}
            </div>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#fff', margin: '0 0 12px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Contact</p>
              {[{ icon: Mail, t: `contact@${entreprise.slug}.com` }, { icon: Phone, t: '+216 70 000 000' }].map(({ icon: I, t }, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 7, fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>
                  <I size={11} /> {t}
                </div>
              ))}
            </div>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#fff', margin: '0 0 10px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Newsletter</p>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', margin: '0 0 10px' }}>Restez informé de nos nouveautés.</p>
              <div style={{ display: 'flex', gap: 6 }}>
                <input type="email" placeholder="Votre email" style={{ flex: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 7, padding: '8px 11px', fontSize: 12, color: '#fff', outline: 'none' }} />
                <button style={{ background: color, border: 'none', borderRadius: 7, padding: '8px 13px', fontSize: 12, fontWeight: 600, color: '#fff', cursor: 'pointer' }}>OK</button>
              </div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.22)', margin: 0 }}>© {new Date().getFullYear()} {entreprise.nom}. Tous droits réservés.</p>
            <div style={{ display: 'flex', gap: 16 }}>
              {['Confidentialité', 'Conditions'].map(l => (
                <span key={l} style={{ fontSize: 11, color: 'rgba(255,255,255,0.22)', cursor: 'pointer', transition: 'color 0.15s' }}
                  onMouseEnter={e => e.target.style.color = color} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.22)'}>{l}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
};

export default PublicEntreprisePage;