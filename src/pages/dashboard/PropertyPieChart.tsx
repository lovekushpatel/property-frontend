import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PieChart as PieIcon, Loader2 } from 'lucide-react';
import api from '@/lib/api';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#6366f1', '#ec4899'];

export function PropertyPieChart() {
    const [data, setData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDist = async () => {
            try {
                const { data } = await api.get('/stats/property-dist');
                setData(data);
            } catch (e) { console.error("Err"); } 
            finally { setLoading(false); }
        };
        fetchDist();
    }, []);

    if (loading) return <Card className="glass-card h-full flex items-center justify-center h-[300px]"><Loader2 className="animate-spin text-primary" /></Card>;

  return (
    <Card className="glass-card h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><PieIcon className="w-4 h-4" /></div>
            Property Distribution
        </CardTitle>
        <CardDescription>Live inventory by category</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
            {data.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '8px' }} />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
            ) : <div className="flex h-full items-center justify-center text-muted-foreground">No properties added yet</div>}
        </div>
      </CardContent>
    </Card>
  );
}