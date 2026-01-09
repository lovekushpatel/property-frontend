import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Payment } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Search, Filter, CreditCard, Smartphone, Wallet, Check, X, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import api from '@/lib/api';
import { formatCurrency, formatDate } from '@/lib/mockData';
import { toast } from 'sonner';

const statusStyles: any = { pending: 'badge-warning', success: 'badge-success', failed: 'badge-destructive' };
const methodIcons: any = { upi: <Smartphone className="w-4 h-4" />, card: <CreditCard className="w-4 h-4" />, wallet: <Wallet className="w-4 h-4" />, manual: <Check className="w-4 h-4" /> };

export default function PaymentsPage() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const fetchPayments = async () => {
    try {
      const { data } = await api.get('/payments');
      setPayments(data);
    } catch (error) { toast.error("Error loading payments"); } 
    finally { setLoading(false); }
  };

  useEffect(() => { fetchPayments(); }, []);

  // --- New Handler ---
  const handlePaymentStatus = async (id: string, status: string) => {
      try {
          await api.patch(`/payments/${id}`, { status });
          toast.success(`Payment marked as ${status}`);
          fetchPayments();
      } catch (error) { toast.error("Update failed"); }
  };

  const filteredPayments = payments.filter((payment) => {
    const matchesSearch = payment.userName?.toLowerCase().includes(search.toLowerCase()) ||
      payment.transactionId?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <DashboardLayout title="Payments" subtitle="Track transactions">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search transaction..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-secondary/50" />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40 bg-secondary/50"><Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent><SelectItem value="all">All</SelectItem><SelectItem value="pending">Pending</SelectItem><SelectItem value="success">Success</SelectItem></SelectContent>
          </Select>
        </div>

        <div className="glass-card overflow-hidden">
          {loading ? <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-primary" /></div> :
           <Table>
            <TableHeader>
              <TableRow className="border-border/50 hover:bg-transparent">
                <TableHead>Transaction</TableHead><TableHead>User</TableHead><TableHead>Amount</TableHead><TableHead>Method</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPayments.map((payment) => (
                <TableRow key={payment.id} className="border-border/50">
                  <TableCell><p className="font-mono text-sm">{payment.transactionId || '-'}</p></TableCell>
                  <TableCell>{payment.userName}</TableCell>
                  <TableCell className="text-primary font-semibold">{formatCurrency(payment.amount)}</TableCell>
                  <TableCell><Badge variant="secondary" className="gap-1 capitalize">{methodIcons[payment.method]} {payment.method}</Badge></TableCell>
                  <TableCell><Badge className={cn('capitalize rounded-full', statusStyles[payment.status])}>{payment.status}</Badge></TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      {payment.status === 'pending' && (
                        <>
                            <Button size="sm" variant="ghost" onClick={() => handlePaymentStatus(payment.id, 'success')} className="text-success hover:bg-success/10"><Check className="w-4 h-4" /></Button>
                            <Button size="sm" variant="ghost" onClick={() => handlePaymentStatus(payment.id, 'failed')} className="text-destructive hover:bg-destructive/10"><X className="w-4 h-4" /></Button>
                        </>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>}
        </div>
      </div>
    </DashboardLayout>
  );
}