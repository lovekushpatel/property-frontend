import { useState, useEffect } from 'react';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, TrendingUp } from 'lucide-react';
import api from '@/lib/api';

export function OverviewChart() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGraphData = async () => {
      try {
        const { data } = await api.get('/stats/graphs');
        
        // Agar backend se data empty aaye, to Dummy Data dikhao (Demo ke liye)
        if (!data || data.length === 0) {
            setData([
                { name: 'Jan', leads: 40 },
                { name: 'Feb', leads: 30 },
                { name: 'Mar', leads: 20 },
                { name: 'Apr', leads: 27 },
                { name: 'May', leads: 18 },
                { name: 'Jun', leads: 23 },
                { name: 'Jul', leads: 34 },
                { name: 'Aug', leads: 45 },
                { name: 'Sep', leads: 32 },
                { name: 'Oct', leads: 28 },
                { name: 'Nov', leads: 40 },
                { name: 'Dec', leads: 55 },
            ]);
        } else {
            setData(data);
        }
      } catch (error) {
        console.error("Failed to load graph data");
        // Fallback dummy data on error
        setData([
            { name: 'Jan', leads: 0 },
            { name: 'Feb', leads: 0 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchGraphData();
  }, []);

  if (loading) {
    return (
      <Card className="glass-card h-full">
        <CardHeader>
          <CardTitle>Overview</CardTitle>
        </CardHeader>
        <CardContent className="h-[300px] flex items-center justify-center">
          <Loader2 className="animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-card h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" /> 
            Monthly Leads Overview
        </CardTitle>
      </CardHeader>
      <CardContent className="pl-0">
        <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis 
                    dataKey="name" 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                />
                <YAxis 
                    stroke="#888888" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `${value}`} 
                />
                <Tooltip 
                    cursor={{ fill: 'hsl(var(--secondary)/0.5)' }}
                    contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        borderColor: 'hsl(var(--border))', 
                        borderRadius: '8px',
                        color: 'hsl(var(--foreground))'
                    }}
                />
                <Bar 
                    dataKey="leads" 
                    fill="hsl(var(--primary))" 
                    radius={[4, 4, 0, 0]} 
                    barSize={30}
                />
                </BarChart>
            </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}