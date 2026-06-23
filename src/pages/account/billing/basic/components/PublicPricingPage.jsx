// import React, { useEffect, useState } from 'react';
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
// } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';
// import { Card, CardContent } from '@/components/ui/card';
// import { Button } from '@/components/ui/button';
// import { getAbonnements } from '@/services/abonnementService';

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
//     description: 'Suivez vos entreprises et clients.',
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
//     title: plan?.nom || plan?.name || 'Abonnement',
//     description: plan?.description || 'Offre adaptée à votre activité',
//     price: plan?.prix ?? 0,
//     period: `/ ${formatInterval(plan?.interval)}`,
//     cycleLabel: formatCycleLabel(plan?.interval),
//     highlighted: index === 1 || plan?.populaire || plan?.popular || false,
//   }));
// };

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

// const PublicPricingPage = ({ companyName = 'BWS' }) => {
//   const [plans, setPlans] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const navigate = useNavigate();
//   const [openFaq, setOpenFaq] = useState(null);

//   const faqItems = [
//     {
//       question: 'Quand le contrat est-il généré ?',
//       answer:
//         "Le contrat est généré automatiquement après la validation du paiement. Pour l’entreprise, il est créé dès que l’abonnement est payé. Pour le client final, il est également généré après paiement avec la signature de l’entreprise déjà intégrée.",
//     },
//     {
//       question: 'La signature électronique est-elle obligatoire ?',
//       answer:
//         "Oui. Après la génération du contrat, la signature électronique permet de valider la version finale du document. L’entreprise signe son contrat, puis le client final signe à son tour lorsqu’il s’agit d’un contrat entre les deux parties.",
//     },
//     {
//       question: 'Comment accéder à mes factures ?',
//       answer:
//         "Les factures sont générées automatiquement via Stripe après chaque paiement. Chaque utilisateur peut les consulter depuis son espace : l’administrateur suit les paiements des entreprises, l’entreprise consulte ses factures et celles de ses clients, et le client final accède aux factures liées à ses abonnements.",
//     },
//     {
//       question: 'Puis-je changer d’offre plus tard ?',
//       answer:
//         "Oui, une entreprise peut changer d’offre selon ses besoins, en fonction des règles définies par l’administrateur. Cela permet d’adapter l’abonnement à l’évolution de son activité.",
//     },
//   ];

//   useEffect(() => {
//     fetchPlans();
//   }, []);

//   const fetchPlans = async () => {
//     try {
//       setLoading(true);
//       setError('');
//       const plansData = await getAbonnements();
//       setPlans(normalizePlans(plansData));
//     } catch (err) {
//       console.error('Erreur chargement abonnements:', err);
//       setError('Impossible de charger les offres.');
//       setPlans([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const goToSignin = () => {
//     navigate('/auth/signin');
//   };

//   const goToOffers = () => {
//     const section = document.getElementById('offres');
//     if (section) {
//       section.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   const handleChooseOffer = (plan) => {
//     navigate('/auth/signin', {
//       state: {
//         selectedPlanId: plan.id,
//         selectedPlanName: plan.title,
//       },
//     });
//   };

//   return (
//     <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900">
//       {/* Header amélioré */}
//       <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-sm">
//         <div className="w-full px-6 py-4 lg:px-10 xl:px-16">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3 group cursor-pointer" onClick={goToSignin}>
//               <div className="relative">
//                 <img
//                   src="/media/app/bws.jpg"
//                   alt="BWS"
//                   className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
//                 />
//                 <div className="absolute -top-1 -right-1">
//                   <Sparkles className="h-3 w-3 text-orange-500" />
//                 </div>
//               </div>
//               {/* <span className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
//                 {companyName}
//               </span> */}
//             </div>

//             <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
//               {['Accueil', 'Offres', 'Process', 'FAQ'].map((item, idx) => (
//                 <a
//                   key={idx}
//                   href={`#${item === 'Accueil' ? 'accueil' : item === 'Process' ? 'process' : item.toLowerCase()}`}
//                   className="relative px-4 py-2 text-slate-600 transition-all hover:text-orange-600 group"
//                 >
//                   {item}
//                   <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-orange-500 transition-all group-hover:w-full group-hover:left-0" />
//                 </a>
//               ))}
//             </nav>

//             <div className="flex items-center gap-3">
//               <Button
//                 variant="ghost"
//                 className="rounded-xl text-slate-600 hover:bg-orange-50 hover:text-orange-600 transition-all duration-300"
//                 onClick={goToSignin}
//               >
//                 Connexion
//               </Button>

//               <Button
//                 className="rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/20 hover:shadow-xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300"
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
//         <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 via-transparent to-blue-50/30 pointer-events-none" />
//         <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-orange-200/20 blur-3xl" />
//         <div className="absolute bottom-20 -right-20 h-96 w-96 rounded-full bg-blue-200/20 blur-3xl" />
        
//         <div className="relative w-full px-6 py-20 lg:px-10 xl:px-16 lg:py-28">
//           <div className="grid items-center gap-12 lg:grid-cols-2">
//             <div className="flex flex-col justify-center">
//               <div className="mb-4 inline-flex w-fit animate-fade-in items-center gap-2 rounded-full bg-gradient-to-r from-orange-100 to-orange-50 px-4 py-2 text-sm font-medium text-orange-700 shadow-sm">
//                 <Zap className="h-3.5 w-3.5" />
//                 Plateforme de gestion d’abonnements
//               </div>

//               <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 lg:text-6xl animate-slide-up">
//                 Abonnements, contrats et paiements
//                 <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent"> simplifiés</span>
//               </h1>

//               <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 lg:text-lg animate-slide-up animation-delay-100">
//                 {companyName} centralise les offres, paiements Stripe et signatures
//                 électroniques sur une seule plateforme.
//               </p>

//               <div className="mt-8 flex flex-wrap gap-4 animate-slide-up animation-delay-200">
//                 <Button
//                   className="rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-8 text-white shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/35 hover:scale-105 transition-all duration-300"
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
//                     <div className="rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 p-2 group-hover:scale-110 transition-transform">
//                       <item.icon className="h-5 w-5 text-orange-500" />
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
//                         { label: 'Entreprises', value: '128', change: '+12%' },
//                         { label: 'Clients', value: '842', change: '+16%' },
//                         { label: 'Abonnements', value: '1,245', change: '+15%' },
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
//                             <TrendingUp className="h-5 w-5 text-orange-500" />
//                             Évolution des revenus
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
//                               <linearGradient id="areaBlue" x1="0" x2="0" y1="0" y2="1">
//                                 <stop offset="0%" stopColor="#f97316" stopOpacity="0.2" />
//                                 <stop offset="100%" stopColor="#f97316" stopOpacity="0.02" />
//                               </linearGradient>
//                             </defs>

//                             <line x1="30" y1="40" x2="690" y2="40" stroke="#e5e7eb" strokeDasharray="4 4" />
//                             <line x1="30" y1="95" x2="690" y2="95" stroke="#e5e7eb" strokeDasharray="4 4" />
//                             <line x1="30" y1="150" x2="690" y2="150" stroke="#e5e7eb" strokeDasharray="4 4" />
//                             <line x1="30" y1="210" x2="690" y2="210" stroke="#e5e7eb" />

//                             <path d={areaPath} fill="url(#areaBlue)" />
//                             <path
//                               d={linePath}
//                               fill="none"
//                               stroke="#f97316"
//                               strokeWidth="3"
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                             />

//                             {chartPoints.map((point, index) => (
//                               <g key={index}>
//                                 <circle cx={point.x} cy={point.y} r="5.5" fill="#f97316" />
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
//                           <Users className="h-5 w-5 text-orange-500" />
//                           Activités récentes
//                         </h3>

//                         <div className="space-y-5">
//                           {[
//                             { title: 'Nouveau contrat signé', company: 'Smart SAAS', time: 'Il y a 2h' },
//                             { title: 'Paiement reçu', company: 'Tech Corp', time: 'Il y a 6h' },
//                             { title: 'Nouvel abonnement', company: 'Hello Solutions', time: 'Il y a 8h' },
//                           ].map((activity, idx) => (
//                             <div key={idx} className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0">
//                               <div className="flex gap-3">
//                                 <div className="mt-1 h-2 w-2 rounded-full bg-orange-500 ring-4 ring-orange-100" />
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
//                           className="mt-6 w-full rounded-xl text-orange-600 hover:bg-orange-50"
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
//             <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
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
//                   <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 blur" />
//                   <Card className="relative rounded-3xl border-0 bg-white shadow-lg transition-all group-hover:shadow-xl group-hover:scale-105">
//                     <CardContent className="p-6 text-center">
//                       <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg group-hover:scale-110 transition-transform">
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
//                     <div className="hidden xl:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-orange-300">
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
//             <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
//               <Star className="h-3.5 w-3.5" />
//               Nos solutions
//             </div>
//             <h2 className="mt-4 text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
//               Choisissez l’offre adaptée
//             </h2>
//             <p className="mt-3 text-slate-600">Des formules flexibles pour tous les besoins</p>
//           </div>

//           {loading ? (
//             <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white p-16 text-center shadow-lg">
//               <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
//               <p className="mt-4 text-slate-500">Chargement des offres...</p>
//             </div>
//           ) : error ? (
//             <div className="rounded-3xl bg-gradient-to-br from-red-50 to-white p-16 text-center shadow-lg border border-red-200">
//               <p className="text-red-600">{error}</p>
//             </div>
//           ) : plans.length === 0 ? (
//             <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white p-16 text-center shadow-lg">
//               <p className="text-slate-500">Aucune offre disponible pour le moment.</p>
//             </div>
//           ) : (
//             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//               {plans.map((plan, index) => (
//                 <Card
//                   key={plan.id ?? index}
//                   className={`group relative overflow-hidden rounded-3xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
//                     plan.highlighted
//                       ? 'border-2 border-orange-500 shadow-xl'
//                       : 'border border-slate-200 shadow-lg'
//                   }`}
//                 >
//                   {plan.highlighted && (
//                     <div className="absolute top-0 right-0">
//                       <div className="absolute -top-8 -right-8 h-20 w-20 rotate-45 bg-gradient-to-r from-orange-500 to-orange-600" />
//                       <div className="absolute top-3 right-3 text-[10px] font-bold text-white">POPULAIRE</div>
//                     </div>
//                   )}
//                   <CardContent className="p-6">
//                     <div className="mb-4">
//                       <div className="inline-flex rounded-full bg-gradient-to-r from-orange-100 to-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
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
//                           <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0" />
//                           <span className="text-slate-600">{feature}</span>
//                         </div>
//                       ))}
//                     </div>

//                     <Button
//                       className={`mt-8 w-full rounded-xl transition-all duration-300 ${
//                         plan.highlighted
//                           ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg hover:shadow-xl hover:scale-105'
//                           : 'border-2 border-orange-200 text-orange-600 hover:bg-orange-50 hover:scale-105'
//                       }`}
//                       variant={plan.highlighted ? 'default' : 'outline'}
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
//             <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
//               <Sparkles className="h-3.5 w-3.5" />
//               Avantages exclusifs
//             </div>
//             <h2 className="mt-4 text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
//               Pourquoi choisir {companyName} ?
//             </h2>
//             <p className="mt-3 text-slate-600">Une solution complète et fiable</p>
//           </div>

//           <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
//             {highlights.map((item, index) => {
//               const Icon = item.icon;
//               return (
//                 <Card key={index} className="group rounded-3xl border-0 bg-white shadow-lg transition-all hover:shadow-xl hover:scale-105">
//                   <CardContent className="p-6 text-center">
//                     <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg group-hover:scale-110 transition-transform">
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
//             <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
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
//                         <div className={`rounded-full bg-gradient-to-r from-orange-500 to-orange-600 p-1 transition-transform duration-300 ${
//                           isOpen ? 'rotate-180' : ''
//                         }`}>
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
//       <footer className="relative bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 overflow-hidden">
//         <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
//         <div className="relative w-full px-6 py-16 lg:px-10 xl:px-16">
//           <div className="grid gap-10 lg:grid-cols-4">
//             <div>
//               <div className="flex items-center gap-3">
//                 <img
//                   src="/media/app/bws.jpg"
//                   alt="BWS"
//                   className="h-12 w-auto object-contain rounded-xl"
//                 />
//                 {/* <span className="text-xl font-bold text-white">{companyName}</span> */}
//               </div>
//               <p className="mt-5 text-sm leading-6 text-slate-400">
//                 Solution moderne de gestion d’abonnements, paiements et contrats pour les entreprises.
//               </p>
//             </div>

//             <div>
//               <p className="font-semibold text-white mb-4">Navigation</p>
//               <ul className="space-y-3 text-sm">
//                 {['Accueil', 'Offres', 'FAQ'].map((item) => (
//                   <li key={item}>
//                     <a href={`#${item === 'Accueil' ? 'accueil' : item.toLowerCase()}`} className="text-slate-400 hover:text-orange-400 transition-colors">
//                       {item}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div>
//               <p className="font-semibold text-white mb-4">Contact</p>
//               <ul className="space-y-3 text-sm text-slate-400">
//                 <li className="hover:text-orange-400 transition-colors">contact@bws.com</li>
//                 <li className="hover:text-orange-400 transition-colors">+33 1 23 45 67 89</li>
//               </ul>
//             </div>

//             <div>
//               <p className="font-semibold text-white mb-4">Newsletter</p>
//               <p className="text-sm text-slate-400 mb-4">
//                 Recevez nos dernières actualités.
//               </p>
//               <div className="flex items-center gap-2">
//                 <input
//                   type="email"
//                   placeholder="Votre email"
//                   className="flex-1 rounded-lg bg-slate-800 px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
//                 />
//                 <button className="rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2 text-sm font-medium text-white shadow-lg hover:shadow-xl transition-all">
//                   OK
//                 </button>
//               </div>
//             </div>
//           </div>

//           <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
//             <p>© {new Date().getFullYear()} {companyName}. Tous droits réservés.</p>
//             <div className="flex gap-6">
//               <span className="hover:text-orange-400 cursor-pointer transition-colors">Confidentialité</span>
//               <span className="hover:text-orange-400 cursor-pointer transition-colors">Conditions</span>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// };

// export default PublicPricingPage;
import React, { useEffect, useState } from 'react';
import {
  ArrowRight, BadgeCheck, CreditCard, FileText, PenTool,
  ShieldCheck, BarChart3, Users, Receipt, CheckCircle2,
  Zap, ChevronDown, ArrowUpRight, Lock, Building2,
  TrendingUp, Wallet, Eye, Bell, RefreshCw, Star,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAbonnements } from '@/services/abonnementService';

/* ─── HELPERS ─── */
const fmt = (i) => ({ DAY: 'jour', MONTH: 'mois', YEAR: 'an' }[i] ?? 'mois');
const fmtLabel = (i) => ({ DAY: 'Journalier', MONTH: 'Mensuel', YEAR: 'Annuel' }[i] ?? 'Standard');
const normalizePlans = (plans) => {
  if (!Array.isArray(plans)) return [];
  return plans.map((p, idx) => ({
    ...p,
    id: p?.id ?? idx,
    title: p?.nom || p?.name || 'Abonnement',
    description: p?.description || 'Offre adaptée à votre activité',
    price: p?.prix ?? 0,
    period: `/ ${fmt(p?.interval)}`,
    cycleLabel: fmtLabel(p?.interval),
    highlighted: idx === 1 || p?.populaire || p?.popular || false,
  }));
};

/* ─── WHAT ENTERPRISE CAN DO ─── */
const entrepriseServices = [
  {
    icon: Users,
    title: 'Gérez vos clients finaux',
    description: 'Consultez la liste complète de vos clients, leur statut d\'abonnement, leurs contrats signés et l\'historique de leurs paiements depuis un seul espace.',
    tag: 'Gestion clients',
  },
  {
    icon: FileText,
    title: 'Contrats générés automatiquement',
    description: 'Dès qu\'un client souscrit, son contrat est créé instantanément avec votre signature pré-intégrée. Zéro paperasse, zéro délai.',
    tag: 'Automatisation',
  },
  {
    icon: CreditCard,
    title: 'Paiements Stripe intégrés',
    description: 'Encaissez vos abonnements en toute sécurité. Les paiements sont synchronisés en temps réel via webhooks Stripe — aucune intervention manuelle.',
    tag: 'Paiements',
  },
  {
    icon: Receipt,
    title: 'Factures automatiques',
    description: 'Chaque paiement génère une facture téléchargeable pour vous et votre client. Archivage automatique, toujours conforme.',
    tag: 'Facturation',
  },
  {
    icon: Wallet,
    title: 'Suivez vos revenus',
    description: 'Visualisez vos encaissements, abonnements actifs et payouts redistribués. Un tableau de bord clair pour piloter votre activité.',
    tag: 'Revenus',
  },
  {
    icon: Eye,
    title: 'Visibilité totale',
    description: 'Accédez en temps réel à toutes les opérations : contrats en attente, paiements reçus, clients inactifs. Plus rien ne vous échappe.',
    tag: 'Suivi',
  },
];

/* ─── FAQ ─── */
const faqItems = [
  { question: 'Comment mes clients finaux accèdent-ils à la plateforme ?', answer: "Vos clients reçoivent un accès personnalisé dès leur inscription. Ils peuvent consulter leurs contrats, télécharger leurs factures et gérer leurs abonnements depuis leur espace dédié." },
  { question: 'Puis-je voir tous mes clients depuis mon espace ?', answer: "Oui. Votre tableau de bord entreprise centralise la liste de tous vos clients, leur statut d'abonnement, les contrats associés et l'historique complet des paiements." },
  { question: 'Comment fonctionne la génération automatique des contrats ?', answer: "Dès qu'un client valide un abonnement, BWS génère automatiquement le contrat avec votre signature déjà intégrée. Le client n'a plus qu'à signer électroniquement pour finaliser." },
  { question: "Puis-je changer d'offre d'abonnement ?", answer: "Oui, vous pouvez faire évoluer votre formule à tout moment selon vos besoins, dans le respect des règles définies par l'administrateur de la plateforme." },
];

/* ─── STEPS ─── */
const steps = [
  { icon: FileText, n: '01', title: 'Choisissez votre offre', desc: 'Sélectionnez la formule adaptée à la taille de votre entreprise.' },
  { icon: CreditCard, n: '02', title: 'Paiement sécurisé', desc: 'Réglez via Stripe. Votre abonnement est activé instantanément.' },
  { icon: BadgeCheck, n: '03', title: 'Espace activé', desc: 'Accédez à votre tableau de bord et ajoutez vos clients.' },
  { icon: TrendingUp, n: '04', title: 'Gérez & encaissez', desc: 'Suivez vos revenus, clients et contrats en temps réel.' },
];

/* ─── HERO VISUAL ─── */
const HeroVisual = () => {
  const clients = [
    { name: 'Amira B.', plan: 'Plan Pro', status: 'Actif', contract: 'Signé', amount: '149 €' },
    { name: 'Karim M.', plan: 'Plan Starter', status: 'Actif', contract: 'Signé', amount: '49 €' },
    { name: 'Sara L.', plan: 'Plan Pro', status: 'En attente', contract: 'À signer', amount: '149 €' },
  ];
  return (
    <div style={{ position: 'relative', userSelect: 'none' }}>
      {/* Glow */}
      <div style={{ position: 'absolute', inset: '-2rem', background: 'radial-gradient(ellipse at 60% 40%, rgba(249,115,22,0.07) 0%, transparent 65%)', pointerEvents: 'none' }} />

      {/* Card */}
      <div style={{ background: '#fff', border: '1px solid #f1f5f9', borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 56px rgba(0,0,0,0.08)', position: 'relative' }}>
        {/* Card header */}
        <div style={{ background: '#0f172a', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Building2 size={16} style={{ color: '#f97316' }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Mon espace entreprise</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(34,197,94,0.15)', border: '1px solid rgba(34,197,94,0.3)', borderRadius: 20, padding: '4px 10px' }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', animation: 'pulse 2s infinite' }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: '#4ade80' }}>Connecté</span>
          </div>
        </div>

        {/* Stats row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, borderBottom: '1px solid #f1f5f9' }}>
          {[
            { label: 'Clients actifs', value: '24', icon: Users, color: '#3b82f6' },
            { label: 'Revenus du mois', value: '3 420 €', icon: Wallet, color: '#f97316' },
            { label: 'Contrats signés', value: '22', icon: FileText, color: '#22c55e' },
          ].map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={i} style={{ padding: '14px 16px', borderRight: i < 2 ? '1px solid #f1f5f9' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <Icon size={13} style={{ color: s.color }} />
                  <p style={{ margin: 0, fontSize: 10, color: '#94a3b8', fontWeight: 500 }}>{s.label}</p>
                </div>
                <p style={{ margin: 0, fontSize: 18, fontWeight: 800, color: '#0f172a' }}>{s.value}</p>
              </div>
            );
          })}
        </div>

        {/* Clients table */}
        <div style={{ padding: '14px 20px 6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <p style={{ margin: 0, fontSize: 12, fontWeight: 700, color: '#0f172a' }}>Mes clients récents</p>
            <span style={{ fontSize: 10, color: '#f97316', fontWeight: 600, cursor: 'pointer' }}>Voir tous →</span>
          </div>
          {/* Table header */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 0.8fr 0.8fr 0.7fr', gap: 8, padding: '5px 8px', background: '#f8fafc', borderRadius: 6, marginBottom: 4 }}>
            {['Client', 'Offre', 'Statut', 'Contrat', 'Montant'].map(h => (
              <span key={h} style={{ fontSize: 9, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</span>
            ))}
          </div>
          {clients.map((c, i) => (
            <div key={i} style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 0.8fr 0.8fr 0.7fr', gap: 8, padding: '8px 8px', borderBottom: i < clients.length - 1 ? '1px solid #f8fafc' : 'none', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: ['#eff6ff','#f0fdf4','#fff7ed'][i], border: `1px solid ${['#bfdbfe','#bbf7d0','#fed7aa'][i]}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: ['#3b82f6','#22c55e','#f97316'][i], flexShrink: 0 }}>
                  {c.name.split(' ').map(n => n[0]).join('')}
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: '#0f172a' }}>{c.name}</span>
              </div>
              <span style={{ fontSize: 11, color: '#64748b' }}>{c.plan}</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: c.status === 'Actif' ? '#16a34a' : '#f97316', background: c.status === 'Actif' ? '#f0fdf4' : '#fff7ed', padding: '2px 7px', borderRadius: 20, display: 'inline-block' }}>{c.status}</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: c.contract === 'Signé' ? '#16a34a' : '#94a3b8', background: c.contract === 'Signé' ? '#f0fdf4' : '#f1f5f9', padding: '2px 7px', borderRadius: 20, display: 'inline-block' }}>{c.contract}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#0f172a' }}>{c.amount}</span>
            </div>
          ))}
        </div>

        {/* Notification */}
        <div style={{ margin: '8px 20px 16px', background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 10, padding: '9px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <Bell size={13} style={{ color: '#f97316', flexShrink: 0 }} />
          <p style={{ margin: 0, fontSize: 11, color: '#92400e' }}><strong>Sara L.</strong> vient de souscrire — contrat en attente de signature.</p>
        </div>
      </div>

      {/* Floating badges */}
      <div style={{ position: 'absolute', top: -14, left: -14, background: '#fff', border: '1px solid #bbf7d0', borderRadius: 10, padding: '7px 13px', boxShadow: '0 6px 18px rgba(0,0,0,0.07)', display: 'flex', alignItems: 'center', gap: 6 }}>
        <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e' }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: '#166534' }}>Stripe Verified</span>
      </div>
      <div style={{ position: 'absolute', bottom: -14, right: -14, background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 10, padding: '7px 13px', boxShadow: '0 6px 18px rgba(249,115,22,0.10)', display: 'flex', alignItems: 'center', gap: 6 }}>
        <RefreshCw size={12} style={{ color: '#f97316' }} />
        <span style={{ fontSize: 11, fontWeight: 700, color: '#c2410c' }}>Automatisé à 100 %</span>
      </div>
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
};

/* ─── MAIN ─── */
const PublicPricingPage = ({ companyName = 'BWS' }) => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const data = await getAbonnements();
        setPlans(normalizePlans(data));
      } catch { setError('Impossible de charger les offres.'); }
      finally { setLoading(false); }
    })();
  }, []);

  const goTo = (path, state) => navigate(path, state ? { state } : undefined);
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const W = { maxWidth: 1500, margin: '0 auto', padding: '0 24px' };
  const btnOrange = { background: '#f97316', border: 'none', borderRadius: 9, padding: '11px 24px', fontSize: 14, fontWeight: 600, color: '#fff', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 7, boxShadow: '0 3px 14px rgba(249,115,22,0.28)', transition: 'all 0.2s' };
  const eyebrow = { fontSize: 11, fontWeight: 700, letterSpacing: '0.10em', color: '#f97316', textTransform: 'uppercase', margin: '0 0 10px' };
  const h2 = { fontSize: 34, fontWeight: 800, color: '#0f172a', margin: '0 0 12px', letterSpacing: '-0.02em', lineHeight: 1.2 };

  return (
    <div style={{ minHeight: '100vh', background: '#fafaf9', color: '#0f172a', fontFamily: 'Inter, system-ui, sans-serif', overflowX: 'hidden' }}>

      {/* ══ HEADER ══ */}
      <header style={{ position: 'sticky', top: 0, zIndex: 50, background: scrolled ? 'rgba(255,255,255,0.94)' : 'transparent', backdropFilter: scrolled ? 'blur(16px)' : 'none', borderBottom: scrolled ? '1px solid rgba(0,0,0,0.07)' : '1px solid transparent', transition: 'all 0.3s' }}>
        <div style={{ ...W, height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ cursor: 'pointer' }} onClick={() => goTo('/auth/signin')}>
            <img src="/media/app/bws.jpg" alt="BWS" style={{ height: 36, objectFit: 'contain' }} />
          </div>
          <nav style={{ display: 'flex', gap: 2 }}>
            {[{ l: 'Accueil', id: 'accueil' }, { l: 'Services', id: 'services' }, { l: 'Process', id: 'process' }, { l: 'Offres', id: 'offres' }, { l: 'FAQ', id: 'faq' }].map(n => (
              <button key={n.id} onClick={() => scrollTo(n.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '7px 13px', borderRadius: 7, fontSize: 13, fontWeight: 500, color: '#475569', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#f97316'} onMouseLeave={e => e.target.style.color = '#475569'}>{n.l}</button>
            ))}
          </nav>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => goTo('/auth/signin')} style={{ background: 'none', border: '1px solid rgba(0,0,0,0.12)', borderRadius: 8, padding: '8px 16px', fontSize: 13, fontWeight: 500, color: '#374151', cursor: 'pointer', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.target.style.borderColor = '#f97316'; e.target.style.color = '#f97316'; }} onMouseLeave={e => { e.target.style.borderColor = 'rgba(0,0,0,0.12)'; e.target.style.color = '#374151'; }}>Connexion</button>
            <button onClick={() => goTo('/auth/signin')} style={{ ...btnOrange, padding: '8px 18px', fontSize: 13 }}
              onMouseEnter={e => e.currentTarget.style.background = '#ea6c00'} onMouseLeave={e => e.currentTarget.style.background = '#f97316'}>
              Commencer <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* ══ HERO ══ */}
      <section id="accueil" style={{ position: 'relative', overflow: 'hidden', padding: '30px 0 30px' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundImage: 'linear-gradient(rgba(249,115,22,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.025) 1px, transparent 1px)', backgroundSize: '52px 52px' }} />
        <div style={{ ...W, display: 'grid', gridTemplateColumns: '1fr 1.1fr', gap: 24, alignItems: 'center' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 20, padding: '5px 12px', fontSize: 11, fontWeight: 600, color: '#c2410c', marginBottom: 20 }}>
              <Zap size={11} /> Solution B2B2C pour entreprises
            </div>
            <h1 style={{ fontSize: 42, fontWeight: 800, lineHeight: 1.1, color: '#0f172a', margin: '0 0 18px', letterSpacing: '-0.03em' }}>
              Gérez vos clients,<br />
              vos contrats &<br />
              <span style={{ color: '#f97316' }}>vos revenus</span> en un clic.
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: '#64748b', margin: '0 0 10px', maxWidth: 430 }}>
              {companyName} vous donne un espace complet pour <strong style={{ color: '#0f172a', fontWeight: 600 }}>gérer vos clients finaux</strong>, automatiser vos contrats et encaisser vos abonnements — sans aucun outil tiers.
            </p>
            <ul style={{ listStyle: 'none', margin: '0 0 28px', padding: 0, display: 'flex', flexDirection: 'column', gap: 7 }}>
              {['Consultez vos clients et leur historique', 'Contrats & factures générés automatiquement', 'Paiements Stripe synchronisés en temps réel'].map((t, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#374151' }}>
                  <CheckCircle2 size={15} style={{ color: '#22c55e', flexShrink: 0 }} /> {t}
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 32 }}>
              <button onClick={() => scrollTo('offres')} style={btnOrange}
                onMouseEnter={e => { e.currentTarget.style.background = '#ea6c00'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = '#f97316'; e.currentTarget.style.transform = 'translateY(0)'; }}>
                Voir les offres <ArrowRight size={15} />
              </button>
              <button onClick={() => scrollTo('services')} style={{ background: '#fff', border: '1px solid rgba(0,0,0,0.12)', borderRadius: 9, padding: '11px 22px', fontSize: 14, fontWeight: 600, color: '#374151', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 7, transition: 'all 0.2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#f97316'} onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(0,0,0,0.12)'}>
                Découvrir les services <ArrowUpRight size={14} />
              </button>
            </div>
            <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
              {[{ icon: ShieldCheck, t: 'Paiement sécurisé' }, { icon: FileText, t: 'Contrat auto' }, { icon: Eye, t: 'Suivi client' }].map(({ icon: I, t }, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}><I size={13} style={{ color: '#f97316' }} /><span style={{ fontSize: 12, fontWeight: 500, color: '#64748b' }}>{t}</span></div>
              ))}
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* ══ STATS ══ */}
      <div style={{ background: '#0f172a', padding: '36px 0' }}>
        <div style={{ ...W, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {[{ v: '128+', l: 'Entreprises actives' }, { v: '842', l: 'Clients finaux gérés' }, { v: '1 245', l: 'Abonnements actifs' }, { v: '99.9 %', l: 'Disponibilité SLA' }].map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 30, fontWeight: 800, color: '#fff', margin: '0 0 3px', letterSpacing: '-0.02em' }}>{s.v}</p>
              <p style={{ fontSize: 12, color: '#94a3b8', margin: 0 }}>{s.l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ══ SERVICES ══ */}
      <section id="services" style={{ padding: '72px 0', background: '#fff' }}>
        <div style={W}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={eyebrow}>Ce que vous pouvez faire</p>
            <h2 style={h2}>Une plateforme pensée pour les entreprises</h2>
            <p style={{ fontSize: 15, color: '#64748b', maxWidth: 500, margin: '0 auto' }}>
              En tant qu'entreprise, vous disposez de tous les outils pour gérer vos clients finaux et piloter votre activité d'abonnements.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
            {entrepriseServices.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} style={{ background: '#fafaf9', border: '1px solid #f1f5f9', borderRadius: 16, padding: 22, transition: 'all 0.2s', position: 'relative', overflow: 'hidden' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.borderColor = '#fed7aa'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(249,115,22,0.07)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fafaf9'; e.currentTarget.style.borderColor = '#f1f5f9'; e.currentTarget.style.boxShadow = 'none'; }}>
                  <div style={{ position: 'absolute', top: 16, right: 16, background: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 6, padding: '2px 8px', fontSize: 9, fontWeight: 700, color: '#c2410c', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{s.tag}</div>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fff7ed', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    <Icon size={22} style={{ color: '#f97316' }} />
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: '#0f172a', margin: '0 0 8px' }}>{s.title}</h3>
                  <p style={{ fontSize: 13, color: '#64748b', margin: 0, lineHeight: 1.6 }}>{s.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ PROCESS ══ */}
      <section id="process" style={{ padding: '72px 0', background: '#fafaf9' }}>
        <div style={W}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={eyebrow}>Comment démarrer</p>
            <h2 style={h2}>Opérationnel en 4 étapes</h2>
            <p style={{ fontSize: 15, color: '#64748b', maxWidth: 440, margin: '0 auto' }}>De la souscription à la gestion de vos clients, tout est guidé et automatisé.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18, position: 'relative' }}>
            <div style={{ position: 'absolute', top: 40, left: '13%', right: '13%', height: 1, background: 'linear-gradient(90deg, #f97316, #fed7aa, #f97316)', zIndex: 0 }} />
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} style={{ position: 'relative', zIndex: 1, textAlign: 'center', background: '#fff', borderRadius: 16, padding: '28px 18px 22px', border: '1px solid #f1f5f9', boxShadow: i === 0 ? '0 4px 16px rgba(249,115,22,0.10)' : '0 2px 8px rgba(0,0,0,0.04)', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#fed7aa'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(249,115,22,0.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = '#f1f5f9'; e.currentTarget.style.boxShadow = i === 0 ? '0 4px 16px rgba(249,115,22,0.10)' : '0 2px 8px rgba(0,0,0,0.04)'; }}>
                  <div style={{ width: 80, height: 80, borderRadius: '50%', background: i === 0 ? '#f97316' : '#fff', border: `2px solid ${i === 0 ? '#f97316' : '#e2e8f0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px', boxShadow: i === 0 ? '0 6px 20px rgba(249,115,22,0.25)' : 'none' }}>
                    <Icon size={24} style={{ color: i === 0 ? '#fff' : '#f97316' }} />
                  </div>
                  <div style={{ position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%) translateY(-50%)', background: '#f97316', color: '#fff', width: 20, height: 20, borderRadius: '50%', fontSize: 9, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fafaf9' }}>{s.n}</div>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', margin: '0 0 6px' }}>{s.title}</h3>
                  <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.55, margin: 0 }}>{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ OFFRES ══ */}
      <section id="offres" style={{ padding: '72px 0', background: '#fff' }}>
        <div style={W}>
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={eyebrow}>Tarification</p>
            <h2 style={h2}>Choisissez votre formule</h2>
            <p style={{ fontSize: 15, color: '#64748b' }}>Des plans flexibles pour toutes les tailles d'entreprises.</p>
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '56px 0' }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%', border: '3px solid #f97316', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite', margin: '0 auto 12px' }} />
              <p style={{ color: '#94a3b8', fontSize: 13 }}>Chargement…</p>
            </div>
          ) : error ? (
            <div style={{ textAlign: 'center', padding: 32, background: '#fef2f2', borderRadius: 12, border: '1px solid #fecaca' }}>
              <p style={{ color: '#dc2626', fontSize: 13 }}>{error}</p>
            </div>
          ) : plans.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 48, background: '#fafaf9', borderRadius: 12, border: '1px solid #e2e8f0' }}>
              <p style={{ color: '#94a3b8', fontSize: 13 }}>Aucune offre disponible pour le moment.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(plans.length, 4)}, 1fr)`, gap: 16 }}>
              {plans.map((plan, idx) => (
                <div key={plan.id ?? idx}
                  style={{ background: plan.highlighted ? '#0f172a' : '#fafaf9', border: plan.highlighted ? 'none' : '1px solid #e2e8f0', borderRadius: 18, padding: 22, position: 'relative', overflow: 'hidden', boxShadow: plan.highlighted ? '0 16px 48px rgba(15,23,42,0.20)' : '0 2px 8px rgba(0,0,0,0.04)', transition: 'transform 0.2s, box-shadow 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = plan.highlighted ? '0 22px 56px rgba(15,23,42,0.26)' : '0 8px 24px rgba(0,0,0,0.08)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = plan.highlighted ? '0 16px 48px rgba(15,23,42,0.20)' : '0 2px 8px rgba(0,0,0,0.04)'; }}>
                  {plan.highlighted && <>
                    <div style={{ position: 'absolute', top: -32, right: -32, width: 100, height: 100, borderRadius: '50%', background: 'rgba(249,115,22,0.12)' }} />
                    <div style={{ position: 'absolute', top: 12, right: 12, background: '#f97316', color: '#fff', fontSize: 9, fontWeight: 700, letterSpacing: '0.06em', borderRadius: 5, padding: '3px 8px' }}>POPULAIRE</div>
                  </>}
                  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.06em', color: plan.highlighted ? 'rgba(249,115,22,0.9)' : '#f97316', textTransform: 'uppercase' }}>{plan.cycleLabel}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 700, color: plan.highlighted ? '#fff' : '#0f172a', margin: '4px 0 4px' }}>{plan.title}</h3>
                  <p style={{ fontSize: 12, color: plan.highlighted ? 'rgba(255,255,255,0.48)' : '#94a3b8', margin: '0 0 14px', lineHeight: 1.4 }}>{plan.description}</p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 3, marginBottom: 18 }}>
                    <span style={{ fontSize: 36, fontWeight: 800, color: plan.highlighted ? '#fff' : '#0f172a', letterSpacing: '-0.03em' }}>{plan.price}</span>
                    <span style={{ fontSize: 12, color: plan.highlighted ? 'rgba(255,255,255,0.44)' : '#94a3b8' }}>€{plan.period}</span>
                  </div>
                  <div style={{ borderTop: `1px solid ${plan.highlighted ? 'rgba(255,255,255,0.09)' : '#f1f5f9'}`, paddingTop: 14, marginBottom: 18 }}>
                    {['Accès tableau de bord', 'Gestion clients finaux', 'Contrats automatiques', 'Paiement Stripe', 'Factures automatiques', 'Signature électronique'].map((f, fi) => (
                      <div key={fi} style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 7 }}>
                        <CheckCircle2 size={13} style={{ color: plan.highlighted ? '#f97316' : '#22c55e', flexShrink: 0 }} />
                        <span style={{ fontSize: 12, color: plan.highlighted ? 'rgba(255,255,255,0.70)' : '#475569' }}>{f}</span>
                      </div>
                    ))}
                  </div>
                  <button onClick={() => navigate('/auth/signin', { state: { selectedPlanId: plan.id, selectedPlanName: plan.title } })}
                    style={{ width: '100%', padding: '11px 0', borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, transition: 'all 0.2s', background: plan.highlighted ? '#f97316' : 'transparent', border: plan.highlighted ? 'none' : '1.5px solid #e2e8f0', color: plan.highlighted ? '#fff' : '#374151', boxShadow: plan.highlighted ? '0 4px 14px rgba(249,115,22,0.30)' : 'none' }}
                    onMouseEnter={e => e.currentTarget.style.background = plan.highlighted ? '#ea6c00' : '#f8fafc'}
                    onMouseLeave={e => e.currentTarget.style.background = plan.highlighted ? '#f97316' : 'transparent'}>
                    Choisir cette offre <ArrowRight size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ══ TRUST BAND ══ */}
      <div style={{ background: '#fafaf9', borderTop: '1px solid #f1f5f9', borderBottom: '1px solid #f1f5f9', padding: '28px 0' }}>
        <div style={{ ...W, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 48, flexWrap: 'wrap' }}>
          {[
            { icon: Lock, title: 'SSL + PCI DSS', sub: 'Données chiffrées' },
            { icon: RefreshCw, title: 'Renouvellement auto', sub: 'Zéro interruption' },
            { icon: Bell, title: 'Alertes en temps réel', sub: 'Webhooks Stripe' },
            { icon: Star, title: 'Support inclus', sub: 'Réponse rapide' },
          ].map(({ icon: I, title, sub }, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: '#fff7ed', border: '1px solid #fed7aa', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <I size={16} style={{ color: '#f97316' }} />
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: '#0f172a' }}>{title}</p>
                <p style={{ margin: 0, fontSize: 11, color: '#94a3b8' }}>{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ FAQ ══ */}
      <section id="faq" style={{ padding: '72px 0', background: '#fff' }}>
        <div style={{ maxWidth: 680, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ textAlign: 'center', marginBottom: 44 }}>
            <p style={eyebrow}>FAQ</p>
            <h2 style={h2}>Questions fréquentes</h2>
            <p style={{ fontSize: 15, color: '#64748b' }}>Tout ce que vous devez savoir avant de commencer.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {faqItems.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} style={{ background: '#fafaf9', border: `1px solid ${isOpen ? '#fed7aa' : '#e2e8f0'}`, borderRadius: 12, overflow: 'hidden', transition: 'border-color 0.2s' }}>
                  <button onClick={() => setOpenFaq(isOpen ? null : i)} style={{ width: '100%', background: 'none', border: 'none', padding: '14px 18px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, textAlign: 'left' }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#0f172a', flex: 1 }}>{item.question}</span>
                    <div style={{ width: 24, height: 24, borderRadius: '50%', background: isOpen ? '#f97316' : '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.2s' }}>
                      <ChevronDown size={13} style={{ color: isOpen ? '#fff' : '#64748b', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                    </div>
                  </button>
                  {isOpen && <div style={{ padding: '0 18px 14px', borderTop: '1px solid #fef3c7' }}><p style={{ margin: 0, fontSize: 13, color: '#64748b', lineHeight: 1.65 }}>{item.answer}</p></div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section style={{ padding: '60px 0', background: '#0f172a', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 220, height: 220, borderRadius: '50%', background: 'rgba(249,115,22,0.06)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -40, width: 180, height: 180, borderRadius: '50%', background: 'rgba(249,115,22,0.04)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: 620, margin: '0 auto', padding: '0 24px', textAlign: 'center', position: 'relative' }}>
          <Building2 size={28} style={{ color: '#f97316', margin: '0 auto 14px' }} />
          <h2 style={{ fontSize: 30, fontWeight: 800, color: '#fff', margin: '0 0 12px', letterSpacing: '-0.02em' }}>Prêt à gérer vos clients sur BWS ?</h2>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.48)', margin: '0 0 26px' }}>Rejoignez les entreprises qui automatisent leurs abonnements, contrats et paiements avec {companyName}.</p>
          <button onClick={() => goTo('/auth/signin')} style={{ ...btnOrange, fontSize: 15, padding: '13px 30px', boxShadow: '0 8px 24px rgba(249,115,22,0.35)' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#ea6c00'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#f97316'; e.currentTarget.style.transform = 'translateY(0)'; }}>
            Démarrer maintenant <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer style={{ background: '#0a0f1a', padding: '48px 0 24px', color: 'rgba(255,255,255,0.38)' }}>
        <div style={W}>
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.4fr', gap: 36, marginBottom: 36 }}>
            <div>
              <img src="/media/app/bws.jpg" alt="BWS" style={{ height: 34, objectFit: 'contain', marginBottom: 12, borderRadius: 6 }} />
              <p style={{ fontSize: 12, lineHeight: 1.65, margin: 0, maxWidth: 230 }}>Solution moderne de gestion d'abonnements, clients et contrats pour les entreprises.</p>
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#fff', margin: '0 0 12px' }}>Navigation</p>
              {['Accueil', 'Services', 'Offres', 'FAQ'].map(l => (
                <div key={l} style={{ marginBottom: 7 }}>
                  <button onClick={() => scrollTo(l === 'Accueil' ? 'accueil' : l.toLowerCase())} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, color: 'rgba(255,255,255,0.38)', padding: 0, transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#f97316'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.38)'}>{l}</button>
                </div>
              ))}
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#fff', margin: '0 0 12px' }}>Contact</p>
              {['contact@bws.com', '+33 1 23 45 67 89'].map((c, i) => <p key={i} style={{ fontSize: 12, margin: '0 0 7px' }}>{c}</p>)}
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#fff', margin: '0 0 6px' }}>Newsletter</p>
              <p style={{ fontSize: 11, margin: '0 0 10px' }}>Restez informé de nos nouveautés.</p>
              <div style={{ display: 'flex', gap: 6 }}>
                <input type="email" placeholder="Votre email" style={{ flex: 1, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)', borderRadius: 7, padding: '8px 11px', fontSize: 12, color: '#fff', outline: 'none' }} />
                <button style={{ background: '#f97316', border: 'none', borderRadius: 7, padding: '8px 13px', fontSize: 12, fontWeight: 600, color: '#fff', cursor: 'pointer' }}>OK</button>
              </div>
            </div>
          </div>
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <p style={{ fontSize: 11, margin: 0 }}>© {new Date().getFullYear()} {companyName}. Tous droits réservés.</p>
            <div style={{ display: 'flex', gap: 16 }}>
              {["Confidentialité", "Conditions d'utilisation"].map(l => (
                <span key={l} style={{ fontSize: 11, cursor: 'pointer', transition: 'color 0.2s' }}
                  onMouseEnter={e => e.target.style.color = '#f97316'} onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.38)'}>{l}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicPricingPage;