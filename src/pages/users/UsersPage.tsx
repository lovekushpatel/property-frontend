import { useState, useEffect, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Shield, ShieldOff, Mail, Phone, Loader2, Users, CheckCircle, Ban, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import api from '@/lib/api';
import { formatDate } from '@/lib/mockData';
import { toast } from 'sonner';

// --- Theme Colors ---
const THEME = {
    primary: "bg-[#0056b3] hover:bg-[#004494] text-white", // Royal Blue
    lightBlue: "bg-[#f0f4f8]",
    headerBg: "bg-slate-50",
};

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // --- Filters & Pagination States ---
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'active', 'blocked'
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // 1. Fetch Users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/user/all');
      
      // Sorting: Newest First
      const sortedData = Array.isArray(data) ? data : [];
      sortedData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      setUsers(sortedData);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  // 2. Stats Calculation
  const stats = useMemo(() => {
      return {
          total: users.length,
          active: users.filter(u => !u.isBlocked).length,
          blocked: users.filter(u => u.isBlocked).length
      };
  }, [users]);

  // 3. Filtering Logic
  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
        const searchTerm = search.toLowerCase();
        
        // Search Matching
        const matchesSearch = (user.name || '').toLowerCase().includes(searchTerm) ||
                              (user.email || '').toLowerCase().includes(searchTerm) ||
                              (user.phone || '').includes(searchTerm);
        
        // Status Filter Matching
        let matchesStatus = true;
        if (statusFilter === 'active') matchesStatus = !user.isBlocked;
        if (statusFilter === 'blocked') matchesStatus = user.isBlocked;

        return matchesSearch && matchesStatus;
    });
  }, [users, search, statusFilter]);

  // 4. Pagination Logic
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
  const paginatedUsers = filteredUsers.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
  );

  // Reset page when filters change
  useEffect(() => { setCurrentPage(1); }, [search, statusFilter, itemsPerPage]);

  // 5. Block/Unblock Logic
  const handleBlockToggle = async (userId, currentStatus) => {
    try {
      await api.patch(`/user/${userId}/block`);
      toast.success(currentStatus ? "User Unblocked Successfully" : "User Blocked Successfully");
      
      // Optimistic Update
      setUsers(users.map(u => {
        const uId = u._id || u.id;
        if (uId === userId) return { ...u, isBlocked: !currentStatus };
        return u;
      }));
    } catch (error) {
      toast.error("Action failed");
      fetchUsers(); 
    }
  };

  // Helper: Initials
  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);
  };

  return (
    <DashboardLayout title="Users" subtitle="Manage mobile app users">
      <div className="flex flex-col h-[calc(100vh-100px)] gap-4">
        
        {/* --- 1. TOP STATS BAR --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Total Users</p><h3 className="text-2xl font-bold text-slate-800">{stats.total}</h3></div>
                <div className="p-3 bg-blue-50 rounded-full"><Users className="w-5 h-5 text-blue-600"/></div>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Active Users</p><h3 className="text-2xl font-bold text-green-600">{stats.active}</h3></div>
                <div className="p-3 bg-green-50 rounded-full"><CheckCircle className="w-5 h-5 text-green-600"/></div>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Blocked Users</p><h3 className="text-2xl font-bold text-red-600">{stats.blocked}</h3></div>
                <div className="p-3 bg-red-50 rounded-full"><Ban className="w-5 h-5 text-red-600"/></div>
            </div>
        </div>

        {/* --- 2. CONTROLS BAR (Search & Filter) --- */}
        <div className="bg-white p-4 rounded-xl border shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Search */}
            <div className="sm:col-span-5 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                    placeholder="Search name, email, phone..." 
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)} 
                    className="pl-10" 
                />
            </div>

            {/* Status Filter */}
            <div className="sm:col-span-4">
                 <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger><div className="flex items-center gap-2 text-slate-600"><Filter className="w-4 h-4" /><SelectValue placeholder="Filter Status" /></div></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Users</SelectItem>
                        <SelectItem value="active">Active Only</SelectItem>
                        <SelectItem value="blocked">Blocked Only</SelectItem>
                    </SelectContent>
                 </Select>
            </div>

            {/* Total Count Display */}
            <div className="sm:col-span-3 text-right">
                <Badge variant="outline" className="py-1.5 px-3 text-slate-500 font-normal">
                    Showing {paginatedUsers.length} of {filteredUsers.length} results
                </Badge>
            </div>
        </div>

        {/* --- 3. MAIN TABLE (Scrollable) --- */}
        <div className="flex-1 overflow-hidden bg-white rounded-xl border shadow-sm flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto">
            {loading ? (
                 <div className="p-20 text-center flex flex-col items-center"><Loader2 className="animate-spin w-10 h-10 text-blue-600 mb-4"/><p className="text-slate-500">Loading Users...</p></div>
            ) : (
            <Table>
                <TableHeader className="sticky top-0 z-10 bg-slate-50 shadow-sm">
                    <TableRow>
                        <TableHead className="w-[60px] text-center">S.No</TableHead>
                        <TableHead>User Details</TableHead>
                        <TableHead>Contact Info</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Joined On</TableHead>
                        <TableHead className="text-right pr-6">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                {paginatedUsers.length === 0 ? (
                    <TableRow><TableCell colSpan={6} className="text-center py-10 text-slate-400">No users found.</TableCell></TableRow>
                ) : paginatedUsers.map((user, index) => {
                    const userId = user._id || user.id;
                    return (
                    <TableRow key={userId} className="hover:bg-slate-50/50 transition-colors">
                        
                        {/* Serial Number */}
                        <TableCell className="text-center font-medium text-slate-400 text-xs">
                            {(currentPage - 1) * itemsPerPage + index + 1}
                        </TableCell>

                        {/* Name & Avatar */}
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <Avatar className="w-10 h-10 border border-slate-200">
                                    <AvatarFallback className="bg-blue-50 text-[#0056b3] font-bold text-sm">
                                        {getInitials(user.name)}
                                    </AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold text-slate-800">{user.name || "Unknown"}</p>
                                    <p className="text-[10px] text-slate-400 uppercase tracking-wide">ID: {userId ? userId.slice(-6) : 'N/A'}</p>
                                </div>
                            </div>
                        </TableCell>
                        
                        {/* Contact */}
                        <TableCell>
                            <div className="space-y-1">
                            {user.email ? (
                                <p className="text-sm text-slate-600 flex items-center gap-2">
                                    <Mail className="w-3.5 h-3.5 text-slate-400" /> {user.email}
                                </p>
                            ) : <span className="text-xs text-slate-400 italic flex items-center gap-2"><Mail className="w-3.5 h-3.5"/> No Email</span>}
                            
                            {user.phone ? (
                                <p className="text-sm text-slate-600 flex items-center gap-2">
                                    <Phone className="w-3.5 h-3.5 text-slate-400" /> {user.phone}
                                </p>
                            ) : <span className="text-xs text-slate-400 italic flex items-center gap-2"><Phone className="w-3.5 h-3.5"/> No Phone</span>}
                            </div>
                        </TableCell>

                        {/* Status */}
                        <TableCell>
                            <Badge className={cn('rounded-full px-2.5 shadow-none font-medium', user.isBlocked ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100' : 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100')}>
                                {user.isBlocked ? 'Blocked' : 'Active'}
                            </Badge>
                        </TableCell>
                        
                        {/* Joined Date */}
                        <TableCell>
                            <span className="text-slate-600 text-sm font-medium">
                                {user.createdAt ? formatDate(user.createdAt) : 'N/A'}
                            </span>
                        </TableCell>
                        
                        {/* Actions */}
                        <TableCell className="text-right pr-6">
                            <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => handleBlockToggle(userId, user.isBlocked)} 
                                className={cn('gap-2 h-8 text-xs', user.isBlocked ? 'text-green-600 border-green-200 hover:bg-green-50' : 'text-red-600 border-red-200 hover:bg-red-50')}
                            >
                                {user.isBlocked ? <><Shield className="w-3 h-3" /> Unblock</> : <><ShieldOff className="w-3 h-3" /> Block</>}
                            </Button>
                        </TableCell>
                    </TableRow>
                    );
                })}
                </TableBody>
            </Table>
            )}
          </div>

          {/* --- PAGINATION FOOTER --- */}
          <div className="flex-none flex items-center justify-between px-4 py-3 border-t bg-slate-50">
              <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-500 hidden sm:inline">Rows per page:</span>
                  <Select value={itemsPerPage.toString()} onValueChange={(val) => { setItemsPerPage(Number(val)); setCurrentPage(1); }}>
                    <SelectTrigger className="w-[70px] h-8 text-xs bg-white"><SelectValue placeholder={itemsPerPage} /></SelectTrigger>
                    <SelectContent><SelectItem value="10">10</SelectItem><SelectItem value="20">20</SelectItem><SelectItem value="50">50</SelectItem></SelectContent>
                  </Select>
              </div>
              <div className="flex items-center space-x-4">
                  <div className="text-sm text-slate-500">Page <span className="font-medium">{currentPage}</span> of <span className="font-medium">{totalPages || 1}</span></div>
                  <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}><ChevronLeft className="h-4 w-4" /></Button>
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0}><ChevronRight className="h-4 w-4" /></Button>
                  </div>
              </div>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}