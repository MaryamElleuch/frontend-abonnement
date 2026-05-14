import { useEffect, useState } from 'react';
import {
  getEntrepriseInvoices,
  getEntrepriseWithContrat,
  getMyEntreprise,
  generateContratPdf,
  getContratPdfUrl,
} from '@/services/entrepriseService';
import { useAuth } from '@/auth/providers/AuthProvider';
import { Details, Invoicing,  Plan } from './components';

const API_URL = 'http://localhost:3000';
const CONTRAT_API_URL = `${API_URL}/contrats`;

const getAuthHeaders = () => {
  const token =
    localStorage.getItem('accessToken') ||
    localStorage.getItem('token') ||
    localStorage.getItem('jwt');

  return token ? { Authorization: `Bearer ${token}` } : {};
};

export function AccountBasicContent() {
  const { role } = useAuth();
  console.log('AccountBasicContent - role:', role);
  const [entreprise, setEntreprise] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openingContract, setOpeningContract] = useState(false);
  const [contractError, setContractError] = useState('');
  const [creatingContrat, setCreatingContrat] = useState(false);

  useEffect(() => {
    if (!role) {
      console.log('fetchBillingData - attente du rôle avant de charger les données');
      return;
    }
    fetchBillingData();
  }, [role]);

  // Fonction pour créer un contrat pour l'entreprise
  const createContratForEntreprise = async (entrepriseId) => {
    try {
      setCreatingContrat(true);
      console.log('📝 Création d\'un contrat pour l\'entreprise:', entrepriseId);
      
      // Appeler l'API pour créer un contrat
      const response = await fetch(`${CONTRAT_API_URL}/entreprise/${entrepriseId}`, {
        method: 'POST',
        headers: getAuthHeaders(),
      });
      
      if (!response.ok) {
        throw new Error('Erreur création contrat');
      }
      
      const contrat = await response.json();
      console.log('✅ Contrat créé:', contrat);
      return contrat.id;
    } catch (error) {
      console.error('❌ Erreur création contrat:', error);
      return null;
    } finally {
      setCreatingContrat(false);
    }
  };

const fetchBillingData = async () => {
  if (!role) {
    console.log('fetchBillingData - rôle non disponible, attente...');
    return;
  }

  try {
    setLoading(true);

    let entrepriseData = null;
    let entrepriseId = null;

    console.log('fetchBillingData - role check:', role, 'is PROPRIÉTAIRE?', role === 'PROPRIÉTAIRE');
    console.log('fetchBillingData - role includes PROPRI?', role && role.includes('PROPRI'));

    if (role && role.includes('PROPRI')) {
      // Pour PROPRIÉTAIRE, récupérer son entreprise
      console.log('🔍 Récupération de mon entreprise (PROPRIÉTAIRE)...');
      entrepriseData = await getMyEntreprise();
      entrepriseId = entrepriseData.id;
      console.log('✅ Mon entreprise récupérée:', entrepriseData);
    } else {
      // Pour ADMIN, récupérer l'entreprise par ID depuis localStorage
      entrepriseId =
        localStorage.getItem('entrepriseId') ||
        localStorage.getItem('currentEntrepriseId');

      console.log('🔍 entrepriseId from localStorage:', entrepriseId);

      if (!entrepriseId) {
        console.log('❌ Aucun entrepriseId trouvé');
        setEntreprise(null);
        return;
      }

      // 🔥 GET ENTREPRISE WITH CONTRAT
      console.log('🔍 Récupération de l\'entreprise avec contrat...');
      entrepriseData = await getEntrepriseWithContrat(entrepriseId);
      console.log('✅ Entreprise avec contrat:', entrepriseData);
    }

    if (!entrepriseData) {
      console.log("❌ Aucune entreprise trouvée");
      setEntreprise(null);
      return;
    }

    // factures
    console.log('🔍 Récupération des factures pour entrepriseId:', entrepriseId);
    let invoicesData = [];

    if (role && role.includes('PROPRI')) {
      try {
        invoicesData = await getEntrepriseInvoices(entrepriseId);
        console.log('✅ Factures récupérées via getEntrepriseInvoices (PROPRIÉTAIRE):', invoicesData);
      } catch (err) {
        console.error('❌ Erreur getEntrepriseInvoices pour PROPRIÉTAIRE:', err.response?.data || err.message);
        invoicesData = [];
      }
    } else {
      try {
        invoicesData = await getEntrepriseInvoices(entrepriseId);
        console.log('✅ Factures récupérées:', invoicesData);
      } catch (err) {
        console.error('❌ Erreur getEntrepriseInvoices:', err.response?.data || err.message);
        invoicesData = [];
      }
    }

    setInvoices(Array.isArray(invoicesData) ? invoicesData : []);

    if (!entrepriseData.contrat) {
      console.log("⚠️ Entreprise trouvée mais pas de contrat");
      // Essayer de créer un contrat
      const contratId = await createContratForEntreprise(entrepriseId);
      if (contratId) {
        entrepriseData.contrat = { id: contratId };
        entrepriseData.contratId = contratId;
      }
    }

    console.log('✅ Entreprise finale:', entrepriseData);
    setEntreprise(entrepriseData);

  } catch (error) {
    console.error('❌ Erreur dans fetchBillingData:', error);
    setEntreprise(null);
  } finally {
    setLoading(false);
  }
};
  const handleViewContrat = async (contratIdParam) => {
    try {
      setOpeningContract(true);
      setContractError('');

      let finalContratId = contratIdParam || entreprise?.contrat?.id || entreprise?.contratId;

      if (!finalContratId) {
        const entrepriseId = localStorage.getItem('entrepriseId');
        const storedId = localStorage.getItem(`contrat_${entrepriseId}`);
        if (storedId) {
          finalContratId = storedId;
        }
      }

      if (!finalContratId) {
        setContractError("Contrat introuvable. Aucun contrat n'est associé à cette entreprise.");
        return;
      }

      console.log('📄 Génération du contrat pour ID:', finalContratId);
      
      await generateContratPdf(finalContratId);
      console.log('✅ PDF généré avec succès');

      const pdfUrl = getContratPdfUrl(finalContratId);
      console.log('URL du PDF:', pdfUrl);
      window.open(pdfUrl, '_blank');
      
    } catch (err) {
      console.error('Erreur détaillée:', err);
      setContractError(`Impossible d'ouvrir le contrat: ${err.response?.data?.message || err.message}`);
    } finally {
      setOpeningContract(false);
    }
  };

  const hasPaidInvoice = invoices.some((invoice) => invoice?.status === 'paid');

  if (loading || creatingContrat) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          {creatingContrat ? 'Création du contrat en cours...' : 'Chargement...'}
        </p>
      </div>
    );
  }

  if (!loading && !entreprise) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">Aucune entreprise trouvée. Veuillez vous reconnecter.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="col-span-2">
        <div className="flex flex-col gap-5 lg:gap-7.5">
          <Plan
            entreprise={entreprise}
            invoices={invoices}
            loading={loading}
            onViewContrat={handleViewContrat}
            openingContract={openingContract}
            canViewContrat={hasPaidInvoice}
          />

          {/* <PaymentMethods entreprise={entreprise} loading={loading} /> */}
          <Details entreprise={entreprise} loading={loading} />
          
          <Invoicing entreprise={entreprise} invoices={invoices} loading={loading} />

          {contractError && ( 
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {contractError}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}