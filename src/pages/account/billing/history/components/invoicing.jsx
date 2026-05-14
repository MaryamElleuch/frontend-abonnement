import { useEffect, useMemo, useState, useRef } from 'react';
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { Download, ExternalLink, FileText, Settings2, PenLine, CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardFooter,
  CardHeader,
  CardTable,
  CardTitle,
  CardToolbar,
} from '@/components/ui/card';
import { DataGrid, useDataGrid } from '@/components/ui/data-grid';
import { DataGridColumnHeader } from '@/components/ui/data-grid-column-header';
import { DataGridColumnVisibility } from '@/components/ui/data-grid-column-visibility';
import { DataGridPagination } from '@/components/ui/data-grid-pagination';
import {
  DataGridTable,
  DataGridTableRowSelect,
  DataGridTableRowSelectAll,
} from '@/components/ui/data-grid-table';
import { Input } from '@/components/ui/input';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import {
  getEntrepriseInvoices,
} from '@/services/entrepriseService';
import { 
  getContratPdfLink, 
  generateContratPdf, 
  getContratPdfUrl 
} from '@/services/contratService';

// Service de signature (intégré directement)
const API_URL = 'http://localhost:3000';
const CONTRAT_API_URL = `${API_URL}/contrats`;

const getAuthHeaders = () => {
  const token = localStorage.getItem('accessToken') || localStorage.getItem('token') || localStorage.getItem('jwt');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const checkContratSigned = async (contratId) => {
  try {
    const response = await fetch(`${CONTRAT_API_URL}/${contratId}/signature-status`, {
      headers: getAuthHeaders(),
    });
    if (response.ok) {
      return await response.json();
    }
    return { signed: false, signature: null };
  } catch (error) {
    console.error('Erreur checkContratSigned:', error);
    return { signed: false, signature: null };
  }
};

const getContratSignatures = async (contratId) => {
  try {
    const response = await fetch(`${CONTRAT_API_URL}/${contratId}/signatures`, {
      headers: getAuthHeaders(),
    });
    if (response.ok) {
      return await response.json();
    }
    return [];
  } catch (error) {
    console.error('Erreur getContratSignatures:', error);
    return [];
  }
};

const signContrat = async (contratId, signatureImage, token = null) => {
  try {
    const payload = { signatureImage };
    const headers = getAuthHeaders();
    headers['Content-Type'] = 'application/json';
    
    const url = token 
      ? `${CONTRAT_API_URL}/${contratId}/public-sign`
      : `${CONTRAT_API_URL}/${contratId}/sign`;
    
    const body = token ? { signatureImage, token } : payload;
    
    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Erreur lors de la signature');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Erreur signContrat:', error);
    throw error;
  }
};

// Composant SignaturePad intégré
const SignaturePadModal = ({ open, onClose, onSave, loading }) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);

  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  const setCanvasRef = (canvas) => {
    if (canvas) {
      canvasRef.current = canvas;
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initCanvas();
    }
  };

  const startDrawing = (e) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX || (e.touches?.[0]?.clientX);
    const clientY = e.clientY || (e.touches?.[0]?.clientY);
    const x = (clientX || 0) - rect.left;
    const y = (clientY || 0) - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const draw = (e) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const clientX = e.clientX || (e.touches?.[0]?.clientX);
    const clientY = e.clientY || (e.touches?.[0]?.clientY);
    const x = (clientX || 0) - rect.left;
    const y = (clientY || 0) - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
    
    setIsEmpty(false);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.beginPath();
    }
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'white';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      setIsEmpty(true);
    }
  };

  const handleSave = () => {
    if (canvasRef.current && !isEmpty) {
      const signatureData = canvasRef.current.toDataURL('image/png');
      onSave(signatureData);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Signature du contrat</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="border rounded-lg p-4 bg-white">
            <canvas
              ref={setCanvasRef}
              className="w-full h-48 border rounded cursor-crosshair"
              style={{ touchAction: 'none', background: 'white' }}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
            />
          </div>
          <div className="flex justify-between items-center">
            <Button variant="outline" onClick={handleClear} type="button">
              Effacer
            </Button>
            <p className="text-sm text-muted-foreground">
              Signez dans le cadre ci-dessus
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Annuler
          </Button>
          <Button onClick={handleSave} disabled={loading || isEmpty}>
            {loading ? 'Signature en cours...' : 'Valider la signature'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// Composant principal Invoicing
const Invoicing = ({ entreprise }) => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openingContract, setOpeningContract] = useState(false);
  const [error, setError] = useState(null);
  
  // États pour la signature
  const [signatureDialogOpen, setSignatureDialogOpen] = useState(false);
  const [signingContract, setSigningContract] = useState(false);
  const [contractSigned, setContractSigned] = useState(false);
  const [contractSignatures, setContractSignatures] = useState([]);
  const [checkingSignature, setCheckingSignature] = useState(false);

  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 5,
  });
  const [sorting, setSorting] = useState([{ id: 'dateRaw', desc: true }]);

  useEffect(() => {
    fetchInvoices();
  }, []);

useEffect(() => {
  if (entreprise?.id) {
    checkSignatureStatus();
  }
}, [entreprise]);
  const fetchInvoices = async () => {
    try {
      setLoading(true);
      setError(null);

      const entrepriseId = localStorage.getItem('entrepriseId') || localStorage.getItem('currentEntrepriseId');

      if (!entrepriseId) {
        console.error('Aucun entrepriseId trouvé dans localStorage');
        setInvoices([]);
        setError('Aucune entreprise trouvée');
        return;
      }

      const data = await getEntrepriseInvoices(entrepriseId);
      setInvoices(Array.isArray(data) ? data : []);
      
      if (Array.isArray(data) && data.length === 0) {
        setError('Aucune facture trouvée');
      }
    } catch (error) {
      console.error('Erreur chargement factures:', error);
      setInvoices([]);
      setError('Erreur lors du chargement des factures');
    } finally {
      setLoading(false);
    }
  };

  const checkSignatureStatus = async () => {
    const contratId = getContratId();
    if (!contratId) return;

    setCheckingSignature(true);
    try {
      const status = await checkContratSigned(contratId);
      setContractSigned(status.signed);
      
      if (status.signed) {
        const signatures = await getContratSignatures(contratId);
        setContractSignatures(signatures || []);
      }
    } catch (error) {
      console.error('Erreur lors de la vérification de signature:', error);
    } finally {
      setCheckingSignature(false);
    }
  };

  const getContratId = () => {
    const sources = [
      entreprise?.contrat?.id,
      entreprise?.id,
      localStorage.getItem('contratId'),
      localStorage.getItem('currentContratId'),
      localStorage.getItem('entrepriseId'),
      sessionStorage.getItem('contratId')
    ];
    
    for (const source of sources) {
      if (source && source !== 'null' && source !== 'undefined' && source !== '') {
        console.log('✅ ContratId trouvé:', source);
        return source;
      }
    }
    
    console.warn('⚠️ Aucun contratId valide trouvé');
    return null;
  };

  const contratId = getContratId();

  const handleViewContrat = async () => {
    try {
      setOpeningContract(true);
      setError(null);

      let finalContratId = contratId;
      
      if (!finalContratId) {
        finalContratId = localStorage.getItem('contratId');
      }

      console.log('🔍 Ouverture contrat ID:', finalContratId);

      if (!finalContratId || finalContratId === 'null' || finalContratId === 'undefined') {
        alert('Aucun contrat trouvé pour cette entreprise.');
        return;
      }

      try {
        await generateContratPdf(finalContratId);
        console.log('✅ PDF généré avec succès');
      } catch (genError) {
        console.warn('Erreur lors de la génération:', genError);
      }

      const linkResponse = await getContratPdfLink(finalContratId);
      console.log('📄 Lien PDF:', linkResponse);
      
      if (linkResponse?.url) {
        window.open(linkResponse.url, '_blank');
      } else {
        const pdfUrl = getContratPdfUrl(finalContratId);
        window.open(pdfUrl, '_blank');
      }
      
    } catch (err) {
      console.error('❌ Erreur:', err);
      let errorMessage = "Impossible d'ouvrir le contrat. ";
      if (err.response?.status === 404) {
        errorMessage = "Contrat non trouvé.";
      } else if (err.response?.status === 403) {
        errorMessage = "Accès refusé.";
      } else if (err.response?.status === 401) {
        errorMessage = "Veuillez vous reconnecter.";
      } else {
        errorMessage += err.response?.data?.message || err.message;
      }
      alert(errorMessage);
    } finally {
      setOpeningContract(false);
    }
  };

  const handleOpenSignature = () => {
    if (contractSigned) {
      alert('Ce contrat est déjà signé');
      return;
    }
    setSignatureDialogOpen(true);
  };

  const handleSaveSignature = async (signatureData) => {
    const finalContratId = contratId;
    
    if (!finalContratId) {
      alert('Aucun contrat trouvé');
      setSignatureDialogOpen(false);
      return;
    }

    setSigningContract(true);
    try {
      const result = await signContrat(finalContratId, signatureData);
      
      if (result.success) {
        setContractSigned(true);
        setSignatureDialogOpen(false);
        
        const signatures = await getContratSignatures(finalContratId);
        setContractSignatures(signatures || []);
        
        await generateContratPdf(finalContratId);
        
        alert(result.message || 'Contrat signé avec succès !');
        
        if (window.confirm('Voulez-vous voir le contrat signé ?')) {
          await handleViewContrat();
        }
      } else {
        alert('Erreur lors de la signature');
      }
    } catch (error) {
      console.error('Erreur signature:', error);
      alert(error.message || 'Erreur lors de la signature');
    } finally {
      setSigningContract(false);
    }
  };

  const ColumnInputFilter = ({ column }) => {
    return (
      <Input
        placeholder="Filtrer..."
        value={column.getFilterValue() ?? ''}
        onChange={(event) => column.setFilterValue(event.target.value)}
        size="sm"
        className="max-w-40"
      />
    );
  };

  const formatDate = (unix) => {
    if (!unix) return '-';
    return new Date(unix * 1000).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const formatAmount = (amount, currency = 'EUR') => {
    const value = Number(amount || 0) / 100;
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: currency.toUpperCase(),
    }).format(value);
  };

  const mapStatus = (status) => {
    switch (status) {
      case 'paid':
        return { label: 'Payé', variant: 'success' };
      case 'open':
        return { label: 'En attente', variant: 'warning' };
      case 'draft':
        return { label: 'Brouillon', variant: 'secondary' };
      case 'void':
        return { label: 'Annulé', variant: 'destructive' };
      case 'uncollectible':
        return { label: 'Impayé', variant: 'warning' };
      default:
        return { label: status || 'Inconnu', variant: 'secondary' };
    }
  };

  const rows = useMemo(() => {
    return invoices.map((invoice, index) => {
      const statusObj = mapStatus(invoice.status);

      return {
        id: invoice.id || invoice.number || `invoice-${index}`,
        invoice: invoice.number || invoice.id || `Facture-${index + 1}`,
        label: statusObj.label,
        status: statusObj.variant,
        date: formatDate(invoice.created),
        dateRaw: invoice.created || 0,
        dueDate: formatDate(invoice.periodEnd),
        amount: formatAmount(
          invoice.amountPaid ?? invoice.amountDue ?? 0,
          invoice.currency || 'EUR'
        ),
        pdf: invoice.pdf,
        hostedInvoiceUrl: invoice.hostedInvoiceUrl,
      };
    });
  }, [invoices]);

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
        size: 48,
      },
      {
        id: 'invoice',
        accessorFn: (row) => row.invoice,
        header: ({ column }) => (
          <DataGridColumnHeader
            title="Facture"
            filter={<ColumnInputFilter column={column} />}
            column={column}
          />
        ),
        cell: (info) => info.row.original.invoice,
        enableSorting: true,
        size: 210,
      },
      {
        id: 'label',
        accessorFn: (row) => row.label,
        header: ({ column }) => (
          <DataGridColumnHeader title="Statut" column={column} />
        ),
        cell: (info) => {
          const variant = info.row.original.status;
          return (
            <Badge variant={variant} appearance="light">
              {info.row.original.label}
            </Badge>
          );
        },
        enableSorting: true,
        size: 150,
      },
      {
        id: 'dateRaw',
        accessorFn: (row) => row.dateRaw,
        header: ({ column }) => (
          <DataGridColumnHeader title="Date" column={column} />
        ),
        cell: (info) => info.row.original.date,
        enableSorting: true,
        size: 170,
      },
      {
        id: 'dueDate',
        accessorFn: (row) => row.dueDate,
        header: ({ column }) => (
          <DataGridColumnHeader title="Date d'échéance" column={column} />
        ),
        cell: (info) => info.row.original.dueDate,
        enableSorting: true,
        size: 170,
      },
      {
        id: 'amount',
        accessorFn: (row) => row.amount,
        header: ({ column }) => (
          <DataGridColumnHeader title="Montant" column={column} />
        ),
        cell: (info) => info.row.original.amount,
        enableSorting: true,
        size: 160,
      },
      {
        id: 'actions',
        header: () => '',
        enableSorting: false,
        cell: ({ row }) => {
          const invoice = row.original;

          return (
            <div className="flex items-center gap-2">
              {invoice.pdf && (
                <Button
                  mode="link"
                  underlined="dashed"
                  onClick={() => window.open(invoice.pdf, '_blank')}
                >
                  <Download className="size-4" />
                  Télécharger
                </Button>
              )}

              {invoice.hostedInvoiceUrl && (
                <Button
                  mode="link"
                  underlined="dashed"
                  onClick={() => window.open(invoice.hostedInvoiceUrl, '_blank')}
                >
                  <ExternalLink className="size-4" />
                  Ouvrir
                </Button>
              )}
            </div>
          );
        },
        size: 140,
      },
    ],
    []
  );

  const table = useReactTable({
    columns,
    data: rows,
    pageCount: Math.ceil((rows?.length || 0) / pagination.pageSize),
    getRowId: (row) => row.id,
    state: {
      pagination,
      sorting,
    },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  const Toolbar = () => {
    const { table } = useDataGrid();

    return (
      <CardToolbar>
        <Button
          variant="outline"
          onClick={() => {
            const pdfs = rows.map((row) => row.pdf).filter(Boolean);
            if (pdfs.length === 0) {
              alert('Aucune facture PDF disponible');
              return;
            }
            pdfs.forEach((url) => window.open(url, '_blank'));
          }}
        >
          <Download />
          Télécharger PDF
        </Button>

        <Button
          variant="outline"
          onClick={handleViewContrat}
          disabled={openingContract || !contratId}
          title={!contratId ? "Aucun contrat disponible" : "Ouvrir le contrat"}
        >
          <FileText />
          {openingContract ? 'Ouverture...' : 'Contrat PDF'}
        </Button>

        {!contractSigned && contratId && (
          <Button
            variant="outline"
            onClick={handleOpenSignature}
            disabled={signingContract || checkingSignature}
            title="Signer le contrat"
            className="border-blue-500 text-blue-600 hover:bg-blue-50"
          >
            <PenLine className="size-4" />
            {signingContract ? 'Signature...' : 'Signer le contrat'}
          </Button>
        )}

        {contractSigned && (
          <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1.5 rounded-md">
            <CheckCircle className="size-4" />
            <span className="text-sm font-medium">Contrat signé</span>
          </div>
        )}

        <DataGridColumnVisibility
          table={table}
          trigger={
            <Button variant="outline">
              <Settings2 />
              Colonnes
            </Button>
          }
        />
      </CardToolbar>
    );
  };

  useEffect(() => {
    console.log('📊 Invoicing - État:', {
      contratId,
      contractSigned,
      signaturesCount: contractSignatures.length,
      entrepriseId: entreprise?.id,
    });
  }, [contratId, contractSigned, contractSignatures, entreprise]);

  if (!loading && invoices.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Facturation</CardTitle>
        </CardHeader>
        <div className="px-6 py-8 text-center">
          <p className="text-muted-foreground">
            {error || 'Aucune facture trouvée pour cette entreprise.'}
          </p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={fetchInvoices}
          >
            Rafraîchir
          </Button>
        </div>
      </Card>
    );
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Facturation</CardTitle>
        </CardHeader>
        <div className="px-6 py-8 text-sm text-muted-foreground">
          Chargement des factures...
        </div>
      </Card>
    );
  }

  return (
    <>
      <DataGrid
        table={table}
        recordCount={rows?.length || 0}
        tableLayout={{
          columnsPinnable: true,
          columnsMovable: true,
          columnsVisibility: true,
          cellBorder: true,
        }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Facturation</CardTitle>
            <Toolbar />
          </CardHeader>

          <CardTable>
            <ScrollArea>
              <DataGridTable />
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          </CardTable>

          <CardFooter>
            <DataGridPagination />
          </CardFooter>
        </Card>
      </DataGrid>

      <SignaturePadModal
        open={signatureDialogOpen}
        onClose={() => setSignatureDialogOpen(false)}
        onSave={handleSaveSignature}
        loading={signingContract}
      />
    </>
  );
};

export { Invoicing };