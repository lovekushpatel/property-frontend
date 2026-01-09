  // import { useState, useEffect } from 'react';
  // import { DashboardLayout } from '@/components/layout/DashboardLayout';
  // import { Booking } from '@/types';
  // import { Badge } from '@/components/ui/badge';
  // import { Button } from '@/components/ui/button';
  // import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
  // import { Search, Filter, Check, X, Car, Building2, Loader2 } from 'lucide-react';
  // import { Input } from '@/components/ui/input';
  // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
  // import { cn } from '@/lib/utils';
  // import api from '@/lib/api';
  // import { formatDate, formatCurrency } from '@/lib/mockData';
  // import { toast } from 'sonner';

  // const statusStyles: any = {
  //   pending: 'badge-warning',
  //   confirmed: 'badge-info',
  //   completed: 'badge-success',
  //   cancelled: 'badge-destructive',
  // };

  // export default function BookingsPage() {
  //   const [bookings, setBookings] = useState<Booking[]>([]);
  //   const [loading, setLoading] = useState(true);
  //   const [search, setSearch] = useState('');
  //   const [statusFilter, setStatusFilter] = useState<string>('all');

  //   const fetchBookings = async () => {
  //     try {
  //       const { data } = await api.get('/bookings');
  //       setBookings(data);
  //     } catch (error) {
  //       toast.error("Error fetching bookings");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   useEffect(() => { fetchBookings(); }, []);

  //   // --- New Handler ---
  //   const handleStatusChange = async (id: string, status: string) => {
  //     try {
  //         await api.patch(`/bookings/${id}`, { status });
  //         toast.success(`Booking ${status}`);
  //         fetchBookings(); // Refresh UI
  //     } catch (error) {
  //         toast.error("Failed to update status");
  //     }
  //   };

  //   const filteredBookings = bookings.filter((booking) => {
  //     const matchesSearch = booking.userName?.toLowerCase().includes(search.toLowerCase()) ||
  //       booking.propertyTitle?.toLowerCase().includes(search.toLowerCase());
  //     const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
  //     return matchesSearch && matchesStatus;
  //   });

  //   return (
  //     <DashboardLayout title="Bookings" subtitle="Manage site visit requests">
  //       <div className="space-y-6">
  //         {/* Filters */}
  //         <div className="flex flex-col sm:flex-row gap-4">
  //           <div className="relative flex-1 max-w-md">
  //             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
  //             <Input placeholder="Search bookings..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-secondary/50" />
  //           </div>
  //           <Select value={statusFilter} onValueChange={setStatusFilter}>
  //             <SelectTrigger className="w-40 bg-secondary/50"><Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Status" /></SelectTrigger>
  //             <SelectContent>
  //               <SelectItem value="all">All Status</SelectItem>
  //               <SelectItem value="pending">Pending</SelectItem>
  //               <SelectItem value="confirmed">Confirmed</SelectItem>
  //               <SelectItem value="completed">Completed</SelectItem>
  //             </SelectContent>
  //           </Select>
  //         </div>

  //         <div className="glass-card overflow-hidden">
  //           {loading ? <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-primary" /></div> :
  //           <Table>
  //             <TableHeader>
  //               <TableRow className="border-border/50 hover:bg-transparent">
  //                 <TableHead>User</TableHead><TableHead>Property</TableHead><TableHead>Schedule</TableHead><TableHead>Fare</TableHead><TableHead>Status</TableHead><TableHead className="text-right">Actions</TableHead>
  //               </TableRow>
  //             </TableHeader>
  //             <TableBody>
  //               {filteredBookings.length === 0 ? <TableRow><TableCell colSpan={6} className="text-center py-8">No bookings found</TableCell></TableRow> :
  //                 filteredBookings.map((booking) => (
  //                 <TableRow key={booking.id} className="border-border/50">
  //                   <TableCell>
  //                     <div><p className="font-medium text-foreground">{booking.userName}</p><p className="text-xs text-muted-foreground">ID: {booking.id.slice(-6)}</p></div>
  //                   </TableCell>
  //                   <TableCell><span className="text-muted-foreground text-sm line-clamp-1">{booking.propertyTitle}</span></TableCell>
  //                   <TableCell>
  //                     <div><p className="font-medium text-foreground">{formatDate(booking.date)}</p><p className="text-xs text-muted-foreground">{booking.time}</p></div>
  //                   </TableCell>
  //                   <TableCell><span className={cn('font-medium', booking.fare > 0 ? 'text-primary' : 'text-muted-foreground')}>{booking.fare > 0 ? formatCurrency(booking.fare) : 'Free'}</span></TableCell>
  //                   <TableCell><Badge className={cn('capitalize rounded-full', statusStyles[booking.status])}>{booking.status}</Badge></TableCell>
  //                   <TableCell>
  //                     <div className="flex items-center justify-end gap-1">
  //                       {booking.status === 'pending' && (
  //                         <>
  //                           <Button size="icon" variant="ghost" onClick={() => handleStatusChange(booking.id, 'confirmed')} className="text-success hover:bg-success/10"><Check className="w-4 h-4" /></Button>
  //                           <Button size="icon" variant="ghost" onClick={() => handleStatusChange(booking.id, 'cancelled')} className="text-destructive hover:bg-destructive/10"><X className="w-4 h-4" /></Button>
  //                         </>
  //                       )}
  //                       {booking.status === 'confirmed' && (
  //                           <Button size="sm" variant="outline" onClick={() => handleStatusChange(booking.id, 'completed')} className="h-7 text-xs border-success/50 text-success hover:bg-success/10">Mark Done</Button>
  //                       )}
  //                     </div>
  //                   </TableCell>
  //                 </TableRow>
  //               ))}
  //             </TableBody>
  //           </Table>}
  //         </div>
  //       </div>
  //     </DashboardLayout>
  //   );
  // }
import { useState, useEffect, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { 
  Loader2, Check, User, Phone, Calendar, Search, MapPin, 
  X, Clock, CalendarCheck, CheckCircle2,
  ChevronLeft, ChevronRight, Filter
} from 'lucide-react';
import api from '@/lib/api';
import { toast } from 'sonner';
import { formatDate } from '@/lib/mockData';
import { cn } from '@/lib/utils';

// --- Theme Colors ---
const THEME = {
    primary: "bg-[#0056b3] hover:bg-[#004494] text-white", // Royal Blue
    lightBlue: "bg-[#f0f4f8]",
    headerBg: "bg-slate-50",
};

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [subAdmins, setSubAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // --- Filters & Pagination States ---
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // --- Modal States ---
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [assignedIds, setAssignedIds] = useState([]); 
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [processing, setProcessing] = useState(false);

  // --- Fetch Data ---
  const fetchData = async () => {
    try {
      setLoading(true);
      const [resBookings, resAdmins] = await Promise.all([
          api.get('/bookings'),
          api.get('/auth/subadmins')
      ]);
      
      // Sorting: Newest First
      const sortedBookings = Array.isArray(resBookings.data) ? resBookings.data : [];
      sortedBookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      
      setBookings(sortedBookings);
      setSubAdmins(resAdmins.data);
    } catch (e) { toast.error("Failed to load data"); } 
    finally { setLoading(false); }
  };

  useEffect(() => { fetchData(); }, []);

  // --- Stats Calculation ---
  const stats = useMemo(() => {
      return {
          total: bookings.length,
          pending: bookings.filter(b => b.status === 'pending').length,
          confirmed: bookings.filter(b => b.status === 'confirmed').length
      };
  }, [bookings]);

  // --- Filtering Logic ---
  const filteredBookings = useMemo(() => {
      return bookings.filter(b => {
          const matchesSearch = (b.userId?.name || b.userName || '').toLowerCase().includes(search.toLowerCase()) || 
                                (b.propertyId?.title || '').toLowerCase().includes(search.toLowerCase());
          const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
          return matchesSearch && matchesStatus;
      });
  }, [bookings, search, statusFilter]);

  // --- Pagination Logic ---
  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const paginatedBookings = filteredBookings.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
  );

  useEffect(() => { setCurrentPage(1); }, [search, statusFilter, itemsPerPage]);

  // --- Handlers ---
  const handleReject = async (id) => {
      if(!confirm("Are you sure you want to reject this booking?")) return;
      try {
          await api.patch(`/bookings/${id}`, { status: 'cancelled' });
          toast.success("Booking Rejected");
          fetchData();
      } catch (e) { toast.error("Action failed"); }
  };

  const openApproveDialog = (booking) => {
      setSelectedBooking(booking);
      setAssignedIds([]); 
      setIsDialogOpen(true);
  };

  const toggleSubAdmin = (id) => {
      setAssignedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleApprove = async () => {
      if(assignedIds.length === 0) return toast.error("Please assign at least one team member.");
      setProcessing(true);
      try {
          await api.patch(`/bookings/${selectedBooking.id || selectedBooking._id}`, {
              status: 'confirmed',
              assignedTo: assignedIds, 
              propertyTitle: selectedBooking.propertyId?.title || 'Unknown Property'
          });
          toast.success("Booking Confirmed & Team Assigned!");
          setIsDialogOpen(false);
          fetchData();
      } catch (e) { toast.error("Failed to approve"); }
      finally { setProcessing(false); }
  };

  const getStatusBadge = (status) => {
    const styles = {
        pending: "bg-amber-100 text-amber-700 border-amber-200",
        confirmed: "bg-green-100 text-green-700 border-green-200",
        cancelled: "bg-red-100 text-red-700 border-red-200",
        completed: "bg-blue-100 text-blue-700 border-blue-200"
    };
    return <Badge variant="outline" className={cn("capitalize px-2.5 py-0.5 shadow-sm", styles[status] || styles.pending)}>{status}</Badge>;
  };

  return (
    <DashboardLayout title="Site Visit Bookings" subtitle="Manage property visit requests">
      
      <div className="flex flex-col h-[calc(100vh-100px)] gap-4">
        
        {/* --- 1. TOP STATS BAR --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Total Requests</p><h3 className="text-2xl font-bold text-slate-800">{stats.total}</h3></div>
                <div className="p-3 bg-blue-50 rounded-full"><CalendarCheck className="w-5 h-5 text-blue-600"/></div>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Pending Approval</p><h3 className="text-2xl font-bold text-amber-600">{stats.pending}</h3></div>
                <div className="p-3 bg-amber-50 rounded-full"><Clock className="w-5 h-5 text-amber-600"/></div>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Confirmed Visits</p><h3 className="text-2xl font-bold text-green-600">{stats.confirmed}</h3></div>
                <div className="p-3 bg-green-50 rounded-full"><CheckCircle2 className="w-5 h-5 text-green-600"/></div>
            </div>
        </div>

        {/* --- 2. FILTERS BAR --- */}
        <div className="bg-white p-4 rounded-xl border shadow-sm grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input placeholder="Search user, property..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <div className="sm:col-span-4">
                 <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger><div className="flex items-center gap-2 text-slate-600"><Filter className="w-4 h-4" /><SelectValue placeholder="Status" /></div></SelectTrigger>
                    <SelectContent><SelectItem value="all">All Requests</SelectItem><SelectItem value="pending">Pending</SelectItem><SelectItem value="confirmed">Confirmed</SelectItem><SelectItem value="cancelled">Cancelled</SelectItem></SelectContent>
                 </Select>
            </div>
            <div className="sm:col-span-3 text-right">
                <Button variant="ghost" className="text-xs" onClick={()=>{setSearch(''); setStatusFilter('all');}}>Reset Filters</Button>
            </div>
        </div>

        {/* --- 3. MAIN TABLE --- */}
        <div className="flex-1 overflow-hidden bg-white rounded-xl border shadow-sm flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto">
            {loading ? <div className="p-20 text-center"><Loader2 className="animate-spin inline w-8 h-8 text-blue-600"/></div> : 
            <Table>
                <TableHeader className="sticky top-0 z-10 bg-slate-50 shadow-sm">
                    <TableRow>
                        <TableHead className="w-[60px] text-center">S.No</TableHead>
                        <TableHead>Customer Info</TableHead>
                        <TableHead>Property Details</TableHead>
                        <TableHead>Visit Schedule</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right pr-6">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {paginatedBookings.length === 0 ? <TableRow><TableCell colSpan={6} className="text-center py-10 text-slate-400">No bookings found.</TableCell></TableRow> :
                    paginatedBookings.map((b, index) => (
                        <TableRow key={b._id} className="hover:bg-slate-50/50 transition-colors">
                            <TableCell className="text-center font-medium text-slate-400 text-xs">
                                {(currentPage - 1) * itemsPerPage + index + 1}
                            </TableCell>

                            <TableCell>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200 text-slate-500 font-bold text-xs">
                                        {(b.userId?.name || b.userName || 'U')[0].toUpperCase()}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-slate-800 text-sm">{b.userId?.name || b.userName}</div>
                                        <div className="text-xs text-blue-600 flex items-center gap-1 mt-0.5 font-medium">
                                            <Phone className="w-3 h-3"/> {b.userId?.phone || "N/A"}
                                        </div>
                                    </div>
                                </div>
                            </TableCell>

                            <TableCell>
                                <div className="flex flex-col max-w-[200px]">
                                    <span className="text-sm font-medium text-[#0056b3] truncate" title={b.propertyId?.title}>
                                        {b.propertyId?.title || "Property Removed"}
                                    </span>
                                    {b.propertyId?.city && (
                                        <span className="text-[10px] text-slate-400 flex items-center gap-0.5 mt-0.5">
                                            <MapPin className="w-3 h-3"/> {b.propertyId.area}, {b.propertyId.city}
                                        </span>
                                    )}
                                </div>
                            </TableCell>

                            <TableCell>
                                <div className="bg-slate-50 px-3 py-1.5 rounded-md border inline-block">
                                    <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-700">
                                        <Calendar className="w-3.5 h-3.5 text-orange-500"/> {formatDate(b.date)}
                                    </div>
                                    <div className="text-xs text-slate-500 pl-5 mt-0.5 flex items-center gap-1">
                                        <Clock className="w-3 h-3"/> {b.time}
                                    </div>
                                </div>
                            </TableCell>

                            <TableCell>
                                {getStatusBadge(b.status)}
                            </TableCell>

                            <TableCell className="text-right pr-6">
                                {b.status === 'pending' ? (
                                    <div className="flex justify-end gap-2">
                                        <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 h-8" onClick={()=>handleReject(b._id)}>
                                            <X className="w-4 h-4 mr-1"/> Reject
                                        </Button>
                                        <Button size="sm" className="bg-green-600 hover:bg-green-700 h-8" onClick={()=>openApproveDialog(b)}>
                                            <Check className="w-4 h-4 mr-1"/> Approve
                                        </Button>
                                    </div>
                                ) : (
                                    <span className="text-xs text-slate-400 italic">No actions needed</span>
                                )}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>}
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

        {/* --- ASSIGN DIALOG --- */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader><DialogTitle className="text-[#0056b3]">Assign Visit</DialogTitle></DialogHeader>
                <div className="space-y-4 py-2">
                    <p className="text-sm text-slate-600 bg-blue-50 p-3 rounded border border-blue-100">
                        Assigning team for visit by <span className="font-bold text-slate-800">{selectedBooking?.userId?.name || selectedBooking?.userName}</span>.
                        <br/><span className="text-xs text-slate-500">This will create a lead and notify the selected members.</span>
                    </p>
                    
                    <div className="border rounded-lg p-2 max-h-[250px] overflow-y-auto space-y-1 bg-slate-50">
                        <Label className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 py-1 block">Select Team Members</Label>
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

                    <Button onClick={handleApprove} disabled={processing} className={cn("w-full mt-2 h-10", THEME.primary)}>
                        {processing ? <Loader2 className="animate-spin mr-2"/> : <CalendarCheck className="w-4 h-4 mr-2"/>} 
                        Confirm & Assign ({assignedIds.length})
                    </Button>
                </div>
            </DialogContent>
        </Dialog>

      </div>
    </DashboardLayout>
  );
}