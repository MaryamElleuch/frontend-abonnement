import { useEffect, useState } from 'react';
import { FileText, PenLine, CheckCircle, Download, Calendar } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import SignaturePadModal from "../../basic/components/SignaturePadModal";

import {
  getClientById,
  signClientContrat,
  getClientContratPdfUrl,
  generateClientContratPdf,
} from '@/services/clientService';

const ClientContractSection = () => {
  const [contractData, setContractData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [signing, setSigning] = useState(false);
  const [signatureOpen, setSignatureOpen] = useState(false);
  const [error, setError] = useState(null);

  // L'ID du contrat est directement dans contractData.id
  const contratId = contractData?.id;

  const fetchContractData = async () => {
    try {
      setLoading(true);
      setError(null);

      const clientId = localStorage.getItem('clientId');
      console.log("Client ID:", clientId);
      
      if (!clientId) {
        setError("Aucun identifiant client trouvé");
        return;
      }

      // getClientById retourne directement le contrat
      const data = await getClientById(clientId);
      console.log("Données du contrat reçues:", data);
      console.log("ID du contrat:", data?.id);
      
      if (!data) {
        setError("Aucun contrat trouvé");
        return;
      }
      
      setContractData(data);
      
    } catch (err) {
      console.error("Erreur:", err);
      setError(`Impossible de charger votre contrat: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContractData();
  }, []);

  const handleSign = async (signatureData) => {
    if (!contratId) {
      alert("❌ Impossible de signer : aucun contrat trouvé");
      return;
    }

    setSigning(true);
    try {
      console.log("Signature du contrat:", contratId);
      await signClientContrat(contratId, signatureData);
      alert("✅ Contrat signé avec succès !");
      setSignatureOpen(false);
      await fetchContractData();
    } catch (err) {
      console.error("Erreur signature:", err);
      alert(`❌ Erreur lors de la signature: ${err.response?.data?.message || err.message}`);
    } finally {
      setSigning(false);
    }
  };

  const openPdf = async () => {
    if (!contratId) {
      alert("❌ Aucun contrat disponible");
      return;
    }

    try {
      // URL directe du PDF avec l'ID du contrat
      const pdfUrl = `http://localhost:3000/contrats-client/${contratId}/pdf`;
      console.log("Ouverture du PDF:", pdfUrl);
      window.open(pdfUrl, '_blank');
    } catch (err) {
      console.error("Erreur:", err);
      alert(`Erreur: ${err.message}`);
    }
  };

  const regeneratePdf = async () => {
    if (!contratId) return;
    
    try {
      console.log("Régénération du PDF...");
      await generateClientContratPdf(contratId);
      alert("✅ PDF régénéré avec succès !");
      openPdf();
    } catch (err) {
      console.error("Erreur:", err);
      alert(`❌ Erreur: ${err.response?.data?.message || err.message}`);
    }
  };

  const isSigned = contractData?.statut === 'SIGNED';
  const dateAchat = contractData?.achatClient?.dateAchat;
  const dateDebut = dateAchat ? new Date(dateAchat).toLocaleDateString('fr-FR') : 'Non définie';
  const montant = contractData?.achatClient?.montant || 0;
  const offreNom = contractData?.achatClient?.abonnement?.nom || 
                   contractData?.achatClient?.abonnementEntreprise?.nom || 
                   'Offre Standard';

  if (loading) {
    return (
      <Card className="rounded-2xl shadow-sm border">
        <CardContent className="p-8">
          <div className="text-center text-lg">Chargement du contrat...</div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="rounded-2xl shadow-sm border">
        <CardContent className="p-6">
          <Alert variant="destructive">
            <AlertDescription className="space-y-3">
              <p>{error}</p>
              <Button variant="outline" size="sm" onClick={fetchContractData}>
                Réessayer
              </Button>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  if (!contractData) {
    return (
      <Card className="rounded-2xl shadow-sm border">
        <CardContent className="p-6">
          <Alert>
            <AlertDescription>
              Aucun contrat trouvé pour ce client.
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl shadow-sm border">
      <CardHeader>
        <CardTitle className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            Mon Contrat Client Final
            {isSigned && (
              <Badge className="bg-green-100 text-green-700 flex items-center gap-1.5">
                <CheckCircle className="size-4" /> Signé
              </Badge>
            )}
            {!isSigned && contratId && (
              <Badge variant="outline" className="text-amber-600">
                En attente de signature
              </Badge>
            )}
          </div>
          {contratId && (
            <div className="text-sm text-muted-foreground font-normal">
              Réf: {contratId.slice(0, 8)}...
            </div>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Entreprise</p>
              <p className="font-semibold text-lg">{contractData?.entreprise?.nom || '—'}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Client</p>
              <p className="font-medium">{contractData?.client?.nomComplet || '—'}</p>
              <p className="text-sm text-muted-foreground">{contractData?.client?.email}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Offre souscrite</p>
              <p className="font-semibold">{offreNom}</p>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Prix</p>
                <p className="font-semibold text-lg">
                  {montant / 100} EUR
                </p>
              </div>

              {dateAchat && (
                <div>
                  <p className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1">
                    <Calendar className="size-3" /> Début
                  </p>
                  <p className="font-medium">{dateDebut}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4 border-t">
          <Button 
            onClick={openPdf} 
            variant="outline" 
            className="gap-2" 
            disabled={!contratId}
          >
            <FileText className="size-4" />
            Voir le contrat PDF
          </Button>

          {!isSigned && contratId && (
            <Button
              onClick={() => setSignatureOpen(true)}
              className="gap-2 bg-blue-600 hover:bg-blue-700 text-white"
              disabled={signing}
            >
              <PenLine className="size-4" />
              {signing ? 'Signature en cours...' : 'Signer le contrat maintenant'}
            </Button>
          )}

          {isSigned && (
            <Button onClick={regeneratePdf} variant="default" className="gap-2">
              <Download className="size-4" />
              Télécharger le contrat signé
            </Button>
          )}
        </div>

        {isSigned && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5 flex gap-4 items-start">
            <CheckCircle className="size-6 text-green-600 mt-0.5" />
            <div>
              <p className="font-semibold text-green-800">Contrat pleinement signé</p>
              <p className="text-sm text-green-700 mt-1">
                Signature de l'entreprise et du client final présentes.<br />
                Ce document est juridiquement valable.
              </p>
            </div>
          </div>
        )}

        {!isSigned && contratId && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex gap-4 items-start">
            <div>
              <p className="font-semibold text-amber-800">En attente de votre signature</p>
              <p className="text-sm text-amber-700 mt-1">
                Veuillez signer le contrat pour finaliser votre souscription.
              </p>
            </div>
          </div>
        )}
      </CardContent>

      <SignaturePadModal
        open={signatureOpen}
        onClose={() => setSignatureOpen(false)}
        onSave={handleSign}
        loading={signing}
        title="Signature du contrat client final"
      />
    </Card>
  );
};

export default ClientContractSection;