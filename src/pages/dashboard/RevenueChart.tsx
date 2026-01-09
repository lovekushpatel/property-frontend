import { useState, useEffect } from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { IndianRupee, Loader2 } from 'lucide-react';
import api from '@/lib/api';

export function RevenueChart() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRevenue = async () => {
        try {
            const { data } = await api.get('/stats/revenue');
            setData(data);
        } catch (e) { console.error("Err"); } 
        finally { setLoading(false); }
    };
    fetchRevenue();
  }, []);

  if (loading) return <Card className="glass-card h-full flex items-center justify-center h-[300px]"><Loader2 className="animate-spin text-primary" /></Card>;

  return (
    <Card className="glass-card h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg"><IndianRupee className="w-4 h-4" /></div>
            Revenue Trend
        </CardTitle>
        <CardDescription>Monthly revenue from payments</CardDescription>
      </CardHeader>
      <CardContent className="pl-0">
        <div className="h-[300px] w-full">
            {data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                        <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                        <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }} formatter={(value: number) => [`₹${value}`, 'Revenue']} />
                        <Area type="monotone" dataKey="total" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
                    </AreaChart>
                </ResponsiveContainer>
            ) : <div className="flex h-full items-center justify-center text-muted-foreground">No revenue data yet</div>}
        </div>
      </CardContent>
    </Card>
  );
}