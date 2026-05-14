// src/pages/account/notifications/components/ChannelsAdmin.jsx
import { useEffect, useState } from 'react';
import { Mail, Phone, Building } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { getEntrepriseById } from '@/services/entrepriseService';
import { getEntrepriseId } from '@/auth/lib/helpers';

const ChannelsAdmin = () => {
  const [entreprise, setEntreprise] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const entrepriseId = getEntrepriseId();
      console.log('ChannelsAdmin - entrepriseId:', entrepriseId);
      
      if (!entrepriseId) {
        console.warn('No entrepriseId found');
        setLoading(false);
        return;
      }

      try {
        const data = await getEntrepriseById(entrepriseId);
        console.log('ChannelsAdmin - data fetched:', data);
        setEntreprise(data);
      } catch (error) {
        console.error('Erreur chargement entreprise:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <Card className="rounded-2xl shadow-sm border">
        <CardHeader>
          <CardTitle>Informations Entreprise (Admin)</CardTitle>
        </CardHeader>
        <div className="p-6">
          <p>Chargement...</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl shadow-sm border">
      <CardHeader>
        <CardTitle>Informations Entreprise (Admin)</CardTitle>
      </CardHeader>

      <div className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Building size={18} />
          <span>{entreprise?.nom || '---'}</span>
        </div>

        <div className="flex items-center gap-3">
          <Mail size={18} />
          <span>{entreprise?.email || '---'}</span>
        </div>

        <div className="flex items-center gap-3">
          <Phone size={18} />
          <span>{entreprise?.telephone || '---'}</span>
        </div>
      </div>
    </Card>
  );
};

export { ChannelsAdmin }; // ← Vérifiez que c'est bien exportés