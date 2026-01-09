import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import api from '@/lib/api';
import { Lead } from '@/types';
import { Loader2 } from 'lucide-react';

// Status styles same as before...
const statusStyles: any = {
  open: 'badge-info',
  in_progress: 'badge-warning',
  closed: 'badge-success',
  rejected: 'badge-destructive',
};

export function RecentLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const { data } = await api.get('/leads');
        // Slice to show only first 5
        setLeads(data.slice(0, 5));
      } catch (error) {
        console.error("Failed to load leads");
      } finally {
        setLoading(false);
      }
    };
    fetchLeads();
  }, []);

  if (loading) return <div className="glass-card p-6 flex justify-center"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground">Recent Leads</h3>
        <a href="/leads" className="text-sm text-primary hover:text-primary/80">View All</a>
      </div>
      
      <div className="space-y-4">
        {leads.length === 0 ? <p className="text-center text-muted-foreground">No leads found</p> : 
          leads.map((lead) => (
          <div 
            key={lead.id}
            className="flex items-center justify-between p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">{lead.userName}</p>
              <p className="text-sm text-muted-foreground truncate">{lead.propertyTitle || 'General Enquiry'}</p>
            </div>
            <div className="flex items-center gap-3">
              <Badge className={cn('rounded-full px-3', statusStyles[lead.status])}>
                {lead.status.replace('_', ' ')}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}