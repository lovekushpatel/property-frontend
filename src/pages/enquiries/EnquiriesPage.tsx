// import { useState, useEffect } from 'react';
// import { DashboardLayout } from '@/components/layout/DashboardLayout';
// import { Enquiry } from '@/types';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Input } from '@/components/ui/input';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Search, Filter, MessageSquare, Phone, Check, Loader2 } from 'lucide-react';
// import { cn } from '@/lib/utils';
// import api from '@/lib/api';
// import { formatDate } from '@/lib/mockData';
// import { toast } from 'sonner';

// export default function EnquiriesPage() {
//   const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
//   const [statusFilter, setStatusFilter] = useState<string>('all');

//   const fetchEnquiries = async () => {
//     try {
//       const { data } = await api.get('/enquiries');
//       setEnquiries(data);
//     } catch (error) {
//       console.error(error);
//       toast.error("Failed to fetch enquiries");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => { fetchEnquiries(); }, []);

//   const handleResolve = async (id: string) => {
//     try {
//       await api.patch(`/enquiries/${id}`, { status: 'resolved' });
//       toast.success("Enquiry marked as resolved");
//       fetchEnquiries();
//     } catch (error) {
//       toast.error("Failed to update status");
//     }
//   };

//   const filteredEnquiries = enquiries.filter((enquiry) => {
//     const matchesSearch = (enquiry.userName?.toLowerCase() || '').includes(search.toLowerCase()) ||
//       (enquiry.message?.toLowerCase() || '').includes(search.toLowerCase());
//     const matchesStatus = statusFilter === 'all' || enquiry.status === statusFilter;
//     return matchesSearch && matchesStatus;
//   });

//   return (
//     <DashboardLayout title="Enquiries" subtitle="Customer support & property requests">
//       <div className="space-y-6">
//         <div className="flex flex-col sm:flex-row gap-4">
//           <div className="relative flex-1 max-w-md">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//             <Input placeholder="Search message or name..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 bg-secondary/50" />
//           </div>
//           <Select value={statusFilter} onValueChange={setStatusFilter}>
//             <SelectTrigger className="w-40 bg-secondary/50"><Filter className="w-4 h-4 mr-2" /><SelectValue placeholder="Status" /></SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Status</SelectItem>
//               <SelectItem value="open">Open</SelectItem>
//               <SelectItem value="resolved">Resolved</SelectItem>
//             </SelectContent>
//           </Select>
//         </div>

//         <div className="space-y-4">
//           {loading ? <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-primary" /></div> :
//            filteredEnquiries.length === 0 ? <div className="glass-card p-12 text-center text-muted-foreground">No enquiries found</div> :
//            filteredEnquiries.map((enquiry) => (
//             <div key={enquiry.id} className="glass-card p-6 transition-all hover:shadow-md">
//               <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
//                 <div className="flex-1">
//                   <div className="flex items-center gap-3 mb-3">
//                     <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center"><MessageSquare className="w-5 h-5 text-primary" /></div>
//                     <div>
//                       <p className="font-semibold text-foreground">{enquiry.userName}</p>
//                       <p className="text-sm text-muted-foreground flex items-center gap-1"><Phone className="w-3 h-3" /> {enquiry.userPhone}</p>
//                     </div>
//                   </div>
//                   <div className="bg-secondary/50 rounded-lg p-4 mb-3 border border-border/50">
//                     <p className="text-foreground text-sm leading-relaxed">{enquiry.message}</p>
//                     {enquiry.propertyDetails && (
//                       <div className="mt-3 pt-3 border-t border-border/50">
//                         <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Property Interest</span>
//                         <p className="text-sm text-foreground mt-1">{enquiry.propertyDetails}</p>
//                       </div>
//                     )}
//                   </div>
//                   <p className="text-xs text-muted-foreground">Submitted on {formatDate(enquiry.createdAt)}</p>
//                 </div>
//                 <div className="flex flex-col gap-2 md:items-end min-w-[120px]">
//                   <Badge className={cn('w-fit', enquiry.status === 'open' ? 'badge-warning' : 'badge-success')}>{enquiry.status.toUpperCase()}</Badge>
//                   {enquiry.status === 'open' && (
//                     <Button size="sm" variant="outline" className="mt-2 border-success/30 text-success hover:bg-success/10 hover:text-success" onClick={() => handleResolve(enquiry.id)}>
//                       <Check className="w-4 h-4 mr-1" /> Mark Resolved
//                     </Button>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </DashboardLayout>
//   );
// }

// import { useState, useEffect } from 'react';
// import { DashboardLayout } from '@/components/layout/DashboardLayout';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Label } from '@/components/ui/label';
// import { MessageSquare, Phone, ArrowRight, Loader2 } from 'lucide-react';
// import api from '@/lib/api';
// import { formatDate } from '@/lib/mockData';
// import { toast } from 'sonner';

// export default function EnquiriesPage() {
//   const [enquiries, setEnquiries] = useState<any[]>([]);
//   const [subAdmins, setSubAdmins] = useState<any[]>([]);
//   const [selectedEnquiry, setSelectedEnquiry] = useState<any>(null);
//   const [selectedSubAdmin, setSelectedSubAdmin] = useState('');
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [loading, setLoading] = useState(true);

//   // Fetch Data
//   useEffect(() => {
//     const loadData = async () => {
//         try {
//             const [enqRes, subRes] = await Promise.all([
//                 api.get('/enquiries'),
//                 api.get('/subadmins') // Subadmins chahiye assign karne ke liye
//             ]);
//             setEnquiries(enqRes.data);
//             setSubAdmins(subRes.data);
//         } catch (error) { console.error(error); } 
//         finally { setLoading(false); }
//     };
//     loadData();
//   }, []);

//   const openConvertDialog = (enquiry: any) => {
//     setSelectedEnquiry(enquiry);
//     setIsDialogOpen(true);
//   };

//   const handleConvertToLead = async () => {
//     if(!selectedSubAdmin) return toast.error("Please select a Sub Admin");
    
//     try {
//         // 1. Create Lead
//         await api.post('/leads', {
//             userId: selectedEnquiry.userId,
//             userName: selectedEnquiry.userName,
//             userPhone: selectedEnquiry.userPhone,
//             propertyTitle: selectedEnquiry.propertyDetails,
//             notes: selectedEnquiry.message,
//             assignedTo: selectedSubAdmin
//         });

//         // 2. Resolve Enquiry
//         await api.patch(`/enquiries/${selectedEnquiry.id}`, { status: 'resolved' });

//         toast.success("Converted to Lead & Assigned!");
//         setIsDialogOpen(false);
        
//         // Refresh List
//         const { data } = await api.get('/enquiries');
//         setEnquiries(data);
//     } catch (error) { toast.error("Failed to convert"); }
//   };

//   return (
//     <DashboardLayout title="Enquiries" subtitle="Manage incoming requests">
//       <div className="space-y-4">
//         {loading ? <Loader2 className="animate-spin" /> : enquiries.map((enq) => (
//             <div key={enq.id} className="glass-card p-6 flex justify-between items-start">
//                 <div>
//                     <div className="flex items-center gap-2 mb-2">
//                         <span className="font-bold">{enq.userName}</span>
//                         <Badge variant={enq.status === 'open' ? 'warning' : 'success'}>{enq.status}</Badge>
//                     </div>
//                     <p className="text-sm text-muted-foreground mb-2">{enq.message}</p>
//                     <p className="text-xs text-muted-foreground"><Phone className="w-3 h-3 inline" /> {enq.userPhone}</p>
//                 </div>
//                 {enq.status === 'open' && (
//                     <Button onClick={() => openConvertDialog(enq)} size="sm" className="bg-primary">
//                         Convert to Lead <ArrowRight className="w-4 h-4 ml-2" />
//                     </Button>
//                 )}
//             </div>
//         ))}
//       </div>

//       {/* Conversion Dialog */}
//       <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//         <DialogContent>
//             <DialogHeader><DialogTitle>Assign to Sub Admin</DialogTitle></DialogHeader>
//             <div className="space-y-4 py-4">
//                 <Label>Select Sub Admin</Label>
//                 <Select onValueChange={setSelectedSubAdmin}>
//                     <SelectTrigger><SelectValue placeholder="Choose Sub Admin" /></SelectTrigger>
//                     <SelectContent>
//                         {subAdmins.map(sa => (
//                             <SelectItem key={sa._id} value={sa._id}>{sa.name}</SelectItem>
//                         ))}
//                     </SelectContent>
//                 </Select>
//                 <Button onClick={handleConvertToLead} className="w-full">Confirm Assignment</Button>
//             </div>
//         </DialogContent>
//       </Dialog>
//     </DashboardLayout>
//   );
// }
import { useState, useEffect, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { 
  ArrowRight, Loader2, Phone, X, Check, Search, MessageSquare, 
  MapPin, Clock, Calendar, CheckCircle2, ChevronLeft, ChevronRight, Filter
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

export default function EnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [subAdmins, setSubAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  // --- Filters & Pagination States ---
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // --- Modal States ---
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [assignedIds, setAssignedIds] = useState([]); 
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isConverting, setIsConverting] = useState(false);

  // --- Fetch Data ---
  const loadData = async () => {
    try {
        setLoading(true);
        const [enqRes, subRes] = await Promise.all([
            api.get('/enquiries'),
            api.get('/auth/subadmins') 
        ]);
        
        // Sorting: Newest First
        const sortedEnquiries = Array.isArray(enqRes.data) ? enqRes.data : [];
        sortedEnquiries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

        setEnquiries(sortedEnquiries);
        setSubAdmins(subRes.data);
    } catch (error) { 
        toast.error("Failed to load data."); 
    } finally { 
        setLoading(false); 
    }
  };

  useEffect(() => { loadData(); }, []);

  // --- Stats Calculation ---
  const stats = useMemo(() => {
      return {
          total: enquiries.length,
          open: enquiries.filter(e => e.status === 'open').length,
          resolved: enquiries.filter(e => e.status === 'resolved').length
      };
  }, [enquiries]);

  // --- Filtering Logic ---
  const filteredEnquiries = useMemo(() => {
      return enquiries.filter(enq => {
          const matchesSearch = (enq.userName || '').toLowerCase().includes(search.toLowerCase()) || 
                                (enq.propertyTitle || '').toLowerCase().includes(search.toLowerCase());
          const matchesStatus = statusFilter === 'all' || enq.status === statusFilter;
          return matchesSearch && matchesStatus;
      });
  }, [enquiries, search, statusFilter]);

  // --- Pagination Logic ---
  const totalPages = Math.ceil(filteredEnquiries.length / itemsPerPage);
  const paginatedEnquiries = filteredEnquiries.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
  );

  useEffect(() => { setCurrentPage(1); }, [search, statusFilter, itemsPerPage]);

  // --- Handlers ---
  const openConvertDialog = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setAssignedIds([]); 
    setIsDialogOpen(true);
  };

  const toggleSubAdmin = (id) => {
    setAssignedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const handleUpdateEnquiryStatus = async (enquiryId, status) => {
      if (!confirm(`Mark this enquiry as ${status}?`)) return;
      try {
          await api.patch(`/enquiries/${enquiryId}`, { status });
          toast.success(`Enquiry marked as ${status}`);
          loadData();
      } catch (error) {
          toast.error("Failed to update status");
      }
  };

  const handleConvertToLead = async () => {
    if(assignedIds.length === 0) return toast.error("Please assign at least one team member.");
    
    setIsConverting(true);
    try {
        await api.post('/leads', {
            userId: selectedEnquiry.userId,
            userName: selectedEnquiry.userName,
            userPhone: selectedEnquiry.userPhone,
            propertyId: selectedEnquiry.propertyId?._id, 
            propertyTitle: selectedEnquiry.propertyId?.title || selectedEnquiry.propertyTitle || 'General Enquiry',
            notes: `Converted from enquiry: ${selectedEnquiry.message}`,
            assignedTo: assignedIds 
        });

        await api.patch(`/enquiries/${selectedEnquiry._id}`, { status: 'resolved' });

        toast.success("Converted to Lead & Assigned!");
        setIsDialogOpen(false);
        loadData();

    } catch (error) { 
        console.error("Lead Conversion Error:", error);
        toast.error("Failed to convert lead."); 
    } finally {
        setIsConverting(false);
    }
  };

  const getStatusBadge = (status) => {
      const styles = {
        open: "bg-red-100 text-red-700 border-red-200",
        resolved: "bg-green-100 text-green-700 border-green-200",
        rejected: "bg-slate-100 text-slate-600 border-slate-200"
      };
      return <Badge variant="outline" className={cn("capitalize px-2.5 py-0.5", styles[status] || styles.open)}>{status}</Badge>;
  };

  return (
    <DashboardLayout title="Enquiries" subtitle="Manage incoming property enquiries">
      
      <div className="flex flex-col h-[calc(100vh-100px)] gap-4">
        
        {/* --- 1. TOP STATS BAR --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Total Enquiries</p><h3 className="text-2xl font-bold text-slate-800">{stats.total}</h3></div>
                <div className="p-3 bg-blue-50 rounded-full"><MessageSquare className="w-5 h-5 text-blue-600"/></div>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Open Requests</p><h3 className="text-2xl font-bold text-red-600">{stats.open}</h3></div>
                <div className="p-3 bg-red-50 rounded-full"><Clock className="w-5 h-5 text-red-600"/></div>
            </div>
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Converted / Resolved</p><h3 className="text-2xl font-bold text-green-600">{stats.resolved}</h3></div>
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
                    <SelectContent>
                        <SelectItem value="all">All Enquiries</SelectItem>
                        <SelectItem value="open">Open</SelectItem>
                        <SelectItem value="resolved">Resolved</SelectItem>
                        <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                 </Select>
            </div>
            <div className="sm:col-span-3 text-right">
                <Button variant="ghost" className="text-xs" onClick={()=>{setSearch(''); setStatusFilter('all');}}>Reset Filters</Button>
            </div>
        </div>

        {/* --- 3. ENQUIRIES LIST (Scrollable) --- */}
        <div className="flex-1 overflow-hidden bg-white rounded-xl border shadow-sm flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {loading ? <div className="p-20 text-center"><Loader2 className="animate-spin inline w-8 h-8 text-blue-600"/></div> : 
             paginatedEnquiries.length === 0 ? <div className="text-center py-20 text-slate-400">No enquiries found.</div> :
             paginatedEnquiries.map((enq, index) => (
                <div key={enq._id} className="border rounded-lg p-3 hover:bg-slate-50 transition-colors flex items-start gap-4">
                    
                    {/* ✅ S.No Column (Left Side) */}
                    <div className="flex flex-col items-center justify-center pt-2">
                        <span className="text-xs font-bold text-slate-300 w-6 text-center">
                             {(currentPage - 1) * itemsPerPage + index + 1}
                        </span>
                    </div>

                    {/* Main Content */}
                    <div className="flex-1 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                        <div className="space-y-1">
                            <div className="flex items-center gap-3">
                                <span className="font-bold text-lg text-slate-800">{enq.userName}</span>
                                {getStatusBadge(enq.status)}
                                <span className="text-xs text-slate-400 flex items-center gap-1"><Calendar className="w-3 h-3"/> {formatDate(enq.createdAt)}</span>
                            </div>
                            
                            <p className="text-sm font-medium text-[#0056b3] flex items-center gap-1">
                                {enq.propertyId?.title || enq.propertyTitle} 
                                {enq.propertyId?.city && <span className="text-slate-400 font-normal text-xs flex items-center gap-0.5"><MapPin className="w-3 h-3"/> {enq.propertyId.city}</span>}
                            </p>

                            <div className="flex items-center gap-4 text-sm text-slate-600 mt-1">
                                <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5 text-slate-400"/> {enq.userPhone}</span>
                            </div>
                            
                            <div className="mt-2 bg-slate-100 p-2 rounded text-xs text-slate-600 italic border border-slate-200 max-w-xl">
                                "{enq.message}"
                            </div>
                        </div>
                        
                        {/* Right: Actions */}
                        <div className="flex flex-col items-end gap-2 w-full sm:w-auto">
                            {enq.status === 'open' ? (
                                <div className="flex gap-2 w-full sm:w-auto">
                                    <Button onClick={() => handleUpdateEnquiryStatus(enq._id, 'rejected')} size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50 flex-1 sm:flex-none">
                                        <X className="w-4 h-4 mr-1"/> Reject
                                    </Button>
                                    <Button onClick={() => openConvertDialog(enq)} size="sm" className={cn("flex-1 sm:flex-none", THEME.primary)}>
                                        Convert to Lead <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </div>
                            ) : (
                                <span className="text-xs text-slate-400 italic px-2 py-1 bg-slate-50 rounded">Action taken</span>
                            )}
                        </div>
                    </div>
                </div>
            ))}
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

      {/* --- CONVERSION DIALOG --- */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
            <DialogHeader><DialogTitle className="text-[#0056b3]">Assign Lead</DialogTitle></DialogHeader>
            <div className="space-y-4 py-2">
                <p className="text-sm text-slate-600 bg-blue-50 p-3 rounded border border-blue-100">
                    Converting enquiry from <span className="font-bold text-slate-800">{selectedEnquiry?.userName}</span>.
                    <br/><span className="text-xs text-slate-500">Select team members to handle this lead.</span>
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

                <Button 
                    onClick={handleConvertToLead} 
                    className={cn("w-full mt-2 h-10", THEME.primary)} 
                    disabled={isConverting}
                >
                    {isConverting ? <Loader2 className="animate-spin mr-2"/> : <Check className="w-4 h-4 mr-2" />} 
                    Confirm & Convert ({assignedIds.length})
                </Button>
            </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}