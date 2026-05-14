'use client';

import { useEffect, useMemo, useState } from 'react';
import { DropdownMenu } from '@radix-ui/react-dropdown-menu';
import { RiCheckboxCircleFill } from '@remixicon/react';
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { EllipsisVertical, Filter, Search, Settings2, X } from 'lucide-react';
import { Link , useNavigate } from 'react-router';
import { toast } from 'sonner';

import { useCopyToClipboard } from '@/hooks/use-copy-to-clipboard';
import { Alert, AlertIcon, AlertTitle } from '@/components/ui/alert';
import { Badge, BadgeDot } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardFooter,
  CardHeader,
  CardTable,
  CardToolbar,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { DataGrid } from '@/components/ui/data-grid';
import { DataGridColumnHeader } from '@/components/ui/data-grid-column-header';
import { DataGridColumnVisibility } from '@/components/ui/data-grid-column-visibility';
import { DataGridPagination } from '@/components/ui/data-grid-pagination';
import {
  DataGridTable,
  DataGridTableRowSelect,
  DataGridTableRowSelectAll,
} from '@/components/ui/data-grid-table';
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

import {
  getEntreprisesAvecAbonnement,
  suspendEntreprise,
} from '@/services/entrepriseService';

function ActionsCell({ row, onSuspend }) {
  const { copyToClipboard } = useCopyToClipboard();
   const navigate = useNavigate();

  const handleViewShop = () => {
    navigate(`/account/billing/enterprise/${row.original.id}/shop`);
  };
  const handleContactEntreprise = () => {
  const email = row.original.entreprise.email;

  if (!email || email === 'Non défini') {
    toast.error("Email de l'entreprise indisponible");
    return;
  }

  const subject = encodeURIComponent(
    `Contact concernant ${row.original.entreprise.nom}`
  );

  const body = encodeURIComponent(
    `Bonjour,

Je vous contacte concernant votre entreprise "${row.original.entreprise.nom}".

Cordialement,`
  );

  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
};
  const handleCopyId = () => {
    copyToClipboard(String(row.original.id));

    toast.custom(
      (t) => (
        <Alert
          variant="mono"
          icon="success"
          close={false}
          onClose={() => toast.dismiss(t)}
        >
          <AlertIcon>
            <RiCheckboxCircleFill />
          </AlertIcon>
          <AlertTitle>ID entreprise copié : {row.original.id}</AlertTitle>
        </Alert>
      ),
      {
        position: 'top-center',
      }
    );
  };

  const handleSuspend = async () => {
    const confirmed = window.confirm(
      `Suspendre l'entreprise "${row.original.entreprise.nom}" ?`
    );

    if (!confirmed) return;

    try {
      await onSuspend(row.original.id);
      toast.success('Entreprise suspendue');
    } catch (error) {
      console.error(error);
      toast.error('Erreur lors de la suspension');
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          className="size-8 rounded-full hover:bg-muted"
          mode="icon"
          variant="ghost"
        >
          <EllipsisVertical className="size-4" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent side="bottom" align="end" className="min-w-40">
        {/* <DropdownMenuItem onClick={handleCopyId}>
         Voir boutique
        </DropdownMenuItem> */}
        <DropdownMenuItem onClick={handleViewShop}>
         Voir boutique
        </DropdownMenuItem> 
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleContactEntreprise}>
  Contacter entreprise
</DropdownMenuItem>

        <DropdownMenuItem onClick={handleSuspend}>
          Suspendre
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ToolbarFilters({
  table,
  searchInput,
  setSearchInput,
  setSearchQuery,
  selectedStatuses,
  statusCounts,
  handleStatusChange,
}) {
  return (
    <CardToolbar className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher une entreprise..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="h-10 rounded-xl border-border/70 bg-background ps-9 pe-9 shadow-sm"
          />

          {searchInput.length > 0 && (
            <Button
              type="button"
              mode="icon"
              variant="ghost"
              className="absolute end-1.5 top-1/2 h-7 w-7 -translate-y-1/2 rounded-full"
              onClick={() => {
                setSearchInput('');
                setSearchQuery('');
              }}
            >
              <X className="size-4" />
            </Button>
          )}
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button type="button" variant="outline" className="h-10 rounded-xl">
              <Filter className="size-4" />
              Statut
              {selectedStatuses.length > 0 && (
                <Badge size="sm" variant="outline" className="ms-1">
                  {selectedStatuses.length}
                </Badge>
              )}
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-56 rounded-xl p-4" align="start">
            <div className="space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Filtrer par statut
              </div>

              <div className="space-y-3">
                {Object.keys(statusCounts).map((status) => (
                  <div key={status} className="flex items-center gap-2.5">
                    <Checkbox
                      id={status}
                      checked={selectedStatuses.includes(status)}
                      onCheckedChange={(checked) =>
                        handleStatusChange(checked === true, status)
                      }
                    />
                    <Label
                      htmlFor={status}
                      className="flex grow items-center justify-between gap-2 font-normal"
                    >
                      <span>{status}</span>
                      <span className="text-xs text-muted-foreground">
                        {statusCounts[status]}
                      </span>
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      <DataGridColumnVisibility
        table={table}
        trigger={
          <Button type="button" variant="outline" className="h-10 rounded-xl">
            <Settings2 className="size-4" />
            Colonnes
          </Button>
        }
      />
    </CardToolbar>
  );
}

const Members = () => {
  const [entreprises, setEntreprises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });
  const [sorting, setSorting] = useState([{ id: 'dateCreation', desc: true }]);
  const [rowSelection, setRowSelection] = useState({});
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState([]);

  useEffect(() => {
    fetchEntreprises();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim().toLowerCase());
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  // const fetchEntreprises = async () => {
  //   try {
  //     setLoading(true);
  //     const response = await getEntreprisesAvecAbonnement();

  //     const normalized = (Array.isArray(response) ? response : []).map((item) => {
  //       const owner = item.utilisateurs?.[0];
  //       const nom = item.nom || 'Non défini';
  //       const proprietaire = owner?.nomComplet || 'Non défini';
  //       const email = owner?.email || 'Non défini';
  //       const abonnementNom = item.abonnement?.nom || 'Aucun abonnement';

  //       return {
  //         id: item.id,
  //         entreprise: {
  //           nom,
  //           slug: item.slug || '-',
  //           proprietaire,
  //           email,
  //         },
  //         abonnement: {
  //           nom: abonnementNom,
  //           prix: item.abonnement?.prix ?? '-',
  //           interval: item.abonnement?.interval || '-',
  //         },
  //         paiement: {
  //           label: item.abonnement ? 'Payé' : 'Non payé',
  //           variant: item.abonnement ? 'success' : 'destructive',
  //         },
  //         statut: {
  //           label: item.statut || 'INCONNU',
  //           variant:
  //             item.statut === 'ACTIVE' || item.statut === 'ACTIF'
  //               ? 'success'
  //               : item.statut === 'SUSPENDU' || item.statut === 'SUSPENDUE'
  //               ? 'warning'
  //               : 'secondary',
  //         },
  //         dateCreation: item.dateCreation
  //           ? new Date(item.dateCreation).toLocaleDateString('fr-FR')
  //           : '-',
  //         searchText: [nom, proprietaire, email, abonnementNom]
  //           .join(' ')
  //           .toLowerCase(),
  //       };
  //     });

  //     setEntreprises(normalized);
  //   } catch (error) {
  //     console.error('Erreur chargement entreprises :', error);
  //     setEntreprises([]);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchEntreprises = async () => {
  try {
    setLoading(true);
    const response = await getEntreprisesAvecAbonnement();

    const normalized = (Array.isArray(response) ? response : []).map((item) => {
      const owner = item.utilisateurs?.[0];
      const nom = item.nom || 'Non défini';
      const proprietaire = owner?.nomComplet || 'Non défini';
      const email = owner?.email || 'Non défini';
      const abonnementNom = item.abonnement?.nom || 'Aucun abonnement';

      const contratStatut = item.contrat?.statut;
      const entrepriseStatut = item.statut;

      let statutLabel = 'INACTIF';
      let statutVariant = 'secondary';

      if (contratStatut === 'DRAFT') {
        statutLabel = 'NON SIGNE';
        statutVariant = 'warning';
      } else if (
        entrepriseStatut === 'SUSPENDU' ||
        entrepriseStatut === 'SUSPENDUE'
      ) {
        statutLabel = 'SUSPENDUE';
        statutVariant = 'destructive';
      } else if (
        contratStatut === 'SIGNED' &&
        (entrepriseStatut === 'ACTIVE' || entrepriseStatut === 'ACTIF')
      ) {
        statutLabel = 'ACTIF';
        statutVariant = 'success';
      } else if (contratStatut === 'CANCELLED') {
        statutLabel = 'Annulé';
        statutVariant = 'secondary';
      }

      return {
        id: item.id,
        entreprise: {
          nom,
          slug: item.slug || '-',
          proprietaire,
          email,
        },
        abonnement: {
          nom: abonnementNom,
          prix: item.abonnement?.prix ?? '-',
          interval: item.abonnement?.interval || '-',
        },
        paiement: {
          label: item.abonnement ? 'Payé' : 'Non payé',
          variant: item.abonnement ? 'success' : 'destructive',
        },
        statut: {
          label: statutLabel,
          variant: statutVariant,
        },
        dateCreation: item.dateCreation
          ? new Date(item.dateCreation).toLocaleDateString('fr-FR')
          : '-',
        searchText: [nom, proprietaire, email, abonnementNom]
          .join(' ')
          .toLowerCase(),
      };
    });

    setEntreprises(normalized);
  } catch (error) {
    console.error('Erreur chargement entreprises :', error);
    setEntreprises([]);
  } finally {
    setLoading(false);
  }
};
  const handleSuspendEntreprise = async (id) => {
    await suspendEntreprise(id);

    setEntreprises((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              statut: {
                label: 'SUSPENDUE',
                variant: 'destructive',
              },
            }
          : item
      )
    );
  };

  const filteredData = useMemo(() => {
    return entreprises.filter((item) => {
      const matchesStatus =
        !selectedStatuses.length ||
        selectedStatuses.includes(item.statut.label);

      const matchesSearch =
        !searchQuery || item.searchText.includes(searchQuery);

      return matchesStatus && matchesSearch;
    });
  }, [entreprises, searchQuery, selectedStatuses]);

  const statusCounts = useMemo(() => {
    return entreprises.reduce((acc, item) => {
      acc[item.statut.label] = (acc[item.statut.label] || 0) + 1;
      return acc;
    }, {});
  }, [entreprises]);

  const handleStatusChange = (checked, value) => {
    setSelectedStatuses((prev = []) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value)
    );
  };

  const columns = useMemo(
    () => [
      {
        accessorKey: 'id',
        accessorFn: (row) => row.id,
        header: () => <DataGridTableRowSelectAll />,
        cell: ({ row }) => <DataGridTableRowSelect row={row} />,
        enableSorting: false,
        enableHiding: false,
        enableResizing: false,
        size: 56,
      },
      {
        id: 'entreprise',
        accessorFn: (row) => row.entreprise,
        header: ({ column }) => (
          <DataGridColumnHeader title="Entreprise" column={column} />
        ),
        cell: ({ row }) => (
          <div className="flex flex-col gap-1 py-1">
<Link
  to={`/account/billing/enterprise/${row.original.id}`}
  className="
    flex items-center gap-1
    text-sm font-semibold 
    text-foreground
    underline underline-offset-4
    cursor-pointer
  "
>
  {row.original.entreprise.nom}
  <span className="text-xs text-muted-foreground">↗</span>
</Link>
            {/* <span className="text-sm text-secondary-foreground">
              {row.original.entreprise.proprietaire}
            </span> */}
            <span className="text-xs text-muted-foreground">
              {row.original.entreprise.email}
            </span>
          </div>
        ),
        enableSorting: true,
        size: 280,
      },
      {
        id: 'abonnement',
        accessorFn: (row) => row.abonnement,
        header: ({ column }) => (
          <DataGridColumnHeader title="Abonnement" column={column} />
        ),
        cell: ({ row }) => (
          <div className="flex flex-col gap-1 py-1">
            <span className="font-medium text-foreground">
              {row.original.abonnement.nom}
            </span>
            <span className="text-sm text-secondary-foreground">
              {row.original.abonnement.prix} EUR / {row.original.abonnement.interval}
            </span>
          </div>
        ),
        enableSorting: true,
        size: 220,
      },
      {
        id: 'paiement',
        accessorFn: (row) => row.paiement,
        header: ({ column }) => (
          <DataGridColumnHeader title="Paiement" column={column} />
        ),
        cell: ({ row }) => (
          <Badge
            size="lg"
            variant={row.original.paiement.variant}
            appearance="light"
            shape="circle"
            className="font-medium"
          >
            <BadgeDot /> {row.original.paiement.label}
          </Badge>
        ),
        enableSorting: false,
        size: 150,
      },
      {
        id: 'statut',
        accessorFn: (row) => row.statut,
        header: ({ column }) => (
          <DataGridColumnHeader title="Statut" column={column} />
        ),
        cell: ({ row }) => (
          <Badge
            size="lg"
            variant={row.original.statut.variant}
            appearance="light"
            shape="circle"
            className="font-medium"
          >
            <BadgeDot /> {row.original.statut.label}
          </Badge>
        ),
        enableSorting: false,
        size: 150,
      },
      {
        id: 'dateCreation',
        accessorFn: (row) => row.dateCreation,
        header: ({ column }) => (
          <DataGridColumnHeader title="Date de création" column={column} />
        ),
        cell: ({ row }) => (
          <span className="text-sm text-secondary-foreground">
            {row.original.dateCreation}
          </span>
        ),
        enableSorting: true,
        size: 160,
      },
      {
        id: 'actions',
        header: '',
        cell: ({ row }) => (
          <ActionsCell row={row} onSuspend={handleSuspendEntreprise} />
        ),
        enableSorting: false,
        size: 70,
      },
    ],
    []
  );

  const table = useReactTable({
    columns,
    data: filteredData,
    pageCount: Math.ceil((filteredData.length || 0) / pagination.pageSize),
    getRowId: (row) => String(row.id),
    state: {
      pagination,
      sorting,
      rowSelection,
    },
    columnResizeMode: 'onChange',
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (loading) {
    return (
      <Card className="overflow-hidden rounded-2xl border-border/60 shadow-sm">
        <div className="px-6 py-10 text-sm text-muted-foreground">
          Chargement des entreprises...
        </div>
      </Card>
    );
  }

  return (
   <div  className="-m-6 min-h-screen w-[calc(100%+3rem)] bg-gray-50 p-6 lg:-m-8 lg:w-[calc(100%+4rem)] lg:p-8"> 
     <div className="w-full max-w-none">
         <DataGrid
      table={table}
      recordCount={filteredData.length || 0}
      tableLayout={{
        columnsPinnable: true,
        columnsMovable: true,
        columnsVisibility: true,
        cellBorder: true,
      }}
    >
      <Card className="w-full overflow-hidden rounded-2xl border-border/60 shadow-sm">
        <CardHeader className="border-b bg-muted/20 px-6 py-5">
          <div className="flex items-center justify-between gap-4">
            <Badge variant="outline" className="rounded-full px-3 py-1 text-xs">
              {filteredData.length} résultat{filteredData.length > 1 ? 's' : ''}
            </Badge>
          </div>

          <ToolbarFilters
            table={table}
            searchInput={searchInput}
            setSearchInput={setSearchInput}
            setSearchQuery={setSearchQuery}
            selectedStatuses={selectedStatuses}
            statusCounts={statusCounts}
            handleStatusChange={handleStatusChange}
          />
        </CardHeader>

        <CardTable className="bg-background">
          <ScrollArea>
            <DataGridTable />
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </CardTable>

        <CardFooter className="border-t bg-muted/10 px-6 py-4">
          <DataGridPagination />
        </CardFooter>
      </Card>
    </DataGrid>
    </div>
   </div>
  );
};

export { Members };