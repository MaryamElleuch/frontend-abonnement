// import { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { Upgrade } from './Upgrade';
// import { LatestPayment } from './latest-payment';
// import { NextPayment } from './next-payment';
// import { BillingInvoicing } from './billing-invoicing';
// import { getEntrepriseById } from '@/services/entrepriseService';

// const API_URL = 'http://localhost:3000';

// const BillingEnterprisePage = () => {
//   const { id } = useParams();
//   const [entreprise, setEntreprise] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [openingContract, setOpeningContract] = useState(false);

//   useEffect(() => {
//     const fetchEntreprise = async () => {
//       try {
//         setLoading(true);
//         setError('');
//         const data = await getEntrepriseById(id);
//         console.log('Entreprise =', data);
//         setEntreprise(data);
//       } catch (err) {
//         console.error("Erreur lors du chargement de l'entreprise :", err);
//         setError("Impossible de charger les informations de l'entreprise");
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) {
//       fetchEntreprise();
//     }
//   }, [id]);

//   const handleViewContrat = async () => {
//     try {
//       setOpeningContract(true);

//       const contratId = entreprise?.contrat?.id;

//       if (!contratId) {
//         alert("Aucun contrat trouvé pour cette entreprise");
//         return;
//       }

//       const token =
//         localStorage.getItem('accessToken') ||
//         localStorage.getItem('token') ||
//         localStorage.getItem('jwt');

//       const response = await fetch(`${API_URL}/contrats/${contratId}/generate`, {
//         method: 'POST',
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       });

//       window.open(`${API_URL}/contrats/${contratId}/pdf?t=${Date.now()}`, '_blank');
//     } catch (err) {
//       console.error('Erreur ouverture contrat :', err);
//       alert("Impossible d'ouvrir le contrat");
//     } finally {
//       setOpeningContract(false);
//     }
//   };

//   if (loading) {
//     return <div className="p-6">Chargement en cours...</div>;
//   }

//   if (error) {
//     return <div className="p-6 text-red-500">{error}</div>;
//   }

//   if (!entreprise) {
//     return <div className="p-6">Entreprise introuvable</div>;
//   }

//   return (
//     <div className="space-y-6">
//       <Upgrade
//         entreprise={entreprise}
//         onViewContrat={handleViewContrat}
//         openingContract={openingContract}
//       />

//       <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
//         <LatestPayment entreprise={entreprise} />
//         <NextPayment entreprise={entreprise} />
//       </div>

//       <BillingInvoicing entreprise={entreprise} />
//     </div>
//   );
// };

// export { BillingEnterprisePage };
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Upgrade } from './Upgrade';
import { LatestPayment } from './latest-payment';
import { NextPayment } from './next-payment';
import { BillingInvoicing } from './billing-invoicing';
import { getEntrepriseById } from '@/services/entrepriseService';

const API_URL = 'http://localhost:3000';

const BillingEnterprisePage = () => {
  const { id } = useParams();
  const [entreprise, setEntreprise] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openingContract, setOpeningContract] = useState(false);

  useEffect(() => {
    const fetchEntreprise = async () => {
      try {
        setLoading(true);
        setError('');
        const data = await getEntrepriseById(id);
        console.log('Entreprise =', data);
        setEntreprise(data);
      } catch (err) {
        console.error("Erreur lors du chargement de l'entreprise :", err);
        setError("Impossible de charger les informations de l'entreprise");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEntreprise();
    }
  }, [id]);

  const handleViewContrat = async () => {
    try {
      setOpeningContract(true);

      const contratId = entreprise?.contrat?.id;

      if (!contratId) {
        alert("Aucun contrat trouvé pour cette entreprise");
        return;
      }

      const token =
        localStorage.getItem('accessToken') ||
        localStorage.getItem('token') ||
        localStorage.getItem('jwt');

      const response = await fetch(`${API_URL}/contrats/${contratId}/generate`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      window.open(`${API_URL}/contrats/${contratId}/pdf?t=${Date.now()}`, '_blank');
    } catch (err) {
      console.error('Erreur ouverture contrat :', err);
      alert("Impossible d'ouvrir le contrat");
    } finally {
      setOpeningContract(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
          <p className="mt-4 text-gray-600 font-medium">Chargement en cours...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full border-l-4 border-red-500">
          <div className="flex items-center space-x-3">
            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!entreprise) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full border-l-4 border-yellow-500">
          <div className="flex items-center space-x-3">
            <svg className="w-8 h-8 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-gray-700 font-medium">Entreprise introuvable</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* En-tête de la page */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Gestion de facturation
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Suivez et gérez les paiements et factures de votre entreprise
              </p>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <span>🏢</span>
                <span>{entreprise.nom || entreprise.name || 'Entreprise'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contenu principal */}
        <div className="space-y-6">
          <Upgrade
            entreprise={entreprise}
            onViewContrat={handleViewContrat}
            openingContract={openingContract}
          />

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <LatestPayment entreprise={entreprise} />
            <NextPayment entreprise={entreprise} />
          </div>

          <BillingInvoicing entreprise={entreprise} />
        </div>
      </div>
    </div>
  );
};

export { BillingEnterprisePage };