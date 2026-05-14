// // 'use client';

// // import { useEffect, useMemo, useState } from 'react';
// // import { EllipsisVertical, Search, Receipt, Users } from 'lucide-react';
// // import { toast } from 'sonner';
// // import { toAbsoluteUrl } from '@/lib/helpers';
// // import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';

// // import {
// //   getCoreRowModel,
// //   getFilteredRowModel,
// //   getPaginationRowModel,
// //   getSortedRowModel,
// //   useReactTable,
// // } from '@tanstack/react-table';

// // import { listClientsOfMyEntreprise, deleteClientFinal } from '@/services/entrepriseService';

// // import { Badge } from '@/components/ui/badge';
// // import { Button } from '@/components/ui/button';
// // import { Card, CardFooter, CardHeader, CardHeading, CardTable, CardToolbar } from '@/components/ui/card';
// // import { DataGrid } from '@/components/ui/data-grid';
// // import { DataGridColumnHeader } from '@/components/ui/data-grid-column-header';
// // import { DataGridPagination } from '@/components/ui/data-grid-pagination';
// // import {
// //   DataGridTable,
// //   DataGridTableRowSelect,
// //   DataGridTableRowSelectAll,
// // } from '@/components/ui/data-grid-table';
// // import {
// //   DropdownMenu,
// //   DropdownMenuContent,
// //   DropdownMenuItem,
// //   DropdownMenuSeparator,
// //   DropdownMenuTrigger,
// // } from '@/components/ui/dropdown-menu';
// // import { Input } from '@/components/ui/input';
// // import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
// // import { TeamInfo } from './team-info';
// // import { ClientInvoices } from './ClientInvoices';   // ← Import important

// // const Members = () => {
// //   const [clients, setClients] = useState([]);
// //   const [selectedClient, setSelectedClient] = useState(null);
// //   const [activeView, setActiveView] = useState('info'); // 'info' ou 'invoices'
// //   const [loading, setLoading] = useState(true);
// //   const [searchQuery, setSearchQuery] = useState('');

// //   const fetchClients = async () => {
// //     try {
// //       setLoading(true);
// //       const data = await listClientsOfMyEntreprise();
// //       setClients(data || []);
// //     } catch (error) {
// //       console.error('Erreur chargement clients:', error);
// //       toast.error('Impossible de charger la liste des clients');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchClients();
// //   }, []);

// //   const filteredData = useMemo(() => {
// //     if (!searchQuery) return clients;
// //     const q = searchQuery.toLowerCase();
// //     return clients.filter((client) =>
// //       client.nomComplet?.toLowerCase().includes(q) ||
// //       client.email?.toLowerCase().includes(q)
// //     );
// //   }, [clients, searchQuery]);

// //   const handleRowClick = (client) => {
// //     setSelectedClient(client);
// //     setActiveView('info'); // Par défaut on affiche les infos
// //   };

// //   const handleViewInvoices = (client) => {
// //     setSelectedClient(client);
// //     setActiveView('invoices');
// //   };

// //   const columns = useMemo(() => [
// //     {
// //       accessorKey: 'id',
// //       header: () => <DataGridTableRowSelectAll />,
// //       cell: ({ row }) => <DataGridTableRowSelect row={row} />,
// //       size: 50,
// //     },
// //     {
// //       id: 'member',
// //       accessorFn: (row) => row,
// //       header: ({ column }) => <DataGridColumnHeader title="Client" column={column} />,
// //       cell: ({ row }) => (
// //         <div 
// //           className="flex items-center gap-3 cursor-pointer hover:bg-muted/50 p-1 rounded"
// //           onClick={() => handleRowClick(row.original)}
// //         >
// //           <img
// //             src={toAbsoluteUrl('/media/avatars/300-1.png')}
// //             className="h-9 w-9 rounded-full"
// //             alt=""
// //           />
// //           <div>
// //             <div className="font-medium">{row.original.nomComplet || '—'}</div>
// //             <div className="text-sm text-muted-foreground">{row.original.email}</div>
// //           </div>
// //         </div>
// //       ),
// //       size: 280,
// //     },
// //     {
// //       accessorKey: 'statut',
// //       header: ({ column }) => <DataGridColumnHeader title="Statut" column={column} />,
// //       cell: ({ row }) => (
// //         <Badge variant={row.original.statut === 'ACTIF' ? 'success' : 'secondary'}>
// //           {row.original.statut}
// //         </Badge>
// //       ),
// //       size: 120,
// //     },
// //     {
// //       accessorKey: 'emailVerifie',
// //       header: 'Email vérifié',
// //       cell: ({ row }) => (
// //         <Badge variant={row.original.emailVerifie ? 'success' : 'outline'}>
// //           {row.original.emailVerifie ? 'Oui' : 'Non'}
// //         </Badge>
// //       ),
// //       size: 130,
// //     },
// //     {
// //       accessorKey: 'dateCreation',
// //       header: ({ column }) => <DataGridColumnHeader title="Date d’inscription" column={column} />,
// //       cell: ({ row }) => new Date(row.original.dateCreation).toLocaleDateString('fr-FR'),
// //       size: 160,
// //     },
// //     {
// //       id: 'actions',
// //       header: '',
// //       cell: ({ row }) => (
// //         <ActionsCell 
// //           row={row} 
// //           onRefresh={fetchClients} 
// //           onViewInvoices={handleViewInvoices}
// //         />
// //       ),
// //       size: 110,
// //     },
// //   ], []);

// //   const table = useReactTable({
// //     data: filteredData,
// //     columns,
// //     getCoreRowModel: getCoreRowModel(),
// //     getPaginationRowModel: getPaginationRowModel(),
// //     getSortedRowModel: getSortedRowModel(),
// //     getFilteredRowModel: getFilteredRowModel(),
// //   });

// //   return (
// //     <div className="space-y-6">
// //       {/* En-tête avec switch entre Infos et Factures */}
// //       {selectedClient && (
// //         <div className="flex gap-2 border-b pb-3">
// //           <Button
// //             variant={activeView === 'info' ? 'default' : 'outline'}
// //             onClick={() => setActiveView('info')}
// //           >
// //             <Users className="mr-2 size-4" />
// //             Informations
// //           </Button>
// //           <Button
// //             variant={activeView === 'invoices' ? 'default' : 'outline'}
// //             onClick={() => setActiveView('invoices')}
// //           >
// //             <Receipt className="mr-2 size-4" />
// //             Factures
// //           </Button>
// //         </div>
// //       )}

// //       {/* Affichage conditionnel */}
// //       {activeView === 'info' ? (
// //         <TeamInfo selectedClient={selectedClient} isClientMode={true} />
// //       ) : (
// //         <ClientInvoices client={selectedClient} />
// //       )}

// //       {/* Tableau des clients */}
// //       <DataGrid table={table} recordCount={filteredData.length}>
// //         <Card>
// //           <CardHeader>
// //             <CardHeading>Clients de l’entreprise</CardHeading>
// //             <CardToolbar>
// //               <div className="relative w-72">
// //                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
// //                 <Input
// //                   placeholder="Rechercher un client..."
// //                   value={searchQuery}
// //                   onChange={(e) => setSearchQuery(e.target.value)}
// //                   className="pl-10"
// //                 />
// //               </div>
// //             </CardToolbar>
// //           </CardHeader>

// //           <CardTable>
// //             <ScrollArea>
// //               <DataGridTable />
// //               <ScrollBar orientation="horizontal" />
// //             </ScrollArea>
// //           </CardTable>

// //           <CardFooter>
// //             <DataGridPagination />
// //           </CardFooter>
// //         </Card>
// //       </DataGrid>
// //     </div>
// //   );
// // };

// // function ActionsCell({ row, onRefresh, onViewInvoices }) {
// //   const { copyToClipboard } = useCopyToClipboard();

// //   const handleDelete = async () => {
// //     if (!confirm('Supprimer ce client ? Cette action est irréversible.')) return;
// //     try {
// //       await deleteClientFinal(row.original.id);
// //       toast.success('Client supprimé avec succès');
// //       onRefresh();
// //     } catch (err) {
// //       toast.error('Erreur lors de la suppression');
// //     }
// //   };

// //   return (
// //     <DropdownMenu>
// //       <DropdownMenuTrigger asChild>
// //         <Button variant="ghost" size="icon">
// //           <EllipsisVertical size={18} />
// //         </Button>
// //       </DropdownMenuTrigger>
// //       <DropdownMenuContent align="end">
// //         <DropdownMenuItem onClick={() => copyToClipboard(row.original.id)}>
// //           Copier ID
// //         </DropdownMenuItem>
        
// //         <DropdownMenuItem onClick={() => onViewInvoices(row.original)}>
// //           <Receipt className="mr-2 size-4" />
// //           Voir les factures
// //         </DropdownMenuItem>

// //         <DropdownMenuSeparator />
        
// //         <DropdownMenuItem variant="destructive" onClick={handleDelete}>
// //           Supprimer
// //         </DropdownMenuItem>
// //       </DropdownMenuContent>
// //     </DropdownMenu>
// //   );
// // }

// // export { Members };
// 'use client';

// import { useEffect, useMemo, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { EllipsisVertical, Search, Receipt } from 'lucide-react';
// import { toast } from 'sonner';
// import { toAbsoluteUrl } from '@/lib/helpers';
// import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';

// import {
//   getCoreRowModel,
//   getFilteredRowModel,
//   getPaginationRowModel,
//   getSortedRowModel,
//   useReactTable,
// } from '@tanstack/react-table';

// import {
//   listClientsOfMyEntreprise,
//   deleteClientFinal,
// } from '@/services/entrepriseService';

// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import {
//   Card,
//   CardFooter,
//   CardHeader,
//   CardHeading,
//   CardTable,
//   CardToolbar,
// } from '@/components/ui/card';
// import { DataGrid } from '@/components/ui/data-grid';
// import { DataGridColumnHeader } from '@/components/ui/data-grid-column-header';
// import { DataGridPagination } from '@/components/ui/data-grid-pagination';
// import {
//   DataGridTable,
//   DataGridTableRowSelect,
//   DataGridTableRowSelectAll,
// } from '@/components/ui/data-grid-table';
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from '@/components/ui/dropdown-menu';
// import { Input } from '@/components/ui/input';
// import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

// const Members = () => {
//   const navigate = useNavigate();

//   const [clients, setClients] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState('');

//   const fetchClients = async () => {
//     try {
//       setLoading(true);
//       const data = await listClientsOfMyEntreprise();
//       setClients(data || []);
//     } catch (error) {
//       console.error('Erreur chargement clients:', error);
//       toast.error('Impossible de charger la liste des clients');
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchClients();
//   }, []);

//   const filteredData = useMemo(() => {
//     if (!searchQuery) return clients;

//     const q = searchQuery.toLowerCase();

//     return clients.filter(
//       (client) =>
//         client.nomComplet?.toLowerCase().includes(q) ||
//         client.email?.toLowerCase().includes(q)
//     );
//   }, [clients, searchQuery]);

//   const handleRowClick = (client) => {
//     navigate('/entreprise/abonnements-clients', {
//       state: { client },
//     });
//   };

//   const handleViewInvoices = (client) => {
//     navigate('/entreprise/factures-clients', {
//       state: { client },
//     });
//   };

//   const columns = useMemo(
//     () => [
//       {
//         accessorKey: 'id',
//         header: () => <DataGridTableRowSelectAll />,
//         cell: ({ row }) => <DataGridTableRowSelect row={row} />,
//         size: 50,
//       },
//       {
//         id: 'member',
//         accessorFn: (row) => row,
//         header: ({ column }) => (
//           <DataGridColumnHeader title="Client" column={column} />
//         ),
//         cell: ({ row }) => (
//           <div
//             className="flex items-center gap-3 cursor-pointer hover:bg-muted/50 p-1 rounded"
//             onClick={() => handleRowClick(row.original)}
//           >
//             <img
//               src={toAbsoluteUrl('/media/avatars/300-1.png')}
//               className="h-9 w-9 rounded-full"
//               alt=""
//             />
//             <div>
//               <div className="font-medium">
//                 {row.original.nomComplet || '—'}
//               </div>
//               <div className="text-sm text-muted-foreground">
//                 {row.original.email}
//               </div>
//             </div>
//           </div>
//         ),
//         size: 280,
//       },
//       {
//         accessorKey: 'statut',
//         header: ({ column }) => (
//           <DataGridColumnHeader title="Statut" column={column} />
//         ),
//         cell: ({ row }) => (
//           <Badge
//             variant={row.original.statut === 'ACTIF' ? 'success' : 'secondary'}
//           >
//             {row.original.statut}
//           </Badge>
//         ),
//         size: 120,
//       },
//       {
//         accessorKey: 'emailVerifie',
//         header: 'Email vérifié',
//         cell: ({ row }) => (
//           <Badge variant={row.original.emailVerifie ? 'success' : 'outline'}>
//             {row.original.emailVerifie ? 'Oui' : 'Non'}
//           </Badge>
//         ),
//         size: 130,
//       },
//       {
//         accessorKey: 'dateCreation',
//         header: ({ column }) => (
//           <DataGridColumnHeader title="Date d’inscription" column={column} />
//         ),
//         cell: ({ row }) =>
//           row.original.dateCreation
//             ? new Date(row.original.dateCreation).toLocaleDateString('fr-FR')
//             : '—',
//         size: 160,
//       },
//       {
//         id: 'actions',
//         header: '',
//         cell: ({ row }) => (
//           <ActionsCell
//             row={row}
//             onRefresh={fetchClients}
//             onViewInvoices={handleViewInvoices}
//           />
//         ),
//         size: 110,
//       },
//     ],
//     []
//   );

//   const table = useReactTable({
//     data: filteredData,
//     columns,
//     getCoreRowModel: getCoreRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     getFilteredRowModel: getFilteredRowModel(),
//   });

//   return (
//     <div className="space-y-6">
//       <DataGrid table={table} recordCount={filteredData.length}>
//         <Card>
//           <CardHeader>
//             <CardHeading>Clients de l’entreprise</CardHeading>
//             <CardToolbar>
//               <div className="relative w-72">
//                 <Search
//                   className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
//                   size={18}
//                 />
//                 <Input
//                   placeholder="Rechercher un client..."
//                   value={searchQuery}
//                   onChange={(e) => setSearchQuery(e.target.value)}
//                   className="pl-10"
//                 />
//               </div>
//             </CardToolbar>
//           </CardHeader>

//           <CardTable>
//             <ScrollArea>
//               <DataGridTable />
//               <ScrollBar orientation="horizontal" />
//             </ScrollArea>
//           </CardTable>

//           <CardFooter>
//             <DataGridPagination />
//           </CardFooter>
//         </Card>
//       </DataGrid>
//     </div>
//   );
// };

// function ActionsCell({ row, onRefresh, onViewInvoices }) {
//   const { copyToClipboard } = useCopyToClipboard();

//   const handleDelete = async () => {
//     if (!confirm('Supprimer ce client ? Cette action est irréversible.')) return;

//     try {
//       await deleteClientFinal(row.original.id);
//       toast.success('Client supprimé avec succès');
//       onRefresh();
//     } catch (err) {
//       toast.error('Erreur lors de la suppression');
//     }
//   };

//   return (
//     <DropdownMenu>
//       <DropdownMenuTrigger asChild>
//         <Button variant="ghost" size="icon">
//           <EllipsisVertical size={18} />
//         </Button>
//       </DropdownMenuTrigger>

//       <DropdownMenuContent align="end">
//         <DropdownMenuItem onClick={() => copyToClipboard(row.original.id)}>
//           Copier ID
//         </DropdownMenuItem>

//         <DropdownMenuItem onClick={() => onViewInvoices(row.original)}>
//           <Receipt className="mr-2 size-4" />
//           Voir les factures
//         </DropdownMenuItem>

//         <DropdownMenuSeparator />

//         <DropdownMenuItem variant="destructive" onClick={handleDelete}>
//           Supprimer
//         </DropdownMenuItem>
//       </DropdownMenuContent>
//     </DropdownMenu>
//   );
// }

// export { Members };
'use client';

import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EllipsisVertical, Search, Receipt, Users, Plus, Filter, Download, TrendingUp, UserCheck, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { toAbsoluteUrl } from '@/lib/helpers';
import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';

import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';

import {
  listClientsOfMyEntreprise,
  archiveClientFinal ,
} from '@/services/entrepriseService';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardFooter,
  CardHeader,
  CardHeading,
  CardTable,
  CardToolbar,
} from '@/components/ui/card';
import { DataGrid } from '@/components/ui/data-grid';
import { DataGridColumnHeader } from '@/components/ui/data-grid-column-header';
import { DataGridPagination } from '@/components/ui/data-grid-pagination';
import {
  DataGridTable,
  DataGridTableRowSelect,
  DataGridTableRowSelectAll,
} from '@/components/ui/data-grid-table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const Members = () => {
  const navigate = useNavigate();

  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchClients = async () => {
    try {
      setLoading(true);
      const data = await listClientsOfMyEntreprise();
      setClients(data || []);
    } catch (error) {
      console.error('Erreur chargement clients:', error);
      toast.error('Impossible de charger la liste des clients');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const filteredData = useMemo(() => {
    if (!searchQuery) return clients;

    const q = searchQuery.toLowerCase();

    return clients.filter(
      (client) =>
        client.nomComplet?.toLowerCase().includes(q) ||
        client.email?.toLowerCase().includes(q)
    );
  }, [clients, searchQuery]);

  const handleRowClick = (client) => {
    navigate('/entreprise/abonnements-clients', {
      state: { client },
    });
  };

  const handleViewInvoices = (client) => {
    navigate('/entreprise/factures-clients', {
      state: { client },
    });
  };

  // Calcul des statistiques
  const stats = useMemo(() => {
    const total = clients.length;
    const actifs = clients.filter(c => c.statut === 'ACTIF').length;
    const nouveaux = clients.filter(c => {
      if (!c.dateCreation) return false;
      const date = new Date(c.dateCreation);
      const now = new Date();
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    }).length;
    const tauxActivite = total > 0 ? Math.round((actifs / total) * 100) : 0;
    
    return { total, actifs, nouveaux, tauxActivite };
  }, [clients]);


const getClientStatusLabel = (client) => {
  if (client.statut === 'ACTIF') return 'Actif';
  if (client.statut === 'BLOQUE') return 'Bloqué';
  return 'Inactif';
};
  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        header: () => <DataGridTableRowSelectAll />,
        cell: ({ row }) => <DataGridTableRowSelect row={row} />,
        size: 50,
      },
      {
        id: 'member',
        accessorFn: (row) => row,
        header: ({ column }) => (
          <DataGridColumnHeader title="Client" column={column} />
        ),
        cell: ({ row }) => (
          <div
            className="group flex items-center gap-4 cursor-pointer transition-all duration-200 hover:bg-gray-50 rounded-xl p-2 -m-2"
            onClick={() => handleRowClick(row.original)}
          >
            <div className="relative">
              <img
                src={toAbsoluteUrl('/media/avatars/300-1.png')}
                className="h-10 w-10 rounded-full border border-gray-200 transition-all duration-200 group-hover:border-orange-200 group-hover:shadow-md"
                alt=""
              />
              <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white"></div>
            </div>
            <div>
              <div className="font-medium text-gray-900 group-hover:text-orange-600 transition-colors duration-200">
                {row.original.nomComplet || '—'}
              </div>
              <div className="text-sm text-gray-500">
                {row.original.email}
              </div>
            </div>
          </div>
        ),
        size: 320,
      },
      {
        accessorKey: 'statut',
        header: ({ column }) => (
          <DataGridColumnHeader title="Statut" column={column} />
        ),
        cell: ({ row }) => (
          <Badge
            variant={row.original.statut === 'ACTIF' ? 'default' : 'secondary'}
            className={row.original.statut === 'ACTIF' 
              ? "bg-green-100 text-green-700 hover:bg-green-100 border-0" 
              : "bg-gray-100 text-gray-600 hover:bg-gray-100 border-0"
            }
          >
            <div className="flex items-center gap-1.5">
              <div className={`h-1.5 w-1.5 rounded-full ${row.original.statut === 'ACTIF' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
{getClientStatusLabel(row.original)}            </div>
          </Badge>
        ),
        size: 120,
      },
      {
        accessorKey: 'dateCreation',
        header: ({ column }) => (
          <DataGridColumnHeader title="Date d'inscription" column={column} />
        ),
        cell: ({ row }) => (
          <div className="flex items-center gap-2 text-gray-600">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span className="text-sm">
              {row.original.dateCreation
                ? new Date(row.original.dateCreation).toLocaleDateString('fr-FR', { year: 'numeric', month: 'short', day: 'numeric' })
                : '—'}
            </span>
          </div>
        ),
        size: 180,
      },
      {
        id: 'actions',
        header: () => <div className="text-right"></div>,
        cell: ({ row }) => (
          <ActionsCell
            row={row}
            onRefresh={fetchClients}
            onViewInvoices={handleViewInvoices}
          />
        ),
        size: 80,
      },
    ],
    []
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  return (
    <div className="-m-6 min-h-screen w-screen bg-gray-50 p-6 lg:-m-8 lg:p-8">
  <div className="w-full max-w-[calc(100vw-18rem)]">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Clients</h1>
              <p className="mt-1 text-sm text-gray-500">
                Gérez tous vos clients et leurs abonnements
              </p>
            </div>
            {/* <Button className="bg-orange-500 hover:bg-orange-600 shadow-sm transition-all duration-200 hover:shadow-md">
              <Plus className="mr-2 h-4 w-4" />
              Nouveau client
            </Button> */}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mb-8 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Total clients</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <div className="rounded-xl bg-orange-50 p-3">
                <Users className="h-6 w-6 text-orange-500" />
              </div>
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Clients actifs</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{stats.actifs}</p>
              </div>
              <div className="rounded-xl bg-green-50 p-3">
                <UserCheck className="h-6 w-6 text-green-500" />
              </div>
            </div>
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-500">Taux d'activité</span>
                <span className="font-medium text-gray-900">{stats.tauxActivite}%</span>
              </div>
              <div className="mt-1 h-1.5 w-full rounded-full bg-gray-100">
                <div 
                  className="h-1.5 rounded-full bg-gradient-to-r from-orange-400 to-orange-500 transition-all duration-500"
                  style={{ width: `${stats.tauxActivite}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Nouveaux ce mois</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{stats.nouveaux}</p>
              </div>
              <div className="rounded-xl bg-blue-50 p-3">
                <TrendingUp className="h-6 w-6 text-blue-500" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">Taux de conversion</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{stats.tauxActivite}%</p>
              </div>
              <div className="rounded-xl bg-purple-50 p-3">
                <TrendingUp className="h-6 w-6 text-purple-500" />
              </div>
            </div>
          </div>
        </div>

        {/* Data Grid Card */}
        <DataGrid table={table} recordCount={filteredData.length}>
<Card className="w-full min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">            <CardHeader className="border-b border-gray-100 px-6 py-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardHeading className="text-lg font-semibold text-gray-900">
                  Liste des clients
                  <span className="ml-2 text-sm font-normal text-gray-500">
                    ({filteredData.length} client{filteredData.length > 1 ? 's' : ''})
                  </span>
                </CardHeading>

                <CardToolbar>
                  <div className="flex gap-3">
                    <div className="relative">
                      <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        size={16}
                      />
                      <Input
                        placeholder="Rechercher un client..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="h-9 w-64 rounded-lg border-gray-200 pl-9 text-sm focus:border-orange-300 focus:ring-orange-100"
                      />
                    </div>
                    <Button variant="outline" size="sm" className="rounded-lg border-gray-200 hover:border-orange-200 hover:bg-orange-50">
                      <Filter className="mr-2 h-3.5 w-3.5" />
                      Filtres
                    </Button>
                  </div>
                </CardToolbar>
              </div>
            </CardHeader>

            <CardTable>
              <ScrollArea className="h-full">
                <div className="w-full">
  <DataGridTable className="w-full" />
</div>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </CardTable>

            <CardFooter className="border-t border-gray-100 bg-gray-50/30 px-6 py-4">
              <DataGridPagination />
            </CardFooter>
          </Card>
        </DataGrid>
      </div>
    </div>
  );
};

function ActionsCell({ row, onRefresh, onViewInvoices }) {
  const { copyToClipboard } = useCopyToClipboard();

  // const handleDelete = async () => {
  //   if (!confirm('Supprimer ce client ? Cette action est irréversible.')) return;

  //   try {
  //     await deleteClientFinal(row.original.id);
  //     toast.success('Client supprimé avec succès');
  //     onRefresh();
  //   } catch (err) {
  //     toast.error('Erreur lors de la suppression');
  //   }
  // };
const handleArchive = async () => {
  if (!confirm('Archiver ce client ?')) return;

  try {
    await archiveClientFinal(row.original.id);
    toast.success('Client archivé');
    onRefresh();
  } catch (err) {
    toast.error('Erreur');
  }
};
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="ghost" 
          size="icon" 
          className="h-8 w-8 rounded-lg hover:bg-gray-100 hover:text-gray-900"
        >
          <EllipsisVertical size={16} />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48 rounded-lg border-gray-200 shadow-lg">
        <DropdownMenuItem 
          onClick={() => onViewInvoices(row.original)}
          className="cursor-pointer text-sm"
        >
          <Receipt className="mr-2 h-4 w-4" />
          Voir les factures
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem 
          variant="destructive" 
          onClick={handleArchive}
          className="cursor-pointer text-sm"
        >
          Archiver
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export { Members };