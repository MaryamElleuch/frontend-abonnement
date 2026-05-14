import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router';
import { toAbsoluteUrl } from '@/lib/helpers';

import {
  Building2,
  Mail,
  Users,
  PackageCheck,
  CalendarDays,
  BadgeEuro,
  CreditCard,
  Activity,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
} from 'lucide-react';

import { Badge, BadgeDot } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import {
  getEntrepriseById,
  getClientsByEntrepriseId,
  getOffresByEntrepriseId,
} from '@/services/entrepriseService';

const formatInterval = (interval) => {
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

const formatDate = (date) => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const EntrepriseShop = () => {
  const { id } = useParams();

  const [entreprise, setEntreprise] = useState(null);
  const [abonnements, setAbonnements] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);

  const getEntrepriseLogo = (entreprise) => {
    return (
      entreprise?.logo ||
      entreprise?.logoUrl ||
      entreprise?.image ||
      entreprise?.photo ||
      entreprise?.avatar ||
      '/media/app/bws.jpg'
    );
  };

  const getImageSrc = (src) => {
    if (!src) return '/media/app/bws.jpg';
    if (src.startsWith('http')) return src;
    return `http://localhost:3000${src}`;
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);

      const ent = await getEntrepriseById(id);
      const offres = await getOffresByEntrepriseId(id);
      const cls = await getClientsByEntrepriseId(id);

      setEntreprise(ent);
      setAbonnements(Array.isArray(offres) ? offres : []);
      setClients(Array.isArray(cls) ? cls : []);
    } catch (error) {
      console.error('Erreur chargement boutique entreprise :', error);
      setEntreprise(null);
      setAbonnements([]);
      setClients([]);
    } finally {
      setLoading(false);
    }
  };

  const activeOffers = useMemo(
    () => abonnements.filter((item) => item.actif).length,
    [abonnements]
  );

  const activeClients = useMemo(
    () =>
      clients.filter(
        (client) => client.statut === 'ACTIF' || client.statut === 'ACTIVE'
      ).length,
    [clients]
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600 font-medium">Chargement de la boutique...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Boutique entreprise
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Vue administrateur des offres et clients de l'entreprise
              </p>
            </div>
          </div>
        </div>

        {/* HEADER CARD */}
        <div className="mb-8 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center border-2 border-indigo-200">
                    <img
                      src={getImageSrc(getEntrepriseLogo(entreprise))}
                      alt={entreprise?.nom || 'Logo entreprise'}
                      className="w-16 h-16 object-contain rounded-lg"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1">
                    <Badge
                      variant={
                        entreprise?.statut === 'ACTIVE' || entreprise?.statut === 'ACTIF'
                          ? 'success'
                          : 'warning'
                      }
                      size="sm"
                      shape="circle"
                    >
                      <BadgeDot />
                    </Badge>
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {entreprise?.nom || 'Entreprise sans nom'}
                  </h2>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge
                      variant={
                        entreprise?.statut === 'ACTIVE' || entreprise?.statut === 'ACTIF'
                          ? 'success'
                          : 'warning'
                      }
                      appearance="light"
                      shape="circle"
                      size="lg"
                    >
                      <BadgeDot />
                      {entreprise?.statut || 'Non défini'}
                    </Badge>
                    <span className="text-sm text-gray-500">
                      ID: {id?.slice(0, 8)}...
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="px-4 py-2 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-500">Email propriétaire</p>
                  <p className="text-sm font-medium text-gray-900 flex items-center gap-1">
                    <Mail className="w-4 h-4 text-gray-400" />
                    {entreprise?.utilisateurs?.[0]?.email || 'Non défini'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Offres créées</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {abonnements.length}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <Activity className="w-4 h-4 text-green-500" />
                  <p className="text-xs text-gray-600">
                    {activeOffers} offre{activeOffers > 1 ? 's' : ''} active{activeOffers > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
                <PackageCheck className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
          </Card>

          <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Clients</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">
                  {clients.length}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <p className="text-xs text-gray-600">
                    {activeClients} client{activeClients > 1 ? 's' : ''} actif{activeClients > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </Card>

          <Card className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Date de création</p>
                <p className="text-lg font-semibold text-gray-900 mt-2">
                  {formatDate(entreprise?.dateCreation)}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <CalendarDays className="w-4 h-4 text-gray-400" />
                  <p className="text-xs text-gray-600">Membre depuis</p>
                </div>
              </div>
              <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
                <CalendarDays className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* OFFRES SECTION */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Abonnements créés</h2>
              <p className="text-sm text-gray-500 mt-1">
                Liste des offres commerciales proposées aux clients finaux
              </p>
            </div>
            <Badge variant="primary" appearance="light" shape="circle">
              {abonnements.length} offre{abonnements.length > 1 ? 's' : ''}
            </Badge>
          </div>

          {!abonnements.length ? (
            <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-12 text-center">
                <PackageCheck className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Aucun abonnement créé</p>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {abonnements.map((offre) => (
                <Card
                  key={offre.id}
                  className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors">
                          {offre.nom}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                          {offre.description || 'Aucune description'}
                        </p>
                      </div>
                      <Badge
                        variant={offre.actif ? 'success' : 'secondary'}
                        appearance="light"
                        shape="circle"
                      >
                        <BadgeDot />
                        {offre.actif ? 'Actif' : 'Inactif'}
                      </Badge>
                    </div>

                    <div className="mb-4">
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-bold text-gray-900">
                          {offre.prix}
                        </span>
                        <span className="text-sm text-gray-500">EUR</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500 mb-1">Cycle</p>
                        <p className="text-sm font-medium text-gray-900">
                          {formatInterval(offre.interval)}
                        </p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3">
                        <p className="text-xs text-gray-500 mb-1">Validité</p>
                        <p className="text-sm font-medium text-gray-900">
                          {offre.duree || '-'}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* CLIENTS SECTION */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Clients de l'entreprise</h2>
              <p className="text-sm text-gray-500 mt-1">
                Clients finaux inscrits sur la plateforme de cette entreprise
              </p>
            </div>
            <Badge variant="primary" appearance="light" shape="circle">
              {clients.length} client{clients.length > 1 ? 's' : ''}
            </Badge>
          </div>

          {!clients.length ? (
            <Card className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-12 text-center">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500">Aucun client inscrit</p>
              </div>
            </Card>
          ) : (
            <Card className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Client
                      </th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Statut
                      </th>
                      <th className="text-left px-6 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Date création
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {clients.map((client, index) => (
                      <tr key={client.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-indigo-200 rounded-full flex items-center justify-center">
                              <span className="text-sm font-semibold text-indigo-700">
                                {(client.nomComplet || client.email || 'C')
                                  .charAt(0)
                                  .toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <p className="font-medium text-gray-900">
                                {client.nomComplet || 'Nom non défini'}
                              </p>
                              <p className="text-xs text-gray-500">
                                ID: {client.id?.slice(0, 8)}...
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {client.email}
                        </td>
                        <td className="px-6 py-4">
                          <Badge
                            variant={
                              client.statut === 'ACTIF' || client.statut === 'ACTIVE'
                                ? 'success'
                                : 'secondary'
                            }
                            appearance="light"
                            shape="circle"
                          >
                            <BadgeDot />
                            {client.statut || 'Non défini'}
                          </Badge>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {formatDate(client.dateCreation)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default EntrepriseShop;