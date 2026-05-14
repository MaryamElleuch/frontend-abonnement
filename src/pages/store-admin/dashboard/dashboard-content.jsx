import { useEffect, useState } from 'react';
import { getDashboardStats, getRevenueByMonth } from '@/services/adminService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Users,
  DollarSign,
  CreditCard,
  TrendingUp,
  Building2,
  CheckCircle,
  Wallet,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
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

/* =========================
   KPI CARD MODERNE
========================= */
const StatCard = ({
  title,
  value,
  suffix = '',
  icon: Icon,
  iconColor = 'text-orange-600',
  iconBg = 'bg-orange-50',
  trend,
  trendUp = true,
}) => (
  <Card className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
    <CardHeader className="flex flex-row items-start justify-between px-5 pt-5 pb-2">
      <div>
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          {title}
        </CardTitle>
      </div>

      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl ${iconBg} transition-transform duration-300 group-hover:scale-105`}
      >
        {Icon && <Icon className={`h-5 w-5 ${iconColor}`} />}
      </div>
    </CardHeader>

    <CardContent className="px-5 pb-5 pt-1">
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold tracking-tight text-gray-900">
          {value}
        </span>

        {suffix && (
          <span className="text-sm font-semibold text-gray-400">
            {suffix}
          </span>
        )}
      </div>

      {trend && (
        <div
          className={`mt-4 flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
            trendUp
              ? 'bg-emerald-50 text-emerald-600'
              : 'bg-red-50 text-red-600'
          }`}
        >
          {trendUp ? (
            <ArrowUpRight className="h-3.5 w-3.5" />
          ) : (
            <ArrowDownRight className="h-3.5 w-3.5" />
          )}
          <span>{trend}</span>
        </div>
      )}
    </CardContent>
  </Card>
);

/* =========================
   DASHBOARD
========================= */
export function DashboardContent() {
  const [stats, setStats] = useState(null);
  const [revenueData, setRevenueData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, revenueRes] = await Promise.all([
          getDashboardStats(),
          getRevenueByMonth(),
        ]);

        setStats(statsRes);

        const formatted = (revenueRes || []).map((item) => ({
          month: item.label,
          revenue: Number(item.total),
          subscriptions: Math.floor(Number(item.total) / 22),
        }));

        setRevenueData(formatted);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-96 flex-col items-center justify-center">
        <div className="relative">
          <div className="h-12 w-12 rounded-full border-4 border-gray-100" />
          <div className="absolute left-0 top-0 h-12 w-12 animate-spin rounded-full border-4 border-orange-500 border-t-transparent" />
        </div>

        <p className="mt-4 text-sm font-medium text-gray-500">
          Chargement du dashboard...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <div className="mx-auto max-w-7xl space-y-4 px-4 py-2 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-orange-100/60 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-500 shadow-sm">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  Vue d’ensemble
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-gray-950 lg:text-3xl">
                Dashboard
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Aperçu général de votre activité et de vos performances.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3">
                <Calendar className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Période</p>
                  <p className="text-sm font-semibold text-gray-700">
                    Ce mois-ci
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 px-4 py-3">
                <DollarSign className="h-4 w-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Devise</p>
                  <p className="text-sm font-semibold text-gray-700">
                    EUR (€)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* KPI CARDS */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Entreprises"
            value={stats?.totalEntreprises || 0}
            icon={Building2}
            iconColor="text-orange-600"
            iconBg="bg-orange-50"
          />

          <StatCard
            title="Entreprises Actives"
            value={stats?.actives || 0}
            icon={CheckCircle}
            iconColor="text-emerald-600"
            iconBg="bg-emerald-50"
            trend="+8%"
          />

          <StatCard
            title="Revenus Totaux"
            value={stats?.revenus?.toLocaleString('fr-TN') || '0'}
            suffix="€"
            icon={Wallet}
            iconColor="text-amber-600"
            iconBg="bg-amber-50"
            trend="+12.4%"
          />

          <StatCard
            title="Paiements Réussis"
            value={stats?.paiements || 0}
            icon={CreditCard}
            iconColor="text-sky-600"
            iconBg="bg-sky-50"
            trend="+3%"
          />
        </div>

        {/* GRAPHS */}
        <div className="grid gap-4 lg:grid-cols-3">
          {/* LINE CHART */}
          <Card className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm lg:col-span-2">
            <CardHeader className="border-b border-gray-100 px-6 py-5">
              <CardTitle className="flex items-center gap-2 text-base font-semibold text-gray-900">
                <DollarSign className="h-5 w-5 text-orange-500" />
                Revenus Mensuels
              </CardTitle>
              <p className="text-sm text-gray-500">
                Évolution des revenus sur l’année.
              </p>
            </CardHeader>

            <CardContent className="p-5">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                      tick={{ fill: '#64748b', fontSize: 12 }}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      tickFormatter={(value) =>
                        `${value.toLocaleString('fr-TN')}€`
                      }
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #f1f5f9',
                        borderRadius: '14px',
                        boxShadow: '0 12px 30px rgba(15, 23, 42, 0.08)',
                        padding: '12px',
                      }}
                      labelStyle={{
                        fontWeight: 700,
                        color: '#0f172a',
                      }}
                      formatter={(value) => [
                        `${value.toLocaleString('fr-TN')} €`,
                        'Revenu',
                      ]}
                    />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#f97316"
                      strokeWidth={3}
                      dot={{
                        r: 4,
                        fill: '#f97316',
                        strokeWidth: 2,
                        stroke: '#fff',
                      }}
                      activeDot={{
                        r: 7,
                        fill: '#ea580c',
                      }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* BAR CHART */}
          <Card className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
            <CardHeader className="border-b border-gray-100 px-6 py-5">
              <CardTitle className="flex items-center gap-2 text-base font-semibold text-gray-900">
                <Users className="h-5 w-5 text-emerald-500" />
                Abonnements Actifs
              </CardTitle>
              <p className="text-sm text-gray-500">
                Nombre d’abonnements par mois.
              </p>
            </CardHeader>

            <CardContent className="p-5">
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="month"
                      stroke="#94a3b8"
                      tick={{ fill: '#64748b', fontSize: 12 }}
                    />
                    <YAxis
                      stroke="#94a3b8"
                      tick={{ fill: '#64748b', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #f1f5f9',
                        borderRadius: '14px',
                        boxShadow: '0 12px 30px rgba(15, 23, 42, 0.08)',
                        padding: '12px',
                      }}
                      formatter={(value) => [`${value}`, 'Abonnements']}
                    />
                    <Bar
                      dataKey="subscriptions"
                      fill="#10b981"
                      radius={[10, 10, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}