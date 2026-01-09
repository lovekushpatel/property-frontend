// import { useState, useEffect } from 'react';
// import { DashboardLayout } from '@/components/layout/DashboardLayout';
// import { Lead } from '@/types';
// import { Badge } from '@/components/ui/badge';
// import { Input } from '@/components/ui/input';
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import { Search, Loader2, Phone } from 'lucide-react';
// import { cn } from '@/lib/utils';
// import api from '@/lib/api';
// import { formatDate } from '@/lib/mockData';

// const statusStyles: any = {
//   open: 'badge-info',
//   in_progress: 'badge-warning',
//   closed: 'badge-success',
//   rejected: 'badge-destructive',
// };

// export default function LeadsPage() {
//   const [leads, setLeads] = useState<Lead[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');

//   useEffect(() => {
//     const fetchLeads = async () => {
//       try {
//         const { data } = await api.get('/leads');
//         setLeads(data);
//       } catch (error) {
//         console.error("Error fetching leads");
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchLeads();
//   }, []);

//   const filteredLeads = leads.filter((lead) =>
//     lead.userName?.toLowerCase().includes(search.toLowerCase()) ||
//     lead.propertyTitle?.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <DashboardLayout title="Leads" subtitle="Track interested buyers">
//       <div className="space-y-6">
//         <div className="flex gap-4">
//           <div className="relative flex-1 max-w-md">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//             <Input placeholder="Search leads..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-secondary/50" />
//           </div>
//         </div>

//         <div className="glass-card overflow-hidden">
//           {loading ? (
//              <div className="p-8 flex justify-center"><Loader2 className="animate-spin" /></div>
//           ) : (
//           <Table>
//             <TableHeader>
//               <TableRow className="border-border/50 hover:bg-transparent">
//                 <TableHead>Customer</TableHead>
//                 <TableHead>Property Interest</TableHead>
//                 <TableHead>Status</TableHead>
//                 <TableHead>Date</TableHead>
//               </TableRow>
//             </TableHeader>
//             <TableBody>
//               {filteredLeads.length === 0 ? (
//                 <TableRow><TableCell colSpan={4} className="text-center py-8">No leads found</TableCell></TableRow>
//               ) : (
//                 filteredLeads.map((lead) => (
//                 <TableRow key={lead.id} className="border-border/50">
//                   <TableCell>
//                     <div>
//                       <p className="font-medium text-foreground">{lead.userName}</p>
//                       <p className="text-xs text-muted-foreground flex items-center gap-1"><Phone className="w-3 h-3" /> {lead.userPhone}</p>
//                     </div>
//                   </TableCell>
//                   <TableCell><span className="text-muted-foreground">{lead.propertyTitle || 'General Enquiry'}</span></TableCell>
//                   <TableCell>
//                     <Badge className={cn('capitalize rounded-full', statusStyles[lead.status])}>
//                       {lead.status.replace('_', ' ')}
//                     </Badge>
//                   </TableCell>
//                   <TableCell><span className="text-muted-foreground">{formatDate(lead.createdAt)}</span></TableCell>
//                 </TableRow>
//               )))}
//             </TableBody>
//           </Table>
//           )}
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// }
// import { useState, useEffect } from 'react';
// import { DashboardLayout } from '@/components/layout/DashboardLayout';
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// // ✅ FIX: Badge component imported
// import { Badge } from '@/components/ui/badge'; 
// import { Loader2, User, Phone, MapPin, Building, ChevronDown, Check } from 'lucide-react';
// import api from '@/lib/api';
// import { toast } from 'sonner';
// import { useAuth } from '@/contexts/AuthContext'; 

// export default function LeadsPage() {
//   const { user } = useAuth();
//   const [leads, setLeads] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [subAdmins, setSubAdmins] = useState<any[]>([]); // For Assignment

//   const fetchLeadsAndAdmins = async () => {
//       try {
//         const [leadsRes, subAdminsRes] = await Promise.all([
//             api.get('/leads'),
//             api.get('/auth/subadmins') // Fetch all subadmins for assignment dropdown
//         ]);
//         setLeads(leadsRes.data);
//         setSubAdmins(subAdminsRes.data);
//       } catch (error) { 
//           console.error("Failed to fetch leads or subadmins:", error);
//           toast.error("Failed to load leads data."); 
//       } 
//       finally { setLoading(false); }
//   };

//   useEffect(() => { fetchLeadsAndAdmins(); }, []);

//   // 1. Handle Status Change (User/Superadmin can change status)
//   const handleStatusChange = async (id: string, newStatus: string) => {
//     try {
//         await api.patch(`/leads/${id}`, { status: newStatus });
//         toast.success(`Status updated to ${newStatus}`);
//         if(newStatus === 'closed') toast.success("Property marked as SOLD!");
//         fetchLeadsAndAdmins();
//     } catch (error) { toast.error("Update failed"); }
//   };

//   // 2. Handle Assignment Change (Only Super Admin can re-assign)
//   const handleAssignChange = async (leadId: string, newAssignedToId: string) => {
//       if (user?.role !== 'superadmin') {
//           return toast.error("Only Super Admin can re-assign leads.");
//       }
//       try {
//           // Pass assignedTo field to backend
//           await api.patch(`/leads/${leadId}`, { assignedTo: newAssignedToId });
//           toast.success("Lead assigned successfully!");
//           fetchLeadsAndAdmins();
//       } catch (error) {
//           toast.error("Assignment failed.");
//       }
//   };


//   return (
//     <DashboardLayout title="Leads Management">
//       <div className="glass-card overflow-x-auto">
//         {loading ? <div className="p-8 text-center"><Loader2 className="animate-spin w-8 h-8 text-primary" /></div> : 
//          <Table className="min-w-full">
//             <TableHeader>
//                 <TableRow>
//                     <TableHead className="w-[20%]">Customer Info</TableHead>
//                     <TableHead className="w-[30%]">Property Interest</TableHead>
//                     <TableHead className="w-[20%]">Assigned To</TableHead>
//                     <TableHead className="w-[10%]">Last Update</TableHead>
//                     <TableHead className="w-[15%]">Status</TableHead>
//                 </TableRow>
//             </TableHeader>
//             <TableBody>
//                 {leads.length === 0 ? <TableRow><TableCell colSpan={5} className="text-center py-6 text-slate-500">No active leads found.</TableCell></TableRow> :
//                 leads.map((lead) => (
//                     <TableRow key={lead._id}>
                        
//                         {/* 1. Customer Info */}
//                         <TableCell>
//                             <p className="font-medium flex items-center gap-1"><User className="w-4 h-4 text-primary"/> {lead.userName || lead.userId?.name || 'N/A'}</p>
//                             <p className="text-xs text-muted-foreground flex items-center gap-1"><Phone className="w-3 h-3"/> {lead.userPhone || lead.userId?.phone || 'N/A'}</p>
//                             {lead.notes && <p className="text-[10px] italic mt-1 text-slate-500 line-clamp-1">{lead.notes}</p>}
//                         </TableCell>
                        
//                         {/* 2. Property Interest */}
//                         <TableCell>
//                             <p className="font-medium text-blue-700">{lead.propertyId?.title || lead.propertyTitle}</p>
//                             {lead.propertyId && (
//                                 <p className="text-xs text-muted-foreground flex items-center gap-1">
//                                     <MapPin className="w-3 h-3"/> {lead.propertyId.area}, {lead.propertyId.city}
//                                 </p>
//                             )}
//                             {/* Display SOLD/Locked status if applicable */}
//                             {lead.propertyId?.isLocked && <Badge variant="secondary" className="bg-red-100 text-red-600 font-normal mt-1">SOLD (Locked)</Badge>}
//                         </TableCell>
                        
//                         {/* 3. Assigned To (Dropdown) */}
//                         <TableCell>
//                             {user?.role === 'superadmin' ? (
//                                 <Select 
//                                     // Use 'unassigned' as default value if assignedTo is null
//                                     defaultValue={lead.assignedTo?._id || 'unassigned'}
//                                     onValueChange={(val) => handleAssignChange(lead._id, val === 'unassigned' ? null : val)}
//                                 >
//                                     <SelectTrigger className="w-[150px] h-9 text-xs">
//                                         <SelectValue placeholder="Assign Sub Admin" />
//                                     </SelectTrigger>
//                                     <SelectContent>
//                                         <SelectItem value="unassigned">Unassigned</SelectItem>
//                                         {subAdmins.map(sa => (
//                                             <SelectItem key={sa._id} value={sa._id}>
//                                                 {sa.name}
//                                             </SelectItem>
//                                         ))}
//                                     </SelectContent>
//                                 </Select>
//                             ) : (
//                                 <p className="text-sm font-semibold">{lead.assignedTo?.name || 'Unassigned'}</p>
//                             )}
//                         </TableCell>

//                         {/* 4. Last Update */}
//                         <TableCell className="text-xs text-slate-500">
//                              {/* Assuming lead object now has lastUpdatedBy populated */}
//                              {lead.lastUpdatedBy?.name ? `By ${lead.lastUpdatedBy.name}` : 'System'}
//                         </TableCell>


//                         {/* 5. Status (Select Dropdown) */}
//                         <TableCell>
//                             <Select 
//                                 defaultValue={lead.status} 
//                                 onValueChange={(val) => handleStatusChange(lead._id, val)}
//                                 disabled={lead.status === 'closed'}
//                             >
//                                 <SelectTrigger className="w-[120px] h-9 text-xs">
//                                     <SelectValue />
//                                 </SelectTrigger>
//                                 <SelectContent>
//                                     <SelectItem value="open">Open</SelectItem>
//                                     <SelectItem value="in_progress">In Progress</SelectItem>
//                                     <SelectItem value="closed">Closed (Deal Done)</SelectItem>
//                                     <SelectItem value="rejected">Rejected</SelectItem>
//                                 </SelectContent>
//                             </Select>
//                         </TableCell>
//                     </TableRow>
//                 ))}
//             </TableBody>
//          </Table>
//         }
//       </div>
//     </DashboardLayout>
//   );
// }
import { useState, useEffect, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { 
  Loader2, Phone, History, User, AlertCircle, Edit2, Check, Users, 
  Search, Filter, ChevronLeft, ChevronRight, Briefcase, Calendar
} from 'lucide-react';
import api from '@/lib/api';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { formatDate } from '@/lib/mockData';
import { cn } from '@/lib/utils';

// --- Theme Colors ---
const THEME = {
    primary: "bg-[#0056b3] hover:bg-[#004494] text-white", // Royal Blue
    lightBlue: "bg-[#f0f4f8]",
    headerBg: "bg-slate-50",
};

export default function LeadsPage() {
  const { user } = useAuth();
  const [leads, setLeads] = useState([]);
  const [subAdmins, setSubAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- Filtering & Pagination States ---
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // --- Modal States ---
  const [selectedLead, setSelectedLead] = useState(null);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [newComment, setNewComment] = useState('');
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [assignedIds, setAssignedIds] = useState([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // --- Fetch Data ---
  const fetchLeads = async () => {
      try {
        setLoading(true);
        const [leadsRes, adminsRes] = await Promise.all([
            api.get('/leads'),
            api.get('/auth/subadmins')
        ]);
        
        // Sorting: Newest First
        let sortedLeads = leadsRes.data || [];
        sortedLeads.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        setLeads(sortedLeads);
        setSubAdmins(adminsRes.data);
      } catch (error) { toast.error("Failed to load leads."); } 
      finally { setLoading(false); }
  };

  useEffect(() => { fetchLeads(); }, []);

  // --- Stats Calculation ---
  const stats = useMemo(() => {
      return {
          total: leads.length,
          open: leads.filter(l => l.status === 'open' || l.status === 'in_progress').length,
          closed: leads.filter(l => l.status === 'closed').length
      };
  }, [leads]);

  // --- Filtering Logic ---
  const filteredLeads = useMemo(() => {
      return leads.filter(lead => {
          const matchesSearch = (lead.userId?.name || lead.userName || '').toLowerCase().includes(search.toLowerCase()) || 
                                (lead.propertyTitle || '').toLowerCase().includes(search.toLowerCase());
          const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
          
          // Check if specific admin is assigned (for filter)
          const matchesAssignee = assigneeFilter === 'all' || (lead.assignedTo && lead.assignedTo.some(u => u._id === assigneeFilter));

          return matchesSearch && matchesStatus && matchesAssignee;
      });
  }, [leads, search, statusFilter, assigneeFilter]);

  // --- Pagination Logic ---
  const totalPages = Math.ceil(filteredLeads.length / itemsPerPage);
  const paginatedLeads = filteredLeads.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  useEffect(() => { setCurrentPage(1); }, [search, statusFilter, assigneeFilter, itemsPerPage]);

  // --- Handlers ---
  const openAssignDialog = (lead) => {
      setSelectedLead(lead);
      setAssignedIds(lead.assignedTo ? lead.assignedTo.map(u => u._id) : []);
      setIsAssignOpen(true);
  };

  const toggleSubAdmin = (id) => {
    setAssignedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleReAssignSubmit = async () => {
      try {
          await api.patch(`/leads/${selectedLead._id}`, { assignedTo: assignedIds });
          toast.success("Lead Re-assigned successfully");
          setIsAssignOpen(false);
          fetchLeads();
      } catch (e) { toast.error("Re-assign failed"); }
  };

  const handleUpdate = async () => {
      try {
          await api.patch(`/leads/${selectedLead._id}`, { status: newStatus, comment: newComment });
          toast.success("Lead Updated");
          setIsUpdateOpen(false);
          fetchLeads();
      } catch (e) { toast.error("Update failed"); }
  };

  const getStatusBadge = (status) => {
    const styles = {
        open: "bg-blue-100 text-blue-700 border-blue-200",
        in_progress: "bg-amber-100 text-amber-700 border-amber-200",
        closed: "bg-green-100 text-green-700 border-green-200",
        rejected: "bg-red-100 text-red-700 border-red-200"
    };
    return <Badge variant="outline" className={cn("capitalize shadow-sm px-2.5 py-0.5", styles[status] || styles.open)}>{status.replace('_', ' ')}</Badge>;
  };

  return (
    <DashboardLayout title="Leads Management" subtitle="Track and manage customer enquiries">
      
      <div className="flex flex-col h-[calc(100vh-100px)] gap-4">
        
        {/* --- 1. TOP STATS BAR --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Total Leads</p><h3 className="text-2xl font-bold text-slate-800">{stats.total}</h3></div>
                <div className="p-3 bg-blue-50 rounded-full"><Users className="w-5 h-5 text-blue-600"/></div>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Active / Open</p><h3 className="text-2xl font-bold text-amber-600">{stats.open}</h3></div>
                <div className="p-3 bg-amber-50 rounded-full"><Briefcase className="w-5 h-5 text-amber-600"/></div>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Closed Deals</p><h3 className="text-2xl font-bold text-green-600">{stats.closed}</h3></div>
                <div className="p-3 bg-green-50 rounded-full"><Check className="w-5 h-5 text-green-600"/></div>
            </div>
        </div>

        {/* --- 2. FILTER BAR --- */}
        <div className="bg-white p-4 rounded-xl border shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            {/* Search */}
            <div className="sm:col-span-4 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input placeholder="Search name, property..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>

            {/* Status Filter */}
            <div className="sm:col-span-3">
                 <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger><div className="flex items-center gap-2 text-slate-600"><Filter className="w-4 h-4" /><SelectValue placeholder="Status" /></div></SelectTrigger>
                    <SelectContent><SelectItem value="all">All Status</SelectItem><SelectItem value="open">Open</SelectItem><SelectItem value="in_progress">In Progress</SelectItem><SelectItem value="closed">Closed</SelectItem><SelectItem value="rejected">Rejected</SelectItem></SelectContent>
                 </Select>
            </div>

            {/* Admin Filter (Superadmin Only) */}
            <div className="sm:col-span-3">
                 {user?.role === 'superadmin' ? (
                     <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
                        <SelectTrigger><div className="flex items-center gap-2 text-slate-600"><User className="w-4 h-4" /><SelectValue placeholder="Assigned To" /></div></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Team Members</SelectItem>
                            {subAdmins.map(admin => <SelectItem key={admin._id} value={admin._id}>{admin.name}</SelectItem>)}
                        </SelectContent>
                     </Select>
                 ) : <div className="text-xs text-slate-400 italic px-2">Viewing your assigned leads</div>}
            </div>

            <div className="sm:col-span-2 text-right">
                <Button variant="ghost" className="text-xs" onClick={()=>{setSearch(''); setStatusFilter('all'); setAssigneeFilter('all');}}>Reset</Button>
            </div>
        </div>

        {/* --- 3. LEADS TABLE (Scrollable) --- */}
        <div className="flex-1 overflow-hidden bg-white rounded-xl border shadow-sm flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto">
            {loading ? <div className="p-20 text-center"><Loader2 className="animate-spin inline w-8 h-8 text-blue-600"/></div> : 
             <Table>
                <TableHeader className="sticky top-0 z-10 bg-slate-50 shadow-sm">
                    <TableRow>
                        <TableHead className="w-[60px] text-center">S.No</TableHead>
                        <TableHead>Customer Details</TableHead>
                        <TableHead>Interest In</TableHead>
                        <TableHead>Assigned Team</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right pr-6">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {paginatedLeads.length === 0 ? <TableRow><TableCell colSpan={6} className="text-center py-10 text-slate-400">No leads found.</TableCell></TableRow> :
                    paginatedLeads.map((lead, index) => (
                        <TableRow key={lead._id} className="hover:bg-slate-50/50 transition-colors">
                            {/* Serial No */}
                            <TableCell className="text-center font-medium text-slate-400 text-xs">
                                {(currentPage - 1) * itemsPerPage + index + 1}
                            </TableCell>

                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 text-slate-500 font-bold">
                                        {(lead.userId?.name || lead.userName || 'U')[0].toUpperCase()}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-800 text-sm">{lead.userId?.name || lead.userName}</p>
                                        <p className="text-xs text-blue-600 flex items-center gap-1 font-medium">
                                            <Phone className="w-3 h-3"/> {lead.userId?.phone || lead.userPhone}
                                        </p>
                                    </div>
                                </div>
                            </TableCell>

                            <TableCell>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium text-slate-700 line-clamp-1">{lead.propertyTitle}</span>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-[10px] text-slate-400 flex items-center gap-0.5"><Calendar className="w-3 h-3"/> {formatDate(lead.createdAt)}</span>
                                        {lead.notes?.includes('SITE VISIT') && <Badge variant="outline" className="text-[9px] bg-orange-50 text-orange-700 h-4 px-1">Site Visit</Badge>}
                                        {lead.propertyId?.status === 'sold' && <Badge className="bg-red-600 text-[9px] h-4 px-1">SOLD OUT</Badge>}
                                    </div>
                                </div>
                            </TableCell>

                            <TableCell>
                                <div className="flex flex-col gap-1 items-start">
                                    {lead.assignedTo && lead.assignedTo.length > 0 ? (
                                        <div className="flex flex-wrap gap-1 max-w-[200px]">
                                            {lead.assignedTo.map(u => (
                                                <Badge key={u._id} variant="secondary" className="text-[10px] font-normal bg-slate-100 text-slate-600 border border-slate-200">
                                                    {u.name}
                                                </Badge>
                                            ))}
                                        </div>
                                    ) : <span className="text-xs text-slate-400 italic">Unassigned</span>}

                                    {user.role === 'superadmin' && (
                                        <Button variant="link" size="sm" className="h-auto p-0 text-[11px] text-blue-600 hover:text-blue-700" onClick={() => openAssignDialog(lead)}>
                                            <Edit2 className="w-3 h-3 mr-1"/> Manage Team
                                        </Button>
                                    )}
                                </div>
                            </TableCell>

                            <TableCell>
                                {getStatusBadge(lead.status)}
                            </TableCell>

                            <TableCell className="text-right pr-6">
                                <div className="flex justify-end gap-2">
                                    {(user.role === 'superadmin' || (lead.assignedTo && lead.assignedTo.some(u => u._id === user._id))) && (
                                        <Button size="sm" variant="outline" className="h-8 text-xs" onClick={() => {
                                            setSelectedLead(lead); setNewStatus(lead.status); setNewComment(''); setIsUpdateOpen(true);
                                        }}>Update</Button>
                                    )}
                                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => { setSelectedLead(lead); setIsHistoryOpen(true); }} title="View History">
                                        <History className="w-4 h-4 text-slate-500"/>
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
             </Table>
            }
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

      {/* --- DIALOGS (Styled) --- */}
      
      {/* 1. Update Status Dialog */}
      <Dialog open={isUpdateOpen} onOpenChange={setIsUpdateOpen}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader><DialogTitle className="text-[#0056b3]">Update Status</DialogTitle></DialogHeader>
            <div className="space-y-4 py-2">
                <div className="space-y-2">
                    <Label>New Status</Label>
                    <Select value={newStatus} onValueChange={setNewStatus}>
                        <SelectTrigger><SelectValue/></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="open">Open</SelectItem>
                            <SelectItem value="in_progress">In Progress</SelectItem>
                            <SelectItem value="closed">Closed (Deal Done)</SelectItem>
                            <SelectItem value="rejected">Rejected</SelectItem>
                        </SelectContent>
                    </Select>
                    {newStatus === 'closed' && <p className="text-xs text-amber-600 flex items-center gap-1 bg-amber-50 p-2 rounded border border-amber-200"><AlertCircle className="w-3 h-3"/> Warning: Closing this lead will mark the property as SOLD.</p>}
                </div>
                <div className="space-y-2">
                    <Label>Add Comment / Note</Label>
                    <Textarea placeholder="E.g. Customer interested, scheduled visit..." value={newComment} onChange={(e) => setNewComment(e.target.value)} rows={3}/>
                </div>
                <DialogFooter>
                    <Button onClick={handleUpdate} className={THEME.primary}>Save Update</Button>
                </DialogFooter>
            </div>
        </DialogContent>
      </Dialog>

      {/* 2. Re-Assign Dialog */}
      <Dialog open={isAssignOpen} onOpenChange={setIsAssignOpen}>
        <DialogContent>
            <DialogHeader><DialogTitle className="text-[#0056b3]">Assign Team Members</DialogTitle></DialogHeader>
            <div className="space-y-4">
                <p className="text-sm text-slate-500">Select Sub-Admins to handle this lead:</p>
                <div className="border rounded-lg p-2 max-h-[250px] overflow-y-auto space-y-1 bg-slate-50">
                    {subAdmins.map(admin => {
                        const isChecked = assignedIds.includes(admin._id);
                        return (
                            <div key={admin._id} onClick={() => toggleSubAdmin(admin._id)} className={cn("flex items-center gap-3 p-3 rounded-md cursor-pointer transition-all border", isChecked ? "bg-blue-50 border-blue-200 shadow-sm" : "bg-white border-transparent hover:bg-white hover:shadow-sm")}>
                                <div className={cn("w-5 h-5 rounded border flex items-center justify-center transition-colors", isChecked ? "bg-blue-600 border-blue-600" : "border-slate-300 bg-white")}>
                                    {isChecked && <Check className="w-3.5 h-3.5 text-white" />}
                                </div>
                                <span className={cn("text-sm font-medium", isChecked ? "text-blue-800" : "text-slate-700")}>{admin.name}</span>
                            </div>
                        )
                    })}
                </div>
                <Button onClick={handleReAssignSubmit} className={cn("w-full mt-2", THEME.primary)}><Users className="w-4 h-4 mr-2"/> Update Team</Button>
            </div>
        </DialogContent>
      </Dialog>
      
      {/* 3. History Dialog */}
      <Dialog open={isHistoryOpen} onOpenChange={setIsHistoryOpen}>
        <DialogContent className="max-w-lg">
            <DialogHeader><DialogTitle className="text-[#0056b3]">Lead History</DialogTitle></DialogHeader>
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                {selectedLead?.notes && (
                    <div className="bg-amber-50 p-4 rounded-lg border border-amber-100 text-sm">
                        <span className="font-bold text-amber-800 block text-xs uppercase tracking-wide mb-1">Initial Enquiry Note</span>
                        {selectedLead.notes}
                    </div>
                )}
                {selectedLead?.comments?.length > 0 ? (
                    <div className="space-y-3">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Updates Timeline</p>
                        {selectedLead.comments.map((c, i) => (
                            <div key={i} className="bg-slate-50 p-3 rounded-lg border border-slate-100 text-sm relative ml-2">
                                <div className="absolute -left-2 top-4 w-2 h-2 rounded-full bg-slate-300"></div>
                                <div className="flex justify-between mb-1">
                                    <span className="font-semibold text-slate-800">{c.updatedBy?.name || 'System'}</span>
                                    <span className="text-xs text-slate-400">{formatDate(c.createdAt)}</span>
                                </div>
                                <p className="text-slate-600">{c.text}</p>
                            </div>
                        ))}
                    </div>
                ) : <div className="text-center text-slate-400 py-4 italic">No updates yet.</div>}
            </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}