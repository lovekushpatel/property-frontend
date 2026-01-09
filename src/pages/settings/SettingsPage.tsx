import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { 
  Settings, CreditCard, MapPin, Database, Plus, Trash2, Loader2, 
  Save, Building, Phone, Mail, DollarSign, CheckCircle, Ban
} from 'lucide-react';
import { formatCurrency } from '@/lib/mockData';
import api from '@/lib/api';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

// --- Theme Colors ---
const THEME = {
    primary: "bg-[#0056b3] hover:bg-[#004494] text-white", // Royal Blue
    activeTab: "data-[state=active]:bg-[#0056b3] data-[state=active]:text-white",
};

export default function SettingsPage() {
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Data States
  const [settings, setSettings] = useState({});
  const [fares, setFares] = useState([]);
  const [categories, setCategories] = useState([]);
  const [amenities, setAmenities] = useState([]);

  // Form States
  const [masterType, setMasterType] = useState('category'); // 'category' | 'amenity'
  const [newMasterName, setNewMasterName] = useState('');
  const [newFare, setNewFare] = useState({ areaName: '', amount: '' });
  const [isFareOpen, setIsFareOpen] = useState(false);

  // --- Fetch Data ---
  const fetchData = async () => {
    try {
      setLoading(true);
      const [settingsRes, faresRes] = await Promise.all([
        api.get('/settings'),
        api.get('/fares')
      ]);
      setSettings(settingsRes.data || {});
      setFares(faresRes.data || []);
      
      // Fetch Masters
      fetchMasters();
    } catch (error) {
      toast.error("Failed to load settings");
    } finally {
      setLoading(false);
    }
  };

  const fetchMasters = async () => {
    try {
        const [catRes, amenRes] = await Promise.all([
            api.get('/masters?type=category'),
            api.get('/masters?type=amenity')
        ]);
        setCategories(catRes.data || []);
        setAmenities(amenRes.data || []);
    } catch (error) {
        console.error("Error fetching masters");
    }
  };

  useEffect(() => { fetchData(); }, []);

  // --- Handlers ---
  
  const handleUpdateSettings = async () => {
    setIsSubmitting(true);
    try {
      await api.put('/settings', settings);
      toast.success("Settings updated successfully");
    } catch (error) { toast.error("Failed to update settings"); }
    finally { setIsSubmitting(false); }
  };

  const handleAddFare = async () => {
    if(!newFare.areaName || !newFare.amount) return toast.error("Please fill all fields");
    try {
      await api.post('/fares', newFare);
      toast.success("Area fare added successfully");
      setIsFareOpen(false);
      setNewFare({ areaName: '', amount: '' });
      fetchData();
    } catch (error) { toast.error("Failed to add fare"); }
  };

  const handleDeleteFare = async (id) => {
    if(!confirm("Are you sure?")) return;
    try { await api.delete(`/fares/${id}`); toast.success("Fare removed"); fetchData(); } 
    catch (error) { toast.error("Delete failed"); }
  };

  const handleAddMaster = async () => {
    if(!newMasterName) return toast.error("Enter a name");
    try {
        await api.post('/masters', { type: masterType, name: newMasterName });
        toast.success(`${masterType === 'category' ? 'Category' : 'Amenity'} added`);
        setNewMasterName('');
        fetchMasters();
    } catch (error) { toast.error("Failed to add"); }
  };

  const handleDeleteMaster = async (id) => {
    if(!confirm("Are you sure?")) return;
    try { await api.delete(`/masters/${id}`); toast.success("Removed successfully"); fetchMasters(); }
    catch (error) { toast.error("Delete failed"); }
  };

  if(loading) return <div className="flex h-[80vh] items-center justify-center"><Loader2 className="animate-spin text-[#0056b3] w-10 h-10" /></div>;

  return (
    <DashboardLayout title="System Settings" subtitle="Configure application preferences">
      <div className="max-w-6xl mx-auto pb-10">
      
      <Tabs defaultValue="general" className="space-y-6">
        
        {/* --- TABS HEADER --- */}
        <TabsList className="bg-white p-1 h-auto w-full justify-start rounded-xl border shadow-sm overflow-x-auto flex-nowrap">
          <TabsTrigger value="general" className="flex-1 min-w-[100px] gap-2 data-[state=active]:bg-slate-100 data-[state=active]:text-[#0056b3]"><Settings className="w-4 h-4" /> General</TabsTrigger>
          <TabsTrigger value="fare" className="flex-1 min-w-[100px] gap-2 data-[state=active]:bg-slate-100 data-[state=active]:text-[#0056b3]"><MapPin className="w-4 h-4" /> Area Fare</TabsTrigger>
          <TabsTrigger value="masters" className="flex-1 min-w-[100px] gap-2 data-[state=active]:bg-slate-100 data-[state=active]:text-[#0056b3]"><Database className="w-4 h-4" /> Master Data</TabsTrigger>
          <TabsTrigger value="payment" className="flex-1 min-w-[100px] gap-2 data-[state=active]:bg-slate-100 data-[state=active]:text-[#0056b3]"><CreditCard className="w-4 h-4" /> Payments</TabsTrigger>
        </TabsList>

        {/* --- 1. GENERAL SETTINGS --- */}
        <TabsContent value="general" className="space-y-6">
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <div className="flex items-center justify-between mb-6 border-b pb-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Company Information</h3>
                    <p className="text-sm text-slate-500">Details visible on invoices and contact pages</p>
                </div>
                <Button onClick={handleUpdateSettings} className={THEME.primary} disabled={isSubmitting}>
                    {isSubmitting ? <Loader2 className="animate-spin mr-2"/> : <Save className="w-4 h-4 mr-2"/>}
                    Save Changes
                </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Building className="w-4 h-4 text-slate-400"/> Company Name</Label>
                  <Input value={settings.companyName || ''} onChange={(e) => setSettings({...settings, companyName: e.target.value})} />
              </div>
              <div className="space-y-2">
                  <Label className="flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400"/> Address</Label>
                  <Input value={settings.address || ''} onChange={(e) => setSettings({...settings, address: e.target.value})} />
              </div>
              <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Mail className="w-4 h-4 text-slate-400"/> Support Email</Label>
                  <Input value={settings.contactEmail || ''} onChange={(e) => setSettings({...settings, contactEmail: e.target.value})} />
              </div>
              <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Phone className="w-4 h-4 text-slate-400"/> Support Phone</Label>
                  <Input value={settings.contactPhone || ''} onChange={(e) => setSettings({...settings, contactPhone: e.target.value})} />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* --- 2. FARE SETTINGS --- */}
        <TabsContent value="fare" className="space-y-6">
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Area Visit Fares</h3>
                <p className="text-sm text-slate-500">Set base visiting charges for different areas</p>
              </div>
              <Dialog open={isFareOpen} onOpenChange={setIsFareOpen}>
                <DialogTrigger asChild>
                    <Button size="sm" className={THEME.primary}><Plus className="w-4 h-4 mr-2" /> Add New Area</Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader><DialogTitle className="text-[#0056b3]">Add Area Fare</DialogTitle></DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label>Area Name</Label>
                            <Input placeholder="e.g. Vijay Nagar, Indore" value={newFare.areaName} onChange={e => setNewFare({...newFare, areaName: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                            <Label>Visit Charge (₹)</Label>
                            <Input type="number" placeholder="e.g. 500" value={newFare.amount} onChange={e => setNewFare({...newFare, amount: e.target.value})} />
                        </div>
                        <Button onClick={handleAddFare} className={cn("w-full mt-2", THEME.primary)}>Save Area Fare</Button>
                    </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="rounded-lg border overflow-hidden">
                <Table>
                <TableHeader className="bg-slate-50">
                    <TableRow>
                        <TableHead>Area Name</TableHead>
                        <TableHead>Visit Charge</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {fares.length === 0 ? <TableRow><TableCell colSpan={3} className="text-center py-8 text-slate-400">No fares configured.</TableCell></TableRow> : 
                    fares.map((fare) => (
                    <TableRow key={fare._id}>
                        <TableCell className="font-medium text-slate-700">{fare.areaName}</TableCell>
                        <TableCell className="text-[#0056b3] font-bold">{formatCurrency(fare.amount)}</TableCell>
                        <TableCell className="text-right">
                            <Button variant="ghost" size="icon" onClick={() => handleDeleteFare(fare._id)} className="text-slate-400 hover:text-red-600 hover:bg-red-50">
                                <Trash2 className="w-4 h-4" />
                            </Button>
                        </TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </div>
          </div>
        </TabsContent>

        {/* --- 3. MASTER DATA --- */}
        <TabsContent value="masters" className="space-y-6">
            <div className="bg-white p-6 rounded-xl border shadow-sm">
                <div className="flex flex-col md:flex-row gap-6 mb-8">
                    {/* Add Form */}
                    <div className="flex-1 bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <Label className="text-slate-600 mb-1.5 block">Add New {masterType === 'category' ? 'Property Category' : 'Property Amenity'}</Label>
                        <div className="flex gap-2">
                            <Input 
                                placeholder={masterType === 'category' ? "e.g. Villa, Apartment, Plot" : "e.g. Swimming Pool, Gym, Garden"} 
                                value={newMasterName} 
                                onChange={e => setNewMasterName(e.target.value)} 
                                className="bg-white border-slate-200"
                            />
                            <Button onClick={handleAddMaster} className={THEME.primary}><Plus className="w-4 h-4" /></Button>
                        </div>
                    </div>
                    
                    {/* Switcher */}
                    <div className="flex items-end">
                        <div className="flex bg-white p-1 rounded-lg border shadow-sm">
                            <button onClick={() => setMasterType('category')} className={cn("px-4 py-2 text-sm font-medium rounded-md transition-all", masterType === 'category' ? "bg-[#0056b3] text-white shadow" : "text-slate-500 hover:bg-slate-50")}>Categories</button>
                            <button onClick={() => setMasterType('amenity')} className={cn("px-4 py-2 text-sm font-medium rounded-md transition-all", masterType === 'amenity' ? "bg-[#0056b3] text-white shadow" : "text-slate-500 hover:bg-slate-50")}>Amenities</button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Categories List */}
                    <div className="border rounded-lg overflow-hidden">
                        <div className="bg-slate-50 px-4 py-3 border-b font-semibold text-slate-700 flex justify-between items-center">
                            <span>Property Categories</span>
                            <Badge variant="secondary">{categories.length}</Badge>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto p-2 space-y-1">
                            {categories.length === 0 && <p className="text-center text-slate-400 py-4 text-sm">No categories added.</p>}
                            {categories.map(cat => (
                                <div key={cat._id} className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-md border border-transparent hover:border-slate-100 group transition-all">
                                    <span className="text-sm text-slate-700">{cat.name}</span>
                                    <button onClick={() => handleDeleteMaster(cat._id)} className="text-slate-300 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Amenities List */}
                    <div className="border rounded-lg overflow-hidden">
                        <div className="bg-slate-50 px-4 py-3 border-b font-semibold text-slate-700 flex justify-between items-center">
                            <span>Amenities List</span>
                            <Badge variant="secondary">{amenities.length}</Badge>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto p-2 space-y-1">
                            {amenities.length === 0 && <p className="text-center text-slate-400 py-4 text-sm">No amenities added.</p>}
                            {amenities.map(am => (
                                <div key={am._id} className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-md border border-transparent hover:border-slate-100 group transition-all">
                                    <span className="text-sm text-slate-700">{am.name}</span>
                                    <button onClick={() => handleDeleteMaster(am._id)} className="text-slate-300 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </TabsContent>

        {/* --- 4. PAYMENT SETTINGS --- */}
        <TabsContent value="payment" className="space-y-6">
          <div className="bg-white p-6 rounded-xl border shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Payment Gateways</h3>
                    <p className="text-sm text-slate-500">Enable or disable payment methods for users</p>
                </div>
            </div>

            <div className="space-y-4 max-w-2xl">
               {[
                   { id: 'upi', label: 'UPI Payments', desc: 'Allow Google Pay, PhonePe, Paytm' },
                   { id: 'card', label: 'Credit/Debit Card', desc: 'Allow Visa, Mastercard payments' },
                   { id: 'manual', label: 'Cash / Manual Payment', desc: 'Allow cash collection by agent' }
               ].map((method) => (
                 <div key={method.id} className="flex items-center justify-between p-4 rounded-lg border hover:border-blue-200 transition-colors">
                    <div>
                        <div className="font-medium text-slate-800">{method.label}</div>
                        <div className="text-xs text-slate-500">{method.desc}</div>
                    </div>
                    <Switch 
                        checked={settings.paymentMethods?.[method.id]} 
                        onCheckedChange={(checked) => {
                            const newMethods = { ...settings.paymentMethods, [method.id]: checked };
                            setSettings({ ...settings, paymentMethods: newMethods });
                        }}
                    />
                 </div>
               ))}
               
               <div className="pt-4">
                    <Button onClick={handleUpdateSettings} className={THEME.primary} disabled={isSubmitting}>
                        {isSubmitting ? <Loader2 className="animate-spin mr-2"/> : <Save className="w-4 h-4 mr-2"/>}
                        Save Payment Settings
                    </Button>
               </div>
            </div>
          </div>
        </TabsContent>

      </Tabs>
      </div>
    </DashboardLayout>
  );
}