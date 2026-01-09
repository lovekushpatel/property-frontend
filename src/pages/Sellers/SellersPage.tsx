import { useState, useEffect, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Plus, Edit, Trash2, Loader2, User, Building, Phone, Mail, 
  Search, ChevronLeft, ChevronRight, Store, Briefcase 
} from 'lucide-react';
import api from '@/lib/api';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

// --- Theme Colors ---
const THEME = {
    primary: "bg-[#0056b3] hover:bg-[#004494] text-white", // Royal Blue
    lightBlue: "bg-[#f0f4f8]",
    headerBg: "bg-slate-50",
};

const initialFormState = {
  name: '',
  companyName: '',
  phone: '',
  email: '',
  image: ''
};

export default function SellersPage() {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // --- Filters & Pagination ---
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // --- Modal States ---
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(initialFormState);
  const [imageFile, setImageFile] = useState(null);

  // --- Fetch Data ---
  const fetchSellers = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/sellers');
      
      // Sorting: Newest First (Assuming API returns createdAt, else roughly by order)
      const sortedData = Array.isArray(data) ? data : [];
      sortedData.reverse(); // Simple reverse to show latest added first if no date
      
      setSellers(sortedData);
    } catch (error) {
      toast.error("Failed to load sellers list.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSellers(); }, []);

  // --- Search & Pagination Logic ---
  const filteredSellers = useMemo(() => {
    return sellers.filter((seller) => {
        const term = search.toLowerCase();
        return (
            (seller.name || '').toLowerCase().includes(term) ||
            (seller.companyName || '').toLowerCase().includes(term) ||
            (seller.phone || '').includes(term) ||
            (seller.email || '').toLowerCase().includes(term)
        );
    });
  }, [sellers, search]);

  const totalPages = Math.ceil(filteredSellers.length / itemsPerPage);
  const paginatedSellers = filteredSellers.slice(
      (currentPage - 1) * itemsPerPage,
      currentPage * itemsPerPage
  );

  useEffect(() => { setCurrentPage(1); }, [search, itemsPerPage]);

  // --- Handlers ---
  const openCreateDialog = () => {
    setEditingId(null);
    setFormData(initialFormState);
    setImageFile(null);
    setIsDialogOpen(true);
  };

  const openEditDialog = (seller) => {
    setEditingId(seller.id || seller._id);
    setFormData({
      name: seller.name,
      companyName: seller.companyName || '',
      phone: seller.phone || '',
      email: seller.email || '',
      image: seller.image || ''
    });
    setImageFile(null);
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name) return toast.error("Seller Name is required.");
    
    setIsSubmitting(true);
    try {
      let finalPayload = { ...formData };

      // Image Upload Logic
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append('images', imageFile); 
        const uploadRes = await api.post('/upload', uploadData, { headers: { 'Content-Type': 'multipart/form-data' } });
        if (uploadRes.data.urls && uploadRes.data.urls.length > 0) {
            finalPayload.image = uploadRes.data.urls[0];
        }
      }

      if (editingId) {
        await api.put(`/sellers/${editingId}`, finalPayload);
        toast.success("Seller updated successfully");
      } else {
        await api.post('/sellers', finalPayload);
        toast.success("New seller added successfully");
      }
      setIsDialogOpen(false);
      fetchSellers();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this seller? This cannot be undone.")) return;
    try {
      await api.delete(`/sellers/${id}`);
      toast.success("Seller deleted successfully");
      fetchSellers();
    } catch (error) {
      toast.error("Failed to delete seller.");
    }
  };

  const getInitials = (name) => name ? name.substring(0, 2).toUpperCase() : 'SE';

  return (
    <DashboardLayout title="Sellers Management" subtitle="Manage your property sellers and agents">
      <div className="flex flex-col h-[calc(100vh-100px)] gap-4">
        
        {/* --- 1. TOP STATS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Total Sellers</p><h3 className="text-2xl font-bold text-slate-800">{sellers.length}</h3></div>
                <div className="p-3 bg-blue-50 rounded-full"><Store className="w-5 h-5 text-blue-600"/></div>
            </div>
            {/* Placeholder for future stats */}
            <div className="bg-white p-4 rounded-xl border shadow-sm flex items-center justify-between">
                <div><p className="text-sm text-slate-500">Agencies / Companies</p><h3 className="text-2xl font-bold text-slate-800">{sellers.filter(s => s.companyName).length}</h3></div>
                <div className="p-3 bg-slate-50 rounded-full"><Building className="w-5 h-5 text-slate-600"/></div>
            </div>
        </div>

        {/* --- 2. CONTROLS BAR --- */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between bg-white p-4 rounded-xl border shadow-sm items-center">
            <div className="relative flex-1 w-full max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                    placeholder="Search name, company, phone..." 
                    value={search} 
                    onChange={(e) => setSearch(e.target.value)} 
                    className="pl-10" 
                />
            </div>
            
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <Button onClick={openCreateDialog} className={THEME.primary}>
                        <Plus className="w-4 h-4 mr-2" /> Add Seller
                    </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle className="text-[#0056b3] font-bold">{editingId ? 'Edit Seller Details' : 'Add New Seller'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleSubmit} className="space-y-4 py-2">
                        {/* Image Upload */}
                        <div className="flex flex-col items-center gap-3 mb-4">
                            <div className="w-20 h-20 rounded-full bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden relative group">
                                {imageFile ? (
                                    <img src={URL.createObjectURL(imageFile)} alt="Preview" className="w-full h-full object-cover" />
                                ) : formData.image ? (
                                    <img src={formData.image} alt="Current" className="w-full h-full object-cover" />
                                ) : (
                                    <User className="w-8 h-8 text-slate-400" />
                                )}
                                <label htmlFor="image-upload" className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 cursor-pointer transition-opacity">
                                    <Edit className="w-5 h-5 text-white" />
                                </label>
                                <Input id="image-upload" type="file" accept="image/*" className="hidden" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
                            </div>
                            <span className="text-xs text-slate-500">Upload Profile Photo</span>
                        </div>

                        <div className="space-y-2"><Label>Full Name <span className="text-red-500">*</span></Label><Input required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} /></div>
                        
                        <div className="space-y-2"><Label>Email Address</Label><Input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} placeholder="optional" /></div>
                        
                        <div className="grid grid-cols-2 gap-4">
                             <div className="space-y-2"><Label>Phone</Label><Input type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} /></div>
                             <div className="space-y-2"><Label>Company</Label><Input value={formData.companyName} onChange={e => setFormData({ ...formData, companyName: e.target.value })} placeholder="optional" /></div>
                        </div>

                        <Button type="submit" className={cn("w-full mt-2", THEME.primary)} disabled={isSubmitting}>
                            {isSubmitting ? <Loader2 className="animate-spin mr-2" /> : 'Save Seller'}
                        </Button>
                    </form>
                </DialogContent>
            </Dialog>
        </div>

        {/* --- 3. MAIN TABLE --- */}
        <div className="flex-1 overflow-hidden bg-white rounded-xl border shadow-sm flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto">
            {loading ? <div className="p-20 text-center"><Loader2 className="animate-spin inline w-8 h-8 text-blue-600"/></div> : (
              <Table>
                <TableHeader className="sticky top-0 z-10 bg-slate-50 shadow-sm">
                    <TableRow>
                        <TableHead className="w-[60px] text-center">S.No</TableHead>
                        <TableHead>Seller Profile</TableHead>
                        <TableHead>Contact Info</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead className="text-right pr-6">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedSellers.length === 0 ? <TableRow><TableCell colSpan={5} className="text-center py-10 text-slate-400">No sellers found.</TableCell></TableRow> : 
                  paginatedSellers.map((seller, index) => (
                    <TableRow key={seller.id || seller._id} className="hover:bg-slate-50/50 transition-colors">
                      {/* S.No */}
                      <TableCell className="text-center font-medium text-slate-400 text-xs">
                           {(currentPage - 1) * itemsPerPage + index + 1}
                      </TableCell>

                      {/* Name & Image */}
                      <TableCell>
                        <div className="flex items-center gap-3">
                            <Avatar className="w-10 h-10 border border-slate-200">
                                <AvatarImage src={seller.image} className="object-cover"/>
                                <AvatarFallback className="bg-blue-50 text-[#0056b3] font-bold text-xs">{getInitials(seller.name)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold text-slate-800">{seller.name}</p>
                                {seller.companyName && <p className="text-xs text-slate-400 md:hidden">{seller.companyName}</p>}
                            </div>
                        </div>
                      </TableCell>

                      {/* Contact */}
                      <TableCell>
                          <div className="flex flex-col gap-1">
                              {seller.phone && <div className="flex items-center gap-2 text-sm text-slate-600"><Phone className="w-3.5 h-3.5 text-slate-400"/> {seller.phone}</div>}
                              {seller.email && <div className="flex items-center gap-2 text-sm text-slate-600"><Mail className="w-3.5 h-3.5 text-slate-400"/> {seller.email}</div>}
                              {!seller.phone && !seller.email && <span className="text-xs text-slate-400 italic">No contact info</span>}
                          </div>
                      </TableCell>

                      {/* Company */}
                      <TableCell>
                          {seller.companyName ? (
                              <div className="flex items-center gap-2">
                                  <Briefcase className="w-4 h-4 text-slate-400"/>
                                  <span className="text-sm font-medium text-slate-700">{seller.companyName}</span>
                              </div>
                          ) : <span className="text-xs text-slate-400">-</span>}
                      </TableCell>

                      {/* Actions */}
                      <TableCell className="text-right pr-6">
                        <Button onClick={() => openEditDialog(seller)} variant="ghost" size="icon" className="hover:bg-slate-100 text-slate-500 hover:text-blue-600 h-8 w-8"><Edit className="w-4 h-4" /></Button>
                        <Button onClick={() => handleDelete(seller.id || seller._id)} variant="ghost" size="icon" className="hover:bg-red-50 text-slate-500 hover:text-red-600 h-8 w-8 ml-1"><Trash2 className="w-4 h-4" /></Button>
                      </TableCell>
                    </TableRow>
                  ))}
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