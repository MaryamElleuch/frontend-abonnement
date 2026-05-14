// 'use client';

// import { useEffect, useMemo, useState } from 'react';
// import { Download, ExternalLink, Receipt } from 'lucide-react';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import {
//   Card,
//   CardFooter,
//   CardHeader,
//   CardTable,
//   CardTitle,
// } from '@/components/ui/card';
// import { DataGrid } from '@/components/ui/data-grid';
// import { DataGridColumnHeader } from '@/components/ui/data-grid-column-header';
// import { DataGridPagination } from '@/components/ui/data-grid-pagination';
// import {
//   getCoreRowModel,
//   getPaginationRowModel,
//   useReactTable,
// } from '@tanstack/react-table';
// import {
//   DataGridTable,
//   DataGridTableRowSelect,
//   DataGridTableRowSelectAll,
// } from '@/components/ui/data-grid-table';
// import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
// import { getClientInvoices } from '@/services/entrepriseService';

// const ClientInvoices = ({ client }) => {
//   const [invoices, setInvoices] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     if (!client?.id) {
//       setInvoices([]);
//       setLoading(false);
//       setError('');
//       return;
//     }

//     fetchClientInvoices(client.id);
//   }, [client?.id]);

//   const fetchClientInvoices = async (clientId) => {
//     try {
//       setLoading(true);
//       setError('');

//       const data = await getClientInvoices(clientId);
//       console.log('FACTURES CLIENT =', data);

//       setInvoices(Array.isArray(data) ? data : []);
//     } catch (err) {
//       console.error('Erreur factures client:', err);
//       setError('Impossible de charger les factures de ce client.');
//       setInvoices([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const formatDate = (unix) => {
//     if (!unix) return '-';
//     return new Date(unix * 1000).toLocaleDateString('fr-FR', {
//       day: '2-digit',
//       month: 'short',
//       year: 'numeric',
//     });
//   };

//   const formatAmount = (amount) => {
//     const value = Number(amount || 0) / 100;
//     return new Intl.NumberFormat('fr-FR', {
//       style: 'currency',
//       currency: 'EUR',
//     }).format(value);
//   };

//   const rows = useMemo(() => {
//     return invoices.map((inv) => ({
//       id: inv.id,
//       number: inv.number || inv.id,
//       status: inv.status,
//       date: formatDate(inv.created),
//       dueDate: formatDate(inv.periodEnd),
//       amount: formatAmount(inv.amountDue || inv.amountPaid),
//       pdf: inv.pdf,
//       hostedInvoiceUrl: inv.hostedInvoiceUrl,
//     }));
//   }, [invoices]);

//   const columns = useMemo(
//     () => [
//       {
//         accessorKey: 'id',
//         header: () => <DataGridTableRowSelectAll />,
//         cell: ({ row }) => <DataGridTableRowSelect row={row} />,
//         size: 50,
//       },
//       {
//         accessorKey: 'number',
//         header: ({ column }) => (
//           <DataGridColumnHeader title="N° Facture" column={column} />
//         ),
//         size: 180,
//       },
//       {
//         accessorKey: 'status',
//         header: 'Statut',
//         cell: ({ row }) => {
//           const status = row.original.status;
//           return (
//             <Badge variant={status === 'paid' ? 'success' : 'warning'}>
//               {status === 'paid' ? 'Payé' : status || 'Inconnu'}
//             </Badge>
//           );
//         },
//         size: 130,
//       },
//       {
//         accessorKey: 'date',
//         header: 'Date',
//         size: 140,
//       },
//       {
//         accessorKey: 'dueDate',
//         header: 'Échéance',
//         size: 140,
//       },
//       {
//         accessorKey: 'amount',
//         header: 'Montant',
//         size: 140,
//       },
//       {
//         id: 'actions',
//         header: '',
//         cell: ({ row }) => (
//           <div className="flex gap-2">
//             {row.original.pdf && (
//               <Button
//                 size="sm"
//                 variant="outline"
//                 onClick={() => window.open(row.original.pdf, '_blank')}
//               >
//                 <Download className="size-4" />
//               </Button>
//             )}
//             {row.original.hostedInvoiceUrl && (
//               <Button
//                 size="sm"
//                 variant="outline"
//                 onClick={() => window.open(row.original.hostedInvoiceUrl, '_blank')}
//               >
//                 <ExternalLink className="size-4" />
//               </Button>
//             )}
//           </div>
//         ),
//         size: 100,
//       },
//     ],
//     []
//   );

//   const table = useReactTable({
//     data: rows,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//   });

//   if (!client) {
//     return (
//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <Receipt className="size-5" />
//             Factures du client
//           </CardTitle>
//         </CardHeader>
//         <div className="p-12 text-center text-muted-foreground">
//           Sélectionnez un client pour voir ses factures.
//         </div>
//       </Card>
//     );
//   }

//   if (loading) {
//     return (
//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <Receipt className="size-5" />
//             Factures de {client.nomComplet || client.email}
//           </CardTitle>
//         </CardHeader>
//         <div className="p-12 text-center text-muted-foreground">
//           Chargement des factures...
//         </div>
//       </Card>
//     );
//   }

//   if (error) {
//     return (
//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <Receipt className="size-5" />
//             Factures de {client.nomComplet || client.email}
//           </CardTitle>
//         </CardHeader>
//         <div className="p-12 text-center text-red-500">{error}</div>
//       </Card>
//     );
//   }

//   if (!rows.length) {
//     return (
//       <Card>
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <Receipt className="size-5" />
//             Factures de {client.nomComplet || client.email}
//           </CardTitle>
//         </CardHeader>
//         <div className="p-12 text-center text-muted-foreground">
//           Aucune facture disponible pour ce client.
//         </div>
//       </Card>
//     );
//   }

//   return (
//     <Card>
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2">
//           <Receipt className="size-5" />
//           Factures de {client.nomComplet || client.email}
//         </CardTitle>
//       </CardHeader>

//       <DataGrid table={table} recordCount={rows.length}>
//         <CardTable>
//           <ScrollArea>
//             <DataGridTable />
//             <ScrollBar orientation="horizontal" />
//           </ScrollArea>
//         </CardTable>

//         <CardFooter>
//           <DataGridPagination />
//         </CardFooter>
//       </DataGrid>
//     </Card>
//   );
// };

// export { ClientInvoices };
'use client';

import { useEffect, useMemo, useState } from 'react';
import { Download, ExternalLink, Receipt, FileText, CreditCard, Calendar, Euro } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardFooter,
  CardHeader,
  CardTable,
  CardTitle,
} from '@/components/ui/card';
import { DataGrid } from '@/components/ui/data-grid';
import { DataGridColumnHeader } from '@/components/ui/data-grid-column-header';
import { DataGridPagination } from '@/components/ui/data-grid-pagination';
import {
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
} from '@tanstack/react-table';
import {
  DataGridTable,
  DataGridTableRowSelect,
  DataGridTableRowSelectAll,
} from '@/components/ui/data-grid-table';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { getClientInvoices } from '@/services/entrepriseService';
import { motion } from 'framer-motion';

const ClientInvoices = ({ client }) => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!client?.id) {
      setInvoices([]);
      setLoading(false);
      setError('');
      return;
    }

    fetchClientInvoices(client.id);
  }, [client?.id]);

  const fetchClientInvoices = async (clientId) => {
    try {
      setLoading(true);
      setError('');

      const data = await getClientInvoices(clientId);
      console.log('FACTURES CLIENT =', data);

      setInvoices(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Erreur factures client:', err);
      setError('Impossible de charger les factures de ce client.');
      setInvoices([]);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (unix) => {
    if (!unix) return '-';

    return new Date(unix * 1000).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatAmount = (amount) => {
    const value = Number(amount || 0) / 100;

    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
    }).format(value);
  };

  const rows = useMemo(() => {
    return invoices.map((inv) => ({
      id: inv.id,
      number: inv.number || inv.id,
      status: inv.status,
      date: formatDate(inv.created),
      dueDate: formatDate(inv.periodEnd),
      amount: formatAmount(inv.amountDue || inv.amountPaid),
      pdf: inv.pdf,
      hostedInvoiceUrl: inv.hostedInvoiceUrl,
    }));
  }, [invoices]);

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: () => <DataGridTableRowSelectAll />,
        cell: ({ row }) => <DataGridTableRowSelect row={row} />,
        size: 50,
      },
      {
        accessorKey: 'number',
        header: ({ column }) => (
          <DataGridColumnHeader title="N° Facture" column={column} />
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-orange-400" />
            <span className="font-mono text-sm font-medium text-gray-900">
              {row.original.number}
            </span>
          </div>
        ),
        size: 200,
      },
      {
        accessorKey: 'status',
        header: 'Statut',
        cell: ({ row }) => {
          const status = row.original.status;
          const isPaid = status === 'paid';
          
          return (
            <Badge 
              className={`border-0 px-3 py-1 text-xs font-medium ${
                isPaid 
                  ? 'bg-green-50 text-green-700' 
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <div className={`h-1.5 w-1.5 rounded-full ${isPaid ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                {isPaid ? 'Payé' : status || 'En attente'}
              </div>
            </Badge>
          );
        },
        size: 130,
      },
      {
        accessorKey: 'date',
        header: ({ column }) => (
          <DataGridColumnHeader title="Date" column={column} />
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="h-3.5 w-3.5 text-gray-400" />
            {row.original.date}
          </div>
        ),
        size: 150,
      },
      {
        accessorKey: 'dueDate',
        header: ({ column }) => (
          <DataGridColumnHeader title="Échéance" column={column} />
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="h-3.5 w-3.5 text-gray-400" />
            {row.original.dueDate}
          </div>
        ),
        size: 150,
      },
      {
        accessorKey: 'amount',
        header: ({ column }) => (
          <DataGridColumnHeader title="Montant" column={column} />
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Euro className="h-3.5 w-3.5 text-gray-400" />
            <span className="font-semibold text-gray-900">
              {row.original.amount}
            </span>
          </div>
        ),
        size: 140,
      },
      {
        id: 'actions',
        header: '',
        cell: ({ row }) => (
          <div className="flex gap-2">
            {row.original.pdf && (
              <Button
                size="sm"
                variant="outline"
                className="h-8 w-8 rounded-lg border-gray-200 p-0 transition-all duration-200 hover:border-green-200 hover:bg-green-50 hover:text-green-600"
                onClick={() => window.open(row.original.pdf, '_blank')}
              >
                <Download className="h-3.5 w-3.5" />
              </Button>
            )}

            {row.original.hostedInvoiceUrl && (
              <Button
                size="sm"
                variant="outline"
                className="h-8 w-8 rounded-lg border-gray-200 p-0 transition-all duration-200 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                onClick={() => window.open(row.original.hostedInvoiceUrl, '_blank')}
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        ),
        size: 100,
      },
    ],
    []
  );

  const table = useReactTable({
    data: rows,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  // État de chargement
  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-2.5">
                <Receipt className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Factures client
                </h3>
                {client && (
                  <p className="text-sm text-gray-500">
                    Chargement des factures de {client.nomComplet || client.email}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center p-16">
            <div className="flex flex-col items-center gap-4">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-orange-100 border-t-orange-400"></div>
              <p className="text-sm text-gray-500">Chargement des factures...</p>
            </div>
          </div>
        </Card>
      </motion.div>
    );
  }

  // Aucun client sélectionné
  if (!client) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-gray-100 p-2.5">
                <Receipt className="h-5 w-5 text-gray-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Factures du client
                </h3>
                <p className="text-sm text-gray-500">
                  Sélectionnez un client pour voir ses factures
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center p-16 text-center">
            <div className="mb-4 rounded-full bg-gray-50 p-4">
              <Receipt className="h-8 w-8 text-gray-400" />
            </div>
            <p className="text-sm text-gray-500">
              Aucun client sélectionné
            </p>
          </div>
        </Card>
      </motion.div>
    );
  }

  // Erreur
  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gradient-to-r from-red-50 to-white px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-100 p-2.5">
                <Receipt className="h-5 w-5 text-red-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Factures de {client.nomComplet || client.email}
                </h3>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center p-16 text-center">
            <div className="mb-4 rounded-full bg-red-50 p-4">
              <FileText className="h-8 w-8 text-red-400" />
            </div>
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </Card>
      </motion.div>
    );
  }

  // Aucune facture
  if (!rows.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Card className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-orange-50 p-2.5">
                <Receipt className="h-5 w-5 text-orange-500" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Factures de {client.nomComplet || client.email}
                </h3>
                <p className="text-sm text-gray-500">
                  Historique des factures
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-16 text-center">
            <div className="mb-4 rounded-full bg-gray-50 p-4">
              <FileText className="h-8 w-8 text-gray-400" />
            </div>
            <p className="font-medium text-gray-900">Aucune facture disponible</p>
            <p className="mt-1 text-sm text-gray-500">
              Ce client n'a pas encore de facture.
            </p>
          </div>
        </Card>
      </motion.div>
    );
  }

  // Affichage des factures
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        {/* Header avec orange doux */}
        <div className="border-b border-gray-100 bg-gradient-to-r from-orange-50 via-white to-green-50 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-orange-100 p-2.5">
              <Receipt className="h-5 w-5 text-orange-500" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900">
                Factures
              </CardTitle>
              <p className="text-sm text-gray-500">
                {client.nomComplet || client.email} • {rows.length} facture{rows.length > 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Tableau */}
        <DataGrid table={table} recordCount={rows.length}>
          <CardTable>
            <ScrollArea>
              <div className="min-w-full">
                <DataGridTable className="border-separate border-spacing-0" />
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </CardTable>

          {/* Footer avec pagination */}
          <CardFooter className="border-t border-gray-100 bg-gray-50/30 px-6 py-4">
            <div className="flex w-full items-center justify-between">
              <p className="text-xs text-gray-500">
                {rows.length} facture{rows.length > 1 ? 's' : ''} au total
              </p>
              <DataGridPagination />
            </div>
          </CardFooter>
        </DataGrid>
      </Card>
    </motion.div>
  );
};

export { ClientInvoices };