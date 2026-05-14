import { Fragment, useEffect, useState } from 'react';
import { Pencil, Archive, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import {
  getAbonnementsEntreprise,
  archiveAbonnementEntreprise,
  createAbonnementEntreprise,
  updateAbonnementEntreprise,
} from '@/services/abonnementEntrepriseService';

const initialForm = {
  id: null,
  nom: '',
  description: '',
  prix: '',
  duree: '',
  interval: 'MONTH',
  actif: true,
};

function AbonnementsEntreprise() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showModal, setShowModal] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [formData, setFormData] = useState(initialForm);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getAbonnementsEntreprise();
      setPlans(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Erreur lors du chargement des abonnements entreprise :', err);
      setError("Impossible de charger les abonnements de l'entreprise.");
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setIsEditMode(false);
    setFormData(initialForm);
    setFormError('');
    setShowModal(true);
  };

  const openEditModal = (plan) => {
    setIsEditMode(true);
    setFormError('');
    setFormData({
      id: plan.id || null,
      nom: plan.nom || '',
      description: plan.description || '',
      prix: plan.prix ?? '',
      duree: plan.duree ?? '',
      interval: plan.interval || 'MONTH',
      actif: plan.actif ?? true,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;
    setShowModal(false);
    setFormError('');
    setFormData(initialForm);
    setIsEditMode(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const validateForm = () => {
    if (!formData.nom.trim()) return 'Le nom est obligatoire.';
    if (formData.prix === '' || Number(formData.prix) < 0) {
      return 'Le prix doit être supérieur ou égal à 0.';
    }
    if (formData.duree === '' || Number(formData.duree) < 1) {
      return 'La durée doit être supérieure ou égale à 1.';
    }
    if (!['DAY', 'MONTH', 'YEAR'].includes(formData.interval)) {
      return "L'intervalle est invalide.";
    }
    return '';
  };

  const buildPayload = () => ({
    nom: formData.nom.trim(),
    description: formData.description.trim(),
    prix: Number(formData.prix),
    duree: Number(formData.duree),
    interval: formData.interval,
    actif: !!formData.actif,
  });

 const handleSubmit = async (e) => {
  e.preventDefault();

  const validationError = validateForm();
  if (validationError) {
    setFormError(validationError);
    return;
  }

  try {
    setSaving(true);
    setFormError('');

    const payload = buildPayload();

    if (isEditMode) {
      await updateAbonnementEntreprise(formData.id, payload);
    } else {
      await createAbonnementEntreprise(payload);
    }

    await fetchPlans();
    closeModal();
  } catch (err) {
    console.error(
      isEditMode
        ? 'Erreur lors de la modification :'
        : "Erreur lors de l'ajout :",
      err
    );

    const status = err?.response?.status;
    const backendMessage = err?.response?.data?.message || '';

    if (status === 403 && backendMessage.includes('abonnement')) {
      setFormError(
        "Votre entreprise n'a pas encore payé son abonnement plateforme. Vous devez payer avant de créer une offre."
      );
    } else if (status === 403) {
      setFormError(
        "Accès refusé. Votre compte n'est pas autorisé à effectuer cette action."
      );
    } else {
      setFormError(
        isEditMode
          ? "Impossible de modifier l'offre."
          : "Impossible d'ajouter l'offre."
      );
    }
  } finally {
    setSaving(false);
  }
};

  // const handleDelete = async (id) => {
  //   const confirmed = window.confirm(
  //     'Voulez-vous vraiment supprimer cette offre ?'
  //   );
  //   if (!confirmed) return;

  //   try {
  //     await deleteAbonnementEntreprise(id);
  //     setPlans((prev) => prev.filter((plan) => plan.id !== id));
  //   } catch (err) {
  //     console.error('Erreur lors de la suppression :', err);
  //     alert('La suppression a échoué.');
  //   }
  // };
  const handleArchive = async (id) => {
  const confirmed = window.confirm(
    'Voulez-vous vraiment archiver cette offre ?'
  );
  if (!confirmed) return;

  try {
    await archiveAbonnementEntreprise(id);

    setPlans((prev) =>
      prev.map((plan) =>
        plan.id === id ? { ...plan, actif: false } : plan
      )
    );
  } catch (err) {
    console.error("Erreur lors de l'archivage :", err);
    alert("L'archivage a échoué.");
  }
};
  const formatInterval = (interval) => {
    switch (interval) {
      case 'DAY':
        return 'jour';
      case 'MONTH':
        return 'mois';
      case 'YEAR':
        return 'an';
      default:
        return '-';
    }
  };

  const formatCycleLabel = (interval) => {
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

  const formatDuration = (plan) => {
    const unit = formatInterval(plan.interval);
    if (unit === 'mois') return `${plan.duree} mois`;
    return `${plan.duree} ${unit}${plan.duree > 1 ? 's' : ''}`;
  };

  const getIntervalBadge = (interval) => {
    switch (interval) {
      case 'DAY':
        return (
          <Badge variant="warning" appearance="light">
            Journalier
          </Badge>
        );
      case 'MONTH':
        return (
          <Badge variant="primary" appearance="light">
            Mensuel
          </Badge>
        );
      case 'YEAR':
        return (
          <Badge variant="success" appearance="light">
            Annuel
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" appearance="light">
            Standard
          </Badge>
        );
    }
  };

  const getStatusBadge = (actif) => {
    return actif ? (
      <Badge variant="success" appearance="light">
        Actif
      </Badge>
    ) : (
      <Badge variant="destructive" appearance="light">
        Inactif
      </Badge>
    );
  };

  const comparisonRows = [
    {
      label: 'Description',
      render: (plan) => plan.description || 'Aucune description',
    },
    {
      label: 'Prix',
      render: (plan) => `${plan.prix} EUR / ${formatInterval(plan.interval)}`,
    },
    {
      label: 'Cycle de facturation',
      render: (plan) => formatCycleLabel(plan.interval),
    },
    {
      label: 'Validité',
      render: (plan) => formatDuration(plan),
    },
    {
      label: 'Statut',
      render: (plan) => getStatusBadge(plan.actif),
    },
    {
      label: 'Nom de l’offre',
      render: (plan) => plan.nom,
    },
  ];

  if (loading) {
    return (
      <div className="rounded-2xl border border-border bg-card px-6 py-8 text-sm text-muted-foreground">
        Chargement des abonnements entreprise...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 px-6 py-8 text-sm text-red-600">
        {error}
      </div>
    );
  }

  return (
    <Fragment>
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-[30px] font-semibold leading-tight text-mono">
            Abonnements entreprise
          </h2>
          <p className="mt-2 text-sm text-secondary-foreground">
            Gérez les abonnements destinés à vos clients
          </p>
        </div>

        <Button onClick={openCreateModal}>
          <Plus size={16} />
          Ajouter
        </Button>
      </div>

      {!plans.length ? (
        <div className="rounded-2xl border border-border bg-card px-6 py-8 text-sm text-muted-foreground">
          Aucun abonnement entreprise disponible.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table className="min-w-[1180px] table-fixed border-separate border-spacing-0">
            <TableBody>
              <TableRow className="[&:has(td)]:hover:bg-transparent">
                <TableCell className="w-[270px] border-y border-l bg-muted/20 p-6 ltr:rounded-tl-2xl rtl:rounded-tr-2xl" />

                {plans.map((plan, index) => (
                  <TableCell
                    key={plan.id}
                    className={`border-t border-b border-l bg-card p-7 align-top ${
                      index === plans.length - 1
                        ? 'border-r ltr:rounded-tr-2xl rtl:rounded-tl-2xl'
                        : ''
                    }`}
                  >
                    <div className="mb-6 flex items-start justify-between gap-3">
                      <div className="flex gap-2">
                        {getIntervalBadge(plan.interval)}
                        {getStatusBadge(plan.actif)}
                      </div>

                      <div className="flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditModal(plan)}
                          title="Modifier"
                        >
                          <Pencil size={16} />
                        </Button>

                        {/* <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(plan.id)}
                          title="Supprimer"
                          className="text-500 hover:text-red-600"
                        >
                          <Trash2 size={16} />
                        </Button> */}
                        <Button
  type="button"
  variant="ghost"
  size="icon"
  onClick={() => handleArchive(plan.id)}
  title="Archiver"
  className="text-muted-foreground hover:text-orange-600"
  disabled={!plan.actif}
>
  <Archive size={16} />
</Button>
                      </div>
                    </div>

                    <h3 className="mb-4 text-[22px] font-semibold text-mono">
                      {plan.nom}
                    </h3>

                    <p className="mb-6 min-h-[64px] text-[15px] leading-7 text-foreground">
                      {plan.description || 'Aucune description'}
                    </p>

                    <div className="mb-6 flex items-end gap-2">
                      <span className="text-[28px] font-semibold leading-none text-mono">
                        {plan.prix}
                      </span>
                      <span className="pb-1 text-sm text-secondary-foreground">
                        EUR par {formatInterval(plan.interval)}
                      </span>
                    </div>
                  </TableCell>
                ))}
              </TableRow>

              {comparisonRows.map((row, rowIndex) => (
                <TableRow
                  key={rowIndex}
                  className="[&:has(td)]:hover:bg-transparent"
                >
                  <TableCell
                    className={`border-b border-l bg-muted/20 p-5 text-[15px] font-semibold text-mono ${
                      rowIndex === comparisonRows.length - 1
                        ? 'ltr:rounded-bl-2xl rtl:rounded-br-2xl'
                        : ''
                    }`}
                  >
                    {row.label}
                  </TableCell>

                  {plans.map((plan, index) => (
                    <TableCell
                      key={`${plan.id}-${rowIndex}`}
                      className={`border-b border-l bg-background p-5 text-[15px] text-foreground ${
                        index === plans.length - 1 ? 'border-r' : ''
                      } ${
                        rowIndex === comparisonRows.length - 1 &&
                        index === plans.length - 1
                          ? 'ltr:rounded-br-2xl rtl:rounded-bl-2xl'
                          : ''
                      }`}
                    >
                      {row.render(plan)}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
          <div className="w-full max-w-2xl rounded-3xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b px-7 py-5">
              <h3 className="text-xl font-semibold">
                {isEditMode
                  ? 'Modifier un abonnement entreprise'
                  : 'Ajouter un abonnement entreprise'}
              </h3>

              <button
                type="button"
                onClick={closeModal}
                className="text-sm text-gray-500 hover:text-black"
              >
                Fermer
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-7">
              {formError && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Nom</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    className="h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: Pack Premium Client"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Intervalle</label>
                  <select
                    name="interval"
                    value={formData.interval}
                    onChange={handleChange}
                    className="h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="DAY">Journalier</option>
                    <option value="MONTH">Mensuel</option>
                    <option value="YEAR">Annuel</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Description de l’abonnement"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Prix</label>
                  <input
                    type="number"
                    name="prix"
                    value={formData.prix}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: 29.99"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Validité</label>
                  <input
                    type="number"
                    name="duree"
                    value={formData.duree}
                    onChange={handleChange}
                    min="1"
                    className="h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Ex: 1"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-xl border px-4 py-3">
                <input
                  type="checkbox"
                  name="actif"
                  checked={formData.actif}
                  onChange={handleChange}
                />
                <label className="text-sm font-medium">
                  Abonnement actif
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeModal}
                  disabled={saving}
                >
                  Annuler
                </Button>

                <Button type="submit" disabled={saving}>
                  {saving
                    ? 'Enregistrement...'
                    : isEditMode
                    ? 'Enregistrer les modifications'
                    : 'Créer l’offre'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Fragment>
  );
}

export default AbonnementsEntreprise;