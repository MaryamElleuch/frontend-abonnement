// import { useEffect, useState } from 'react';
// import { getMyDashboard, getMyRevenueStats } from '@/services/entrepriseService';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import {
//   Users,
//   TrendingUp,
//   TrendingDown,
//   CreditCard,
//   Wallet,
//   Crown,
//   Calendar,
//   UserPlus,
//   Activity,
//   Zap,
//   Award,
// } from 'lucide-react';
// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   ResponsiveContainer,
//   BarChart,
//   Bar,
// } from 'recharts';

// const StatCard = ({
//   title,
//   value,
//   suffix = '',
//   icon: Icon,
//   trend,
//   trendUp = true,
//   color = 'blue',
// }) => {
//   const colorClasses = {
//     blue: { text: 'text-blue-600', border: 'border-blue-100', iconBg: 'bg-blue-100' },
//     green: { text: 'text-green-600', border: 'border-green-100', iconBg: 'bg-green-100' },
//     orange: { text: 'text-orange-600', border: 'border-orange-100', iconBg: 'bg-orange-100' },
//   };

//   const colors = colorClasses[color] || colorClasses.blue;

//   return (
//     <Card className={`border-2 ${colors.border} rounded-xl bg-white shadow-md`}>
//       <CardHeader className="flex flex-row items-center justify-between pb-2">
//         <CardTitle className="text-sm font-semibold text-gray-600">{title}</CardTitle>
//         <div className={`p-2.5 rounded-xl ${colors.iconBg} ${colors.text}`}>
//           <Icon className="h-5 w-5" />
//         </div>
//       </CardHeader>

//       <CardContent>
//         <div className="flex items-baseline gap-1">
//           <div className={`text-3xl font-bold ${colors.text}`}>{value}</div>
//           {suffix && <span className="text-lg text-gray-400">{suffix}</span>}
//         </div>

//         {trend && (
//           <div className={`flex items-center gap-1 text-sm mt-3 font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
//             {trendUp ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
//             <span>{trend}</span>
//           </div>
//         )}
//       </CardContent>
//     </Card>
//   );
// };

// export default function EntrepriseDashboard() {
//   const [dashboardData, setDashboardData] = useState(null);
//   const [revenueData, setRevenueData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // useEffect(() => {
//   //   const fetchData = async () => {
//   //     try {
//   //       setLoading(true);

//   //       const [dashboardRes, revenueRes] = await Promise.all([
//   //         getMyDashboard(),
//   //         getMyRevenueStats('MONTH'),
//   //       ]);

//   //       setDashboardData(dashboardRes);

//   //       const totalClients = dashboardRes?.stats?.totalClients || 0;

//   //       const revenusParMois = (revenueRes || []).map((item) => ({
//   //         month: item.label,
//   //         revenue: Number(item.total || 0),
//   //       }));

//   //       const clientsParMois = (dashboardRes?.nouveauxClients || []).map((item) => {
//   //         const count = Number(item.total || 0);

//   //         return {
//   //           month: item.label,
//   //           clients: count,
//   //           percentage: totalClients > 0 ? Math.round((count / totalClients) * 100) : 0,
//   //         };
//   //       });

//   //       const formatted = clientsParMois.map((c) => {
//   //         const r = revenusParMois.find((x) => x.month === c.month);

//   //         return {
//   //           ...c,
//   //           revenue: r?.revenue || 0,
//   //         };
//   //       });

//   //       setRevenueData(formatted);
//   //     } catch (err) {
//   //       console.error(err);
//   //       setError('Erreur de chargement');
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   fetchData();
//   // }, []);
//   useEffect(() => {
//   const fetchData = async () => {
//     try {
//       setLoading(true);

//       const [dashboardRes, revenueRes] = await Promise.all([
//         getMyDashboard(),
//         getMyRevenueStats('MONTH'),
//       ]);

//       setDashboardData(dashboardRes);

//       const totalClients = dashboardRes?.stats?.totalClients || 0;

//       const moisNames = [
//         'Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin',
//         'Juil', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc',
//       ];

//       // revenueRes retourne des labels ISO  ex: '2025-01'
//       const revenusParMois = (revenueRes || []).map((item) => ({
//         isoKey: item.label,                          // '2025-01'  ← clé de join
//         month: moisNames[Number(item.label.split('-')[1]) - 1] ?? item.label,
//         revenue: Number(item.total || 0),
//       }));

//       // nouveauxClients retourne aussi des labels ISO  ex: '2025-01'
//       // const clientsParMois = (dashboardRes?.nouveauxClients || []).map((item) => {
//       //   const count = Number(item.total || 0);
//       //   const monthIndex = Number(item.label.split('-')[1]) - 1;

//       //   return {
//       //     isoKey: item.label,                        // '2025-01'  ← clé de join
//       //     month: moisNames[monthIndex] ?? item.label, // 'Jan', 'Fév'…  ← affichage
//       //     clients: count,
//       //     percentage: totalClients > 0 ? Math.round((count / totalClients) * 100) : 0,
//       //   };
//       // });
//       // APRÈS — filtre mois futur
// const now = new Date();
// const currentYear = now.getFullYear();
// const currentMonth = now.getMonth() + 1; // 1-12

// const clientsParMois = (dashboardRes?.nouveauxClients || [])
//   .filter((item) => {
//     const [year, month] = item.label.split('-').map(Number);
//     return year === currentYear && month <= currentMonth; // ✅ exclut Juil, Aoû...
//   })
//   .map((item) => {
//     const count = Number(item.total || 0);
//     const monthIndex = Number(item.label.split('-')[1]) - 1;
//     return {
//       isoKey: item.label,
//       month: moisNames[monthIndex] ?? item.label,
//       clients: count,
//       percentage: totalClients > 0 ? Math.round((count / totalClients) * 100) : 0,
//     };
//   });

//       // Join sur isoKey — garanti de matcher maintenant
//       const formatted = clientsParMois.map((c) => {
//         const r = revenusParMois.find((x) => x.isoKey === c.isoKey);
//         return {
//           month: c.month,
//           clients: c.clients,
//           percentage: c.percentage,
//           revenue: r?.revenue || 0,
//         };
//       });

//       setRevenueData(formatted);
//     } catch (err) {
//       console.error(err);
//       setError('Erreur de chargement');
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchData();
// }, []);

//   if (loading) {
//     return (
//       <div className="flex flex-col justify-center items-center h-96">
//         <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
//         <p className="mt-4 text-gray-500">Chargement...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return <div className="text-red-500 text-center mt-20">{error}</div>;
//   }

//   if (!dashboardData) {
//     return <div className="text-gray-500 text-center mt-20">Aucune donnée disponible</div>;
//   }

//   const { entreprise, stats, derniersPaiements } = dashboardData;

//   const entrepriseNom = entreprise?.nom || 'Votre Entreprise';
//   const totalClients = stats?.totalClients || 0;
//   const clientsActifs = stats?.clientsActifs || 0;
//   const revenusGeneres = stats?.revenusGeneres || 0;
//   const abonnementNom = entreprise?.abonnement?.nom || 'Aucun abonnement';

//   const croissanceClients =
//     totalClients > 0 ? Math.round((clientsActifs / totalClients) * 100) : 0;

//   return (
//     <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 min-h-screen">
//       <div className="flex justify-between items-start">
//         <div>
//           <div className="flex items-center gap-2 mb-2">
//             <Zap className="h-5 w-5 text-orange-500" />
//             <span className="text-sm font-medium text-orange-600">Dashboard</span>
//           </div>

//           <h1 className="text-3xl font-bold text-gray-900">
//             Bonjour, {entrepriseNom}
//           </h1>

//           <p className="text-gray-500 mt-1">
//             Voici l'activité de votre entreprise
//           </p>
//         </div>

//         <div className="hidden md:flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border">
//           <Activity className="h-4 w-4 text-green-500" />
//           <span className="text-sm text-gray-600">En ligne</span>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
//         <StatCard title="Total Clients" value={totalClients} icon={Users} color="blue" />

//         <StatCard
//           title="Clients Actifs"
//           value={clientsActifs}
//           icon={UserPlus}
//           trend={`${croissanceClients}% actifs`}
//           color="green"
//         />

//         <StatCard
//           title="Revenus Générés"
//           value={revenusGeneres.toLocaleString('fr-FR')}
//           suffix="€"
//           icon={Wallet}
//           color="orange"
//         />

//         <StatCard
//           title="Mon Abonnement"
//           value={abonnementNom.length > 15 ? abonnementNom.substring(0, 15) + '...' : abonnementNom}
//           icon={Crown}
//           color="blue"
//         />
//       </div>

//       <div className="grid lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2">
//           <Card className="border-2 border-indigo-100 rounded-xl bg-white shadow-md">
//             <CardHeader className="border-b border-indigo-50">
//               <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
//                 <TrendingUp className="h-5 w-5 text-indigo-600" />
//                 Revenus mensuels
//               </CardTitle>
//             </CardHeader>

//             <CardContent className="pt-4">
//               <div className="h-72">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={revenueData}>
//                     <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
//                     <XAxis dataKey="month" />
//                     <YAxis />
//                     <Tooltip formatter={(v) => [`${Number(v).toLocaleString('fr-FR')} €`, 'Revenu']} />
//                     <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         </div>

//         <div>
//           <Card className="border-2 border-emerald-100 rounded-xl bg-white shadow-md h-full">
//             <CardHeader className="border-b border-emerald-50">
//               <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
//                 <UserPlus className="h-5 w-5 text-emerald-600" />
//                 Nouveaux clients
//               </CardTitle>
//               <p className="text-xs text-gray-400 mt-1">
//                 Pourcentage de nouveaux clients par mois
//               </p>
//             </CardHeader>

//             <CardContent className="pt-4">
//               <div className="h-72">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <BarChart data={revenueData}>
//                     <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
//                     <XAxis dataKey="month" />
//                     <YAxis tickFormatter={(v) => `${v}%`} />
//                     <Tooltip
//                       formatter={(v, name, props) => [
//                         `${v}% (${props.payload.clients} clients)`,
//                         'Nouveaux clients',
//                       ]}
//                     />
//                     <Bar dataKey="percentage" fill="#10b981" radius={[8, 8, 0, 0]} />
//                   </BarChart>
//                 </ResponsiveContainer>
//               </div>
//             </CardContent>
//           </Card>
//         </div>
//       </div>

//       <Card className="border-2 border-orange-100 rounded-xl bg-white shadow-md">
//         <CardHeader className="border-b border-orange-50">
//           <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
//             <CreditCard className="h-5 w-5 text-orange-600" />
//             Derniers paiements
//           </CardTitle>
//         </CardHeader>

//         <CardContent className="p-0">
//           {derniersPaiements && derniersPaiements.length > 0 ? (
//             <div className="divide-y divide-gray-100">
//               {derniersPaiements.map((p, index) => (
//                 <div key={index} className="flex justify-between items-center p-4">
//                   <div className="flex items-center gap-3">
//                     <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
//                       <Award className="h-5 w-5 text-green-600" />
//                     </div>

//                     <div>
//                       <p className="font-semibold text-gray-800">
//                         {p.client?.nomComplet || 'Client'}
//                       </p>
//                       <p className="text-sm text-gray-400">
//                         {p.client?.email || 'Email non disponible'}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="text-right">
//                     <p className="text-lg font-bold text-green-600">
//                       +{Number(p.montant).toLocaleString('fr-FR')} €
//                     </p>
//                     <p className="text-xs text-gray-400 flex items-center gap-1 justify-end">
//                       <Calendar className="h-3 w-3" />
//                       {new Date(p.datePaiement).toLocaleDateString('fr-FR')}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="py-12 text-center text-gray-500">
//               Aucun paiement récent
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { getMyDashboard, getMyRevenueStats } from '@/services/entrepriseService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users, TrendingUp, TrendingDown, CreditCard,
  Wallet, Crown, Calendar, UserPlus, Activity, Zap, Award,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Cell,
} from 'recharts';

/* ─── Palette & tokens ─────────────────────────────────────────── */
const COLORS = {
  indigo:  '#6366f1',
  emerald: '#10b981',
  orange:  '#f97316',
  blue:    '#3b82f6',
  muted:   '#94a3b8',
  grid:    '#e2e8f0',
  bg:      '#f8fafc',
};

/* ─── Custom Tooltip ────────────────────────────────────────────── */
const CustomRevenueTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1e1b4b',
      border: '1px solid #4338ca',
      borderRadius: 12,
      padding: '10px 16px',
      boxShadow: '0 8px 32px rgba(99,102,241,0.25)',
    }}>
      <p style={{ color: '#a5b4fc', fontSize: 11, marginBottom: 4, fontWeight: 600, letterSpacing: '0.05em' }}>
        {label}
      </p>
      <p style={{ color: '#fff', fontSize: 16, fontWeight: 700 }}>
        {Number(payload[0].value).toLocaleString('fr-FR')} €
      </p>
    </div>
  );
};

const CustomClientsTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#052e16',
      border: '1px solid #059669',
      borderRadius: 12,
      padding: '10px 16px',
      boxShadow: '0 8px 32px rgba(16,185,129,0.2)',
    }}>
      <p style={{ color: '#6ee7b7', fontSize: 11, marginBottom: 4, fontWeight: 600 }}>{label}</p>
      <p style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>
        {payload[0].payload.clients} clients
      </p>
      <p style={{ color: '#6ee7b7', fontSize: 12 }}>
        {payload[0].value}% du total
      </p>
    </div>
  );
};

/* ─── StatCard ──────────────────────────────────────────────────── */
const StatCard = ({ title, value, suffix = '', icon: Icon, trend, trendUp = true, accent = '#6366f1' }) => (
  <div style={{
    background: '#fff',
    borderRadius: 20,
    padding: '20px 24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)',
    border: '1px solid #f1f5f9',
    position: 'relative',
    overflow: 'hidden',
    transition: 'box-shadow 0.2s, transform 0.2s',
  }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 8px 32px ${accent}22`; e.currentTarget.style.transform = 'translateY(-2px)'; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.04)'; e.currentTarget.style.transform = 'translateY(0)'; }}
  >
    {/* accent bar */}
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: accent, borderRadius: '20px 20px 0 0' }} />

    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <div>
        <p style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 8 }}>
          {title}
        </p>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
          <span style={{ fontSize: 28, fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>{value}</span>
          {suffix && <span style={{ fontSize: 16, color: '#94a3b8', fontWeight: 500 }}>{suffix}</span>}
        </div>
        {trend && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: trendUp ? '#10b981' : '#ef4444' }}>
              {trendUp ? '▲' : '▼'} {trend}
            </span>
          </div>
        )}
      </div>
      <div style={{
        width: 44, height: 44, borderRadius: 14,
        background: `${accent}15`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon size={20} color={accent} />
      </div>
    </div>
  </div>
);

/* ─── Section header ────────────────────────────────────────────── */
const SectionTitle = ({ icon: Icon, label, color }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <div style={{ width: 32, height: 32, borderRadius: 10, background: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon size={16} color={color} />
    </div>
    <span style={{ fontSize: 14, fontWeight: 700, color: '#1e293b' }}>{label}</span>
  </div>
);

/* ─── Gradient defs ─────────────────────────────────────────────── */
const GradientDefs = () => (
  <defs>
    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} />
      <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
    </linearGradient>
  </defs>
);

/* ─── Main component ────────────────────────────────────────────── */
export default function EntrepriseDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [revenueData,   setRevenueData]   = useState([]);
  const [loading,       setLoading]       = useState(true);
  const [error,         setError]         = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [dashboardRes, revenueRes] = await Promise.all([
          getMyDashboard(),
          getMyRevenueStats('MONTH'),
        ]);
        setDashboardData(dashboardRes);

        const totalClients = dashboardRes?.stats?.totalClients || 0;
        const moisNames = ['Jan','Fév','Mar','Avr','Mai','Juin','Juil','Aoû','Sep','Oct','Nov','Déc'];
        const now = new Date();
        const currentYear  = now.getFullYear();
        const currentMonth = now.getMonth() + 1;

        const revenusParMois = (revenueRes || []).map((item) => ({
          isoKey:  item.label,
          month:   moisNames[Number(item.label.split('-')[1]) - 1] ?? item.label,
          revenue: Number(item.total || 0),
        }));

        const clientsParMois = (dashboardRes?.nouveauxClients || [])
          .filter((item) => {
            const [year, month] = item.label.split('-').map(Number);
            return year === currentYear && month <= currentMonth;
          })
          .map((item) => {
            const count      = Number(item.total || 0);
            const monthIndex = Number(item.label.split('-')[1]) - 1;
            return {
              isoKey:     item.label,
              month:      moisNames[monthIndex] ?? item.label,
              clients:    count,
              percentage: totalClients > 0 ? Math.round((count / totalClients) * 100) : 0,
            };
          });

        const formatted = clientsParMois.map((c) => {
          const r = revenusParMois.find((x) => x.isoKey === c.isoKey);
          return { month: c.month, clients: c.clients, percentage: c.percentage, revenue: r?.revenue || 0 };
        });

        setRevenueData(formatted);
      } catch (err) {
        console.error(err);
        setError('Erreur de chargement');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:400, gap:16 }}>
      <div style={{ width:40, height:40, border:'3px solid #e2e8f0', borderTopColor:'#6366f1', borderRadius:'50%', animation:'spin 0.8s linear infinite' }} />
      <p style={{ color:'#94a3b8', fontSize:14 }}>Chargement...</p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );

  if (error)         return <div style={{ color:'#ef4444', textAlign:'center', marginTop:80 }}>{error}</div>;
  if (!dashboardData) return <div style={{ color:'#94a3b8', textAlign:'center', marginTop:80 }}>Aucune donnée disponible</div>;

  const { entreprise, stats, derniersPaiements } = dashboardData;
  const entrepriseNom  = entreprise?.nom || 'Votre Entreprise';
  const totalClients   = stats?.totalClients   || 0;
  const clientsActifs  = stats?.clientsActifs  || 0;
  const revenusGeneres = stats?.revenusGeneres || 0;
  const abonnementNom  = entreprise?.abonnement?.nom || 'Aucun abonnement';
  const croissance     = totalClients > 0 ? Math.round((clientsActifs / totalClients) * 100) : 0;

  // bar colors: highlight the max bar
  const maxPct = Math.max(...revenueData.map(d => d.percentage), 0);

  return (
    <div style={{ padding: '28px 32px', background: COLORS.bg, minHeight: '100vh', fontFamily: "'DM Sans', system-ui, sans-serif" }}>

      {/* ── Header ── */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom: 32 }}>
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:6 }}>
            <Zap size={14} color={COLORS.orange} />
            <span style={{ fontSize:12, fontWeight:700, color:COLORS.orange, letterSpacing:'0.08em', textTransform:'uppercase' }}>Dashboard</span>
          </div>
          <h1 style={{ fontSize:26, fontWeight:800, color:'#0f172a', letterSpacing:'-0.02em', margin:0 }}>
            Bonjour, {entrepriseNom} 👋
          </h1>
          <p style={{ fontSize:14, color:'#64748b', marginTop:4 }}>Vue d'ensemble de votre activité</p>
        </div>

        <div style={{ display:'flex', alignItems:'center', gap:6, background:'#fff', border:'1px solid #e2e8f0', borderRadius:999, padding:'8px 16px', boxShadow:'0 1px 4px rgba(0,0,0,0.05)' }}>
          <span style={{ width:8, height:8, borderRadius:'50%', background:'#10b981', display:'inline-block', boxShadow:'0 0 0 3px #d1fae5' }} />
          <span style={{ fontSize:13, color:'#475569', fontWeight:500 }}>En ligne</span>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:16, marginBottom:28 }}>
        <StatCard title="Total Clients"    value={totalClients}  icon={Users}   accent={COLORS.blue} />
        <StatCard title="Clients Actifs"   value={clientsActifs} icon={UserPlus} accent={COLORS.emerald} trend={`${croissance}% actifs`} />
        <StatCard title="Revenus Générés"  value={revenusGeneres.toLocaleString('fr-FR')} suffix="€" icon={Wallet} accent={COLORS.orange} />
        <StatCard title="Mon Abonnement"   value={abonnementNom.length > 14 ? abonnementNom.slice(0,14)+'…' : abonnementNom} icon={Crown} accent={COLORS.indigo} />
      </div>

      {/* ── Charts row ── */}
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1fr', gap:20, marginBottom:24 }}>

        {/* Revenue Area Chart */}
        <div style={{ background:'#fff', borderRadius:20, padding:'24px 24px 16px', boxShadow:'0 1px 3px rgba(0,0,0,0.06)', border:'1px solid #f1f5f9' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
            <SectionTitle icon={TrendingUp} label="Revenus mensuels" color={COLORS.indigo} />
            <span style={{ fontSize:11, color:'#94a3b8', fontWeight:600, letterSpacing:'0.05em' }}>
              {new Date().getFullYear()}
            </span>
          </div>

          <div style={{ height:260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top:8, right:8, bottom:0, left:0 }}>
                <GradientDefs />
                <CartesianGrid stroke={COLORS.grid} strokeDasharray="4 4" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill:'#94a3b8', fontSize:11, fontWeight:600 }}
                  axisLine={false} tickLine={false}
                />
                <YAxis
                  tick={{ fill:'#94a3b8', fontSize:11 }}
                  axisLine={false} tickLine={false}
                  tickFormatter={(v) => v === 0 ? '0' : `${v/1000 >= 1 ? (v/1000).toFixed(0)+'k' : v}`}
                  width={36}
                />
                <Tooltip content={<CustomRevenueTooltip />} cursor={{ stroke:'#6366f1', strokeWidth:1, strokeDasharray:'4 4' }} />
                <Area
                  type="monotoneX"
                  dataKey="revenue"
                  stroke={COLORS.indigo}
                  strokeWidth={2.5}
                  fill="url(#revenueGrad)"
                  dot={{ r:3, fill:'#fff', stroke:COLORS.indigo, strokeWidth:2 }}
                  activeDot={{ r:5, fill:COLORS.indigo, stroke:'#fff', strokeWidth:2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Clients Bar Chart */}
        <div style={{ background:'#fff', borderRadius:20, padding:'24px 24px 16px', boxShadow:'0 1px 3px rgba(0,0,0,0.06)', border:'1px solid #f1f5f9' }}>
          <div style={{ marginBottom:20 }}>
            <SectionTitle icon={UserPlus} label="Nouveaux clients" color={COLORS.emerald} />
            <p style={{ fontSize:11, color:'#94a3b8', marginTop:4, marginLeft:40 }}>% du total par mois</p>
          </div>

          <div style={{ height:260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} barSize={20} margin={{ top:8, right:4, bottom:0, left:0 }}>
                <CartesianGrid stroke={COLORS.grid} strokeDasharray="4 4" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill:'#94a3b8', fontSize:11, fontWeight:600 }}
                  axisLine={false} tickLine={false}
                />
                <YAxis
                  tickFormatter={(v) => `${v}%`}
                  tick={{ fill:'#94a3b8', fontSize:11 }}
                  axisLine={false} tickLine={false}
                  width={32}
                />
                <Tooltip content={<CustomClientsTooltip />} cursor={{ fill:'#f0fdf4', radius:8 }} />
                <Bar dataKey="percentage" radius={[6, 6, 0, 0]}>
                  {revenueData.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={entry.percentage === maxPct && maxPct > 0 ? COLORS.emerald : '#d1fae5'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── Derniers paiements ── */}
      <div style={{ background:'#fff', borderRadius:20, boxShadow:'0 1px 3px rgba(0,0,0,0.06)', border:'1px solid #f1f5f9', overflow:'hidden' }}>
        <div style={{ padding:'20px 24px', borderBottom:'1px solid #f8fafc' }}>
          <SectionTitle icon={CreditCard} label="Derniers paiements" color={COLORS.orange} />
        </div>

        {derniersPaiements?.length > 0 ? (
          <div>
            {derniersPaiements.map((p, i) => (
              <div key={i} style={{
                display:'flex', justifyContent:'space-between', alignItems:'center',
                padding:'14px 24px',
                borderBottom: i < derniersPaiements.length - 1 ? '1px solid #f8fafc' : 'none',
                transition:'background 0.15s',
              }}
                onMouseEnter={e => e.currentTarget.style.background='#fafafa'}
                onMouseLeave={e => e.currentTarget.style.background='transparent'}
              >
                <div style={{ display:'flex', alignItems:'center', gap:12 }}>
                  <div style={{ width:38, height:38, borderRadius:12, background:'#fff7ed', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                    <Award size={17} color={COLORS.orange} />
                  </div>
                  <div>
                    <p style={{ fontSize:14, fontWeight:600, color:'#1e293b', margin:0 }}>
                      {p.client?.nomComplet || 'Client'}
                    </p>
                    <p style={{ fontSize:12, color:'#94a3b8', margin:0 }}>
                      {p.client?.email || '—'}
                    </p>
                  </div>
                </div>

                <div style={{ textAlign:'right' }}>
                  <p style={{ fontSize:15, fontWeight:700, color:'#10b981', margin:0 }}>
                    +{Number(p.montant).toLocaleString('fr-FR')} €
                  </p>
                  <p style={{ fontSize:11, color:'#94a3b8', display:'flex', alignItems:'center', gap:3, justifyContent:'flex-end', margin:0 }}>
                    <Calendar size={10} />
                    {new Date(p.datePaiement).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ padding:'48px 24px', textAlign:'center', color:'#94a3b8', fontSize:14 }}>
            Aucun paiement récent
          </div>
        )}
      </div>
    </div>
  );
}