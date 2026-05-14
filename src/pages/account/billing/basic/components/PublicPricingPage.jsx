import React, { useEffect, useState } from 'react';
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
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getAbonnements } from '@/services/abonnementService';

const steps = [
  {
    icon: FileText,
    title: 'Choisissez',
    description: 'Sélectionnez l’offre adaptée.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: CreditCard,
    title: 'Payez',
    description: 'Paiement sécurisé via Stripe.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: BadgeCheck,
    title: 'Contrat auto',
    description: 'Contrat généré automatiquement.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: PenTool,
    title: 'Signez',
    description: 'Signature électronique finale.',
    color: 'from-orange-500 to-orange-600',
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
    description: 'Suivez vos entreprises et clients.',
  },
  {
    icon: BarChart3,
    title: 'Suivi en temps réel',
    description: 'Vue claire sur votre activité.',
  },
];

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
    title: plan?.nom || plan?.name || 'Abonnement',
    description: plan?.description || 'Offre adaptée à votre activité',
    price: plan?.prix ?? 0,
    period: `/ ${formatInterval(plan?.interval)}`,
    cycleLabel: formatCycleLabel(plan?.interval),
    highlighted: index === 1 || plan?.populaire || plan?.popular || false,
  }));
};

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

const PublicPricingPage = ({ companyName = 'BWS' }) => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const faqItems = [
    {
      question: 'Quand le contrat est-il généré ?',
      answer:
        "Le contrat est généré automatiquement après la validation du paiement. Pour l’entreprise, il est créé dès que l’abonnement est payé. Pour le client final, il est également généré après paiement avec la signature de l’entreprise déjà intégrée.",
    },
    {
      question: 'La signature électronique est-elle obligatoire ?',
      answer:
        "Oui. Après la génération du contrat, la signature électronique permet de valider la version finale du document. L’entreprise signe son contrat, puis le client final signe à son tour lorsqu’il s’agit d’un contrat entre les deux parties.",
    },
    {
      question: 'Comment accéder à mes factures ?',
      answer:
        "Les factures sont générées automatiquement via Stripe après chaque paiement. Chaque utilisateur peut les consulter depuis son espace : l’administrateur suit les paiements des entreprises, l’entreprise consulte ses factures et celles de ses clients, et le client final accède aux factures liées à ses abonnements.",
    },
    {
      question: 'Puis-je changer d’offre plus tard ?',
      answer:
        "Oui, une entreprise peut changer d’offre selon ses besoins, en fonction des règles définies par l’administrateur. Cela permet d’adapter l’abonnement à l’évolution de son activité.",
    },
  ];

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      setError('');
      const plansData = await getAbonnements();
      setPlans(normalizePlans(plansData));
    } catch (err) {
      console.error('Erreur chargement abonnements:', err);
      setError('Impossible de charger les offres.');
      setPlans([]);
    } finally {
      setLoading(false);
    }
  };

  const goToSignin = () => {
    navigate('/auth/signin');
  };

  const goToOffers = () => {
    const section = document.getElementById('offres');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleChooseOffer = (plan) => {
    navigate('/auth/signin', {
      state: {
        selectedPlanId: plan.id,
        selectedPlanName: plan.title,
      },
    });
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900">
      {/* Header amélioré */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl shadow-sm">
        <div className="w-full px-6 py-4 lg:px-10 xl:px-16">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 group cursor-pointer" onClick={goToSignin}>
              <div className="relative">
                <img
                  src="/media/app/bws.jpg"
                  alt="BWS"
                  className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
                />
                <div className="absolute -top-1 -right-1">
                  <Sparkles className="h-3 w-3 text-orange-500" />
                </div>
              </div>
              {/* <span className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                {companyName}
              </span> */}
            </div>

            <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
              {['Accueil', 'Offres', 'Process', 'FAQ'].map((item, idx) => (
                <a
                  key={idx}
                  href={`#${item === 'Accueil' ? 'accueil' : item === 'Process' ? 'process' : item.toLowerCase()}`}
                  className="relative px-4 py-2 text-slate-600 transition-all hover:text-orange-600 group"
                >
                  {item}
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-orange-500 transition-all group-hover:w-full group-hover:left-0" />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                className="rounded-xl text-slate-600 hover:bg-orange-50 hover:text-orange-600 transition-all duration-300"
                onClick={goToSignin}
              >
                Connexion
              </Button>

              <Button
                className="rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/20 hover:shadow-xl hover:shadow-orange-500/30 hover:scale-105 transition-all duration-300"
                onClick={goToSignin}
              >
                S'inscrire
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Section Héro améliorée */}
      <section id="accueil" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50/50 via-transparent to-blue-50/30 pointer-events-none" />
        <div className="absolute top-20 -left-20 h-72 w-72 rounded-full bg-orange-200/20 blur-3xl" />
        <div className="absolute bottom-20 -right-20 h-96 w-96 rounded-full bg-blue-200/20 blur-3xl" />
        
        <div className="relative w-full px-6 py-20 lg:px-10 xl:px-16 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="flex flex-col justify-center">
              <div className="mb-4 inline-flex w-fit animate-fade-in items-center gap-2 rounded-full bg-gradient-to-r from-orange-100 to-orange-50 px-4 py-2 text-sm font-medium text-orange-700 shadow-sm">
                <Zap className="h-3.5 w-3.5" />
                Plateforme de gestion d’abonnements
              </div>

              <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-950 lg:text-6xl animate-slide-up">
                Abonnements, contrats et paiements
                <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent"> simplifiés</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 lg:text-lg animate-slide-up animation-delay-100">
                {companyName} centralise les offres, paiements Stripe et signatures
                électroniques sur une seule plateforme.
              </p>

              <div className="mt-8 flex flex-wrap gap-4 animate-slide-up animation-delay-200">
                <Button
                  className="rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-8 text-white shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/35 hover:scale-105 transition-all duration-300"
                  onClick={goToOffers}
                >
                  Voir les offres
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3 animate-slide-up animation-delay-300">
                {[
                  { icon: ShieldCheck, title: 'Paiement sécurisé', desc: 'Stripe' },
                  { icon: FileText, title: 'Contrat auto', desc: 'Sans paperasse' },
                  { icon: PenTool, title: 'Signature', desc: 'Rapide et simple' },
                ].map((item, idx) => (
                  <div key={idx} className="group flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-100 transition-all hover:shadow-md hover:scale-105">
                    <div className="rounded-xl bg-gradient-to-br from-orange-50 to-orange-100 p-2 group-hover:scale-110 transition-transform">
                      <item.icon className="h-5 w-5 text-orange-500" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end animate-fade-in">
              <Card className="w-full max-w-[920px] overflow-hidden rounded-[32px] border-0 bg-gradient-to-br from-white via-white to-slate-50/50 shadow-2xl">
                <CardContent className="p-0">
                  <div className="relative p-6">
                    <div className="mb-5 grid grid-cols-4 gap-4">
                      {[
                        { label: 'Entreprises', value: '128', change: '+12%' },
                        { label: 'Clients', value: '842', change: '+16%' },
                        { label: 'Abonnements', value: '1,245', change: '+15%' },
                        { label: 'Revenus', value: '24,850 €', change: '+20%' },
                      ].map((stat, idx) => (
                        <div key={idx} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100 transition-all hover:shadow-md hover:scale-105">
                          <p className="text-xs text-slate-500">{stat.label}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <p className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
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
                          <h3 className="text-lg font-semibold flex items-center gap-2">
                            <TrendingUp className="h-5 w-5 text-orange-500" />
                            Évolution des revenus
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
                              <linearGradient id="areaBlue" x1="0" x2="0" y1="0" y2="1">
                                <stop offset="0%" stopColor="#f97316" stopOpacity="0.2" />
                                <stop offset="100%" stopColor="#f97316" stopOpacity="0.02" />
                              </linearGradient>
                            </defs>

                            <line x1="30" y1="40" x2="690" y2="40" stroke="#e5e7eb" strokeDasharray="4 4" />
                            <line x1="30" y1="95" x2="690" y2="95" stroke="#e5e7eb" strokeDasharray="4 4" />
                            <line x1="30" y1="150" x2="690" y2="150" stroke="#e5e7eb" strokeDasharray="4 4" />
                            <line x1="30" y1="210" x2="690" y2="210" stroke="#e5e7eb" />

                            <path d={areaPath} fill="url(#areaBlue)" />
                            <path
                              d={linePath}
                              fill="none"
                              stroke="#f97316"
                              strokeWidth="3"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />

                            {chartPoints.map((point, index) => (
                              <g key={index}>
                                <circle cx={point.x} cy={point.y} r="5.5" fill="#f97316" />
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
                        <h3 className="mb-5 text-lg font-semibold flex items-center gap-2">
                          <Users className="h-5 w-5 text-orange-500" />
                          Activités récentes
                        </h3>

                        <div className="space-y-5">
                          {[
                            { title: 'Nouveau contrat signé', company: 'Smart SAAS', time: 'Il y a 2h' },
                            { title: 'Paiement reçu', company: 'Tech Corp', time: 'Il y a 6h' },
                            { title: 'Nouvel abonnement', company: 'Hello Solutions', time: 'Il y a 8h' },
                          ].map((activity, idx) => (
                            <div key={idx} className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 last:border-0">
                              <div className="flex gap-3">
                                <div className="mt-1 h-2 w-2 rounded-full bg-orange-500 ring-4 ring-orange-100" />
                                <div>
                                  <p className="text-sm font-medium text-slate-900">{activity.title}</p>
                                  <p className="text-sm text-slate-500">{activity.company}</p>
                                </div>
                              </div>
                              <span className="text-xs text-slate-400">{activity.time}</span>
                            </div>
                          ))}
                        </div>

                        <Button
                          variant="ghost"
                          className="mt-6 w-full rounded-xl text-orange-600 hover:bg-orange-50"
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

      {/* Section Process améliorée */}
      <section id="process" className="relative py-20 bg-white">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 via-transparent to-transparent pointer-events-none" />
        <div className="relative w-full px-6 lg:px-10 xl:px-16">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
              <Sparkles className="h-3.5 w-3.5" />
              Processus simplifié
            </div>
            <h2 className="mt-4 text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Un processus simple en 4 étapes
            </h2>
            <p className="mt-3 text-slate-600">De la sélection à la signature, tout est automatisé</p>
          </div>

          <div className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 blur" />
                  <Card className="relative rounded-3xl border-0 bg-white shadow-lg transition-all group-hover:shadow-xl group-hover:scale-105">
                    <CardContent className="p-6 text-center">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg group-hover:scale-110 transition-transform">
                        <Icon className="h-7 w-7" />
                      </div>
                      <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-slate-700 to-slate-800 text-sm font-bold text-white shadow-lg">
                        {index + 1}
                      </div>
                      <h3 className="text-lg font-semibold mt-4">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                  {index < steps.length - 1 && (
                    <div className="hidden xl:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-orange-300">
                      <ArrowRight className="h-6 w-6" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section Offres améliorée */}
      <section id="offres" className="relative py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="relative w-full px-6 lg:px-10 xl:px-16">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
              <Star className="h-3.5 w-3.5" />
              Nos solutions
            </div>
            <h2 className="mt-4 text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Choisissez l’offre adaptée
            </h2>
            <p className="mt-3 text-slate-600">Des formules flexibles pour tous les besoins</p>
          </div>

          {loading ? (
            <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white p-16 text-center shadow-lg">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
              <p className="mt-4 text-slate-500">Chargement des offres...</p>
            </div>
          ) : error ? (
            <div className="rounded-3xl bg-gradient-to-br from-red-50 to-white p-16 text-center shadow-lg border border-red-200">
              <p className="text-red-600">{error}</p>
            </div>
          ) : plans.length === 0 ? (
            <div className="rounded-3xl bg-gradient-to-br from-slate-50 to-white p-16 text-center shadow-lg">
              <p className="text-slate-500">Aucune offre disponible pour le moment.</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {plans.map((plan, index) => (
                <Card
                  key={plan.id ?? index}
                  className={`group relative overflow-hidden rounded-3xl transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                    plan.highlighted
                      ? 'border-2 border-orange-500 shadow-xl'
                      : 'border border-slate-200 shadow-lg'
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute top-0 right-0">
                      <div className="absolute -top-8 -right-8 h-20 w-20 rotate-45 bg-gradient-to-r from-orange-500 to-orange-600" />
                      <div className="absolute top-3 right-3 text-[10px] font-bold text-white">POPULAIRE</div>
                    </div>
                  )}
                  <CardContent className="p-6">
                    <div className="mb-4">
                      <div className="inline-flex rounded-full bg-gradient-to-r from-orange-100 to-orange-50 px-3 py-1 text-xs font-medium text-orange-700">
                        {plan.cycleLabel}
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold">{plan.title}</h3>
                    <p className="mt-2 text-sm text-slate-500 line-clamp-2">{plan.description}</p>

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
                          <CheckCircle2 className="h-4 w-4 text-orange-500 shrink-0" />
                          <span className="text-slate-600">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button
                      className={`mt-8 w-full rounded-xl transition-all duration-300 ${
                        plan.highlighted
                          ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg hover:shadow-xl hover:scale-105'
                          : 'border-2 border-orange-200 text-orange-600 hover:bg-orange-50 hover:scale-105'
                      }`}
                      variant={plan.highlighted ? 'default' : 'outline'}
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

      {/* Section Highlights améliorée */}
      <section className="relative py-20 bg-white">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50/50 via-transparent to-transparent pointer-events-none" />
        <div className="relative w-full px-6 lg:px-10 xl:px-16">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
              <Sparkles className="h-3.5 w-3.5" />
              Avantages exclusifs
            </div>
            <h2 className="mt-4 text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Pourquoi choisir {companyName} ?
            </h2>
            <p className="mt-3 text-slate-600">Une solution complète et fiable</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={index} className="group rounded-3xl border-0 bg-white shadow-lg transition-all hover:shadow-xl hover:scale-105">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-lg group-hover:scale-110 transition-transform">
                      <Icon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-semibold mt-4">{item.title}</h3>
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

      {/* Section FAQ améliorée */}
      <section id="faq" className="relative py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="relative w-full px-6 lg:px-10 xl:px-16">
          <div className="mb-12 text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-sm font-semibold text-orange-600">
              <Sparkles className="h-3.5 w-3.5" />
              Questions fréquentes
            </div>
            <h2 className="mt-4 text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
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
                        <div className={`rounded-full bg-gradient-to-r from-orange-500 to-orange-600 p-1 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}>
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

      {/* Footer amélioré */}
      <footer className="relative bg-gradient-to-b from-slate-900 to-slate-950 text-slate-300 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]" />
        <div className="relative w-full px-6 py-16 lg:px-10 xl:px-16">
          <div className="grid gap-10 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-3">
                <img
                  src="/media/app/bws.jpg"
                  alt="BWS"
                  className="h-12 w-auto object-contain rounded-xl"
                />
                {/* <span className="text-xl font-bold text-white">{companyName}</span> */}
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-400">
                Solution moderne de gestion d’abonnements, paiements et contrats pour les entreprises.
              </p>
            </div>

            <div>
              <p className="font-semibold text-white mb-4">Navigation</p>
              <ul className="space-y-3 text-sm">
                {['Accueil', 'Offres', 'FAQ'].map((item) => (
                  <li key={item}>
                    <a href={`#${item === 'Accueil' ? 'accueil' : item.toLowerCase()}`} className="text-slate-400 hover:text-orange-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-semibold text-white mb-4">Contact</p>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="hover:text-orange-400 transition-colors">contact@bws.com</li>
                <li className="hover:text-orange-400 transition-colors">+33 1 23 45 67 89</li>
              </ul>
            </div>

            <div>
              <p className="font-semibold text-white mb-4">Newsletter</p>
              <p className="text-sm text-slate-400 mb-4">
                Recevez nos dernières actualités.
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  placeholder="Votre email"
                  className="flex-1 rounded-lg bg-slate-800 px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                />
                <button className="rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 px-4 py-2 text-sm font-medium text-white shadow-lg hover:shadow-xl transition-all">
                  OK
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
            <p>© {new Date().getFullYear()} {companyName}. Tous droits réservés.</p>
            <div className="flex gap-6">
              <span className="hover:text-orange-400 cursor-pointer transition-colors">Confidentialité</span>
              <span className="hover:text-orange-400 cursor-pointer transition-colors">Conditions</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PublicPricingPage;