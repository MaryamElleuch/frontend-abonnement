// import { useEffect, useMemo, useState } from 'react'; // ⚠️ enlevez useRef si pas utilisé
// import {
//   getCoreRowModel,
//   getFilteredRowModel,
//   getPaginationRowModel,
//   getSortedRowModel,
//   useReactTable,
// } from '@tanstack/react-table';
// import {
//   CheckCircle,
//   FileText,
//   PenLine,
//   Settings2,
// } from 'lucide-react';

// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import {
//   Card,
//   CardFooter,
//   CardHeader,
//   CardTable,
//   CardTitle,
//   CardToolbar,
// } from '@/components/ui/card';
// import { DataGrid, useDataGrid } from '@/components/ui/data-grid';
// import { DataGridColumnHeader } from '@/components/ui/data-grid-column-header';
// import { DataGridColumnVisibility } from '@/components/ui/data-grid-column-visibility';
// import { DataGridPagination } from '@/components/ui/data-grid-pagination';
// import {
//   DataGridTable,
//   DataGridTableRowSelect,
//   DataGridTableRowSelectAll,
// } from '@/components/ui/data-grid-table';
// import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

// import { useAuth } from '@/auth/providers/AuthProvider';
// import SignaturePadModal from './SignaturePadModal';

// const API_URL = 'http://localhost:3000';
// const CONTRAT_API_URL = `${API_URL}/contrats`;

// const getAuthHeaders = () => {
//   const token = localStorage.getItem('accessToken') ||
//                 localStorage.getItem('token') ||
//                 localStorage.getItem('jwt');
//   return token ? { Authorization: `Bearer ${token}` } : {};
// };

// // ⭐ DÉCOMMENTÉ ET CORRIGÉ
// const getContratIdFromSources = (entreprise) => {
//   const sources = [
//     entreprise?.contrat?.id,
//     entreprise?.contratId,
//   ];
//   return sources.find(v => v && v !== 'null' && v !== 'undefined' && v !== '') || null;
// };

// // ⭐ DÉCOMMENTÉ
// const checkContratSigned = async (contratId) => {
//   try {
//     const res = await fetch(`${CONTRAT_API_URL}/${contratId}/status`, {
//       headers: getAuthHeaders(),
//     });
//     if (!res.ok) return { signed: false };
//     const data = await res.json();
//     return {
//       signed: data.estSigne === true || data.statut === 'SIGNED',
//     };
//   } catch (e) {
//     console.error(e);
//     return { signed: false };
//   }
// };

// const signContrat = async (contratId, signatureImage) => {
//   console.log('🔍 signContrat - signatureImage length:', signatureImage?.length);
//   console.log('🔍 signContrat - signatureImage start:', signatureImage?.substring(0, 100));
  
//   // Le backend actuel attend un champ `signature` de type data:image/png;base64,...
//   const payload = { 
//     signature: signatureImage,
//     userId: null, // Le backend devrait récupérer l'utilisateur depuis le token JWT
//     ip: null,
//     userAgent: navigator.userAgent
//   };
  
//   console.log('🔍 signContrat - payload:', { 
//     signatureLength: payload.signature?.length,
//     signatureStart: payload.signature?.substring(0, 50),
//     userAgent: payload.userAgent?.substring(0, 50)
//   });
  
//   console.log('🚀 ENVOI REQUÊTE - payload complet:', JSON.stringify(payload, null, 2));
  
//   const res = await fetch(`${CONTRAT_API_URL}/${contratId}/sign`, {
//     method: 'POST',
//     headers: {
//       ...getAuthHeaders(),
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(payload),
//   });

//   if (!res.ok) {
//     const errText = await res.text();
//     console.error('❌ signContrat - response status:', res.status);
//     console.error('❌ signContrat - response text:', errText);
    
//     let err;
//     try {
//       err = JSON.parse(errText);
//     } catch {
//       err = { message: errText };
//     }
    
//     throw new Error(err.message || 'Erreur de signature');
//   }
//   return res.json();
// };

// // ====================== COMPOSANT Invoicing COMPLET ======================
// const Invoicing = ({ entreprise, invoices = [], loading = false }) => {
//   const { role } = useAuth();
//   const contratId = useMemo(() => getContratIdFromSources(entreprise), [entreprise]);

//   const [openingContract, setOpeningContract] = useState(false);
//   const [signatureDialogOpen, setSignatureDialogOpen] = useState(false);
//   const [signingContract, setSigningContract] = useState(false);
//   const [contractSigned, setContractSigned] = useState(false);
//   const [checkingSignature, setCheckingSignature] = useState(false);

//   const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });
//   const [sorting, setSorting] = useState([{ id: 'date', desc: true }]);

//   // Vérification signature
//   useEffect(() => {
//     if (contratId) checkSignatureStatus();
//   }, [contratId]);

// const checkSignatureStatus = async () => {
//   if (!contratId) return;
  
//   setCheckingSignature(true);
//   try {
//     // ⭐ APPEL RÉEL AU BACKEND pour vérifier le statut de signature
//     const status = await checkContratSigned(contratId);
//     setContractSigned(status.signed);
//     console.log('Statut signature contrat', contratId, ':', status.signed ? 'SIGNÉ' : 'NON SIGNÉ');
//   } catch (error) {
//     console.error('Erreur vérification signature:', error);
//     setContractSigned(false);
//   } finally {
//     setCheckingSignature(false);
//   }
// };
//   // Ouvre le PDF signé si disponible, sinon le draft
// const openContratPdf = async () => {
//   if (!contratId) return;

//   const response = await fetch(`${CONTRAT_API_URL}/${contratId}/pdf`, {
//     headers: getAuthHeaders(),
//   });

//   if (!response.ok) {
//     throw new Error("Accès refusé ou contrat introuvable");
//   }

//   const blob = await response.blob();
//   const url = URL.createObjectURL(blob);
//   window.open(url, '_blank');
// };

//   const handleOpenSignature = () => {
//     if (contractSigned) {
//       alert('Ce contrat est déjà signé');
//       return;
//     }
//     setSignatureDialogOpen(true);
//   };

//   // Génère le PDF signé après la signature
// const handleSaveSignature = async (signatureData) => {
//   if (!contratId) {
//     alert('Erreur: ID de contrat manquant');
//     return;
//   }

//   if (!signatureData || signatureData.length < 100) {
//     alert('Erreur: Signature invalide ou trop courte');
//     return;
//   }

//   setSigningContract(true);
//   try {
//     console.log('🚀 Signature pour contrat:', contratId, 'avec données length:', signatureData.length);
    
//     // ⭐ APPEL RÉEL AU BACKEND pour signer le contrat
//     const result = await signContrat(contratId, signatureData);
//     console.log('✅ Contrat signé avec succès:', result);
    
//     setContractSigned(true);
//     setSignatureDialogOpen(false);
    
//     alert('✅ Contrat signé avec succès !');
    
//     if (window.confirm('Voulez-vous voir le contrat signé ?')) {
//       await openContratPdf();
//     }
    
//     // Recharger les données pour mettre à jour l'état
//     await checkSignatureStatus();
    
//   } catch (error) {
//     console.error('❌ Erreur complète signature:', error);
//     alert(`Erreur lors de la signature: ${error.message}`);
//   } finally {
//     setSigningContract(false);
//   }
// };

//   // ==================== Configuration du tableau ====================
//   const rows = useMemo(() => {
//     return invoices.map((invoice) => {
//       const createdAt = invoice.createdAt || invoice.created;
//       const dateValue = createdAt
//         ? new Date(typeof createdAt === 'number' ? createdAt * 1000 : createdAt)
//         : null;

//       const amountValue =
//         invoice.total ??
//         invoice.amount_due ??
//         invoice.amount_paid ??
//         invoice.subtotal ??
//         invoice.amount_remaining ??
//         invoice.amount ??
//         0;

//       const invoiceStatus = invoice.status || (invoice.paid ? 'paid' : 'unpaid');

//       return {
//         id: invoice.id || invoice.invoiceId || invoice._id || invoice.number || Math.random().toString(36).slice(2),
//         date: dateValue ? dateValue.toLocaleDateString('fr-FR') : '-',
//         dateRaw: dateValue ? dateValue.getTime() : 0,
//         amount:
//           amountValue !== null && amountValue !== undefined
//             ? `${(amountValue / 100).toFixed(2)} €`
//             : '-',
//         amountRaw: amountValue,
//         status: invoiceStatus,
//         pdfUrl: invoice.invoice_pdf || invoice.invoicePdf || invoice.hosted_invoice_url || invoice.pdfUrl || invoice.url || null,
//       };
//     });
//   }, [invoices]);

//   const columns = useMemo(() => [
//     {
//       accessorKey: 'date',
//       header: ({ column }) => <DataGridColumnHeader column={column} title="Date" />,
//       cell: ({ row }) => <span>{row.original.date}</span>,
//     },
//     {
//       accessorKey: 'amount',
//       header: ({ column }) => <DataGridColumnHeader column={column} title="Montant" />,
//       cell: ({ row }) => <span className="font-medium">{row.original.amount} *</span>,
//     },
//     {
//       accessorKey: 'status',
//       header: ({ column }) => <DataGridColumnHeader column={column} title="Statut" />,
//       cell: ({ row }) => {
//         const status = row.original.status;
//         const variants = {
//           paid: 'bg-green-100 text-green-800',
//           pending: 'bg-yellow-100 text-yellow-800',
//           unpaid: 'bg-red-100 text-red-800',
//         };
//         const labels = {
//           paid: 'Payée',
//           pending: 'En attente',
//           unpaid: 'Impayée',
//         };
//         return (
//           <Badge className={variants[status] || 'bg-gray-100'}>
//             {labels[status] || status}
//           </Badge>
//         );
//       },
//     },
//   ], []);

//   const table = useReactTable({
//     data: rows,
//     columns,
//     state: { pagination, sorting },
//     onPaginationChange: setPagination,
//     onSortingChange: setSorting,
//     getCoreRowModel: getCoreRowModel(),
//     getPaginationRowModel: getPaginationRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//     getFilteredRowModel: getFilteredRowModel(),
//   });

//   // ==================== Toolbar ====================
//   const Toolbar = () => (
//     <CardToolbar className="flex flex-wrap items-center gap-2">
//       <Button
//         variant="outline"
//         onClick={() => openContratPdf(contratId)}
//         disabled={openingContract || !contratId}
//       >
//         <FileText className="size-4" />
//         {openingContract ? 'Ouverture...' : (contractSigned ? 'Contrat signé' : 'Contrat PDF')}
//       </Button>

//       {!contractSigned && contratId && (
//         <Button
//           variant="outline"
//           onClick={handleOpenSignature}
//           disabled={signingContract || checkingSignature}
//           className="border-blue-500 text-blue-600 hover:bg-blue-50"
//         >
//           <PenLine className="size-4" />
//           {signingContract ? 'Signature...' : 'Signer le contrat'}
//         </Button>
//       )}

//       {contractSigned && (
//         <div className="flex items-center gap-2 rounded-md bg-green-50 px-3 py-1.5 text-green-600">
//           <CheckCircle className="size-4" />
//           <span className="text-sm font-medium">Contrat signé</span>
//         </div>
//       )}

//       <DataGridColumnVisibility
//         table={table}
//         trigger={
//           <Button variant="outline">
//             <Settings2 className="size-4" />
//             Colonnes
//           </Button>
//         }
//       />
//     </CardToolbar>
//   );

//   // ==================== Rendu ====================
//   if (loading) {
//     return (
//       <Card className="rounded-2xl shadow-sm">
//         <CardHeader><CardTitle>Facturation</CardTitle></CardHeader>
//         <div className="px-6 py-8 text-center">Chargement...</div>
//       </Card>
//     );
//   }

//   return (
//     <>
//       <DataGrid table={table} recordCount={rows.length}>
//         <Card className="rounded-2xl border shadow-sm">
//           <CardHeader className="gap-4">
//             <CardTitle>Facturat</CardTitle>
//             <Toolbar />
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

//       <SignaturePadModal
//         open={signatureDialogOpen}
//         onClose={() => setSignatureDialogOpen(false)}
//         onSave={handleSaveSignature}
//         loading={signingContract}
//       />
//     </>
//   );
// };

// export { Invoicing };
import { useEffect, useMemo, useState } from 'react'; // ⚠️ enlevez useRef si pas utilisé
import {
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { Download, ExternalLink } from 'lucide-react';
import {
  CheckCircle,
  FileText,
  PenLine,
  Settings2,
} from 'lucide-react';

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
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

import { useAuth } from '@/auth/providers/AuthProvider';
import SignaturePadModal from './SignaturePadModal';

const API_URL = 'http://localhost:3000';
const CONTRAT_API_URL = `${API_URL}/contrats`;

const getAuthHeaders = () => {
  const token = localStorage.getItem('accessToken') ||
                localStorage.getItem('token') ||
                localStorage.getItem('jwt');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// ⭐ DÉCOMMENTÉ ET CORRIGÉ
const getContratIdFromSources = (entreprise) => {
  const sources = [
    entreprise?.contrat?.id,
    entreprise?.contratId,
  ];
  return sources.find(v => v && v !== 'null' && v !== 'undefined' && v !== '') || null;
};

// ⭐ DÉCOMMENTÉ
const checkContratSigned = async (contratId) => {
  try {
    const res = await fetch(`${CONTRAT_API_URL}/${contratId}/status`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) return { signed: false };
    const data = await res.json();
    return {
      signed: data.estSigne === true || data.statut === 'SIGNED',
    };
  } catch (e) {
    console.error(e);
    return { signed: false };
  }
};

const signContrat = async (contratId, signatureImage) => {
  console.log('🔍 signContrat - signatureImage length:', signatureImage?.length);
  console.log('🔍 signContrat - signatureImage start:', signatureImage?.substring(0, 100));
  
  // Le backend actuel attend un champ `signature` de type data:image/png;base64,...
  const payload = { 
    signature: signatureImage,
    userId: null, // Le backend devrait récupérer l'utilisateur depuis le token JWT
    ip: null,
    userAgent: navigator.userAgent
  };
  
  console.log('🔍 signContrat - payload:', { 
    signatureLength: payload.signature?.length,
    signatureStart: payload.signature?.substring(0, 50),
    userAgent: payload.userAgent?.substring(0, 50)
  });
  
  console.log('🚀 ENVOI REQUÊTE - payload complet:', JSON.stringify(payload, null, 2));
  
  const res = await fetch(`${CONTRAT_API_URL}/${contratId}/sign`, {
    method: 'POST',
    headers: {
      ...getAuthHeaders(),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.error('❌ signContrat - response status:', res.status);
    console.error('❌ signContrat - response text:', errText);
    
    let err;
    try {
      err = JSON.parse(errText);
    } catch {
      err = { message: errText };
    }
    
    throw new Error(err.message || 'Erreur de signature');
  }
  return res.json();
};

// ====================== COMPOSANT Invoicing COMPLET ======================
const Invoicing = ({ entreprise, invoices = [], loading = false }) => {
  const { role } = useAuth();
  const contratId = useMemo(() => getContratIdFromSources(entreprise), [entreprise]);

  const [openingContract, setOpeningContract] = useState(false);
  const [signatureDialogOpen, setSignatureDialogOpen] = useState(false);
  const [signingContract, setSigningContract] = useState(false);
  const [contractSigned, setContractSigned] = useState(false);
  const [checkingSignature, setCheckingSignature] = useState(false);

  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 5 });
  const [sorting, setSorting] = useState([{ id: 'date', desc: true }]);

  // Vérification signature
  useEffect(() => {
    if (contratId) checkSignatureStatus();
  }, [contratId]);

const checkSignatureStatus = async () => {
  if (!contratId) return;
  
  setCheckingSignature(true);
  try {
    // ⭐ APPEL RÉEL AU BACKEND pour vérifier le statut de signature
    const status = await checkContratSigned(contratId);
    setContractSigned(status.signed);
    console.log('Statut signature contrat', contratId, ':', status.signed ? 'SIGNÉ' : 'NON SIGNÉ');
  } catch (error) {
    console.error('Erreur vérification signature:', error);
    setContractSigned(false);
  } finally {
    setCheckingSignature(false);
  }
};
  // Ouvre le PDF signé si disponible, sinon le draft
const openContratPdf = async () => {
  if (!contratId) return;

  const response = await fetch(`${CONTRAT_API_URL}/${contratId}/pdf`, {
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Accès refusé ou contrat introuvable");
  }

  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  window.open(url, '_blank');
};

  const handleOpenSignature = () => {
    if (contractSigned) {
      alert('Ce contrat est déjà signé');
      return;
    }
    setSignatureDialogOpen(true);
  };

  // Génère le PDF signé après la signature
const handleSaveSignature = async (signatureData) => {
  if (!contratId) {
    alert('Erreur: ID de contrat manquant');
    return;
  }

  if (!signatureData || signatureData.length < 100) {
    alert('Erreur: Signature invalide ou trop courte');
    return;
  }

  setSigningContract(true);
  try {
    console.log('🚀 Signature pour contrat:', contratId, 'avec données length:', signatureData.length);
    
    // ⭐ APPEL RÉEL AU BACKEND pour signer le contrat
    const result = await signContrat(contratId, signatureData);
    console.log('✅ Contrat signé avec succès:', result);
    
    setContractSigned(true);
    setSignatureDialogOpen(false);
    
    alert('✅ Contrat signé avec succès !');
    
    if (window.confirm('Voulez-vous voir le contrat signé ?')) {
      await openContratPdf();
    }
    
    // Recharger les données pour mettre à jour l'état
    await checkSignatureStatus();
    
  } catch (error) {
    console.error('❌ Erreur complète signature:', error);
    alert(`Erreur lors de la signature: ${error.message}`);
  } finally {
    setSigningContract(false);
  }
};

  // ==================== Configuration du tableau ====================
  // const rows = useMemo(() => {
  //   return invoices.map((invoice) => {
  //     const createdAt = invoice.createdAt || invoice.created;
  //     const dateValue = createdAt
  //       ? new Date(typeof createdAt === 'number' ? createdAt * 1000 : createdAt)
  //       : null;

  //     const amountValue =
  //       invoice.total ??
  //       invoice.amount_due ??
  //       invoice.amount_paid ??
  //       invoice.subtotal ??
  //       invoice.amount_remaining ??
  //       invoice.amount ??
  //       0;

  //     const invoiceStatus = invoice.status || (invoice.paid ? 'paid' : 'unpaid');

  //     return {
  //       id: invoice.id || invoice.invoiceId || invoice._id || invoice.number || Math.random().toString(36).slice(2),
  //       date: dateValue ? dateValue.toLocaleDateString('fr-FR') : '-',
  //       dateRaw: dateValue ? dateValue.getTime() : 0,
  //       amount:
  //         amountValue !== null && amountValue !== undefined
  //           ? `${(amountValue / 100).toFixed(2)} €`
  //           : '-',
  //       amountRaw: amountValue,
  //       status: invoiceStatus,
  //       pdfUrl: invoice.invoice_pdf || invoice.invoicePdf || invoice.hosted_invoice_url || invoice.pdfUrl || invoice.url || null,
  //     };
  //   });
  // }, [invoices]);

  const rows = useMemo(() => {
  return invoices.map((invoice, index) => {
    const status = invoice.status || (invoice.paid ? 'paid' : 'unpaid');

    const statusMap = {
      paid: { label: 'Payé', variant: 'success' },
      open: { label: 'En attente', variant: 'warning' },
      draft: { label: 'Brouillon', variant: 'secondary' },
      void: { label: 'Annulé', variant: 'destructive' },
      unpaid: { label: 'Impayé', variant: 'destructive' },
      uncollectible: { label: 'Impayé', variant: 'warning' },
    };

    const statusObj = statusMap[status] || {
      label: status || 'Inconnu',
      variant: 'secondary',
    };

    const createdAt = invoice.createdAt || invoice.created;
    const dateValue = createdAt
      ? new Date(typeof createdAt === 'number' ? createdAt * 1000 : createdAt)
      : null;

    const periodEnd = invoice.periodEnd || invoice.period_end;
    const dueDateValue = periodEnd
      ? new Date(typeof periodEnd === 'number' ? periodEnd * 1000 : periodEnd)
      : dateValue;

    const amountValue =
      invoice.amountPaid ??
      invoice.amountPaid ??
      invoice.amount_paid ??
      invoice.amountDue ??
      invoice.amount_due ??
      invoice.total ??
      0;

    const currency = invoice.currency || 'EUR';

    return {
      id: invoice.id || invoice.number || `invoice-${index}`,
      invoice: invoice.number || invoice.id || `Facture-${index + 1}`,
      label: statusObj.label,
      status: statusObj.variant,
      date: dateValue ? dateValue.toLocaleDateString('fr-FR') : '-',
      dateRaw: dateValue ? dateValue.getTime() : 0,
      dueDate: dueDateValue ? dueDateValue.toLocaleDateString('fr-FR') : '-',
      amount: new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: currency.toUpperCase(),
      }).format(Number(amountValue || 0) / 100),
      pdf: invoice.pdf || invoice.invoice_pdf || invoice.invoicePdf || null,
      hostedInvoiceUrl:
        invoice.hostedInvoiceUrl ||
        invoice.hosted_invoice_url ||
        invoice.url ||
        null,
    };
  });
}, [invoices]);
  // const columns = useMemo(() => [
  //   {
  //     accessorKey: 'date',
  //     header: ({ column }) => <DataGridColumnHeader column={column} title="Date" />,
  //     cell: ({ row }) => <span>{row.original.date}</span>,
  //   },
  //   {
  //     accessorKey: 'amount',
  //     header: ({ column }) => <DataGridColumnHeader column={column} title="Montant" />,
  //     cell: ({ row }) => <span className="font-medium">{row.original.amount} *</span>,
  //   },
  //   {
  //     accessorKey: 'status',
  //     header: ({ column }) => <DataGridColumnHeader column={column} title="Statut" />,
  //     cell: ({ row }) => {
  //       const status = row.original.status;
  //       const variants = {
  //         paid: 'bg-green-100 text-green-800',
  //         pending: 'bg-yellow-100 text-yellow-800',
  //         unpaid: 'bg-red-100 text-red-800',
  //       };
  //       const labels = {
  //         paid: 'Payée',
  //         pending: 'En attente',
  //         unpaid: 'Impayée',
  //       };
  //       return (
  //         <Badge className={variants[status] || 'bg-gray-100'}>
  //           {labels[status] || status}
  //         </Badge>
  //       );
  //     },
  //   },
  // ], []);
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
        <DataGridColumnHeader title="Facture" column={column} />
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
      cell: (info) => (
        <Badge variant={info.row.original.status} appearance="light">
          {info.row.original.label}
        </Badge>
      ),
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
    data: rows,
    columns,
    state: { pagination, sorting },
    onPaginationChange: setPagination,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  });

  // ==================== Toolbar ====================
  const Toolbar = () => (
    <CardToolbar className="flex flex-wrap items-center gap-2">
      <Button
        variant="outline"
        onClick={() => openContratPdf(contratId)}
        disabled={openingContract || !contratId}
      >
        <FileText className="size-4" />
        {openingContract ? 'Ouverture...' : (contractSigned ? 'Contrat signé' : 'Contrat PDF')}
      </Button>

      {!contractSigned && contratId && (
        <Button
          variant="outline"
          onClick={handleOpenSignature}
          disabled={signingContract || checkingSignature}
          className="border-blue-500 text-blue-600 hover:bg-blue-50"
        >
          <PenLine className="size-4" />
          {signingContract ? 'Signature...' : 'Signer le contrat'}
        </Button>
      )}

      {contractSigned && (
        <div className="flex items-center gap-2 rounded-md bg-green-50 px-3 py-1.5 text-green-600">
          <CheckCircle className="size-4" />
          <span className="text-sm font-medium">Contrat signé</span>
        </div>
      )}

      <DataGridColumnVisibility
        table={table}
        trigger={
          <Button variant="outline">
            <Settings2 className="size-4" />
            Colonnes
          </Button>
        }
      />
    </CardToolbar>
  );

  // ==================== Rendu ====================
  if (loading) {
    return (
      <Card className="rounded-2xl shadow-sm">
        <CardHeader><CardTitle>Facturation</CardTitle></CardHeader>
        <div className="px-6 py-8 text-center">Chargement...</div>
      </Card>
    );
  }

  return (
    <>
      {/* <DataGrid table={table} recordCount={rows.length}> */}
      <DataGrid
  table={table}
  recordCount={rows.length}
  tableLayout={{
    columnsPinnable: true,
    columnsMovable: true,
    columnsVisibility: true,
    cellBorder: true,
  }}
>
        <Card className="rounded-2xl border shadow-sm">
          <CardHeader className="gap-4">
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