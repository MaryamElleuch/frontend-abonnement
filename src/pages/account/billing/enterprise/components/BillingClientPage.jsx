// import { useEffect, useState } from 'react';
// import { getClientInvoices } from '@/services/clientService';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
// import { Badge } from '@/components/ui/badge';

// import ClientContractSection from './ClientContractSection';  

// const BillingClientPage = () => {
//   const [invoices, setInvoices] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchInvoices = async () => {
//       try {
//         setLoading(true);

//         const clientId = localStorage.getItem('clientId');
//         if (!clientId) {
//           setInvoices([]);
//           return;
//         }

//         const data = await getClientInvoices(clientId);
//         setInvoices(Array.isArray(data) ? data : []);
//       } catch (error) {
//         console.error('Erreur chargement factures client :', error);
//         setInvoices([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchInvoices();
//   }, []);

//   const latestInvoice = [...invoices]
//     .sort((a, b) => (b.created || 0) - (a.created || 0))[0];

//   const nextDate = latestInvoice?.periodEnd
//     ? new Date(latestInvoice.periodEnd * 1000).toLocaleDateString('fr-FR')
//     : 'Date indisponible';

//   const amount =
//     latestInvoice?.amountPaid != null
//       ? `${latestInvoice.amountPaid / 100} ${latestInvoice.currency || 'EUR'}`
//       : '-';

//   if (loading) {
//     return <div className="p-6">Chargement...</div>;
//   }

//   return (
//     <div className="space-y-8">
//       {/* ==================== SECTION CONTRAT & SIGNATURE ==================== */}
//       <ClientContractSection />

//       {/* ==================== INFORMATIONS DE FACTURATION ==================== */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Mes informations de facturation</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <p className="text-sm text-muted-foreground">
//             Consultez vos paiements, vos échéances et vos factures.
//           </p>
//         </CardContent>
//       </Card>

//       <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
//         {/* Latest Payment */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Latest Payment</CardTitle>
//           </CardHeader>
//           <CardContent className="p-0">
//             <Table>
//               <TableBody>
//                 <TableRow>
//                   <TableCell className="text-sm text-secondary-foreground">Dernière facture</TableCell>
//                   <TableCell>{latestInvoice?.number || '-'}</TableCell>
//                 </TableRow>
//                 <TableRow>
//                   <TableCell className="text-sm text-secondary-foreground">Date</TableCell>
//                   <TableCell>
//                     {latestInvoice?.created
//                       ? new Date(latestInvoice.created * 1000).toLocaleDateString('fr-FR')
//                       : '-'}
//                   </TableCell>
//                 </TableRow>
//                 <TableRow>
//                   <TableCell className="text-sm text-secondary-foreground">Statut</TableCell>
//                   <TableCell>{latestInvoice?.status || '-'}</TableCell>
//                 </TableRow>
//                 <TableRow>
//                   <TableCell className="text-sm text-secondary-foreground">Montant</TableCell>
//                   <TableCell>{amount}</TableCell>
//                 </TableRow>
//               </TableBody>
//             </Table>
//           </CardContent>
//         </Card>

//         {/* Next Payment */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Next Payment</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <div className="flex items-center justify-between rounded-xl border p-4">
//               <div>
//                 <p className="font-medium">{nextDate}</p>
//                 <p className="text-sm text-muted-foreground">Due date</p>
//               </div>
//               <Badge variant="success" appearance="light">
//                 Actif
//               </Badge>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Liste complète des factures */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Billing and Invoicing</CardTitle>
//         </CardHeader>
//         <CardContent className="p-0">
//           <Table>
//             <TableBody>
//               {invoices.length === 0 ? (
//                 <TableRow>
//                   <TableCell className="p-6 text-center text-muted-foreground">
//                     Aucune facture trouvée
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 invoices.map((invoice) => (
//                   <TableRow key={invoice.id}>
//                     <TableCell>{invoice.number || invoice.id}</TableCell>
//                     <TableCell>{invoice.status || '-'}</TableCell>
//                     <TableCell>
//                       {invoice.created
//                         ? new Date(invoice.created * 1000).toLocaleDateString('fr-FR')
//                         : '-'}
//                     </TableCell>
//                     <TableCell>
//                       {invoice.amountPaid != null
//                         ? `${invoice.amountPaid / 100} ${invoice.currency || 'EUR'}`
//                         : '-'}
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </CardContent>
//       </Card>
//     </div>
//   );
// };

// export default BillingClientPage;
import { useEffect, useMemo, useState } from 'react';
import {
  CalendarDays,
  CreditCard,
  FileText,
  Receipt,
  Sparkles,
  Wallet,
} from 'lucide-react';

import { getClientInvoices } from '@/services/clientService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import ClientContractSection from './ClientContractSection';

const hexToRgba = (hex, opacity = 1) => {
  if (!hex || typeof hex !== 'string') {
    return `rgba(37, 99, 235, ${opacity})`;
  }

  const cleanHex = hex.replace('#', '');

  if (cleanHex.length !== 6) {
    return `rgba(37, 99, 235, ${opacity})`;
  }

  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
};

const formatDate = (timestamp) => {
  if (!timestamp) return '-';
  return new Date(timestamp * 1000).toLocaleDateString('fr-FR');
};

const formatAmount = (amountPaid, currency = 'EUR') => {
  if (amountPaid == null) return '-';
  return `${(amountPaid / 100).toFixed(2)} ${currency.toUpperCase()}`;
};

const getStatusBadge = (status) => {
  if (status === 'paid') {
    return (
      <Badge variant="success" appearance="light">
        Payée
      </Badge>
    );
  }

  if (status === 'open') {
    return (
      <Badge variant="warning" appearance="light">
        En attente
      </Badge>
    );
  }

  if (status === 'void' || status === 'uncollectible') {
    return (
      <Badge variant="destructive" appearance="light">
        Annulée
      </Badge>
    );
  }

  return (
    <Badge variant="secondary" appearance="light">
      {status || 'Inconnu'}
    </Badge>
  );
};

const BillingClientPage = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const invoicesPerPage = 5;

  const primaryColor =
    localStorage.getItem('entrepriseColor') ||
    localStorage.getItem('couleurPrincipale') ||
    '#2563eb';

  const gradientColor = `linear-gradient(135deg, ${hexToRgba(
    primaryColor,
    0.95
  )}, ${hexToRgba(primaryColor, 0.7)})`;

  const softColor = hexToRgba(primaryColor, 0.1);

  const iconBoxStyle = {
    backgroundColor: softColor,
    color: primaryColor,
  };

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        setLoading(true);

        const clientId = localStorage.getItem('clientId');

        if (!clientId) {
          setInvoices([]);
          return;
        }

        const data = await getClientInvoices(clientId);
        setInvoices(Array.isArray(data) ? data : []);
        setCurrentPage(1);
      } catch (error) {
        console.error('Erreur chargement factures client :', error);
        setInvoices([]);
      } finally {
        setLoading(false);
      }
    };

    fetchInvoices();
  }, []);

  const sortedInvoices = useMemo(() => {
    return [...invoices].sort((a, b) => (b.created || 0) - (a.created || 0));
  }, [invoices]);

  const latestInvoice = sortedInvoices[0];

  const paidInvoices = invoices.filter((invoice) => invoice.status === 'paid');

  const totalPaid = paidInvoices.reduce((sum, invoice) => {
    return sum + (invoice.amountPaid || 0);
  }, 0);

  const totalPages = Math.ceil(sortedInvoices.length / invoicesPerPage) || 1;

  const paginatedInvoices = sortedInvoices.slice(
    (currentPage - 1) * invoicesPerPage,
    currentPage * invoicesPerPage
  );

  const nextDate = latestInvoice?.periodEnd
    ? formatDate(latestInvoice.periodEnd)
    : 'Date indisponible';

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-center">
          <div
            className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-t-transparent"
            style={{
              borderColor: primaryColor,
              borderTopColor: 'transparent',
            }}
          />
          <p className="text-sm text-muted-foreground">
            Chargement de vos informations...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div
        className="rounded-2xl px-6 py-5 text-white shadow-sm"
        style={{ background: gradientColor }}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white">
              <Sparkles className="h-3 w-3" />
              Espace client
            </div>

            <h1 className="text-xl font-semibold sm:text-2xl">
              Mes paiements et factures
            </h1>

            <p className="mt-1 text-xs text-white/75">
              Suivez vos paiements, vos factures et votre abonnement.
            </p>
          </div>

          <div className="w-fit rounded-xl bg-white/15 px-4 py-2">
            <p className="text-[10px] font-medium uppercase tracking-wide text-white/70">
              Total payé
            </p>
            <p className="text-lg font-semibold">
              {formatAmount(totalPaid, latestInvoice?.currency || 'EUR')}
            </p>
          </div>
        </div>
      </div>

      <ClientContractSection />

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="rounded-2xl border shadow-sm">
          <CardContent className="p-5">
            <div
              className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl"
              style={iconBoxStyle}
            >
              <Receipt className="h-5 w-5" />
            </div>

            <p className="text-sm text-muted-foreground">Dernière facture</p>
            <p className="mt-1 text-lg font-semibold text-slate-950">
              {latestInvoice?.number || '-'}
            </p>

            <div className="mt-3">{getStatusBadge(latestInvoice?.status)}</div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border shadow-sm">
          <CardContent className="p-5">
            <div
              className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl"
              style={iconBoxStyle}
            >
              <Wallet className="h-5 w-5" />
            </div>

            <p className="text-sm text-muted-foreground">Dernier montant</p>
            <p className="mt-1 text-lg font-semibold text-slate-950">
              {formatAmount(latestInvoice?.amountPaid, latestInvoice?.currency)}
            </p>

            <p className="mt-3 text-sm text-muted-foreground">
              Payé le {formatDate(latestInvoice?.created)}
            </p>
          </CardContent>
        </Card>

        <Card className="rounded-2xl border shadow-sm">
          <CardContent className="p-5">
            <div
              className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl"
              style={iconBoxStyle}
            >
              <CalendarDays className="h-5 w-5" />
            </div>

            <p className="text-sm text-muted-foreground">Prochaine échéance</p>
            <p className="mt-1 text-lg font-semibold text-slate-950">
              {nextDate}
            </p>

            <div className="mt-3">
              <Badge variant="success" appearance="light">
                Abonnement actif
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden rounded-2xl border shadow-sm">
        <CardHeader className="border-b px-5 py-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={iconBoxStyle}
            >
              <CreditCard className="h-5 w-5" />
            </div>

            <div>
              <CardTitle className="text-lg">
                Informations de facturation
              </CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Résumé de votre dernier paiement.
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <Table>
            <TableBody>
              <TableRow>
                <TableCell className="px-5 py-3 text-sm font-medium text-muted-foreground">
                  Dernière facture
                </TableCell>
                <TableCell className="px-5 py-3 font-semibold">
                  {latestInvoice?.number || '-'}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="px-5 py-3 text-sm font-medium text-muted-foreground">
                  Date de paiement
                </TableCell>
                <TableCell className="px-5 py-3">
                  {formatDate(latestInvoice?.created)}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="px-5 py-3 text-sm font-medium text-muted-foreground">
                  Statut
                </TableCell>
                <TableCell className="px-5 py-3">
                  {getStatusBadge(latestInvoice?.status)}
                </TableCell>
              </TableRow>

              <TableRow>
                <TableCell className="px-5 py-3 text-sm font-medium text-muted-foreground">
                  Montant
                </TableCell>
                <TableCell className="px-5 py-3 font-semibold">
                  {formatAmount(
                    latestInvoice?.amountPaid,
                    latestInvoice?.currency
                  )}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="overflow-hidden rounded-2xl border shadow-sm">
        <CardHeader className="border-b bg-white px-5 py-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={iconBoxStyle}
            >
              <FileText className="h-5 w-5" />
            </div>

            <div>
              <CardTitle className="text-lg">Historique des factures</CardTitle>
              <p className="mt-1 text-sm text-muted-foreground">
                Retrouvez toutes vos factures et paiements.
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <Table>
            <TableBody>
              {sortedInvoices.length === 0 ? (
                <TableRow>
                  <TableCell className="p-8 text-center">
                    <div className="mx-auto flex max-w-sm flex-col items-center">
                      <div
                        className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl"
                        style={iconBoxStyle}
                      >
                        <FileText className="h-6 w-6" />
                      </div>

                      <p className="font-semibold text-slate-900">
                        Aucune facture trouvée
                      </p>

                      <p className="mt-1 text-sm text-muted-foreground">
                        Vos factures apparaîtront ici après votre premier
                        paiement.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedInvoices.map((invoice) => (
                  <TableRow key={invoice.id} className="hover:bg-slate-50">
                    <TableCell className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {invoice.number || invoice.id}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        Facture client
                      </p>
                    </TableCell>

                    <TableCell className="px-5 py-4">
                      {getStatusBadge(invoice.status)}
                    </TableCell>

                    <TableCell className="px-5 py-4 text-sm text-slate-600">
                      {formatDate(invoice.created)}
                    </TableCell>

                    <TableCell className="px-5 py-4 text-right font-semibold text-slate-950">
                      {formatAmount(invoice.amountPaid, invoice.currency)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {sortedInvoices.length > invoicesPerPage && (
            <div className="flex flex-col gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Page {currentPage} sur {totalPages} · {sortedInvoices.length}{' '}
                facture{sortedInvoices.length > 1 ? 's' : ''}
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage((page) => Math.max(page - 1, 1))
                  }
                  className="rounded-lg border bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Précédent
                </button>

                {Array.from({ length: totalPages }, (_, index) => {
                  const page = index + 1;
                  const active = currentPage === page;

                  return (
                    <button
                      key={page}
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className="h-9 w-9 rounded-lg text-sm font-semibold"
                      style={{
                        background: active ? primaryColor : 'white',
                        color: active ? 'white' : '#334155',
                        border: active ? 'none' : '1px solid #e2e8f0',
                      }}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() =>
                    setCurrentPage((page) => Math.min(page + 1, totalPages))
                  }
                  className="rounded-lg px-3 py-2 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
                  style={{ background: primaryColor }}
                >
                  Suivant
                </button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BillingClientPage;