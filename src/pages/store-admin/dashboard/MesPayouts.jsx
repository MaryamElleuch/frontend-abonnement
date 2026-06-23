// import { useEffect, useState } from 'react';

// export default function MesPayoutsPage() {
//   const [payouts, setPayouts] = useState([]);
//   const [entreprise, setEntreprise] = useState(null);
//   const [isEditingBank, setIsEditingBank] = useState(false);

//   const [bankForm, setBankForm] = useState({
//     nomBanque: '',
//     iban: '',
//     titulaireCompte: '',
//     bic: '',
//   });

//   const [currentPage, setCurrentPage] = useState(1);

//   const payoutsPerPage = 4;
//   const indexOfLast = currentPage * payoutsPerPage;
//   const indexOfFirst = indexOfLast - payoutsPerPage;
//   const currentPayouts = payouts.slice(indexOfFirst, indexOfLast);
//   const totalPages = Math.max(1, Math.ceil(payouts.length / payoutsPerPage));

//   const getToken = () =>
//     localStorage.getItem('token') ||
//     localStorage.getItem('accessToken') ||
//     localStorage.getItem('authToken');

//   const loadEntreprise = () => {
//     fetch('http://localhost:3000/entreprises/me', {
//       headers: {
//         Authorization: `Bearer ${getToken()}`,
//       },
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         setEntreprise(data);

//         setBankForm({
//           nomBanque: data.nomBanque || '',
//           iban: data.iban || '',
//           titulaireCompte: data.titulaireCompte || '',
//           bic: data.bic || '',
//         });
//       })
//       .catch((err) => console.error(err));
//   };

//   const loadPayouts = () => {
//     fetch('http://localhost:3000/payouts/me', {
//       headers: {
//         Authorization: `Bearer ${getToken()}`,
//       },
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (Array.isArray(data)) {
//           setPayouts(data);
//         } else {
//           console.error(data);
//           setPayouts([]);
//         }
//       })
//       .catch((err) => {
//         console.error(err);
//         setPayouts([]);
//       });
//   };

//   useEffect(() => {
//     loadEntreprise();
//     loadPayouts();
//   }, []);

//   async function saveBankInfo() {
//     const formData = new FormData();

//     formData.append('nomBanque', bankForm.nomBanque);
//     formData.append('iban', bankForm.iban);
//     formData.append('titulaireCompte', bankForm.titulaireCompte);
//     formData.append('bic', bankForm.bic);

//     const res = await fetch('http://localhost:3000/entreprises/me', {
//       method: 'PATCH',
//       headers: {
//         Authorization: `Bearer ${getToken()}`,
//       },
//       body: formData,
//     });

//     const data = await res.json();

//     if (!res.ok) {
//       alert(data.message || 'Erreur lors de la modification');
//       return;
//     }

//     alert('Informations bancaires mises à jour');
//     setIsEditingBank(false);
//     loadEntreprise();
//     loadPayouts();
//   }

//   return (
//     <div className="space-y-6 p-6">
//       <div>
//         <h1 className="text-3xl font-bold">Mes payouts</h1>
//         <p className="text-gray-500">Historique des versements reçus</p>
//       </div>

//       <div className="overflow-hidden rounded-2xl border bg-white">
//         <table className="w-full">
//           <thead className="border-b bg-gray-50">
//             <tr className="text-left">
//               <th className="p-4">Période</th>
//               <th className="p-4">Montant</th>
//               <th className="p-4">Statut</th>
//               <th className="p-4">Date payout</th>
//             </tr>
//           </thead>

//           <tbody>
//             {currentPayouts.map((payout) => (
//               <tr key={payout.id} className="border-b">
//                 <td className="p-4">
//                   {payout.periodeDebut?.slice(0, 10)} →{' '}
//                   {payout.periodeFin?.slice(0, 10)}
//                 </td>

//                 <td className="p-4 font-semibold text-violet-700">
//                   {payout.montant} DT
//                 </td>

//                 <td className="p-4">
//                   <span
//                     className={`rounded px-2 py-1 text-xs font-semibold ${
//                       payout.statut === 'COMPLETED'
//                         ? 'bg-green-100 text-green-700'
//                         : payout.statut === 'FAILED'
//                         ? 'bg-red-100 text-red-700'
//                         : 'bg-orange-100 text-orange-700'
//                     }`}
//                   >
//                     {payout.statut}
//                   </span>
//                 </td>

//                 <td className="p-4">
//                   {payout.datePayout
//                     ? new Date(payout.datePayout).toLocaleDateString('fr-FR')
//                     : '-'}
//                 </td>
//               </tr>
//             ))}

//             {currentPayouts.length === 0 && (
//               <tr>
//                 <td colSpan="4" className="p-6 text-center text-gray-500">
//                   Aucun payout pour le moment.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         <div className="flex items-center justify-between p-4">
//           <p className="text-sm text-gray-500">
//             Page {currentPage} sur {totalPages}
//           </p>

//           <div className="flex gap-2">
//             <button
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage((prev) => prev - 1)}
//               className="rounded border px-3 py-1 disabled:opacity-50"
//             >
//               Précédent
//             </button>

//             <button
//               disabled={currentPage === totalPages}
//               onClick={() => setCurrentPage((prev) => prev + 1)}
//               className="rounded border px-3 py-1 disabled:opacity-50"
//             >
//               Suivant
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
//         <div className="mb-4 flex items-center justify-between">
//           <h2 className="font-semibold text-blue-800">
//             ℹ️ Informations bancaires
//           </h2>

//           {!isEditingBank ? (
//             <button
//               onClick={() => setIsEditingBank(true)}
//               className="rounded-lg border border-blue-300 px-4 py-2 text-blue-700 hover:bg-blue-100"
//             >
//               Modifier
//             </button>
//           ) : (
//             <div className="flex gap-2">
//               <button
//                 onClick={() => {
//                   setIsEditingBank(false);
//                   setBankForm({
//                     nomBanque: entreprise?.nomBanque || '',
//                     iban: entreprise?.iban || '',
//                     titulaireCompte: entreprise?.titulaireCompte || '',
//                     bic: entreprise?.bic || '',
//                   });
//                 }}
//                 className="rounded-lg border border-blue-300 px-4 py-2 text-blue-700 hover:bg-blue-100"
//               >
//                 Annuler
//               </button>

//               <button
//                 onClick={saveBankInfo}
//                 className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
//               >
//                 Enregistrer
//               </button>
//             </div>
//           )}
//         </div>

//         <div className="grid grid-cols-2 gap-4 text-sm">
//           <div>
//             <label className="mb-1 block text-gray-600">Banque</label>
//             {isEditingBank ? (
//               <input
//                 value={bankForm.nomBanque}
//                 onChange={(e) =>
//                   setBankForm({ ...bankForm, nomBanque: e.target.value })
//                 }
//                 className="w-full rounded-lg border px-3 py-2"
//               />
//             ) : (
//               <p>{entreprise?.nomBanque || '-'}</p>
//             )}
//           </div>

//           <div>
//             <label className="mb-1 block text-gray-600">IBAN</label>
//             {isEditingBank ? (
//               <input
//                 value={bankForm.iban}
//                 onChange={(e) =>
//                   setBankForm({ ...bankForm, iban: e.target.value })
//                 }
//                 className="w-full rounded-lg border px-3 py-2"
//               />
//             ) : (
//               <p>{entreprise?.iban || '-'}</p>
//             )}
//           </div>

//           <div>
//             <label className="mb-1 block text-gray-600">Titulaire</label>
//             {isEditingBank ? (
//               <input
//                 value={bankForm.titulaireCompte}
//                 onChange={(e) =>
//                   setBankForm({
//                     ...bankForm,
//                     titulaireCompte: e.target.value,
//                   })
//                 }
//                 className="w-full rounded-lg border px-3 py-2"
//               />
//             ) : (
//               <p>{entreprise?.titulaireCompte || '-'}</p>
//             )}
//           </div>

//           <div>
//             <label className="mb-1 block text-gray-600">BIC</label>
//             {isEditingBank ? (
//               <input
//                 value={bankForm.bic}
//                 onChange={(e) =>
//                   setBankForm({ ...bankForm, bic: e.target.value })
//                 }
//                 className="w-full rounded-lg border px-3 py-2"
//               />
//             ) : (
//               <p>{entreprise?.bic || '-'}</p>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
// import { useEffect, useState } from 'react';

// const intervalLabel = {
//   DAY: 'jour',
//   MONTH: 'mois',
//   YEAR: 'an',
// };

// const statutConfig = {
//   COMPLETED: { bg: 'bg-emerald-100', text: 'text-emerald-700', label: 'Complété' },
//   FAILED:    { bg: 'bg-red-100',     text: 'text-red-700',     label: 'Échoué'   },
//   PENDING:   { bg: 'bg-orange-100',  text: 'text-orange-700',  label: 'En attente' },
// };

// export default function MesPayoutsPage() {
//   const [payouts, setPayouts] = useState([]);
//   const [entreprise, setEntreprise] = useState(null);
//   const [isEditingBank, setIsEditingBank] = useState(false);
//   const [detailModal, setDetailModal] = useState(null); // { payout, details }
//   const [loadingDetail, setLoadingDetail] = useState(false);
//   const [activeTab, setActiveTab] = useState('résumé');

//   const [bankForm, setBankForm] = useState({
//     nomBanque: '',
//     iban: '',
//     titulaireCompte: '',
//     bic: '',
//   });

//   const [currentPage, setCurrentPage] = useState(1);
//   const payoutsPerPage = 4;
//   const indexOfLast = currentPage * payoutsPerPage;
//   const indexOfFirst = indexOfLast - payoutsPerPage;
//   const currentPayouts = payouts.slice(indexOfFirst, indexOfLast);
//   const totalPages = Math.max(1, Math.ceil(payouts.length / payoutsPerPage));

//   const getToken = () =>
//     localStorage.getItem('token') ||
//     localStorage.getItem('accessToken') ||
//     localStorage.getItem('authToken');

//   const loadEntreprise = () => {
//     fetch('http://localhost:3000/entreprises/me', {
//       headers: { Authorization: `Bearer ${getToken()}` },
//     })
//       .then((r) => r.json())
//       .then((data) => {
//         setEntreprise(data);
//         setBankForm({
//           nomBanque: data.nomBanque || '',
//           iban: data.iban || '',
//           titulaireCompte: data.titulaireCompte || '',
//           bic: data.bic || '',
//         });
//       })
//       .catch(console.error);
//   };

//   const loadPayouts = () => {
//     fetch('http://localhost:3000/payouts/me', {
//       headers: { Authorization: `Bearer ${getToken()}` },
//     })
//       .then((r) => r.json())
//       .then((data) => setPayouts(Array.isArray(data) ? data : []))
//       .catch(() => setPayouts([]));
//   };

//   // ✅ VERSION PROPRE — pas de code dupliqué, pas de double res.json()
//   const openDetail = async (payout) => {
//     const emptyDetails = {
//       montantTotal: 0,
//       totalPaiements: 0,
//       parAbonnement: [],
//       paiementsRaw: [],
//     };

//     setLoadingDetail(true);
//     setDetailModal({ payout, details: emptyDetails });
//     setActiveTab('résumé');

//     try {
//       const res = await fetch(`http://localhost:3000/payouts/${payout.id}/details`, {
//         headers: { Authorization: `Bearer ${getToken()}` },
//       });

//       if (!res.ok) {
//         console.error('Erreur backend:', res.status);
//         return; // garde emptyDetails
//       }

//       const data = await res.json();

//       setDetailModal({
//         payout,
//         details: {
//           montantTotal:   data.montantTotal   ?? 0,
//           totalPaiements: data.totalPaiements ?? 0,
//           parAbonnement:  Array.isArray(data.parAbonnement) ? data.parAbonnement : [],
//           paiementsRaw:   Array.isArray(data.paiementsRaw)  ? data.paiementsRaw  : [],
//         },
//       });
//     } catch (e) {
//       console.error(e);
//     } finally {
//       setLoadingDetail(false);
//     }
//   };

//   useEffect(() => {
//     loadEntreprise();
//     loadPayouts();
//   }, []);

//   async function saveBankInfo() {
//     const formData = new FormData();
//     formData.append('nomBanque', bankForm.nomBanque);
//     formData.append('iban', bankForm.iban);
//     formData.append('titulaireCompte', bankForm.titulaireCompte);
//     formData.append('bic', bankForm.bic);

//     const res = await fetch('http://localhost:3000/entreprises/me', {
//       method: 'PATCH',
//       headers: { Authorization: `Bearer ${getToken()}` },
//       body: formData,
//     });
//     const data = await res.json();
//     if (!res.ok) { alert(data.message || 'Erreur'); return; }
//     alert('Informations bancaires mises à jour');
//     setIsEditingBank(false);
//     loadEntreprise();
//     loadPayouts();
//   }

//   const fmt = (date) =>
//     date ? new Date(date).toLocaleDateString('fr-FR') : '-';

//   const fmtMontant = (m) =>
//     Number(m).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

//   const StatutBadge = ({ statut }) => {
//     const cfg = statutConfig[statut] || statutConfig.PENDING;
//     return (
//       <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
//         {cfg.label}
//       </span>
//     );
//   };

//   return (
//     <div className="space-y-6 p-6">
//       {/* ── En-tête ── */}
//       <div>
//         <h1 className="text-3xl font-bold text-gray-900">Mes versements</h1>
//         <p className="text-gray-500 mt-1">Historique des payouts reçus avec détail des revenus</p>
//       </div>

//       {/* ── Tableau des payouts ── */}
//       <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
//         <table className="w-full text-sm">
//           <thead className="border-b bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
//             <tr>
//               <th className="px-5 py-3 text-left">Période</th>
//               <th className="px-5 py-3 text-left">Montant</th>
//               <th className="px-5 py-3 text-left">Statut</th>
//               <th className="px-5 py-3 text-left">Date versement</th>
//               <th className="px-5 py-3 text-left">Détail</th>
//             </tr>
//           </thead>
//           <tbody>
//             {currentPayouts.map((payout) => (
//               <tr key={payout.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
//                 <td className="px-5 py-4 text-gray-700 font-medium">
//                   {fmt(payout.periodeDebut)} → {fmt(payout.periodeFin)}
//                 </td>
//                 <td className="px-5 py-4 font-bold text-[#ea580c] text-base">
//                   {fmtMontant(payout.montant)} DT
//                 </td>
//                 <td className="px-5 py-4">
//                   <StatutBadge statut={payout.statut} />
//                 </td>
//                 <td className="px-5 py-4 text-gray-500">
//                   {fmt(payout.datePayout)}
//                 </td>
//                 <td className="px-5 py-4">
//                   <button
//                     onClick={() => openDetail(payout)}
//                     className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:border-[#ea580c] hover:text-[#ea580c] transition-colors"
//                   >
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
//                       <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
//                       <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
//                     </svg>
//                     Voir détail
//                   </button>
//                 </td>
//               </tr>
//             ))}
//             {currentPayouts.length === 0 && (
//               <tr>
//                 <td colSpan="5" className="px-5 py-10 text-center text-gray-400">
//                   <div className="flex flex-col items-center gap-2">
//                     <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
//                     </svg>
//                     <p>Aucun versement pour le moment.</p>
//                   </div>
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>

//         {/* Pagination */}
//         <div className="flex items-center justify-between px-5 py-3 border-t bg-gray-50">
//           <p className="text-xs text-gray-500">Page {currentPage} sur {totalPages}</p>
//           <div className="flex gap-2">
//             <button
//               disabled={currentPage === 1}
//               onClick={() => setCurrentPage((p) => p - 1)}
//               className="rounded-lg border px-3 py-1 text-xs disabled:opacity-40 hover:bg-white transition-colors"
//             >Précédent</button>
//             <button
//               disabled={currentPage === totalPages}
//               onClick={() => setCurrentPage((p) => p + 1)}
//               className="rounded-lg border px-3 py-1 text-xs disabled:opacity-40 hover:bg-white transition-colors"
//             >Suivant</button>
//           </div>
//         </div>
//       </div>

//       {/* ── Infos bancaires ── */}
//       <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
//         <div className="mb-4 flex items-center justify-between">
//           <h2 className="font-semibold text-blue-800">ℹ️ Informations bancaires</h2>
//           {!isEditingBank ? (
//             <button
//               onClick={() => setIsEditingBank(true)}
//               className="rounded-lg border border-blue-300 px-4 py-2 text-sm text-blue-700 hover:bg-blue-100"
//             >Modifier</button>
//           ) : (
//             <div className="flex gap-2">
//               <button
//                 onClick={() => {
//                   setIsEditingBank(false);
//                   setBankForm({
//                     nomBanque: entreprise?.nomBanque || '',
//                     iban: entreprise?.iban || '',
//                     titulaireCompte: entreprise?.titulaireCompte || '',
//                     bic: entreprise?.bic || '',
//                   });
//                 }}
//                 className="rounded-lg border border-blue-300 px-4 py-2 text-sm text-blue-700 hover:bg-blue-100"
//               >Annuler</button>
//               <button
//                 onClick={saveBankInfo}
//                 className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"
//               >Enregistrer</button>
//             </div>
//           )}
//         </div>
//         <div className="grid grid-cols-2 gap-4 text-sm">
//           {[
//             { label: 'Banque', key: 'nomBanque' },
//             { label: 'IBAN', key: 'iban' },
//             { label: 'Titulaire', key: 'titulaireCompte' },
//             { label: 'BIC', key: 'bic' },
//           ].map(({ label, key }) => (
//             <div key={key}>
//               <label className="mb-1 block text-gray-600">{label}</label>
//               {isEditingBank ? (
//                 <input
//                   value={bankForm[key]}
//                   onChange={(e) => setBankForm({ ...bankForm, [key]: e.target.value })}
//                   className="w-full rounded-lg border px-3 py-2"
//                 />
//               ) : (
//                 <p className="font-medium text-gray-800">{entreprise?.[key] || '-'}</p>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ── Modal Détail Payout ── */}
//       {detailModal && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
//           onClick={(e) => { if (e.target === e.currentTarget) setDetailModal(null); }}
//         >
//           <div className="relative w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl flex flex-col">

//             {/* Header modal */}
//             <div className="flex items-start justify-between px-6 py-5 border-b bg-gradient-to-r from-gray-50 to-white">
//               <div>
//                 <h2 className="text-xl font-bold text-gray-900">Détail du versement</h2>
//                 <p className="text-sm text-gray-500 mt-0.5">
//                   Période : {fmt(detailModal.payout.periodeDebut)} → {fmt(detailModal.payout.periodeFin)}
//                 </p>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="text-right">
//                   <p className="text-2xl font-bold text-[#ea580c]">
//                     {fmtMontant(detailModal.payout.montant)} DT
//                   </p>
//                   <StatutBadge statut={detailModal.payout.statut} />
//                 </div>
//                 <button
//                   onClick={() => setDetailModal(null)}
//                   className="ml-2 rounded-lg p-2 hover:bg-gray-100 transition-colors"
//                 >
//                   <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
//                     <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
//                   </svg>
//                 </button>
//               </div>
//             </div>

//             {/* Tabs */}
//             <div className="flex border-b px-6 bg-white">
//               {['résumé', 'paiements'].map((tab) => (
//                 <button
//                   key={tab}
//                   onClick={() => setActiveTab(tab)}
//                   className={`py-3 px-4 text-sm font-medium capitalize border-b-2 transition-colors ${
//                     activeTab === tab
//                       ? 'border-[#ea580c] text-[#ea580c]'
//                       : 'border-transparent text-gray-500 hover:text-gray-700'
//                   }`}
//                 >
//                   {tab === 'résumé' ? '📊 Résumé par abonnement' : '📋 Tous les paiements'}
//                 </button>
//               ))}
//             </div>

//             {/* Body */}
//             <div className="flex-1 overflow-y-auto px-6 py-5">
//               {loadingDetail ? (
//                 <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
//                   <svg className="animate-spin h-8 w-8 text-[#ea580c]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
//                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
//                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
//                   </svg>
//                   <p className="text-sm">Chargement du détail…</p>
//                 </div>
//               ) : (
//                 <>
//                   {/* ── Tab Résumé ── */}
//                   {activeTab === 'résumé' && (
//                     <div className="space-y-4">
//                       {/* KPI cards */}
//                       <div className="grid grid-cols-3 gap-4">
//                         <div className="rounded-xl bg-orange-50 border border-orange-100 p-4 text-center">
//                           <p className="text-xs text-orange-600 font-medium uppercase tracking-wide">Total encaissé</p>
//                           <p className="text-2xl font-bold text-orange-700 mt-1">    {fmtMontant(detailModal.payout.montant)} DT
// </p>
//                         </div>
//                         <div className="rounded-xl bg-gray-50 border border-gray-200 p-4 text-center">
//                           <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Paiements clients</p>
//                           <p className="text-2xl font-bold text-gray-800 mt-1">{detailModal.details.totalPaiements}</p>
//                         </div>
//                         <div className="rounded-xl bg-gray-50 border border-gray-200 p-4 text-center">
//                           <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Abonnements sources</p>
//                           <p className="text-2xl font-bold text-gray-800 mt-1">{detailModal.details.parAbonnement.length}</p>
//                         </div>
//                       </div>

//                       {/* Explication du calcul */}
//                       <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
//                         <p className="font-semibold mb-1">💡 Comment ce montant a été calculé</p>
//                         {/* <p className="text-amber-700 leading-relaxed">
//                           Le revenu de <strong>{fmtMontant(detailModal.details.montantTotal)} DT</strong> correspond à la somme
//                           de <strong>{detailModal.details.totalPaiements} paiement(s)</strong> clients enregistrés entre
//                           le <strong>{fmt(detailModal.payout.periodeDebut)}</strong> et
//                           le <strong>{fmt(detailModal.payout.periodeFin)}</strong>, tous au statut <strong>PAID</strong>,
//                           répartis sur <strong>{detailModal.details.parAbonnement.length} offre(s)</strong> d'abonnement.
//                         </p> */}
//                         <p className="text-amber-700 leading-relaxed">
//   Le versement de <strong>{fmtMontant(detailModal.payout.montant)} DT</strong> a été calculé 
//   sur <strong>{detailModal.details.totalPaiements} paiement(s)</strong> clients enregistrés entre 
//   le <strong>{fmt(detailModal.payout.periodeDebut)}</strong> et 
//   le <strong>{fmt(detailModal.payout.periodeFin)}</strong>, tous au statut <strong>PAID</strong>.
// </p>
//                       </div>

//                       {/* Cartes par abonnement */}
//                       {detailModal.details.parAbonnement.length === 0 ? (
//                         <p className="text-center text-gray-400 py-8">Aucun paiement trouvé pour cette période.</p>
//                       ) : (
//                         detailModal.details.parAbonnement.map((abo) => (
//                           <div key={abo.abonnementId} className="rounded-xl border border-gray-200 overflow-hidden">
//                             <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b">
//                               <div className="flex items-center gap-3">
//                                 <div className="w-8 h-8 rounded-lg bg-[#ea580c]/10 flex items-center justify-center">
//                                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-[#ea580c]" viewBox="0 0 20 20" fill="currentColor">
//                                     <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z"/>
//                                     <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd"/>
//                                   </svg>
//                                 </div>
//                                 <div>
//                                   <p className="font-semibold text-gray-800 text-sm">{abo.abonnementNom}</p>
//                                   <p className="text-xs text-gray-500">
//                                     {fmtMontant(abo.prixUnitaire)} DT / {abo.duree} {intervalLabel[abo.interval] ?? abo.interval}
//                                   </p>
//                                 </div>
//                               </div>
//                               <div className="text-right">
//                                 <p className="font-bold text-[#ea580c]">{fmtMontant(abo.totalMontant)} DT</p>
//                                 <p className="text-xs text-gray-500">{abo.nombrePaiements} paiement(s)</p>
//                               </div>
//                             </div>
//                             <table className="w-full text-xs">
//                               <thead className="bg-white border-b text-gray-400 uppercase tracking-wide">
//                                 <tr>
//                                   <th className="px-4 py-2 text-left">Client</th>
//                                   <th className="px-4 py-2 text-left">Date</th>
//                                   <th className="px-4 py-2 text-right">Montant</th>
//                                 </tr>
//                               </thead>
//                               <tbody>
//                                 {abo.paiements.map((p, i) => (
//                                   <tr key={p.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
//                                     <td className="px-4 py-2.5">
//                                       <p className="font-medium text-gray-800">{p.client?.nom || '—'}</p>
//                                       <p className="text-gray-400">{p.client?.email || ''}</p>
//                                     </td>
//                                     <td className="px-4 py-2.5 text-gray-500">{fmt(p.datePaiement)}</td>
//                                     <td className="px-4 py-2.5 text-right font-semibold text-gray-800">
//                                       {fmtMontant(p.montant)} DT
//                                     </td>
//                                   </tr>
//                                 ))}
//                               </tbody>
//                               <tfoot className="border-t bg-orange-50/50">
//                                 <tr>
//                                   <td colSpan="2" className="px-4 py-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">Sous-total</td>
//                                   <td className="px-4 py-2 text-right font-bold text-[#ea580c]">{fmtMontant(abo.totalMontant)} DT</td>
//                                 </tr>
//                               </tfoot>
//                             </table>
//                           </div>
//                         ))
//                       )}
//                     </div>
//                   )}

//                   {/* ── Tab Tous les paiements ── */}
//                   {activeTab === 'paiements' && (
//                     <div className="rounded-xl border border-gray-200 overflow-hidden">
//                       <table className="w-full text-sm">
//                         <thead className="bg-gray-50 border-b text-xs uppercase tracking-wider text-gray-400">
//                           <tr>
//                             <th className="px-4 py-3 text-left">Client</th>
//                             <th className="px-4 py-3 text-left">Abonnement</th>
//                             <th className="px-4 py-3 text-left">Date</th>
//                             <th className="px-4 py-3 text-right">Montant</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {detailModal.details.paiementsRaw.map((p, i) => (
//                             <tr key={p.id} className={`border-b last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}>
//                               <td className="px-4 py-3">
//                                 <p className="font-medium text-gray-800">{p.client?.nom || '—'}</p>
//                                 <p className="text-xs text-gray-400">{p.client?.email || ''}</p>
//                               </td>
//                               <td className="px-4 py-3">
//                                 <p className="text-gray-700">{p.abonnement?.nom || '—'}</p>
//                                 {p.abonnement && (
//                                   <p className="text-xs text-gray-400">
//                                     {fmtMontant(p.abonnement.prix)} DT / {p.abonnement.duree} {intervalLabel[p.abonnement.interval] ?? p.abonnement.interval}
//                                   </p>
//                                 )}
//                               </td>
//                               <td className="px-4 py-3 text-gray-500 text-xs">{fmt(p.datePaiement)}</td>
//                               <td className="px-4 py-3 text-right font-bold text-[#ea580c]">
//                                 {fmtMontant(p.montant)} DT
//                               </td>
//                             </tr>
//                           ))}
//                           {detailModal.details.paiementsRaw.length === 0 && (
//                             <tr>
//                               <td colSpan="4" className="px-4 py-10 text-center text-gray-400">
//                                 Aucun paiement trouvé.
//                               </td>
//                             </tr>
//                           )}
//                         </tbody>
//                         {detailModal.details.paiementsRaw.length > 0 && (
//                           <tfoot className="border-t bg-orange-50">
//                             <tr>
//                               <td colSpan="3" className="px-4 py-3 text-sm font-semibold text-gray-700 uppercase tracking-wide">
//                                 Total ({detailModal.details.totalPaiements} paiements)
//                               </td>
//                               <td className="px-4 py-3 text-right text-lg font-bold text-[#ea580c]">
//                                 {fmtMontant(detailModal.details.montantTotal)} DT
//                               </td>
//                             </tr>
//                           </tfoot>
//                         )}
//                       </table>
//                     </div>
//                   )}
//                 </>
//               )}
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from 'react';

const intervalLabel = {
  DAY: 'jour',
  MONTH: 'mois',
  YEAR: 'an',
};

const statutConfig = {
  COMPLETED: { bg: 'bg-emerald-100', text: 'text-emerald-700', label: 'Complété' },
  FAILED:    { bg: 'bg-red-100',     text: 'text-red-700',     label: 'Échoué'   },
  PENDING:   { bg: 'bg-orange-100',  text: 'text-orange-700',  label: 'En attente' },
};

export default function MesPayoutsPage() {
  const [payouts, setPayouts] = useState([]);
  const [entreprise, setEntreprise] = useState(null);
  const [isEditingBank, setIsEditingBank] = useState(false);
  const [detailModal, setDetailModal] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [modalPage, setModalPage] = useState(1);
  const modalPerPage = 5;

  const [bankForm, setBankForm] = useState({
    nomBanque: '',
    iban: '',
    titulaireCompte: '',
    bic: '',
  });

  const [currentPage, setCurrentPage] = useState(1);
  const payoutsPerPage = 4;
  const indexOfLast = currentPage * payoutsPerPage;
  const indexOfFirst = indexOfLast - payoutsPerPage;
  const currentPayouts = payouts.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.max(1, Math.ceil(payouts.length / payoutsPerPage));

  const getToken = () =>
    localStorage.getItem('token') ||
    localStorage.getItem('accessToken') ||
    localStorage.getItem('authToken');

  const loadEntreprise = () => {
    fetch('http://localhost:3000/entreprises/me', {
      headers: { Authorization: `Bearer ${getToken()}` },
    })
      .then((r) => r.json())
      .then((data) => {
        setEntreprise(data);
        setBankForm({
          nomBanque: data.nomBanque || '',
          iban: data.iban || '',
          titulaireCompte: data.titulaireCompte || '',
          bic: data.bic || '',
        });
      })
      .catch(console.error);
  };

  const loadPayouts = () => {
    fetch('http://localhost:3000/payouts/me', {
      headers: { Authorization: `Bearer ${getToken()}` },
    })
      .then((r) => r.json())
      .then((data) => setPayouts(Array.isArray(data) ? data : []))
      .catch(() => setPayouts([]));
  };

  const openDetail = async (payout) => {
    setLoadingDetail(true);
    setDetailModal({ payout, paiements: [] });
    setModalPage(1);

    try {
      const res = await fetch(`http://localhost:3000/payouts/${payout.id}/details`, {
        headers: { Authorization: `Bearer ${getToken()}` },
      });

      if (!res.ok) return;

      const data = await res.json();

      setDetailModal({
        payout,
        paiements: Array.isArray(data.paiementsRaw) ? data.paiementsRaw : [],
      });
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingDetail(false);
    }
  };

  useEffect(() => {
    loadEntreprise();
    loadPayouts();
  }, []);

  async function saveBankInfo() {
    const formData = new FormData();
    formData.append('nomBanque', bankForm.nomBanque);
    formData.append('iban', bankForm.iban);
    formData.append('titulaireCompte', bankForm.titulaireCompte);
    formData.append('bic', bankForm.bic);

    const res = await fetch('http://localhost:3000/entreprises/me', {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${getToken()}` },
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) { alert(data.message || 'Erreur'); return; }
    alert('Informations bancaires mises à jour');
    setIsEditingBank(false);
    loadEntreprise();
    loadPayouts();
  }

  const fmt = (date) =>
    date ? new Date(date).toLocaleDateString('fr-FR') : '-';

  const fmtMontant = (m) =>
    Number(m).toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const StatutBadge = ({ statut }) => {
    const cfg = statutConfig[statut] || statutConfig.PENDING;
    return (
      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${cfg.bg} ${cfg.text}`}>
        {cfg.label}
      </span>
    );
  };

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Mes versements</h1>
        <p className="text-gray-500 mt-1">Historique des payouts reçus avec détail des revenus</p>
      </div>

      {/* Tableau des payouts */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="border-b bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
            <tr>
              <th className="px-5 py-3 text-left">Période</th>
              <th className="px-5 py-3 text-left">Montant</th>
              <th className="px-5 py-3 text-left">Statut</th>
              <th className="px-5 py-3 text-left">Date versement</th>
              <th className="px-5 py-3 text-left">Détail</th>
            </tr>
          </thead>
          <tbody>
            {currentPayouts.map((payout) => (
              <tr key={payout.id} className="border-b last:border-0 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4 text-gray-700 font-medium">
                  {fmt(payout.periodeDebut)} → {fmt(payout.periodeFin)}
                </td>
                <td className="px-5 py-4 font-bold text-[#ea580c] text-base">
                  {fmtMontant(payout.montant)} DT
                </td>
                <td className="px-5 py-4">
                  <StatutBadge statut={payout.statut} />
                </td>
                <td className="px-5 py-4 text-gray-500">
                  {fmt(payout.datePayout)}
                </td>
                <td className="px-5 py-4">
                  <button
                    onClick={() => openDetail(payout)}
                    className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:border-[#ea580c] hover:text-[#ea580c] transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                      <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                    </svg>
                    Voir détail
                  </button>
                </td>
              </tr>
            ))}
            {currentPayouts.length === 0 && (
              <tr>
                <td colSpan="5" className="px-5 py-10 text-center text-gray-400">
                  <div className="flex flex-col items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                    </svg>
                    <p>Aucun versement pour le moment.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <div className="flex items-center justify-between px-5 py-3 border-t bg-gray-50">
          <p className="text-xs text-gray-500">Page {currentPage} sur {totalPages}</p>
          <div className="flex gap-2">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => p - 1)} className="rounded-lg border px-3 py-1 text-xs disabled:opacity-40 hover:bg-white transition-colors">Précédent</button>
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage((p) => p + 1)} className="rounded-lg border px-3 py-1 text-xs disabled:opacity-40 hover:bg-white transition-colors">Suivant</button>
          </div>
        </div>
      </div>

      {/* Infos bancaires */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-blue-800">ℹ️ Informations bancaires</h2>
          {!isEditingBank ? (
            <button onClick={() => setIsEditingBank(true)} className="rounded-lg border border-blue-300 px-4 py-2 text-sm text-blue-700 hover:bg-blue-100">Modifier</button>
          ) : (
            <div className="flex gap-2">
              <button onClick={() => { setIsEditingBank(false); setBankForm({ nomBanque: entreprise?.nomBanque || '', iban: entreprise?.iban || '', titulaireCompte: entreprise?.titulaireCompte || '', bic: entreprise?.bic || '' }); }} className="rounded-lg border border-blue-300 px-4 py-2 text-sm text-blue-700 hover:bg-blue-100">Annuler</button>
              <button onClick={saveBankInfo} className="rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700">Enregistrer</button>
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {[{ label: 'Banque', key: 'nomBanque' }, { label: 'IBAN', key: 'iban' }, { label: 'Titulaire', key: 'titulaireCompte' }, { label: 'BIC', key: 'bic' }].map(({ label, key }) => (
            <div key={key}>
              <label className="mb-1 block text-gray-600">{label}</label>
              {isEditingBank ? (
                <input value={bankForm[key]} onChange={(e) => setBankForm({ ...bankForm, [key]: e.target.value })} className="w-full rounded-lg border px-3 py-2" />
              ) : (
                <p className="font-medium text-gray-800">{entreprise?.[key] || '-'}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal avec pagination de 5 */}
      {detailModal && (() => {
        const totalModal = detailModal.paiements.length;
        const totalPagesModal = Math.max(1, Math.ceil(totalModal / modalPerPage));
        const paiementsPage = detailModal.paiements.slice(
          (modalPage - 1) * modalPerPage,
          modalPage * modalPerPage
        );

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={(e) => { if (e.target === e.currentTarget) setDetailModal(null); }}
          >
            <div className="relative w-full max-w-2xl max-h-[85vh] overflow-hidden rounded-2xl bg-white shadow-2xl flex flex-col">

              {/* Header */}
              <div className="flex items-start justify-between px-6 py-4 border-b bg-gradient-to-r from-gray-50 to-white">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Paiements du versement</h2>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <p className="text-sm text-gray-500">
                      {fmt(detailModal.payout.periodeDebut)} → {fmt(detailModal.payout.periodeFin)}
                    </p>
                    <span className="text-gray-300">·</span>
                    <span className="text-sm font-bold text-[#ea580c]">{fmtMontant(detailModal.payout.montant)} EUR</span>
                    <span className="text-gray-300">·</span>
                    <StatutBadge statut={detailModal.payout.statut} />
                  </div>
                </div>
                <button onClick={() => setDetailModal(null)} className="rounded-lg p-2 hover:bg-gray-100 transition-colors ml-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd"/>
                  </svg>
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto">
                {loadingDetail ? (
                  <div className="flex flex-col items-center justify-center py-16 gap-3 text-gray-400">
                    <svg className="animate-spin h-8 w-8 text-[#ea580c]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    <p className="text-sm">Chargement…</p>
                  </div>
                ) : totalModal === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 gap-2 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                    </svg>
                    <p className="text-sm">Aucun paiement trouvé pour cette période.</p>
                  </div>
                ) : (
                  <>
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50 border-b text-xs uppercase tracking-wider text-gray-400">
                        <tr>
                          <th className="px-5 py-3 text-left">Client</th>
                          <th className="px-5 py-3 text-left">Abonnement</th>
                          <th className="px-5 py-3 text-left">Date</th>
                          <th className="px-5 py-3 text-right">Montant</th>
                        </tr>
                      </thead>
                      <tbody>
                        {paiementsPage.map((p, i) => (
                          <tr key={p.id} className={`border-b last:border-0 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/40'}`}>
                            <td className="px-5 py-3">
                              <p className="font-medium text-gray-800">{p.client?.nom || '—'}</p>
                              <p className="text-xs text-gray-400">{p.client?.email || ''}</p>
                            </td>
                            <td className="px-5 py-3">
                              <p className="text-gray-700">{p.abonnement?.nom || '—'}</p>
                              {p.abonnement && (
                                <p className="text-xs text-gray-400">
                                  {fmtMontant(p.abonnement.prix)} EUR / {p.abonnement.duree} {intervalLabel[p.abonnement.interval] ?? p.abonnement.interval}
                                </p>
                              )}
                            </td>
                            <td className="px-5 py-3 text-gray-500 text-xs">{fmt(p.datePaiement)}</td>
                            <td className="px-5 py-3 text-right font-bold text-[#ea580c]">
                              {fmtMontant(p.montant)} EUR
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="border-t bg-orange-50">
                        <tr>
                          <td colSpan="3" className="px-5 py-3 text-sm font-semibold text-gray-700">
                            Total — {totalModal} paiement(s)
                          </td>
                          <td className="px-5 py-3 text-right text-base font-bold text-[#ea580c]">
                            {fmtMontant(detailModal.payout.montant)} EUR
                          </td>
                        </tr>
                      </tfoot>
                    </table>

                    {/* Pagination modal */}
                    {totalPagesModal > 1 && (
                      <div className="flex items-center justify-between px-5 py-3 border-t bg-gray-50">
                        <p className="text-xs text-gray-500">
                          Page {modalPage} sur {totalPagesModal} — {totalModal} paiements
                        </p>
                        <div className="flex gap-2">
                          <button
                            disabled={modalPage === 1}
                            onClick={() => setModalPage((p) => p - 1)}
                            className="rounded-lg border px-3 py-1 text-xs disabled:opacity-40 hover:bg-white transition-colors"
                          >Précédent</button>
                          <button
                            disabled={modalPage === totalPagesModal}
                            onClick={() => setModalPage((p) => p + 1)}
                            className="rounded-lg border px-3 py-1 text-xs disabled:opacity-40 hover:bg-white transition-colors"
                          >Suivant</button>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}