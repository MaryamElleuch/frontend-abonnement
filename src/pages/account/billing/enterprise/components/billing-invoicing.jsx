import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getEntrepriseInvoices } from '@/services/entrepriseService';

const mapStripeStatus = (status) => {
  switch ((status || '').toLowerCase()) {
    case 'paid':
      return { label: 'Payée', color: 'success' };
    case 'open':
      return { label: 'Ouverte', color: 'warning' };
    case 'draft':
      return { label: 'Brouillon', color: 'secondary' };
    case 'void':
      return { label: 'Annulée', color: 'secondary' };
    case 'uncollectible':
      return { label: 'Impayée', color: 'destructive' };
    default:
      return { label: status || 'Inconnu', color: 'secondary' };
  }
};

const formatAmount = (amount, currency) => {
  const value = Number(amount || 0) / 100;
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: currency || 'EUR',
  }).format(value);
};

const formatDate = (created) => {
  if (!created) return '-';
  return new Date(created * 1000).toLocaleDateString('fr-FR');
};

const BillingInvoicing = ({ entreprise }) => {
  const [factures, setFactures] = useState([]);
  const [loading, setLoading] = useState(true);

  const [rechercheDate, setRechercheDate] = useState('');
  const [filtreStatut, setFiltreStatut] = useState('all');

  useEffect(() => {
    const fetchFactures = async () => {
      try {
        setLoading(true);

        if (!entreprise?.id) {
          setFactures([]);
          return;
        }

        const data = await getEntrepriseInvoices(entreprise.id);
        setFactures(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Erreur lors du chargement des factures Stripe :', error);
        setFactures([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFactures();
  }, [entreprise?.id]);

  const facturesFiltrees = useMemo(() => {
    const sorted = [...factures].sort((a, b) => (b.created || 0) - (a.created || 0));

    const filtered = sorted.filter((invoice) => {
      const invoiceDate = formatDate(invoice.created);
      const invoiceStatus = (invoice.status || '').toLowerCase();

      const matchesDate = rechercheDate
        ? invoiceDate.toLowerCase().includes(rechercheDate.toLowerCase())
        : true;

      const matchesStatus =
        filtreStatut === 'all' ? true : invoiceStatus === filtreStatut.toLowerCase();

      return matchesDate && matchesStatus;
    });

    return filtered.slice(0, 3);
  }, [factures, rechercheDate, filtreStatut]);

  const renderItem = (invoice, index) => {
    const statusUi = mapStripeStatus(invoice.status);

    return (
      <TableRow key={invoice.id || index}>
        <TableCell className="text-sm text-foreground">
          {invoice.hostedInvoiceUrl ? (
            <a
              href={invoice.hostedInvoiceUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary"
            >
              {invoice.number || invoice.invoice_number || invoice.id || '-'}
            </a>
          ) : (
            invoice.number || invoice.invoice_number || invoice.id || '-'
          )}
        </TableCell>

        <TableCell className="lg:text-end">
          <Badge variant={statusUi.color} appearance="light">
            {statusUi.label}
          </Badge>
        </TableCell>

        <TableCell className="text-sm text-foreground lg:text-end">
          {formatDate(invoice.created)}
        </TableCell>

        <TableCell className="text-sm text-foreground lg:text-end">
          {formatAmount(invoice.amountPaid ?? invoice.amountDue, invoice.currency)}
        </TableCell>

      </TableRow>
    );
  };

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <CardTitle>Facturation et factures</CardTitle>

        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              placeholder="Rechercher par date..."
              value={rechercheDate}
              onChange={(e) => setRechercheDate(e.target.value)}
              className="h-10 rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none"
            />
          </div>

          <select
            value={filtreStatut}
            onChange={(e) => setFiltreStatut(e.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm outline-none"
          >
            <option value="all">Tous les statuts</option>
            <option value="paid">Payée</option>
            <option value="open">Ouverte</option>
            <option value="draft">Brouillon</option>
            <option value="void">Annulée</option>
            <option value="uncollectible">Impayée</option>
          </select>

          {/* <Button variant="outline" disabled>
            <Download size={20} />
            Tout télécharger
          </Button> */}
        </div>
      </CardHeader>

      <CardContent className="kt-scrollable-x-auto p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-accent/60">
              <TableHead className="min-w-50 h-10">Facture</TableHead>
              <TableHead className="min-w-16 text-end h-10">Statut</TableHead>
              <TableHead className="min-w-30 text-end h-10">Date</TableHead>
              <TableHead className="min-w-16 text-end h-10">Montant</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-6">
                  Chargement des factures...
                </TableCell>
              </TableRow>
            ) : facturesFiltrees.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-6">
                  Aucune facture trouvée
                </TableCell>
              </TableRow>
            ) : (
              facturesFiltrees.map((invoice, index) => renderItem(invoice, index))
            )}
          </TableBody>
        </Table>
      </CardContent>

      <CardFooter className="justify-center">
        {facturesFiltrees.length > 0 && facturesFiltrees[0]?.hostedInvoiceUrl ? (
          <Button mode="link" underlined="dashed" asChild>
            <a
              href={facturesFiltrees[0].hostedInvoiceUrl}
              target="_blank"
              rel="noreferrer"
            >
              Voir la dernière facture
            </a>
          </Button>
        ) : (
          <Button mode="link" underlined="dashed" disabled>
            Voir toutes les factures
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

export { BillingInvoicing };