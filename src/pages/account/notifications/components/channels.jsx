// components/Channels.js
import { useEffect, useState } from 'react';
import { Mail, Phone, Pencil, Save, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

import {
  getMyClientInfo,
  updateMyClientInfo,
} from '@/services/entrepriseService';

const Channels = () => {
  const [client, setClient] = useState(null);

  const [form, setForm] = useState({
    nomComplet: '',
    email: '',
    telephone: '',
  });

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadClient = async () => {
    try {
      const data = await getMyClientInfo();

      const normalizedClient = {
        nomComplet: data?.nomComplet || '',
        email: data?.email || '',
        telephone: data?.tel || data?.telephone || '',
      };

      setClient(normalizedClient);
      setForm(normalizedClient);
    } catch (err) {
      console.error('Erreur chargement client', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClient();
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      const updated = await updateMyClientInfo({
        nomComplet: form.nomComplet,
        email: form.email,
        telephone: form.telephone,
      });

      const updatedClient = {
        nomComplet: updated?.nomComplet || '',
        email: updated?.email || '',
        telephone: updated?.tel || updated?.telephone || '',
      };

      setClient(updatedClient);
      setForm(updatedClient);
      setEditing(false);

      alert('Informations mises à jour avec succès.');
    } catch (err) {
      console.error('Erreur sauvegarde client', err);
      alert("Impossible d'enregistrer les modifications.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setEditing(false);

    setForm({
      nomComplet: client?.nomComplet || '',
      email: client?.email || '',
      telephone: client?.telephone || '',
    });
  };

  if (loading) {
    return (
      <Card className="rounded-2xl border shadow-sm">
        <CardHeader>
          <CardTitle>Informations du client</CardTitle>
        </CardHeader>

        <div className="p-6">
          <p className="text-sm text-muted-foreground">Chargement...</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="rounded-2xl border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <div>
          <CardTitle className="text-xl font-semibold">
            Informations du client
          </CardTitle>

          <p className="mt-1 text-sm text-muted-foreground">
            Consultez et modifiez vos informations personnelles
          </p>
        </div>

        {!editing ? (
          <Button variant="outline" onClick={() => setEditing(true)}>
            <Pencil className="mr-2 h-4 w-4" />
            Modifier
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancel}>
              <X className="mr-2 h-4 w-4" />
              Annuler
            </Button>

            <Button onClick={handleSave} disabled={saving}>
              <Save className="mr-2 h-4 w-4" />
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </Button>
          </div>
        )}
      </CardHeader>

      <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-2">
        <div className="space-y-2 md:col-span-2">
          <Label className="text-xs uppercase text-muted-foreground">
            Nom complet
          </Label>

          <Input
            value={form.nomComplet}
            disabled={!editing}
            className="h-11"
            onChange={(e) => handleChange('nomComplet', e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label className="text-xs uppercase text-muted-foreground">
            Email
          </Label>

          <div className="flex h-11 items-center gap-3 rounded-lg border bg-muted/30 px-3">
            <Mail size={16} className="shrink-0 text-muted-foreground" />

            <Input
              value={form.email}
              disabled={!editing}
              className="border-none bg-transparent px-0 shadow-none focus-visible:ring-0"
              onChange={(e) => handleChange('email', e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-xs uppercase text-muted-foreground">
            Téléphone
          </Label>

          <div className="flex h-11 items-center gap-3 rounded-lg border bg-muted/30 px-3">
            <Phone size={16} className="shrink-0 text-muted-foreground" />

            <Input
              value={form.telephone}
              disabled={!editing}
              className="border-none bg-transparent px-0 shadow-none focus-visible:ring-0"
              onChange={(e) => handleChange('telephone', e.target.value)}
            />
          </div>
        </div>
      </div>

      {!editing && (
        <div className="px-6 pb-6">
          <div className="rounded-lg bg-muted/40 p-3 text-xs text-muted-foreground">
            Cliquez sur "Modifier" pour mettre à jour vos informations personnelles.
          </div>
        </div>
      )}
    </Card>
  );
};

export { Channels };