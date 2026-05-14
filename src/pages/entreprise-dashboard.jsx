import { useEffect, useState } from 'react';
import { getMyDashboard, getMyRevenueStats } from '@/services/entrepriseService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users,
  TrendingUp,
  TrendingDown,
  CreditCard,
  Wallet,
  Crown,
  Calendar,
  UserPlus,
  Activity,
  Zap,
  Award,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

const StatCard = ({
  title,
  value,
  suffix = '',
  icon: Icon,
  trend,
  trendUp = true,
  color = 'blue',
}) => {
  const colorClasses = {
    blue: { text: 'text-blue-600', border: 'border-blue-100', iconBg: 'bg-blue-100' },
    green: { text: 'text-green-600', border: 'border-green-100', iconBg: 'bg-green-100' },
    orange: { text: 'text-orange-600', border: 'border-orange-100', iconBg: 'bg-orange-100' },
  };

  const colors = colorClasses[color] || colorClasses.blue;

  return (
    <Card className={`border-2 ${colors.border} rounded-xl bg-white shadow-md`}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-semibold text-gray-600">{title}</CardTitle>
        <div className={`p-2.5 rounded-xl ${colors.iconBg} ${colors.text}`}>
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>

      <CardContent>
        <div className="flex items-baseline gap-1">
          <div className={`text-3xl font-bold ${colors.text}`}>{value}</div>
          {suffix && <span className="text-lg text-gray-400">{suffix}</span>}
        </div>

        {trend && (
          <div className={`flex items-center gap-1 text-sm mt-3 font-medium ${trendUp ? 'text-green-600' : 'text-red-600'}`}>
            {trendUp ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            <span>{trend}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default function EntrepriseDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

        const revenusParMois = (revenueRes || []).map((item) => ({
          month: item.label,
          revenue: Number(item.total || 0),
        }));

        const clientsParMois = (dashboardRes?.nouveauxClients || []).map((item) => {
          const count = Number(item.total || 0);

          return {
            month: item.label,
            clients: count,
            percentage: totalClients > 0 ? Math.round((count / totalClients) * 100) : 0,
          };
        });

        const formatted = clientsParMois.map((c) => {
          const r = revenusParMois.find((x) => x.month === c.month);

          return {
            ...c,
            revenue: r?.revenue || 0,
          };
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

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-96">
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
        <p className="mt-4 text-gray-500">Chargement...</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500 text-center mt-20">{error}</div>;
  }

  if (!dashboardData) {
    return <div className="text-gray-500 text-center mt-20">Aucune donnée disponible</div>;
  }

  const { entreprise, stats, derniersPaiements } = dashboardData;

  const entrepriseNom = entreprise?.nom || 'Votre Entreprise';
  const totalClients = stats?.totalClients || 0;
  const clientsActifs = stats?.clientsActifs || 0;
  const revenusGeneres = stats?.revenusGeneres || 0;
  const abonnementNom = entreprise?.abonnement?.nom || 'Aucun abonnement';

  const croissanceClients =
    totalClients > 0 ? Math.round((clientsActifs / totalClients) * 100) : 0;

  return (
    <div className="space-y-6 p-6 bg-gradient-to-br from-gray-50 via-white to-blue-50/30 min-h-screen">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Zap className="h-5 w-5 text-orange-500" />
            <span className="text-sm font-medium text-orange-600">Dashboard</span>
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Bonjour, {entrepriseNom}
          </h1>

          <p className="text-gray-500 mt-1">
            Voici l'activité de votre entreprise
          </p>
        </div>

        <div className="hidden md:flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border">
          <Activity className="h-4 w-4 text-green-500" />
          <span className="text-sm text-gray-600">En ligne</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard title="Total Clients" value={totalClients} icon={Users} color="blue" />

        <StatCard
          title="Clients Actifs"
          value={clientsActifs}
          icon={UserPlus}
          trend={`${croissanceClients}% actifs`}
          color="green"
        />

        <StatCard
          title="Revenus Générés"
          value={revenusGeneres.toLocaleString('fr-FR')}
          suffix="€"
          icon={Wallet}
          color="orange"
        />

        <StatCard
          title="Mon Abonnement"
          value={abonnementNom.length > 15 ? abonnementNom.substring(0, 15) + '...' : abonnementNom}
          icon={Crown}
          color="blue"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="border-2 border-indigo-100 rounded-xl bg-white shadow-md">
            <CardHeader className="border-b border-indigo-50">
              <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-indigo-600" />
                Revenus mensuels
              </CardTitle>
            </CardHeader>

            <CardContent className="pt-4">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(v) => [`${Number(v).toLocaleString('fr-FR')} €`, 'Revenu']} />
                    <Line type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <Card className="border-2 border-emerald-100 rounded-xl bg-white shadow-md h-full">
            <CardHeader className="border-b border-emerald-50">
              <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
                <UserPlus className="h-5 w-5 text-emerald-600" />
                Nouveaux clients
              </CardTitle>
              <p className="text-xs text-gray-400 mt-1">
                Pourcentage de nouveaux clients par mois
              </p>
            </CardHeader>

            <CardContent className="pt-4">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(v) => `${v}%`} />
                    <Tooltip
                      formatter={(v, name, props) => [
                        `${v}% (${props.payload.clients} clients)`,
                        'Nouveaux clients',
                      ]}
                    />
                    <Bar dataKey="percentage" fill="#10b981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className="border-2 border-orange-100 rounded-xl bg-white shadow-md">
        <CardHeader className="border-b border-orange-50">
          <CardTitle className="text-base font-semibold text-gray-800 flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-orange-600" />
            Derniers paiements
          </CardTitle>
        </CardHeader>

        <CardContent className="p-0">
          {derniersPaiements && derniersPaiements.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {derniersPaiements.map((p, index) => (
                <div key={index} className="flex justify-between items-center p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <Award className="h-5 w-5 text-green-600" />
                    </div>

                    <div>
                      <p className="font-semibold text-gray-800">
                        {p.client?.nomComplet || 'Client'}
                      </p>
                      <p className="text-sm text-gray-400">
                        {p.client?.email || 'Email non disponible'}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-bold text-green-600">
                      +{Number(p.montant).toLocaleString('fr-FR')} €
                    </p>
                    <p className="text-xs text-gray-400 flex items-center gap-1 justify-end">
                      <Calendar className="h-3 w-3" />
                      {new Date(p.datePaiement).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-gray-500">
              Aucun paiement récent
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}