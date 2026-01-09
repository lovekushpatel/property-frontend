import { useState, useEffect, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Search, Plus, Trash2, Mail, Phone, Loader2, 
  ShieldCheck, MoreVertical, Edit, Ban, CheckCircle, UserCog, Calendar
} from 'lucide-react';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { cn } from '@/lib/utils';
import api from '@/lib/api';
import { toast } from 'sonner';

// --- Constants ---
const PERMISSIONS_LIST = [
  { id: 'leads', label: 'Manage Leads' },
  { id: 'properties', label: 'Manage Properties' },
  { id: 'bookings', label: 'Manage Bookings' },
  { id: 'payments', label: 'View Payments' },
];

const INITIAL_FORM = { name: '', email: '', phone: '', password: '', permissions: [] };

export default function SubAdminsPage() {
  const [subAdmins, setSubAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);

  // --- Fetch Data ---
  const fetchSubAdmins = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/subadmins');
      
      // ✅ Map _id to id correctly
      const formattedData = data.map((admin) => ({
        ...admin,
        id: admin._id || admin.id
      }));
      
      setSubAdmins(formattedData);
    } catch (error) {
      toast.error("Failed to load sub-admins");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSubAdmins(); }, []);

  // --- Filtering Logic ---
  const filteredSubAdmins = useMemo(() => {
    return subAdmins.filter((admin) =>
        (admin.name || '').toLowerCase().includes(search.toLowerCase()) ||
        (admin.email || '').toLowerCase().includes(search.toLowerCase())
    );
  }, [subAdmins, search]);


  // --- Handlers ---
  const openCreateDialog = () => {
    setEditingId(null);
    setFormData(INITIAL_FORM);
    setIsDialogOpen(true);
  };

  const openEditDialog = (admin) => {
    setEditingId(admin.id);
    setFormData({
        name: admin.name,
        email: admin.email,
        phone: admin.phone || '',
        password: '', // Password intentionally empty
        permissions: admin.permissions || []
    });
    setIsDialogOpen(true);
  };

  const handleSubmit = async () => {
    try {
      if (editingId) {
        // UPDATE
        const payload = { ...formData };
        if (!payload.password) delete payload.password;
        
        await api.patch(`/subadmins/${editingId}`, payload);
        toast.success("Sub-admin updated successfully");
      } else {
        // CREATE
        await api.post('/auth/create-user', { ...formData, role: 'subadmin' });
        toast.success("New sub-admin created successfully");
      }
      setIsDialogOpen(false);
      fetchSubAdmins();
    } catch (error) {
      toast.error(error.response?.data?.message || "Operation failed");
    }
  };

  const handleDelete = async (id) => {
    if(!id) return;
    if(!confirm("Are you sure you want to permanently delete this sub-admin?")) return;
    
    try {
      await api.delete(`/subadmins/${id}`);
      toast.success("Deleted successfully");
      setSubAdmins(subAdmins.filter(admin => admin.id !== id));
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  const handleToggleBlock = async (admin) => {
    if(!admin.id) return;
    
    try {
        const newStatus = !admin.isBlocked;
        await api.patch(`/subadmins/${admin.id}`, { isBlocked: newStatus });
        
        toast.success(newStatus ? "User has been Blocked" : "User is now Active");
        
        // Optimistic UI Update
        setSubAdmins(subAdmins.map(u => u.id === admin.id ? { ...u, isBlocked: newStatus } : u));
    } catch (error) {
        toast.error("Action failed");
    }
  };

  const togglePermission = (perm) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(perm) 
        ? prev.permissions.filter(p => p !== perm)
        : [...prev.permissions, perm]
    }));
  };

  const getInitials = (name) => name ? name.substring(0, 2).toUpperCase() : 'SA';

  return (
    <DashboardLayout title="Team Management" subtitle="Manage sub-admins and their permissions">
      <div className="space-y-8">
        
        {/* --- Top Controls --- */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between bg-white p-4 rounded-xl border shadow-sm items-center">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search by name or email..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              className="pl-10 border-slate-200" 
            />
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={openCreateDialog} className="bg-[#0056b3] hover:bg-[#004494] shadow-md shadow-blue-200">
                <Plus className="w-4 h-4 mr-2" /> Add Team Member
              </Button>
            </DialogTrigger>
            
            {/* Create/Edit Form */}
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold text-[#0056b3]">
                    {editingId ? 'Edit Team Member' : 'Add New Team Member'}
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-5 py-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2"><Label>Full Name</Label><Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Ex. John Doe"/></div>
                  <div className="space-y-2"><Label>Phone Number</Label><Input value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="Ex. 9876543210"/></div>
                </div>
                
                <div className="space-y-2"><Label>Email Address</Label><Input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} disabled={!!editingId} placeholder="Ex. john@example.com"/></div>
                
                <div className="space-y-2">
                    <Label>Password {editingId && <span className="text-xs text-slate-400 font-normal">(Leave blank to keep current password)</span>}</Label>
                    <Input type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
                </div>
                
                <div className="space-y-3">
                  <Label className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-blue-600"/> Assign Permissions</Label>
                  <div className="grid grid-cols-2 gap-3 p-4 bg-slate-50 border border-slate-100 rounded-lg">
                    {PERMISSIONS_LIST.map((permission) => (
                      <div key={permission.id} className="flex items-center space-x-2">
                        <Checkbox id={permission.id} checked={formData.permissions.includes(permission.id)} onCheckedChange={() => togglePermission(permission.id)} />
                        <label htmlFor={permission.id} className="text-sm cursor-pointer select-none text-slate-700 font-medium">{permission.label}</label>
                      </div>
                    ))}
                  </div>
                </div>

                <Button onClick={handleSubmit} className="w-full bg-[#0056b3] hover:bg-[#004494] h-11 text-lg">
                    {editingId ? 'Save Changes' : 'Create Account'}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* --- Team Cards Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
             <div className="col-span-full flex flex-col items-center justify-center py-20 text-slate-500">
                <Loader2 className="animate-spin text-[#0056b3] w-10 h-10 mb-4" />
                <p>Loading Team Members...</p>
             </div>
          ) : filteredSubAdmins.length === 0 ? (
             <div className="col-span-full flex flex-col items-center justify-center py-20 bg-white rounded-xl border border-dashed border-slate-300 text-slate-400">
                <UserCog className="w-12 h-12 mb-3 opacity-20"/>
                <p>No team members found.</p>
             </div>
          ) : (
            filteredSubAdmins.map((admin) => (
            <div key={admin.id} className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300">
              
              {/* Card Header */}
              <div className="p-6 pb-4 flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="w-14 h-14 border-2 border-slate-100 bg-white shadow-sm group-hover:scale-105 transition-transform">
                    <AvatarFallback className="bg-gradient-to-br from-blue-50 to-blue-100 text-[#0056b3] font-bold text-lg">
                        {getInitials(admin.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-slate-800 text-lg group-hover:text-[#0056b3] transition-colors">{admin.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-[10px] font-medium bg-slate-100 text-slate-500 uppercase tracking-wider">Sub Admin</Badge>
                        <div className={cn("w-2 h-2 rounded-full", admin.isBlocked ? "bg-red-500" : "bg-green-500")}></div>
                    </div>
                  </div>
                </div>

                {/* Actions Dropdown */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-full">
                            <MoreVertical className="w-4 h-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48 p-1">
                        <DropdownMenuLabel className="text-xs text-slate-400 font-normal px-2 py-1 uppercase">Manage {admin.name}</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => openEditDialog(admin)} className="cursor-pointer text-sm rounded-md">
                            <Edit className="w-4 h-4 mr-2 text-blue-600" /> Edit Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleToggleBlock(admin)} className="cursor-pointer text-sm rounded-md">
                            {admin.isBlocked ? (
                                <><CheckCircle className="w-4 h-4 mr-2 text-green-600" /> Unblock Access</>
                            ) : (
                                <><Ban className="w-4 h-4 mr-2 text-amber-600" /> Block Access</>
                            )}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="my-1"/>
                        <DropdownMenuItem onClick={() => handleDelete(admin.id)} className="cursor-pointer text-sm rounded-md text-red-600 focus:text-red-700 focus:bg-red-50">
                            <Trash2 className="w-4 h-4 mr-2" /> Delete Account
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Contact Info */}
              <div className="px-6 space-y-2 mb-4">
                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="truncate">{admin.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 bg-slate-50 p-2 rounded-lg border border-slate-100">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{admin.phone || 'No Phone'}</span>
                </div>
              </div>

              {/* Footer: Permissions */}
              <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Permissions
                </p>
                <div className="flex flex-wrap gap-1.5 min-h-[24px]">
                  {admin.permissions && admin.permissions.length > 0 ? admin.permissions.map((perm) => (
                    <Badge key={perm} variant="outline" className="bg-white text-slate-600 border-slate-200 text-[10px] font-medium px-2 shadow-sm capitalize">
                        {perm.replace('_', ' ')}
                    </Badge>
                  )) : (
                    <span className="text-xs text-slate-400 italic">Restricted Access (View Only)</span>
                  )}
                </div>
              </div>
            </div>
          )))}
        </div>
      </div>
    </DashboardLayout>
  );
}