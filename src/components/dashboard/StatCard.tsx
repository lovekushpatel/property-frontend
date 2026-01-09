import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: LucideIcon;
  iconColor?: string;
}

export function StatCard({ title, value, change, changeType = 'neutral', icon: Icon, iconColor }: StatCardProps) {
  return (
    <div className="stat-card group">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{value}</h3>
          
          {change && (
            <div className={cn(
              'text-xs font-medium mt-2 flex items-center gap-1',
              changeType === 'positive' && 'text-emerald-600',
              changeType === 'negative' && 'text-rose-600',
              changeType === 'neutral' && 'text-slate-500'
            )}>
              {changeType === 'positive' && '↑'} 
              {changeType === 'negative' && '↓'} 
              {change}
            </div>
          )}
        </div>
        
        <div className={cn(
          'p-3 rounded-xl transition-colors duration-300',
          iconColor || 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white'
        )}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}