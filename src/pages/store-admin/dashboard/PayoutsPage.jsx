// import { useEffect, useMemo, useState } from 'react';

// export default function PayoutsPage() {
//   const getToday = () => new Date().toISOString().split('T')[0];

//   const getFirstDayOfMonth = () => {
//     const today = new Date();
//     return new Date(today.getFullYear(), today.getMonth(), 1)
//       .toISOString()
//       .split('T')[0];
//   };

//   const [periodeDebut, setPeriodeDebut] = useState(getFirstDayOfMonth());
//   const [periodeFin, setPeriodeFin] = useState(getToday());
//   const [rows, setRows] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [selectedRow, setSelectedRow] = useState(null);
//   const [showCreateModal, setShowCreateModal] = useState(false);
//   const [showHistoryModal, setShowHistoryModal] = useState(false);
// const [historyRow, setHistoryRow] = useState(null);
//   const [currentPage, setCurrentPage] = useState(1);
//   const rowsPerPage = 5;

//   const totalPages = Math.ceil(rows.length / rowsPerPage);

//   const paginatedRows = useMemo(() => {
//     const start = (currentPage - 1) * rowsPerPage;
//     return rows.slice(start, start + rowsPerPage);
//   }, [rows, currentPage]);

//   async function calculerRevenus(debut = periodeDebut, fin = periodeFin) {
//     if (!debut || !fin) return;

//     setLoading(true);

//     try {
//       const res = await fetch(
//         `http://localhost:3000/payouts/calculate?periodeDebut=${debut}&periodeFin=${fin}`,
//       );

//      const data = await res.json();

// // ✅ entreprises avec revenus en premier
// const sortedData = data.sort((a, b) => {
//   const aHasHistory = a.historiquePayouts?.length > 0 ? 1 : 0;
//   const bHasHistory = b.historiquePayouts?.length > 0 ? 1 : 0;

//   // ✅ historique payout en priorité
//   if (aHasHistory !== bHasHistory) {
//     return bHasHistory - aHasHistory;
//   }

//   // ✅ ensuite revenus les plus élevés
//   return b.montant - a.montant;
// });
// setRows(sortedData);
//       setCurrentPage(1);
//     } catch (e) {
//       console.error(e);
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     calculerRevenus(getFirstDayOfMonth(), getToday());
//   }, []);

//  async function creerPayout(entrepriseId) {
//   const res = await fetch('http://localhost:3000/payouts', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       entrepriseId,
//       periodeDebut,
//       periodeFin,
//     }),
//   });

//   const data = await res.json();

//   // ✅ afficher erreur backend
//   if (!res.ok) {
//     alert(data.message);
//     console.error(data);
//     return;
//   }

//   // ✅ redirection vers détail payout
//   window.location.href = `/store-admin/payouts/${data.id}`;
// }

//   async function completePayout(id) {
//     await fetch(`http://localhost:3000/payouts/${id}/complete`, {
//       method: 'PATCH',
//     });

//     await calculerRevenus();
//   }

//   return (
//     <div className="p-6 space-y-6">
//       <div>
//         <h1 className="text-2xl font-bold">Payouts entreprises</h1>
//         <p className="text-gray-500">Gérez les versements aux entreprises</p>
//       </div>

//       <div className="bg-white border rounded-xl p-4 flex gap-4 items-end">
//         <div>
//           <label className="block text-sm mb-1">Date début</label>
//           <input
//             type="date"
//             value={periodeDebut}
//             onChange={(e) => setPeriodeDebut(e.target.value)}
//             className="border rounded-lg px-3 py-2"
//           />
//         </div>

//         <div>
//           <label className="block text-sm mb-1">Date fin</label>
//           <input
//             type="date"
//             value={periodeFin}
//             onChange={(e) => setPeriodeFin(e.target.value)}
//             className="border rounded-lg px-3 py-2"
//           />
//         </div>

//         <button
//           onClick={() => calculerRevenus()}
//           className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
//         >
//           Calculer les revenus
//         </button>
//       </div>

//       <div className="bg-white border rounded-xl overflow-hidden">
//         <table className="w-full text-sm">
//           <thead className="bg-gray-50 border-b">
//             <tr>
//               <th className="p-4 text-left">Entreprise</th>
//               <th className="p-4 text-left">Revenus période</th>
//               <th className="p-4 text-left">IBAN</th>
//               <th className="p-4 text-left">Infos bancaires</th>
//               <th className="p-4 text-left">Statut payout</th>
//               <th className="p-4 text-left">Action</th>
//             </tr>
//           </thead>

//           <tbody>
//             {paginatedRows.map((row) => (
//               <tr key={row.entrepriseId} className="border-b">
//                 <td className="p-4 font-medium">{row.nom}</td>
//                 <td className="p-4">{row.montant} DT</td>
//                 <td className="p-4">{row.iban || '-'}</td>

//                 <td className="p-4">
//                   {row.infosBancairesCompletes ? (
//                     <span className="bg-green-100 text-green-700 px-2 py-1 rounded">
//                       Complètes
//                     </span>
//                   ) : (
//                     <span className="bg-red-100 text-red-700 px-2 py-1 rounded">
//                       Manquantes
//                     </span>
//                   )}
//                 </td>

//                 <td className="p-4">
//                   {row.payoutExistant ? (
//                     <span
//                       className={`px-2 py-1 rounded text-sm font-medium ${
//                         row.payoutExistant.statut === 'COMPLETED'
//                           ? 'bg-green-100 text-green-700'
//                           : row.payoutExistant.statut === 'FAILED'
//                           ? 'bg-red-100 text-red-700'
//                           : 'bg-orange-100 text-orange-700'
//                       }`}
//                     >
//                       {row.payoutExistant.statut}
//                     </span>
//                   ) : (
//                     <span className="text-slate-400">Aucun payout</span>
//                   )}
//                 </td>

//                 {/* <td className="p-4">
//                   {!row.payoutExistant ? (
//                     <button
//                       disabled={row.montant <= 0 || !row.infosBancairesCompletes}
//                       onClick={() => {
//                         setSelectedRow(row);
//                         setShowCreateModal(true);
//                       }}
//                       className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg disabled:bg-gray-300"
//                     >
//                       Créer payout
//                     </button>
//                   ) : row.payoutExistant.statut === 'PENDING' ? (
//                     <button
//                       onClick={() => completePayout(row.payoutExistant.id)}
//                       className="bg-green-600 text-white px-3 py-2 rounded-lg"
//                     >
//                       Marquer payé
//                     </button>
//                   ) : (
//                     <span className="text-green-600 font-semibold">Terminé</span>
//                   )}
//                 </td> */}
//                 <td className="p-4">
// <div className="flex items-center gap-2">
//         {!row.payoutExistant ? (
//       <button
//         disabled={row.montant <= 0 || !row.infosBancairesCompletes}
//         onClick={() => {
//           setSelectedRow(row);
//           setShowCreateModal(true);
//         }}
//         className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg disabled:bg-gray-300"
//       >
//         Créer payout
//       </button>
//     ) : row.payoutExistant.statut === 'PENDING' ? (
//       <button
//         onClick={() => completePayout(row.payoutExistant.id)}
//         className="bg-green-600 text-white px-3 py-2 rounded-lg"
//       >
//         Marquer payé
//       </button>
//     ) : (
//       <span className="text-green-600 font-semibold">Terminé</span>
//     )}

//     <button
//       onClick={() => {
//         setHistoryRow(row);
//         setShowHistoryModal(true);
//       }}
//       className="border px-3 py-2 rounded-lg hover:bg-gray-50"
//     >
//       Voir historique
//     </button>
//   </div>
// </td>
//               </tr>
//             ))}

//             {rows.length === 0 && (
//               <tr>
//                 <td colSpan="6" className="p-6 text-center text-gray-500">
//                   Aucun résultat pour cette période.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         {rows.length > 0 && (
//           <div className="flex items-center justify-between p-4 border-t">
//             <p className="text-sm text-gray-500">
//               Affichage de {(currentPage - 1) * rowsPerPage + 1} à{' '}
//               {Math.min(currentPage * rowsPerPage, rows.length)} sur {rows.length}
//             </p>

//             <div className="flex gap-2">
//               <button
//                 disabled={currentPage === 1}
//                 onClick={() => setCurrentPage((p) => p - 1)}
//                 className="border px-3 py-1 rounded disabled:opacity-40"
//               >
//                 Précédent
//               </button>

//               {Array.from({ length: totalPages }, (_, i) => (
//                 <button
//                   key={i}
//                   onClick={() => setCurrentPage(i + 1)}
//                   className={`border px-3 py-1 rounded ${
//                     currentPage === i + 1 ? 'bg-blue-500 text-white' : 'bg-white'
//                   }`}
//                 >
//                   {i + 1}
//                 </button>
//               ))}

//               <button
//                 disabled={currentPage === totalPages}
//                 onClick={() => setCurrentPage((p) => p + 1)}
//                 className="border px-3 py-1 rounded disabled:opacity-40"
//               >
//                 Suivant
//               </button>
//             </div>
//           </div>
//         )}
//       </div>

//       {showCreateModal && selectedRow && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//           <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl">
//             <div className="mb-5 flex items-center justify-between border-b pb-4">
//               <h2 className="text-xl font-bold">Créer un payout</h2>

//               <button
//                 onClick={() => setShowCreateModal(false)}
//                 className="text-gray-500 hover:text-gray-800"
//               >
//                 ✕
//               </button>
//             </div>

//             <div className="mb-6 grid grid-cols-3 gap-4 text-center text-sm">
//               <div>
//                 <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
//                   1
//                 </div>
//                 <p>Informations</p>
//               </div>

//               <div>
//                 <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">
//                   2
//                 </div>
//                 <p>Vérification</p>
//               </div>

//               <div>
//                 <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-gray-200">
//                   3
//                 </div>
//                 <p>Confirmation</p>
//               </div>
//             </div>

//             <div className="space-y-5">
//               <div>
//                 <label className="mb-1 block text-sm font-medium">Entreprise</label>
//                 <input
//                   value={selectedRow.nom}
//                   disabled
//                   className="w-full rounded-lg border bg-gray-50 px-3 py-2"
//                 />
//               </div>

//               <div>
//                 <label className="mb-1 block text-sm font-medium">
//                   Période sélectionnée
//                 </label>

//                 <div className="flex items-center gap-3">
//                   <input
//                     value={periodeDebut}
//                     disabled
//                     className="w-full rounded-lg border bg-gray-50 px-3 py-2"
//                   />

//                   <span>→</span>

//                   <input
//                     value={periodeFin}
//                     disabled
//                     className="w-full rounded-lg border bg-gray-50 px-3 py-2"
//                   />
//                 </div>
//               </div>

//               <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
//                 <p className="text-sm text-blue-700">
//                   Revenus générés sur cette période
//                 </p>
//                 <p className="text-2xl font-bold text-blue-900">
//                   {selectedRow.montant} DT
//                 </p>
//               </div>

//               <div>
//                 <h3 className="mb-3 font-semibold">Informations bancaires</h3>

//                 <div className="grid grid-cols-2 gap-y-3 text-sm">
//                   <span className="text-gray-500">Banque</span>
//                   <span>{selectedRow.nomBanque}</span>

//                   <span className="text-gray-500">Titulaire du compte</span>
//                   <span>{selectedRow.titulaireCompte}</span>

//                   <span className="text-gray-500">IBAN</span>
//                   <span>{selectedRow.iban}</span>

//                   <span className="text-gray-500">BIC</span>
//                   <span>{selectedRow.bic || '-'}</span>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-6 flex justify-end gap-3">
//               <button
//                 onClick={() => setShowCreateModal(false)}
//                 className="rounded-lg border px-4 py-2"
//               >
//                 Annuler
//               </button>

//               <button
//                 onClick={async () => {
//                   await creerPayout(selectedRow.entrepriseId);
//                   setShowCreateModal(false);
//                   setSelectedRow(null);
//                 }}
//                 className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
//               >
//                 Confirmer
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//       {showHistoryModal && historyRow && (
//   <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//     <div className="w-full max-w-3xl rounded-2xl bg-white p-6 shadow-xl">
//       <div className="mb-5 flex items-center justify-between border-b pb-4">
//         <h2 className="text-xl font-bold">
//           Historique des payouts - {historyRow.nom}
//         </h2>

//         <button
//           onClick={() => {
//             setShowHistoryModal(false);
//             setHistoryRow(null);
//           }}
//           className="text-gray-500 hover:text-gray-800"
//         >
//           ✕
//         </button>
//       </div>

//       {historyRow.historiquePayouts?.length > 0 ? (
//         <div className="space-y-3">
//           {historyRow.historiquePayouts.map((payout) => (
//             <div key={payout.id} className="rounded-xl border p-4">
//               <div className="flex items-center justify-between">
//                 <div>
//                   <p className="font-semibold">
//                     {payout.periodeDebut?.slice(0, 10)} →{' '}
//                     {payout.periodeFin?.slice(0, 10)}
//                   </p>

//                   <p className="text-sm text-gray-500">
//                     Créé le{' '}
//                     {new Date(payout.createdAt).toLocaleString('fr-FR')}
//                   </p>
//                 </div>

//                 <div className="text-right">
//                   <p className="font-bold">{payout.montant} DT</p>

//                   <span
//                     className={`inline-block rounded px-2 py-1 text-xs font-semibold ${
//                       payout.statut === 'COMPLETED'
//                         ? 'bg-green-100 text-green-700'
//                         : payout.statut === 'FAILED'
//                         ? 'bg-red-100 text-red-700'
//                         : 'bg-orange-100 text-orange-700'
//                     }`}
//                   >
//                     {payout.statut}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       ) : (
//         <p className="text-gray-500">
//           Aucun historique de payout pour cette entreprise.
//         </p>
//       )}

//       <div className="mt-6 flex justify-end">
//         <button
//           onClick={() => {
//             setShowHistoryModal(false);
//             setHistoryRow(null);
//           }}
//           className="rounded-lg border px-4 py-2"
//         >
//           Fermer
//         </button>
//       </div>
//     </div>
//   </div>
// )}

//       {loading && <p>Chargement...</p>}
//     </div>
//   );
// }
import { useEffect, useMemo, useState } from 'react';

export default function PayoutsPage() {
  const getCurrentMonthValue = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  };

  const [rows, setRows] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonthValue());
  const [periodeDebut, setPeriodeDebut] = useState('');
  const [periodeFin, setPeriodeFin] = useState('');
  const [moisLabel, setMoisLabel] = useState('');
  const [loading, setLoading] = useState(false);
  const [bulkLoading, setBulkLoading] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [historyRow, setHistoryRow] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  const totalPages = Math.ceil(rows.length / rowsPerPage);

  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return rows.slice(start, start + rowsPerPage);
  }, [rows, currentPage]);

  // Génère les 12 derniers mois pour le sélecteur
  const monthOptions = () => {
    const options = [];
    const now = new Date();
    for (let i = 0; i < 12; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleString('fr-FR', { month: 'long', year: 'numeric' });
      options.push({ value, label });
    }
    return options;
  };

  async function chargerMois(monthValue) {
    setLoading(true);
    try {
      const [year, month] = monthValue.split('-').map(Number);
      const now = new Date();
      const isCurrentMonth =
        year === now.getFullYear() && month === now.getMonth() + 1;

      // debut = 1er du mois sélectionné
      const debut = new Date(year, month - 1, 1);
      // fin = aujourd'hui si mois courant, sinon dernier jour du mois
      const fin = isCurrentMonth
        ? now
        : new Date(year, month, 0, 23, 59, 59, 999);

      const debutStr = debut.toISOString().split('T')[0];
      const finStr = fin.toISOString().split('T')[0];

      const res = await fetch(
        `http://localhost:3000/payouts/calculate?periodeDebut=${debutStr}&periodeFin=${finStr}`,
      );
      const data = await res.json();

      setPeriodeDebut(debutStr);
      setPeriodeFin(finStr);
      setMoisLabel(
        debut.toLocaleString('fr-FR', { month: 'long', year: 'numeric' }),
      );

      const sorted = (Array.isArray(data) ? data : []).sort((a, b) => {
        const aH = a.historiquePayouts?.length > 0 ? 1 : 0;
        const bH = b.historiquePayouts?.length > 0 ? 1 : 0;
        if (aH !== bH) return bH - aH;
        return b.montant - a.montant;
      });

      setRows(sorted);
      setCurrentPage(1);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    chargerMois(selectedMonth);
  }, []);

  function handleMonthChange(e) {
    setSelectedMonth(e.target.value);
    chargerMois(e.target.value);
  }

  async function creerPayout(entrepriseId) {
    const res = await fetch('http://localhost:3000/payouts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ entrepriseId, periodeDebut, periodeFin }),
    });
    const data = await res.json();
    if (!res.ok) {
      alert(data.message);
      return;
    }
    window.location.href = `/store-admin/payouts/${data.id}`;
  }

  async function lancerTousLesPayouts() {
    if (
      !confirm(
        `Lancer tous les payouts pour ${moisLabel || 'ce mois'} ?\nSeules les entreprises avec IBAN et revenus > 0 seront traitées.`,
      )
    )
      return;

    setBulkLoading(true);
    try {
      const res = await fetch('http://localhost:3000/payouts/bulk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ periodeDebut, periodeFin }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.message);
        return;
      }
      alert(`✅ ${data.created} payout(s) créé(s) — ${data.skipped} ignoré(s)`);
      await chargerMois(selectedMonth);
    } catch (e) {
      console.error(e);
    } finally {
      setBulkLoading(false);
    }
  }

  async function completePayout(id) {
    await fetch(`http://localhost:3000/payouts/${id}/complete`, {
      method: 'PATCH',
    });
    await chargerMois(selectedMonth);
  }

  const totalRevenus = rows.reduce((acc, r) => acc + (r.montant ?? 0), 0);
  const nbEligibles = rows.filter(
    (r) => r.montant > 0 && r.infosBancairesCompletes && !r.payoutExistant,
  ).length;
  const nbPayes = rows.filter(
    (r) => r.payoutExistant?.statut === 'COMPLETED',
  ).length;

  return (
    <div className="min-h-screen bg-slate-50/70 p-6 space-y-5">

      {/* HEADER */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">
            Payouts entreprises
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Gérez les versements mensuels aux entreprises
          </p>
        </div>

        <button
          onClick={lancerTousLesPayouts}
          disabled={bulkLoading || nbEligibles === 0}
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-gray-200 disabled:text-gray-400 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
        >
          {bulkLoading
            ? 'Traitement...'
            : `⚡ Lancer tous les payouts (${nbEligibles})`}
        </button>
      </div>

      {/* SÉLECTEUR DE MOIS */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4 flex-wrap">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-gray-600">📅 Mois :</span>
          <select
            value={selectedMonth}
            onChange={handleMonthChange}
            className="border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-orange-400 capitalize"
          >
            {monthOptions().map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {periodeDebut && periodeFin && (
          <span className="text-xs text-gray-400">
            {periodeDebut} → {periodeFin}
          </span>
        )}

        <button
          onClick={() => chargerMois(selectedMonth)}
          className="ml-auto text-orange-500 hover:underline text-sm"
        >
          ↻ Actualiser
        </button>
      </div>

      {/* KPI CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            Revenus totaux
          </p>
          <p className="text-3xl font-semibold text-gray-900 mt-1">
            {totalRevenus.toLocaleString('fr-FR')}
            <span className="text-sm text-gray-400 ml-1">EUR</span>
          </p>
          <p className="text-xs text-gray-400 mt-1 capitalize">{moisLabel}</p>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            Entreprises à payer
          </p>
          <p className="text-3xl font-semibold text-orange-500 mt-1">
            {nbEligibles}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Avec revenus + IBAN valide
          </p>
        </div>

        <div className="bg-white border border-gray-100 rounded-2xl p-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400">
            Payouts complétés
          </p>
          <p className="text-3xl font-semibold text-emerald-600 mt-1">
            {nbPayes}
          </p>
          <p className="text-xs text-gray-400 mt-1">Sur {rows.length} entreprises</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="p-4 text-left font-medium text-gray-500">Entreprise</th>
              <th className="p-4 text-left font-medium text-gray-500">Revenus</th>
              <th className="p-4 text-left font-medium text-gray-500">IBAN</th>
              <th className="p-4 text-left font-medium text-gray-500">Infos bancaires</th>
              <th className="p-4 text-left font-medium text-gray-500">Statut payout</th>
              <th className="p-4 text-left font-medium text-gray-500">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-400">
                  <div className="flex justify-center items-center gap-2">
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-orange-400 border-t-transparent" />
                    Chargement...
                  </div>
                </td>
              </tr>
            ) : paginatedRows.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-400">
                  Aucune entreprise trouvée.
                </td>
              </tr>
            ) : (
              paginatedRows.map((row) => (
                <tr
                  key={row.entrepriseId}
                  className="border-b border-gray-50 hover:bg-slate-50/60 transition-colors"
                >
                  <td className="p-4 font-medium text-gray-900">{row.nom}</td>

                  <td className="p-4">
                    <span
                      className={`font-semibold ${
                        row.montant > 0 ? 'text-gray-900' : 'text-gray-400'
                      }`}
                    >
                      {row.montant.toLocaleString('fr-FR')} EUR
                    </span>
                  </td>

                  <td className="p-4 text-gray-500 font-mono text-xs">
                    {row.iban || '-'}
                  </td>

                  <td className="p-4">
                    {row.infosBancairesCompletes ? (
                      <span className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full font-medium">
                        Complètes
                      </span>
                    ) : (
                      <span className="bg-red-50 text-red-600 text-xs px-2.5 py-1 rounded-full font-medium">
                        Manquantes
                      </span>
                    )}
                  </td>

                  <td className="p-4">
                    {row.payoutExistant ? (
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                          row.payoutExistant.statut === 'COMPLETED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : row.payoutExistant.statut === 'FAILED'
                            ? 'bg-red-50 text-red-600'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {row.payoutExistant.statut}
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs">Aucun payout</span>
                    )}
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      {!row.payoutExistant ? (
                        <button
                          disabled={
                            row.montant <= 0 || !row.infosBancairesCompletes
                          }
                          onClick={() => {
                            setSelectedRow(row);
                            setShowCreateModal(true);
                          }}
                          className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-200 disabled:text-gray-400 text-white text-xs px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Créer payout
                        </button>
                      ) : row.payoutExistant.statut === 'PENDING' ? (
                        <button
                          onClick={() => completePayout(row.payoutExistant.id)}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white text-xs px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Marquer payé
                        </button>
                      ) : (
                        <span className="text-emerald-600 text-xs font-semibold">
                          Terminé ✓
                        </span>
                      )}

                      <button
                        onClick={() => {
                          setHistoryRow(row);
                          setShowHistoryModal(true);
                        }}
                        className="border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs px-3 py-1.5 rounded-lg transition-colors"
                      >
                        Historique
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        {rows.length > rowsPerPage && (
          <div className="flex items-center justify-between p-4 border-t border-gray-100">
            <p className="text-sm text-gray-400">
              {(currentPage - 1) * rowsPerPage + 1}–
              {Math.min(currentPage * rowsPerPage, rows.length)} sur {rows.length}
            </p>

            <div className="flex gap-1.5">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="border border-gray-200 px-3 py-1 rounded-lg text-sm disabled:opacity-40"
              >
                ←
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`border px-3 py-1 rounded-lg text-sm transition-colors ${
                    currentPage === i + 1
                      ? 'bg-orange-500 border-orange-500 text-white'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="border border-gray-200 px-3 py-1 rounded-lg text-sm disabled:opacity-40"
              >
                →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MODAL CRÉER PAYOUT */}
      {showCreateModal && selectedRow && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl border border-gray-100">
            <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
              <h2 className="text-base font-semibold text-gray-900">
                Créer un payout
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-gray-400 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-y-3">
                <span className="text-gray-400">Entreprise</span>
                <span className="font-medium">{selectedRow.nom}</span>

                <span className="text-gray-400">Période</span>
                <span className="capitalize font-medium text-orange-600">
                  {moisLabel}
                </span>

                <span className="text-gray-400">Banque</span>
                <span>{selectedRow.nomBanque || '-'}</span>

                <span className="text-gray-400">Titulaire</span>
                <span>{selectedRow.titulaireCompte || '-'}</span>

                <span className="text-gray-400">IBAN</span>
                <span className="font-mono text-xs">{selectedRow.iban || '-'}</span>

                <span className="text-gray-400">BIC</span>
                <span>{selectedRow.bic || '-'}</span>
              </div>

              <div className="rounded-xl bg-orange-50 border border-orange-100 p-4">
                <p className="text-xs text-orange-600 font-medium uppercase tracking-wider mb-1">
                  Montant à verser
                </p>
                <p className="text-2xl font-semibold text-orange-700">
                  {selectedRow.montant.toLocaleString('fr-FR')} EUR
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="border border-gray-200 px-4 py-2 rounded-xl text-sm hover:bg-gray-50"
              >
                Annuler
              </button>
              <button
                onClick={async () => {
                  await creerPayout(selectedRow.entrepriseId);
                  setShowCreateModal(false);
                  setSelectedRow(null);
                }}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
              >
                Confirmer le payout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL HISTORIQUE */}
  {/* MODAL HISTORIQUE */}
{showHistoryModal && historyRow && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
    <div className="w-full max-w-3xl rounded-2xl bg-white p-6 shadow-xl border border-gray-100">

      {/* Header */}
      <div className="mb-5 flex items-center justify-between border-b border-gray-100 pb-4">
        <div>
          <h2 className="text-base font-semibold text-gray-900">
            Historique des payouts
          </h2>
          <p className="text-sm text-gray-400 mt-0.5">{historyRow.nom}</p>
        </div>
        <button
          onClick={() => { setShowHistoryModal(false); setHistoryRow(null); }}
          className="text-gray-400 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      {historyRow.historiquePayouts?.length > 0 ? (
        <div className="overflow-hidden rounded-xl border border-gray-100">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="p-3 text-left font-medium text-gray-500">Mois</th>
                <th className="p-3 text-left font-medium text-gray-500">Période</th>
                <th className="p-3 text-left font-medium text-gray-500">Montant</th>
                <th className="p-3 text-left font-medium text-gray-500">Statut</th>
                <th className="p-3 text-left font-medium text-gray-500">Date payout</th>
              </tr>
            </thead>
            <tbody>
              {historyRow.historiquePayouts.map((payout, index) => {
                const debut = new Date(payout.periodeDebut);
                const fin = new Date(payout.periodeFin);
                const mois = debut.toLocaleString('fr-FR', {
                  month: 'long',
                  year: 'numeric',
                });
                return (
                  <tr
                    key={payout.id}
                    className={`border-b border-gray-50 ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'
                    }`}
                  >
                    <td className="p-3">
                      <span className="font-medium text-gray-900 capitalize">
                        {mois}
                      </span>
                    </td>

                    <td className="p-3 text-gray-500 text-xs font-mono">
                      {debut.toLocaleDateString('fr-FR')} →{' '}
                      {fin.toLocaleDateString('fr-FR')}
                    </td>

                    <td className="p-3">
                      <span className="font-semibold text-gray-900">
                        {payout.montant.toLocaleString('fr-FR')} EUR
                      </span>
                    </td>

                    <td className="p-3">
                      {payout.statut === 'COMPLETED' ? (
                        <span className="bg-emerald-50 text-emerald-700 text-xs px-2.5 py-1 rounded-full font-medium">
                          ✓ Effectué avec succès
                        </span>
                      ) : payout.statut === 'FAILED' ? (
                        <span className="bg-red-50 text-red-600 text-xs px-2.5 py-1 rounded-full font-medium">
                          ✕ Échoué
                        </span>
                      ) : (
                        <span className="bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-full font-medium">
                          ⏳ En attente
                        </span>
                      )}
                    </td>

                    <td className="p-3 text-gray-400 text-xs">
                      {payout.datePayout
                        ? new Date(payout.datePayout).toLocaleDateString('fr-FR')
                        : '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-gray-400">
          <p className="text-sm">Aucun historique de payout pour cette entreprise.</p>
        </div>
      )}

      <div className="mt-5 flex justify-end">
        <button
          onClick={() => { setShowHistoryModal(false); setHistoryRow(null); }}
          className="border border-gray-200 px-4 py-2 rounded-xl text-sm hover:bg-gray-50"
        >
          Fermer
        </button>
      </div>
    </div>
  </div>
)}
    </div>
  );
}