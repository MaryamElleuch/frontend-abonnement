// src/pages/account/notifications/components/ChannelsEntreprise.jsx
import { useEffect, useState } from 'react';
import { Building, Mail, Pencil, Phone, Save, Upload, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getMyEntreprise, updateMyEntreprise } from '@/services/entrepriseService';

const API_URL = 'http://localhost:3000';

const initialForm = {
  nom: '',
  email: '',
  telephone: '',
  logo: '',

  iban: '',
  nomBanque: '',
  titulaireCompte: '',
  bic: '',
};

const ChannelsEntreprise = () => {
  const [entreprise, setEntreprise] = useState(null);
  const [logoFile, setLogoFile] = useState(null);
  const [form, setForm] = useState(initialForm);

  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getLogoSrc = (logo) => {
    if (!logo) return '';

    if (
      logo.startsWith('blob:') ||
      logo.startsWith('data:image') ||
      logo.startsWith('http')
    ) {
      return logo;
    }

    if (logo.startsWith('/uploads')) {
      return `${API_URL}${logo}`;
    }

    return '';
  };

  const resetForm = (data) => {
    setForm({
      nom: data?.nom || '',
      email: data?.email || '',
      telephone: data?.telephone || '',
      logo: data?.logo || '',
       iban: data?.iban || '',
  nomBanque: data?.nomBanque || '',
  titulaireCompte: data?.titulaireCompte || '',
  bic: data?.bic || '',
    });
  };

  useEffect(() => {
    const fetchEntreprise = async () => {
      try {
        const data = await getMyEntreprise();

        if (!data) {
          setError('Aucune donnée entreprise trouvée');
          return;
        }

        setEntreprise(data);
        resetForm(data);
      } catch (error) {
        console.error('Erreur chargement entreprise:', error);
        setError(error.response?.data?.message || 'Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };

    fetchEntreprise();
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLogoFile(file);
    handleChange('logo', URL.createObjectURL(file));
  };

  const handleCancel = () => {
    setEditing(false);
    setLogoFile(null);
    resetForm(entreprise);
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      const formData = new FormData();
      formData.append('nom', form.nom);
      formData.append('email', form.email);
      formData.append('telephone', form.telephone);
      formData.append('iban', form.iban);
formData.append('nomBanque', form.nomBanque);
formData.append('titulaireCompte', form.titulaireCompte);
formData.append('bic', form.bic);
      if (logoFile) {
        formData.append('logo', logoFile);
      }

      if (entreprise?.couleurPrincipale) {
        formData.append('couleurPrincipale', entreprise.couleurPrincipale);
      }

      const updated = await updateMyEntreprise(formData);

      setEntreprise(updated);
      resetForm(updated);
      setLogoFile(null);
      setEditing(false);

      localStorage.setItem('entrepriseLogo', updated?.logo || '');
      localStorage.setItem('entrepriseNom', updated?.nom || form.nom);
      window.dispatchEvent(new Event('entreprise-updated'));

      alert('Informations mises à jour avec succès.');
    } catch (error) {
      console.error('Erreur sauvegarde:', error);
      alert("Impossible de mettre à jour les informations.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <StateCard
        title="Mon Entreprise"
        message="Chargement des informations..."
      />
    );
  }

  if (error) {
    return (
      <StateCard
        title="Mon Entreprise"
        message={`Erreur : ${error}`}
        danger
      />
    );
  }

  const logoSrc = getLogoSrc(form.logo);

  return (
    <Card className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between gap-4 border-b bg-slate-50/70 px-6 py-5">
        <div>
          <CardTitle className="text-xl font-semibold text-slate-900">
            Mon Entreprise
          </CardTitle>
          <p className="mt-1 text-sm text-slate-500">
            Gérez les informations de votre entreprise
          </p>
        </div>

        {!editing ? (
          <Button
            variant="outline"
            onClick={() => setEditing(true)}
            className="rounded-xl"
          >
            <Pencil className="mr-2 h-4 w-4" />
            Modifier
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleCancel} className="rounded-xl">
              <X className="mr-2 h-4 w-4" />
              Annuler
            </Button>

            <Button onClick={handleSave} disabled={saving} className="rounded-xl">
              <Save className="mr-2 h-4 w-4" />
              {saving ? 'Enregistrement...' : 'Enregistrer'}
            </Button>
          </div>
        )}
      </CardHeader>

      <div className="space-y-7 px-6 py-6">
        <div className="space-y-3">
          <Label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Logo de l'entreprise
          </Label>

          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border bg-slate-50 shadow-sm">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt="Logo entreprise"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-xs text-slate-400">Logo</span>
              )}
            </div>

            {editing && (
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed px-4 py-3 text-sm text-slate-600 transition hover:bg-slate-50">
                <Upload className="h-4 w-4" />
                Changer le logo
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoChange}
                  className="hidden"
                />
              </label>
            )}
          </div>
        </div>

        <InfoField
          label="Nom de l'entreprise"
          icon={Building}
          value={form.nom}
          disabled={!editing}
          placeholder="Nom de l'entreprise"
          onChange={(value) => handleChange('nom', value)}
        />

        <InfoField
          label="Email"
          icon={Mail}
          value={form.email}
          disabled={!editing}
          placeholder="Email"
          type="email"
          onChange={(value) => handleChange('email', value)}
        />

        <InfoField
          label="Téléphone"
          icon={Phone}
          value={form.telephone}
          disabled={!editing}
          placeholder="Téléphone"
          type="tel"
          onChange={(value) => handleChange('telephone', value)}
        />
        <div className="border-t pt-6">
  <h3 className="mb-5 text-lg font-semibold text-slate-900">
    Informations bancaires
  </h3>

  <div className="space-y-5">

    <InfoField
      label="Nom de la banque"
      icon={Building}
      value={form.nomBanque}
      disabled={!editing}
      onChange={(value) => handleChange('nomBanque', value)}
    />

    <InfoField
      label="Titulaire du compte"
      icon={Building}
      value={form.titulaireCompte}
      disabled={!editing}
      onChange={(value) => handleChange('titulaireCompte', value)}
    />

    <InfoField
      label="IBAN"
      icon={Building}
      value={form.iban}
      disabled={!editing}
      onChange={(value) => handleChange('iban', value)}
    />

    <InfoField
      label="BIC"
      icon={Building}
      value={form.bic}
      disabled={!editing}
      onChange={(value) => handleChange('bic', value)}
    />

  </div>
</div>
        {!editing && (
          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
            Cliquez sur <span className="font-medium">Modifier</span> pour mettre
            à jour les informations de votre entreprise.
          </div>
        )}
      </div>
    </Card>
  );
};

const InfoField = ({
  label,
  icon: Icon,
  value,
  disabled,
  placeholder,
  type = 'text',
  onChange,
}) => (
  <div className="space-y-2">
    <Label className="text-xs font-semibold uppercase tracking-wide text-slate-500">
      {label}
    </Label>

    <div className="flex h-12 items-center gap-3 rounded-xl border bg-slate-50/70 px-4 transition focus-within:border-slate-400 focus-within:bg-white">
      <Icon className="h-5 w-5 shrink-0 text-slate-400" />

      <Input
        type={type}
        value={value}
        disabled={disabled}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="border-none bg-transparent px-0 shadow-none focus-visible:ring-0 disabled:cursor-default disabled:opacity-100"
      />
    </div>
  </div>
);

const StateCard = ({ title, message, danger = false }) => (
  <Card className="rounded-3xl border border-slate-200 shadow-sm">
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>

    <div className="p-6">
      <p className={`text-center ${danger ? 'text-red-500' : 'text-slate-500'}`}>
        {message}
      </p>
    </div>
  </Card>
);

export { ChannelsEntreprise };