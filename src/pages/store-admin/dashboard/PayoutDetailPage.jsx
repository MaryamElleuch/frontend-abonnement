import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, Circle } from 'lucide-react';

export default function PayoutDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [payout, setPayout] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/payouts/${id}`)
      .then((res) => res.json())
      .then((data) => setPayout(data));
  }, [id]);

  if (!payout) return <p className="p-6">Chargement...</p>;

  async function confirmerVersement() {
    const res = await fetch(`http://localhost:3000/payouts/${id}/complete`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || 'Erreur lors de la confirmation');
      return;
    }

    setPayout({
      ...data,
      entreprise: payout.entreprise,
    });
  }

  const isCompleted = payout.statut === 'COMPLETED';

  return (
    <div className="space-y-6 p-6">
      <button
        onClick={() => navigate('/store-admin/payouts')}
        className="mb-4 flex items-center gap-2 rounded-lg border px-4 py-2 hover:bg-gray-50"
      >
        <ArrowLeft size={18} />
        Retour
      </button>

      <div className="text-sm text-violet-600">
        Payouts &gt; <span className="text-gray-700">Détail du payout</span>
      </div>

      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold">Détail du payout</h1>

        <span
          className={`rounded px-2 py-1 text-xs font-semibold ${
            isCompleted
              ? 'bg-green-100 text-green-700'
              : 'bg-orange-100 text-orange-600'
          }`}
        >
          {payout.statut}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-8 rounded-xl border bg-white p-6">
        <div className="space-y-3">
          <p>
            <b>Entreprise</b> : {payout.entreprise?.nom || '-'}
          </p>

          <p>
            <b>Période</b> : {payout.periodeDebut?.slice(0, 10)} →{' '}
            {payout.periodeFin?.slice(0, 10)}
          </p>

          <p className="font-bold text-green-600">
            <b>Montant</b> : {payout.montant} DT
          </p>

          <p>
            <b>Statut</b> : {payout.statut}
          </p>

          <p>
            <b>Créé le</b> :{' '}
            {new Date(payout.createdAt).toLocaleString('fr-FR')}
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="font-semibold">Informations bancaires</h2>

          <p>
            <b>Banque</b> : {payout.entreprise?.nomBanque || '-'}
          </p>

          <p>
            <b>Titulaire du compte</b> :{' '}
            {payout.entreprise?.titulaireCompte || '-'}
          </p>

          <p>
            <b>IBAN</b> : {payout.entreprise?.iban || '-'}
          </p>

          <p>
            <b>BIC</b> : {payout.entreprise?.bic || '-'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="rounded-xl border bg-white p-6">
          <h2 className="mb-5 font-semibold">Historique</h2>

          <div className="space-y-5">
            <div className="flex gap-3">
              <CheckCircle className="mt-1 text-orange-500" size={20} />

              <div>
                <p className="font-semibold">Payout créé</p>
                <p className="text-sm text-gray-500">
                  {new Date(payout.createdAt).toLocaleString('fr-FR')} par Admin
                </p>
              </div>
            </div>

            <div className="ml-2 h-6 border-l" />

            <div className="flex gap-3">
              {isCompleted ? (
                <CheckCircle className="mt-1 text-green-600" size={20} />
              ) : (
                <Clock className="mt-1 text-orange-500" size={20} />
              )}

              <div>
                <p className="font-semibold">En attente de versement</p>
                <p className="text-sm text-gray-500">
                  {isCompleted ? 'Traitement terminé' : 'En attente'}
                </p>
              </div>
            </div>

            <div className="ml-2 h-6 border-l" />

            <div className="flex gap-3">
              {isCompleted ? (
                <CheckCircle className="mt-1 text-green-600" size={20} />
              ) : (
                <Circle className="mt-1 text-gray-300" size={20} />
              )}

              <div>
                <p className="font-semibold">Versement effectué</p>
                <p className="text-sm text-gray-500">
                  {isCompleted && payout.datePayout
                    ? new Date(payout.datePayout).toLocaleString('fr-FR')
                    : '-'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-6">
          <h2 className="mb-4 font-semibold">Actions disponibles</h2>

          {!isCompleted ? (
            <button
              onClick={confirmerVersement}
              className="w-full rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
            >
              Confirmer le versement
            </button>
          ) : (
            <div className="rounded-lg bg-green-50 px-4 py-3 text-center font-semibold text-green-700">
              Versement confirmé
            </div>
          )}

          {!isCompleted && (
            <button className="mt-4 w-full rounded-lg border border-red-400 px-4 py-2 text-red-500 hover:bg-red-50">
              Annuler le payout
            </button>
          )}
        </div>
      </div>
    </div>
  );
}