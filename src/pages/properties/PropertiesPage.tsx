// import { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { DashboardLayout } from '@/components/layout/DashboardLayout';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Textarea } from '@/components/ui/textarea';
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
// import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
// import { Checkbox } from '@/components/ui/checkbox';
// import { 
//   Plus, 
//   Search, 
//   Eye, 
//   Edit, 
//   Trash2, 
//   Check, 
//   X, 
//   Loader2, 
//   Image as ImageIcon, 
//   MapPin 
// } from 'lucide-react';
// import { cn } from '@/lib/utils';
// import { useAuth } from '@/contexts/AuthContext';
// import api from '@/lib/api';
// import { formatCurrency } from '@/lib/mockData';
// import { toast } from 'sonner';

// // Initial form state
// const initialFormState = {
//   title: '',
//   description: '',
//   city: '',
//   area: '',
//   constructionStatus: 'Constructed',
//   size: '2BHK',
//   budget: '',
//   buyingRate: '',
//   sellerId: '' 
// };

// export default function PropertiesPage() {
//   const { user } = useAuth();
//   const navigate = useNavigate();

//   // States
//   const [properties, setProperties] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [search, setSearch] = useState('');
  
//   // Master Data
//   const [allSellers, setAllSellers] = useState<any[]>([]);
//   const [allAmenities, setAllAmenities] = useState<any[]>([]);

//   // Form & Dialog States
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [formData, setFormData] = useState(initialFormState);
//   const [imageFiles, setImageFiles] = useState<File[]>([]);
//   const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

//   // Fetch Data
//   const fetchPageData = async () => {
//     try {
//       setLoading(true);
//       const [propertiesRes, amenitiesRes, sellersRes] = await Promise.all([
//         api.get('/properties'),
//         api.get('/masters?type=amenity'),
//         api.get('/sellers') 
//       ]);
//       setProperties(Array.isArray(propertiesRes.data) ? propertiesRes.data : []);
//       setAllAmenities(amenitiesRes.data);
//       setAllSellers(sellersRes.data);
//     } catch (error) {
//       toast.error("Failed to load data.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPageData();
//   }, []);

//   // --- HANDLERS ---

//   const openCreateDialog = () => {
//     setEditingId(null);
//     setFormData(initialFormState);
//     setImageFiles([]);
//     setSelectedAmenities([]);
//     setIsDialogOpen(true);
//   };

//   const openEditDialog = (property: any) => {
//     setEditingId(property.id);
//     setFormData({
//       title: property.title,
//       description: property.description,
//       city: property.city,
//       area: property.area,
//       constructionStatus: property.constructionStatus || 'Constructed',
//       size: property.size || '2BHK',
//       budget: property.budget?.toString() || '',
//       buyingRate: property.buyingRate?.toString() || '',
//       sellerId: property.sellerId?._id || '' 
//     });
//     setImageFiles([]); 
//     setSelectedAmenities(property.amenities || []);
//     setIsDialogOpen(true);
//   };

//   const handleAmenityChange = (amenityName: string, checked: boolean) => {
//     setSelectedAmenities(prev => checked ? [...prev, amenityName] : prev.filter(name => name !== amenityName));
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     try {
//       let imageUrls = [];
      
//       // Upload Images
//       if (imageFiles.length > 0) {
//         const uploadData = new FormData();
//         imageFiles.forEach(file => uploadData.append('images', file));
//         const uploadRes = await api.post('/upload', uploadData, { headers: { 'Content-Type': 'multipart/form-data' } });
//         imageUrls = uploadRes.data.urls; 
//       }

//       // Prepare Payload
//       const payload: any = {
//         ...formData,
//         amenities: selectedAmenities,
//       };
      
//       if (imageUrls.length > 0) {
//         payload.images = imageUrls;
//       }

//       // API Call
//       if (editingId) {
//         await api.put(`/properties/${editingId}`, payload);
//         toast.success("Property updated successfully");
//       } else {
//         await api.post('/properties', payload);
//         // Custom message based on role
//         if (user?.role === 'superadmin') {
//             toast.success("Property Published & Map Location Auto-detected!");
//         } else {
//             toast.success("Property sent for Approval!");
//         }
//       }

//       setIsDialogOpen(false);
//       fetchPageData();
//     } catch (error: any) {
//       toast.error(error.response?.data?.message || "Operation failed");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleDelete = async (id: string) => {
//     if(!confirm("Are you sure?")) return;
//     try { await api.delete(`/properties/${id}`); toast.success("Property deleted"); fetchPageData(); } 
//     catch (error) { toast.error("Could not delete property"); }
//   };

//   const handleStatus = async (id: string, status: string) => {
//     try { await api.patch(`/properties/${id}/status`, { status }); toast.success(`Status updated to ${status}`); fetchPageData(); } 
//     catch (error) { toast.error("Update failed"); }
//   };

//   // Filter
//   const filteredProperties = properties.filter((p) => (p.title?.toLowerCase() || '').includes(search.toLowerCase()));

//   // Helpers
//   const getStatusColor = (status: string) => {
//       switch(status) {
//           case 'published': return 'bg-green-500 hover:bg-green-600';
//           case 'sold': return 'bg-slate-800 hover:bg-slate-900';
//           case 'rejected': return 'bg-red-500 hover:bg-red-600';
//           default: return 'bg-orange-500 hover:bg-orange-600'; // Pending
//       }
//   };

//   return (
//     <DashboardLayout title="Properties" subtitle="Manage listings, approvals & map locations">
//       <div className="space-y-6">
        
//         {/* --- TOP BAR --- */}
//         <div className="flex flex-col sm:flex-row gap-4 justify-between">
//           <div className="relative flex-1 max-w-md">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
//             <Input 
//                 placeholder="Search properties..." 
//                 value={search} 
//                 onChange={(e) => setSearch(e.target.value)} 
//                 className="pl-10 bg-secondary/50" 
//             />
//           </div>
          
//           <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
//             <DialogTrigger asChild>
//                 <Button onClick={openCreateDialog}>
//                     <Plus className="w-4 h-4 mr-2" /> Add Property
//                 </Button>
//             </DialogTrigger>
//             <DialogContent className="max-w-2xl bg-card border-border overflow-y-auto max-h-[90vh]">
//               <DialogHeader><DialogTitle>{editingId ? 'Edit Property' : 'Add New Property'}</DialogTitle></DialogHeader>
//               <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                
//                 {/* Image Upload */}
//                 <div className="space-y-2"><Label>Property Images</Label><Input type="file" accept="image/*" multiple onChange={(e) => e.target.files && setImageFiles(Array.from(e.target.files))} /></div>
                
//                 {/* Title */}
//                 <div className="space-y-2"><Label>Title</Label><Input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} /></div>
                
//                 {/* Prices */}
//                 <div className="grid grid-cols-2 gap-4 p-3 bg-secondary/30 rounded-lg border border-secondary">
//                     <div className="space-y-2">
//                         <Label className="text-red-500">Internal Buying Rate (Hidden)</Label>
//                         <Input type="number" value={formData.buyingRate} onChange={e => setFormData({ ...formData, buyingRate: e.target.value })} placeholder="Ex: 4500000" />
//                     </div>
//                     <div className="space-y-2">
//                         <Label className="text-green-600">Public Selling Budget</Label>
//                         <Input required type="number" value={formData.budget} onChange={e => setFormData({ ...formData, budget: e.target.value })} placeholder="Ex: 5000000" />
//                     </div>
//                 </div>

//                 {/* Location (Auto Map) */}
//                 <div className="grid grid-cols-2 gap-4">
//                     <div className="space-y-2"><Label>City</Label><Input required value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} placeholder="e.g. Indore" /></div>
//                     <div className="space-y-2"><Label>Area</Label><Input required value={formData.area} onChange={e => setFormData({ ...formData, area: e.target.value })} placeholder="e.g. Vijay Nagar" /></div>
//                 </div>

//                 {/* Specs */}
//                 <div className="grid grid-cols-2 gap-4">
//                     <div className="space-y-2"><Label>Status</Label><Select value={formData.constructionStatus} onValueChange={val => setFormData({ ...formData, constructionStatus: val })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{['Constructed', 'Under-construction', 'Both'].map(c => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent></Select></div>
//                     <div className="space-y-2"><Label>Size</Label><Select value={formData.size} onValueChange={val => setFormData({ ...formData, size: val })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{['1BHK', '2BHK', '3BHK+'].map(s => (<SelectItem key={s} value={s}>{s}</SelectItem>))}</SelectContent></Select></div>
//                 </div>

//                 {/* Seller */}
//                 <div className="space-y-2">
//                   <Label>Assign Seller</Label>
//                   <Select value={formData.sellerId} onValueChange={(val) => setFormData({ ...formData, sellerId: val === "null" ? "" : val })}>
//                     <SelectTrigger><SelectValue placeholder="Select a seller..." /></SelectTrigger>
//                     <SelectContent>
//                       <SelectItem value="null">-- No Seller --</SelectItem> 
//                       {allSellers.map((seller) => (<SelectItem key={seller.id} value={seller.id}>{seller.name}</SelectItem>))}
//                     </SelectContent>
//                   </Select>
//                 </div>
                
//                 {/* Desc & Amenities */}
//                 <div className="space-y-2"><Label>Description</Label><Textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} /></div>
                
//                 <div className="space-y-2"><Label>Amenities</Label><div className="grid grid-cols-2 gap-2 p-2 border rounded">{allAmenities.map((amenity) => (<div key={amenity._id} className="flex items-center space-x-2"><Checkbox id={amenity._id} checked={selectedAmenities.includes(amenity.name)} onCheckedChange={(checked) => handleAmenityChange(amenity.name, !!checked)} /><label htmlFor={amenity._id} className="text-sm">{amenity.name}</label></div>))}</div></div>

//                 <Button type="submit" className="w-full" disabled={isSubmitting}>
//                     {isSubmitting ? <Loader2 className="animate-spin" /> : 'Save & Auto-Generate Map'}
//                 </Button>
//               </form>
//             </DialogContent>
//           </Dialog>
//         </div>

//         {/* --- TABLE LIST --- */}
//         <div className="glass-card overflow-hidden">
//           {loading ? <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-primary" /></div> :
//           <Table>
//             <TableHeader>
//                 <TableRow>
//                     <TableHead>Property</TableHead>
//                     <TableHead>Location</TableHead>
//                     <TableHead>Budget</TableHead>
//                     <TableHead>Status</TableHead>
//                     <TableHead className="text-right">Actions</TableHead>
//                 </TableRow>
//             </TableHeader>
//             <TableBody>
//               {filteredProperties.length === 0 ? <TableRow><TableCell colSpan={5} className="text-center py-8">No properties found.</TableCell></TableRow> :
//                 filteredProperties.map((property) => (
//                 <TableRow key={property.id}>
                  
//                   {/* Property Info */}
//                   <TableCell>
//                       <div className="flex items-center gap-3">
//                           <div className="w-12 h-12 rounded bg-secondary flex-shrink-0 overflow-hidden border border-slate-200">
//                               {property.images?.[0] ? <img src={property.images[0]} className="w-full h-full object-cover" /> : <ImageIcon className="w-full h-full p-3 text-muted-foreground" />}
//                           </div>
//                           <div>
//                               <p className="font-medium line-clamp-1">{property.title}</p>
//                               <p className="text-xs text-muted-foreground">{property.size} • {property.constructionStatus}</p>
//                           </div>
//                       </div>
//                   </TableCell>

//                   {/* Location with Map Pin */}
//                   <TableCell>
//                       <div className="flex flex-col items-start gap-1">
//                           <span className="text-sm">{property.city}</span>
//                           <div className="flex items-center gap-1 text-xs text-muted-foreground">
//                               {property.area}
//                               {(property.location?.lat || property.googleMapUrl) && (
//                                   <MapPin className="w-3 h-3 text-blue-500 fill-blue-100" />
//                               )}
//                           </div>
//                       </div>
//                   </TableCell>

//                   {/* Price */}
//                   <TableCell><span className="font-bold text-primary">{formatCurrency(property.budget)}</span></TableCell>

//                   {/* Status Badge */}
//                   <TableCell>
//                       <Badge className={cn('capitalize', getStatusColor(property.status))}>
//                           {property.status}
//                       </Badge>
//                   </TableCell>

//                   {/* ACTIONS COLUMN */}
//                   <TableCell>
//                       <div className="flex justify-end gap-1">
                          
//                           {/* 1. VIEW BUTTON (Navigates to Detail Page) */}
//                           <Button 
//                             onClick={() => navigate(`/properties/${property.id}`)} 
//                             variant="ghost" 
//                             size="icon" 
//                             title="View Full Details"
//                           >
//                             <Eye className="w-4 h-4 text-blue-600" />
//                           </Button>

//                           {/* 2. APPROVE / REJECT (Super Admin Only) */}
//                           {user?.role === 'superadmin' && property.status === 'pending' && (
//                               <>
//                                 <Button onClick={() => handleStatus(property.id, 'published')} variant="ghost" size="icon" className="text-green-600 hover:bg-green-50" title="Approve"><Check className="w-4 h-4" /></Button>
//                                 <Button onClick={() => handleStatus(property.id, 'rejected')} variant="ghost" size="icon" className="text-red-600 hover:bg-red-50" title="Reject"><X className="w-4 h-4" /></Button>
//                               </>
//                           )}
                          
//                           {/* 3. EDIT */}
//                           <Button onClick={() => openEditDialog(property)} variant="ghost" size="icon" title="Edit"><Edit className="w-4 h-4" /></Button>
                          
//                           {/* 4. DELETE */}
//                           {(user?.role === 'superadmin' || property.createdBy?._id === user?._id) && (
//                               <Button onClick={() => handleDelete(property.id)} variant="ghost" size="icon" title="Delete"><Trash2 className="w-4 h-4 text-destructive" /></Button>
//                           )}
//                       </div>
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
import { useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Plus, Search, Eye, Edit, Trash2, Check, X, Loader2, 
  Image as ImageIcon, MapPin, User, Shield, RotateCcw, Clock, 
  ChevronLeft, ChevronRight, Filter, Building
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/lib/api';
import { formatCurrency } from '@/lib/mockData';
import { toast } from 'sonner';

// --- Theme Colors ---
const THEME = {
    primary: "bg-[#0056b3] hover:bg-[#004494] text-white", // Royal Blue
    lightBlue: "bg-[#f0f4f8]",
    headerBg: "bg-slate-50",
};

const initialFormState = {
  title: '', description: '', city: '', area: '', 
  constructionStatus: 'Constructed', size: '2BHK', 
  budget: '', buyingRate: '', sellerId: '' 
};

export default function PropertiesPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // --- States ---
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters & Pagination State
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [cityFilter, setCityFilter] = useState('all');
  
  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10); 

  const [allSellers, setAllSellers] = useState([]);
  const [allAmenities, setAllAmenities] = useState([]);

  // Dialog & Form State
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialFormState);
  const [imageFiles, setImageFiles] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  // --- Fetch Data ---
  const fetchPageData = async () => {
    try {
      setLoading(true);
      const [propertiesRes, amenitiesRes, sellersRes] = await Promise.all([
        api.get('/properties'), 
        api.get('/masters?type=amenity'), 
        api.get('/sellers') 
      ]);
      
      // ✅ Sorting: Newest First (Ensure newly added property is at top)
      let sortedProps = Array.isArray(propertiesRes.data) ? propertiesRes.data : [];
      sortedProps.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      setProperties(sortedProps);
      setAllAmenities(amenitiesRes.data);
      setAllSellers(sellersRes.data);
    } catch (error) { 
        console.error("Fetch Error:", error);
        toast.error("Failed to load data."); 
    } finally { 
        setLoading(false); 
    }
  };

  useEffect(() => { fetchPageData(); }, []);

  // --- Filtering & Pagination Logic ---
  const uniqueCities = useMemo(() => {
    const cities = properties.map(p => p.city).filter(Boolean);
    return [...new Set(cities)];
  }, [properties]);

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
        const matchesSearch = (p.title?.toLowerCase() || '').includes(search.toLowerCase()) || 
                              (p.area?.toLowerCase() || '').includes(search.toLowerCase());
        const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
        const matchesCity = cityFilter === 'all' || p.city === cityFilter;
        
        return matchesSearch && matchesStatus && matchesCity;
    });
  }, [properties, search, statusFilter, cityFilter]);

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  const paginatedProperties = filteredProperties.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
  );

  useEffect(() => { setCurrentPage(1); }, [search, statusFilter, cityFilter, itemsPerPage]);

  // --- Handlers ---
  const openCreateDialog = () => {
    setEditingId(null);
    setFormData(initialFormState);
    setImageFiles([]);
    setSelectedAmenities([]);
    setIsDialogOpen(true);
  };

  const openEditDialog = (property) => {
    if (user?.role !== 'superadmin') return; 
    setEditingId(property.id || property._id);
    setFormData({
      title: property.title, 
      description: property.description || '',
      city: property.city, 
      area: property.area,
      constructionStatus: property.constructionStatus || 'Constructed',
      size: property.size || '2BHK',
      budget: property.budget?.toString() || '',
      buyingRate: property.buyingRate?.toString() || '',
      sellerId: property.sellerId?._id || '' 
    });
    setSelectedAmenities(property.amenities || []);
    setIsDialogOpen(true);
  };

  const handleAmenityChange = (amenityName, checked) => {
    setSelectedAmenities(prev => checked ? [...prev, amenityName] : prev.filter(name => name !== amenityName));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      let imageUrls = [];
      if (imageFiles.length > 0) {
        const uploadData = new FormData();
        imageFiles.forEach(file => uploadData.append('images', file));
        const uploadRes = await api.post('/upload', uploadData, { headers: { 'Content-Type': 'multipart/form-data' } });
        imageUrls = uploadRes.data.urls; 
      }
      const payload = { ...formData, amenities: selectedAmenities };
      if (imageUrls.length > 0) payload.images = imageUrls;

      if (editingId) {
        await api.put(`/properties/${editingId}`, payload);
        toast.success("Property updated");
      } else {
        await api.post('/properties', payload);
        toast.success(user?.role === 'superadmin' ? "Property Published!" : "Sent for Approval!");
      }
      setIsDialogOpen(false);
      fetchPageData();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    } finally { setIsSubmitting(false); }
  };

  const handleDelete = async (id) => {
    if(!confirm("Are you sure?")) return;
    try { await api.delete(`/properties/${id}`); toast.success("Property deleted"); fetchPageData(); } 
    catch (error) { toast.error("Delete failed"); }
  };

  const handleStatus = async (id, status) => {
    try { 
        await api.patch(`/properties/${id}/status`, { status }); 
        toast.success(`Status updated to ${status}`);
        fetchPageData(); 
    } catch (error) { toast.error("Update failed"); }
  };

  const getStatusBadge = (status) => {
      const styles = {
        published: "bg-green-100 text-green-700 hover:bg-green-200 border-green-200",
        sold: "bg-slate-800 text-white hover:bg-slate-900 border-slate-800",
        rejected: "bg-red-100 text-red-700 hover:bg-red-200 border-red-200",
        pending: "bg-amber-100 text-amber-700 hover:bg-amber-200 border-amber-200"
      };
      return (
        <Badge variant="outline" className={cn('capitalize px-2 py-0.5 shadow-sm', styles[status] || styles.pending)}>
            {status}
        </Badge>
      );
  };

  return (
    <DashboardLayout title="Properties" subtitle="Manage your real estate listings">
      <div className="flex flex-col h-[calc(100vh-100px)] gap-4">
        
        {/* --- FIXED TOP SECTION --- */}
        <div className="flex-none space-y-4">
            {/* Top Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-xl border shadow-sm">
                <div>
                    <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                        Total Properties 
                        <Badge className={THEME.primary}>{properties.length}</Badge>
                    </h2>
                </div>
                
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button onClick={openCreateDialog} className={THEME.primary}>
                            <Plus className="w-4 h-4 mr-2" /> Add Property
                        </Button>
                    </DialogTrigger>
                    
                    {/* Add/Edit Form */}
                    <DialogContent className="max-w-3xl overflow-y-auto max-h-[90vh]">
                      <DialogHeader><DialogTitle>{editingId ? 'Edit Property' : 'Add New Property'}</DialogTitle></DialogHeader>
                      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                        <div className="space-y-2"><Label>Images</Label><Input type="file" accept="image/*" multiple onChange={(e) => e.target.files && setImageFiles(Array.from(e.target.files))} /></div>
                        <div className="space-y-2"><Label>Title <span className="text-red-500">*</span></Label><Input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} /></div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 border rounded bg-slate-50">
                            {user?.role === 'superadmin' && (
                                <div className="space-y-2"><Label className="text-red-600">Buying Rate (Hidden)</Label><Input type="number" value={formData.buyingRate} onChange={e => setFormData({ ...formData, buyingRate: e.target.value })} /></div>
                            )}
                            <div className={user?.role === 'superadmin' ? "space-y-2" : "col-span-2 space-y-2"}>
                                <Label>Selling Price <span className="text-red-500">*</span></Label><Input required type="number" value={formData.budget} onChange={e => setFormData({ ...formData, budget: e.target.value })} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2"><Label>City</Label><Input required value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} /></div>
                            <div className="space-y-2"><Label>Area</Label><Input required value={formData.area} onChange={e => setFormData({ ...formData, area: e.target.value })} /></div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2"><Label>Status</Label><Select value={formData.constructionStatus} onValueChange={val => setFormData({ ...formData, constructionStatus: val })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{['Constructed', 'Under-construction', 'Both'].map(c => (<SelectItem key={c} value={c}>{c}</SelectItem>))}</SelectContent></Select></div>
                            <div className="space-y-2"><Label>Size</Label><Select value={formData.size} onValueChange={val => setFormData({ ...formData, size: val })}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{['1RK', '1BHK', '2BHK', '3BHK', '3BHK+', 'Villa', 'Plot'].map(s => (<SelectItem key={s} value={s}>{s}</SelectItem>))}</SelectContent></Select></div>
                        </div>

                        <div className="space-y-2"><Label>Assign Seller</Label><Select value={formData.sellerId} onValueChange={(val) => setFormData({ ...formData, sellerId: val === "null" ? "" : val })}><SelectTrigger><SelectValue placeholder="Select Seller..." /></SelectTrigger><SelectContent><SelectItem value="null">-- None --</SelectItem>{allSellers.map((s) => (<SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>))}</SelectContent></Select></div>
                        <div className="space-y-2"><Label>Description</Label><Textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} /></div>
                        <div className="space-y-2"><Label>Amenities</Label><div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-2 border rounded max-h-32 overflow-y-auto">{allAmenities.map((a) => (<div key={a._id} className="flex items-center space-x-2"><Checkbox id={a._id} checked={selectedAmenities.includes(a.name)} onCheckedChange={(c) => handleAmenityChange(a.name, !!c)} /><label htmlFor={a._id} className="text-sm cursor-pointer">{a.name}</label></div>))}</div></div>

                        <Button type="submit" className={cn("w-full", THEME.primary)} disabled={isSubmitting}>{isSubmitting ? <Loader2 className="animate-spin" /> : 'Save Property'}</Button>
                      </form>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-white p-4 rounded-xl border shadow-sm items-center">
                <div className="sm:col-span-5 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
                </div>
                <div className="sm:col-span-3">
                     <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger><div className="flex items-center gap-2 text-slate-600"><Filter className="w-4 h-4" /><SelectValue placeholder="Status" /></div></SelectTrigger>
                        <SelectContent><SelectItem value="all">All Statuses</SelectItem><SelectItem value="published">Published</SelectItem><SelectItem value="pending">Pending</SelectItem><SelectItem value="sold">Sold</SelectItem><SelectItem value="rejected">Rejected</SelectItem></SelectContent>
                     </Select>
                </div>
                <div className="sm:col-span-3">
                     <Select value={cityFilter} onValueChange={setCityFilter}>
                        <SelectTrigger><div className="flex items-center gap-2 text-slate-600"><MapPin className="w-4 h-4" /><SelectValue placeholder="City" /></div></SelectTrigger>
                        <SelectContent><SelectItem value="all">All Cities</SelectItem>{uniqueCities.map(city => <SelectItem key={city} value={city}>{city}</SelectItem>)}</SelectContent>
                     </Select>
                </div>
                <div className="sm:col-span-1 flex justify-end">
                    {(search || statusFilter !== 'all' || cityFilter !== 'all') && (
                        <Button variant="ghost" size="icon" onClick={() => { setSearch(''); setStatusFilter('all'); setCityFilter('all'); }}><X className="w-4 h-4 text-slate-400" /></Button>
                    )}
                </div>
            </div>
        </div>

        {/* --- SCROLLABLE TABLE --- */}
        <div className="flex-1 overflow-hidden bg-white rounded-xl border shadow-sm flex flex-col min-h-0">
          
          <div className="flex-1 overflow-y-auto">
            {loading ? (
                 <div className="p-20 text-center flex flex-col items-center"><Loader2 className="animate-spin w-10 h-10 text-blue-600 mb-4"/><p className="text-slate-500">Loading...</p></div>
            ) : (
                <Table>
                    <TableHeader className="sticky top-0 z-10 bg-slate-50 shadow-sm">
                        <TableRow>
                            {/* ✅ S.No Column Header */}
                            <TableHead className="w-[50px] text-center">S.No</TableHead>
                            <TableHead>Property</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>Added By</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right pr-6">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                    {paginatedProperties.length === 0 ? (
                        <TableRow><TableCell colSpan={7} className="text-center py-16 text-slate-400"><Building className="w-12 h-12 mx-auto mb-3 opacity-20" />No properties found.</TableCell></TableRow>
                    ) : (
                        paginatedProperties.map((property, index) => (
                        <TableRow key={property.id || property._id} className="hover:bg-slate-50/50 transition-colors group">
                            
                            {/* ✅ S.No Column Logic */}
                            <TableCell className="text-center font-medium text-slate-400 text-xs">
                                {(currentPage - 1) * itemsPerPage + index + 1}
                            </TableCell>

                            <TableCell>
                                <div className="flex items-start gap-3">
                                    <div className="w-16 h-16 rounded-lg bg-slate-100 overflow-hidden flex-shrink-0 border relative">
                                        {property.images?.[0] ? <img src={property.images[0]} className="w-full h-full object-cover" alt="prop" /> : <ImageIcon className="w-6 h-6 m-auto text-slate-300 mt-5" />}
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-800 line-clamp-1">{property.title}</p>
                                        <p className="text-xs text-slate-500">{property.size} • {property.constructionStatus}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="flex flex-col"><span className="text-sm font-medium">{property.city}</span><span className="text-xs text-slate-500 flex items-center gap-1"><MapPin className="w-3 h-3"/> {property.area}</span></div>
                            </TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <div className={cn("p-1.5 rounded-full", property.createdBy?.role === 'superadmin' ? "bg-purple-50 text-purple-600" : "bg-blue-50 text-blue-600")}>
                                        {property.createdBy?.role === 'superadmin' ? <Shield className="w-3.5 h-3.5"/> : <User className="w-3.5 h-3.5"/>}
                                    </div>
                                    <div className="flex flex-col"><span className="text-sm font-medium">{property.createdBy?.name || 'Unknown'}</span><span className="text-[10px] uppercase text-slate-400">{property.createdBy?.role}</span></div>
                                </div>
                            </TableCell>
                            
                            {/* ✅ Price Color Changed to Green */}
                            <TableCell>
                                <span className="font-bold text-emerald-600 text-base">
                                    {formatCurrency(property.budget)}
                                </span>
                            </TableCell>

                            <TableCell>
                                {getStatusBadge(property.status)}
                                {property.status === 'pending' && user?.role !== 'superadmin' && <div className="text-[10px] text-amber-600 font-medium mt-1.5 flex items-center gap-1"><Clock className="w-3 h-3"/> Pending</div>}
                            </TableCell>
                            <TableCell className="text-right pr-6">
                                <div className="flex justify-end gap-1 opacity-80 group-hover:opacity-100">
                                    <Button onClick={() => navigate(`/properties/${property.id || property._id}`)} variant="ghost" size="icon" className="h-8 w-8 hover:bg-blue-50 hover:text-blue-600"><Eye className="w-4 h-4" /></Button>
                                    {user?.role === 'superadmin' && (
                                        <>
                                            {property.status === 'pending' && (<><Button onClick={() => handleStatus(property.id || property._id, 'published')} variant="ghost" size="icon" className="h-8 w-8 text-green-600 hover:bg-green-100"><Check className="w-4 h-4" /></Button><Button onClick={() => handleStatus(property.id || property._id, 'rejected')} variant="ghost" size="icon" className="h-8 w-8 text-red-600 hover:bg-red-100"><X className="w-4 h-4" /></Button></>)}
                                            {property.status === 'sold' && (<Button onClick={() => handleStatus(property.id || property._id, 'published')} variant="ghost" size="icon" className="h-8 w-8 text-orange-600 hover:bg-orange-100"><RotateCcw className="w-4 h-4" /></Button>)}
                                            <Button onClick={() => openEditDialog(property)} variant="ghost" size="icon" className="h-8 w-8 hover:bg-slate-100"><Edit className="w-4 h-4 text-slate-600" /></Button>
                                            <Button onClick={() => handleDelete(property.id || property._id)} variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:bg-red-50"><Trash2 className="w-4 h-4" /></Button>
                                        </>
                                    )}
                                </div>
                            </TableCell>
                        </TableRow>
                    )))}
                    </TableBody>
                </Table>
            )}
          </div>

          {/* --- PAGINATION --- */}
          <div className="flex-none flex items-center justify-between px-4 py-3 border-t bg-slate-50">
              <div className="flex items-center space-x-2">
                  <span className="text-sm text-slate-500 hidden sm:inline">Rows per page:</span>
                  <Select value={itemsPerPage.toString()} onValueChange={(val) => { setItemsPerPage(Number(val)); setCurrentPage(1); }}>
                    <SelectTrigger className="w-[70px] h-8 text-xs bg-white">
                        <SelectValue placeholder={itemsPerPage} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="10">10</SelectItem>
                        <SelectItem value="20">20</SelectItem>
                        <SelectItem value="50">50</SelectItem>
                    </SelectContent>
                  </Select>
              </div>

              <div className="flex items-center space-x-4">
                  <div className="text-sm text-slate-500">
                      Page <span className="font-medium">{currentPage}</span> of <span className="font-medium">{totalPages || 1}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
                          <ChevronLeft className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 w-8 p-0" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0}>
                          <ChevronRight className="h-4 w-4" />
                      </Button>
                  </div>
              </div>
          </div>
        
        </div>
      </div>
    </DashboardLayout>
  );
}