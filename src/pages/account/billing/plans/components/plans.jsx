import { Fragment, useEffect, useState } from 'react';
import { Pencil, Plus, Sparkles, X , Archive } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from '@/components/ui/table';
import {
  getAbonnements,
  archiveAbonnement,
  createAbonnement,
  updateAbonnement,
} from '@/services/abonnementService';

const initialForm = {
  id: null,
  nom: '',
  description: '',
  prix: '',
  duree: '',
  interval: 'MONTH',
};

const Plans = () => {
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
      const data = await getAbonnements();
      setPlans(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Erreur lors du chargement des abonnements :', err);
      setError('Impossible de charger les abonnements.');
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
      id: plan.id,
      nom: plan.nom || '',
      description: plan.description || '',
      prix: plan.prix ?? '',
      duree: plan.duree ?? '',
      interval: plan.interval || 'MONTH',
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
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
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
        await updateAbonnement(formData.id, payload);
      } else {
        await createAbonnement(payload);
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
      setFormError(
        isEditMode
          ? "Impossible de modifier l'offre."
          : "Impossible d'ajouter l'offre."
      );
    } finally {
      setSaving(false);
    }
  };

 const handleArchive = async (id) => {
  const confirmed = window.confirm(
    'Voulez-vous vraiment archiver cette offre ?'
  );
  if (!confirmed) return;

  try {
    await archiveAbonnement(id);
    setPlans((prev) => prev.filter((plan) => plan.id !== id));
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
          <Badge variant="warning" appearance="light" className="rounded-full px-3 py-1">
            Journalier
          </Badge>
        );
      case 'MONTH':
        return (
          <Badge variant="primary" appearance="light" className="rounded-full px-3 py-1">
            Mensuel
          </Badge>
        );
      case 'YEAR':
        return (
          <Badge variant="success" appearance="light" className="rounded-full px-3 py-1">
            Annuel
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" appearance="light" className="rounded-full px-3 py-1">
            Standard
          </Badge>
        );
    }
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
      label: "Nom de l'offre",
      render: (plan) => plan.nom,
    },
  ];

  if (loading) {
    return (
      <div className="rounded-3xl border border-border/60 bg-card px-6 py-10 text-sm text-muted-foreground shadow-sm">
        Chargement des offres...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-10 text-sm text-red-600 shadow-sm">
        {error}
      </div>
    );
  }

  return (
    <Fragment>
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            <h2 className="text-3xl font-semibold tracking-tight text-mono">
              Plans
            </h2>
          </div>
          <p className="max-w-2xl text-sm leading-6 text-secondary-foreground">
            Gérez les offres et les abonnements de la plateforme.
          </p>
        </div>

        <Button
          onClick={openCreateModal}
          className="h-11 rounded-xl px-5 shadow-sm"
        >
          <Plus size={16} />
          Ajouter une offre
        </Button>
      </div>

      {!plans.length ? (
        <div className="rounded-3xl border border-border/60 bg-card px-6 py-10 text-sm text-muted-foreground shadow-sm">
          Aucune offre disponible.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-border/60 bg-card shadow-sm">
          <Table className="min-w-[1180px] table-fixed border-separate border-spacing-0">
            <TableBody>
              <TableRow className="[&:has(td)]:hover:bg-transparent">
                <TableCell className="w-[270px] border-b border-r bg-muted/20 p-6 align-top ltr:rounded-tl-3xl rtl:rounded-tr-3xl">
                  <div className="space-y-2">
                    <div className="text-sm font-semibold text-mono">
                      Comparatif des offres
                    </div>
                    <div className="text-sm leading-6 text-secondary-foreground">
                      Comparez les prix, les cycles et la durée de chaque abonnement.
                    </div>
                  </div>
                </TableCell>

                {plans.map((plan, index) => (
                  <TableCell
                    key={plan.id}
                    className={`border-b border-r bg-card p-7 align-top ${
                      index === plans.length - 1
                        ? 'ltr:rounded-tr-3xl rtl:rounded-tl-3xl'
                        : ''
                    }`}
                  >
                    <div className="flex h-full flex-col">
                      <div className="mb-6 flex items-start justify-between gap-3">
                        <div>
                          {index === 0 ? (
                            <Badge
                              variant="success"
                              appearance="light"
                              className="rounded-full px-3 py-1"
                            >
                              Offre active
                            </Badge>
                          ) : (
                            getIntervalBadge(plan.interval)
                          )}
                        </div>

                        <div className="flex items-center gap-1">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => openEditModal(plan)}
                            title="Modifier"
                            className="rounded-full hover:bg-muted"
                          >
                            <Pencil size={16} />
                          </Button>

                       <Button
  type="button"
  variant="ghost"
  size="icon"
  onClick={() => handleArchive(plan.id)}
  title="Archiver"
  className="rounded-full text-muted-foreground hover:bg-red-50 hover:text-orange-600"
>
  <Archive size={16} />
</Button>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <h3 className="text-[20px] font-semibold leading-snug text-mono">
                          {plan.nom}
                        </h3>

                        <p className="min-h-[72px] text-[15px] leading-7 text-foreground">
                          {plan.description || 'Aucune description'}
                        </p>

                        <div className="flex items-end gap-2 pt-2">
                          <span className="text-[36px] font-semibold leading-none text-mono">
                            {plan.prix}
                          </span>
                          <span className="pb-1 text-sm text-secondary-foreground">
                            EUR / {formatInterval(plan.interval)}
                          </span>
                        </div>
                      </div>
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
                    className={`border-r border-b bg-muted/20 p-5 text-[15px] font-semibold text-mono ${
                      rowIndex === comparisonRows.length - 1
                        ? 'ltr:rounded-bl-3xl rtl:rounded-br-3xl'
                        : ''
                    }`}
                  >
                    {row.label}
                  </TableCell>

                  {plans.map((plan, index) => (
                    <TableCell
                      key={`${plan.id}-${rowIndex}`}
                      className={`border-r border-b bg-background p-5 text-[15px] leading-7 text-foreground ${
                        rowIndex === comparisonRows.length - 1 &&
                        index === plans.length - 1
                          ? 'ltr:rounded-br-3xl rtl:rounded-bl-3xl'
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 py-6 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-3xl border border-border/60 bg-background shadow-2xl">
            <div className="flex items-center justify-between border-b border-border/60 px-7 py-5">
              <div className="space-y-1">
                <h3 className="text-xl font-semibold text-mono">
                  {isEditMode ? 'Modifier une offre' : 'Ajouter une offre'}
                </h3>
                <p className="text-sm text-secondary-foreground">
                  Renseignez les informations de l’offre.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-7">
              {formError && (
                <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-mono">Nom</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    className="h-12 rounded-xl border border-border bg-background px-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Ex : Abonnement Premium"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-mono">Intervalle</label>
                  <select
                    name="interval"
                    value={formData.interval}
                    onChange={handleChange}
                    className="h-12 rounded-xl border border-border bg-background px-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="DAY">Journalier</option>
                    <option value="MONTH">Mensuel</option>
                    <option value="YEAR">Annuel</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-mono">Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  className="rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                  placeholder="Description de l’offre"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-mono">Prix</label>
                  <input
                    type="number"
                    name="prix"
                    value={formData.prix}
                    onChange={handleChange}
                    min="0"
                    step="0.01"
                    className="h-12 rounded-xl border border-border bg-background px-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Ex : 29.99"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-mono">Validité</label>
                  <input
                    type="number"
                    name="duree"
                    value={formData.duree}
                    onChange={handleChange}
                    min="1"
                    className="h-12 rounded-xl border border-border bg-background px-4 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                    placeholder="Ex : 1"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeModal}
                  disabled={saving}
                  className="rounded-xl"
                >
                  Annuler
                </Button>

                <Button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl px-5"
                >
                  {saving
                    ? 'Enregistrement...'
                    : isEditMode
                    ? 'Enregistrer'
                    : 'Créer l’offre'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Fragment>
  );
};

export { Plans };