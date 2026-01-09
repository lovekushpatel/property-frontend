import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Mail, Phone, Calendar, CreditCard, ClipboardList } from 'lucide-react';
import api from '@/lib/api';
import { formatDate, formatCurrency } from '@/lib/mockData';
import { Loader2 } from 'lucide-react';

export default function UserDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [userLeads, setUserLeads] = useState<any[]>([]);
  const [userBookings, setUserBookings] = useState<any[]>([]);
  const [userPayments, setUserPayments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch User Info
        // Note: Real backend would have /api/user/:id, here we filter list
        const userRes = await api.get('/user/all');
        const foundUser = userRes.data.find((u: any) => u.id === id || u._id === id);
        setUser(foundUser);

        // Fetch User Activity (Ideally backend should provide this)
        // Currently filtering on frontend for demonstration
        if (foundUser) {
            const [leadsRes, bookingsRes, paymentsRes] = await Promise.all([
                api.get('/leads'),
                api.get('/bookings'),
                api.get('/payments')
            ]);

            setUserLeads(leadsRes.data.filter((l: any) => l.userId === foundUser._id || l.userId === foundUser.id));
            setUserBookings(bookingsRes.data.filter((b: any) => b.userId === foundUser._id || b.userId === foundUser.id));
            setUserPayments(paymentsRes.data.filter((p: any) => p.userId === foundUser._id || p.userId === foundUser.id));
        }

      } catch (error) {
        console.error("Error");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin" /></div>;
  if (!user) return <div className="p-10 text-center">User not found</div>;

  return (
    <DashboardLayout title="User Details" subtitle="View user history and activity">
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 pl-0 hover:pl-2 transition-all">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Users
        </Button>

        {/* User Info Card */}
        <Card className="glass-card mb-6">
            <CardContent className="pt-6">
                <div className="flex flex-col md:flex-row justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
                            {user.name[0]}
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">{user.name}</h2>
                            <p className="text-muted-foreground text-sm">ID: {user._id || user.id}</p>
                            <Badge className={`mt-2 ${user.isBlocked ? 'bg-destructive' : 'bg-success'}`}>
                                {user.isBlocked ? 'Blocked' : 'Active'}
                            </Badge>
                        </div>
                    </div>
                    <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-muted-foreground" /> {user.email}</div>
                        <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-muted-foreground" /> {user.phone}</div>
                        <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-muted-foreground" /> Joined: {formatDate(user.createdAt)}</div>
                    </div>
                </div>
            </CardContent>
        </Card>

        {/* Activity Tabs */}
        <Tabs defaultValue="leads">
            <TabsList>
                <TabsTrigger value="leads" className="gap-2"><ClipboardList className="w-4 h-4" /> Leads ({userLeads.length})</TabsTrigger>
                <TabsTrigger value="bookings" className="gap-2"><Calendar className="w-4 h-4" /> Bookings ({userBookings.length})</TabsTrigger>
                <TabsTrigger value="payments" className="gap-2"><CreditCard className="w-4 h-4" /> Payments ({userPayments.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="leads" className="mt-4 space-y-4">
                {userLeads.length === 0 ? <p className="text-muted-foreground">No leads found.</p> : userLeads.map((item: any) => (
                    <div key={item.id} className="glass-card p-4 flex justify-between items-center">
                        <div>
                            <p className="font-medium">{item.propertyTitle}</p>
                            <p className="text-xs text-muted-foreground">{formatDate(item.createdAt)}</p>
                        </div>
                        <Badge variant="outline">{item.status}</Badge>
                    </div>
                ))}
            </TabsContent>

            <TabsContent value="bookings" className="mt-4 space-y-4">
                {userBookings.length === 0 ? <p className="text-muted-foreground">No bookings found.</p> : userBookings.map((item: any) => (
                    <div key={item.id} className="glass-card p-4 flex justify-between items-center">
                        <div>
                            <p className="font-medium">{item.propertyTitle}</p>
                            <p className="text-xs text-muted-foreground">{formatDate(item.date)} at {item.time}</p>
                        </div>
                        <Badge variant={item.status === 'confirmed' ? 'default' : 'secondary'}>{item.status}</Badge>
                    </div>
                ))}
            </TabsContent>

             <TabsContent value="payments" className="mt-4 space-y-4">
                {userPayments.length === 0 ? <p className="text-muted-foreground">No payments found.</p> : userPayments.map((item: any) => (
                    <div key={item.id} className="glass-card p-4 flex justify-between items-center">
                        <div>
                            <p className="font-medium">Txn: {item.transactionId}</p>
                            <p className="text-xs text-muted-foreground">{formatDate(item.createdAt)}</p>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-primary">{formatCurrency(item.amount)}</p>
                            <Badge variant="outline" className="text-xs">{item.status}</Badge>
                        </div>
                    </div>
                ))}
            </TabsContent>
        </Tabs>

      </div>
    </DashboardLayout>
  );
}