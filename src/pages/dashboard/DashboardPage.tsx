import { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { StatCard } from '@/components/dashboard/StatCard';
import { RecentLeads } from '@/components/dashboard/RecentLeads';
import { PropertyApprovals } from '@/components/dashboard/PropertyApprovals';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/lib/api';
import { formatCurrency } from '@/lib/mockData'; // Helper function can stay or move to utils
import {
  Users,
  Building2,
  ClipboardList,
  IndianRupee,
  Calendar,
  TrendingUp,
  Loader2
} from 'lucide-react';
import { DashboardStats } from '@/types';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/stats');
        setStats(data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <DashboardLayout title="Dashboard">
        <div className="flex items-center justify-center h-[50vh]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout
      title={`Welcome back, ${user?.name?.split(' ')[0]}`}
      subtitle={user?.role === 'superadmin' ? 'Here\'s your business overview' : 'Here\'s your assigned work overview'}
    >
      <div className="space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <StatCard
            title="Total Users"
            value={stats?.totalUsers || 0}
            change="Active Users"
            icon={Users}
          />
          <StatCard
            title="Properties"
            value={stats?.totalProperties || 0}
            change="Total Listings"
            icon={Building2}
            iconColor="bg-accent/15 text-accent"
          />
          <StatCard
            title="Total Leads"
            value={stats?.totalLeads || 0}
            change="All time"
            icon={ClipboardList}
            iconColor="bg-warning/15 text-warning"
          />
          <StatCard
            title="Revenue"
            value={formatCurrency(stats?.totalRevenue || 0)}
            change="Total Earned"
            icon={IndianRupee}
            iconColor="bg-success/15 text-success"
          />
          <StatCard
            title="Pending Approvals"
            value={stats?.pendingApprovals || 0}
            icon={Calendar}
            iconColor="bg-destructive/15 text-destructive"
          />
          <StatCard
            title="Conversion Rate"
            value={`${stats?.conversionRate || 0}%`}
            change="Leads to Deal"
            icon={TrendingUp}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentLeads />
          {user?.role === 'superadmin' && <PropertyApprovals />}
        </div>
      </div>
    </DashboardLayout>
  );
}