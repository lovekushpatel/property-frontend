// import { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { DashboardLayout } from '@/components/layout/DashboardLayout';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { ArrowLeft, MapPin, Tag, User, Calendar, IndianRupee, Loader2 } from 'lucide-react';
// import api from '@/lib/api';
// import { Property } from '@/types';
// import { formatCurrency, formatDate } from '@/lib/mockData';

// export default function PropertyDetailsPage() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [property, setProperty] = useState<Property | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchProperty = async () => {
//       try {
//         setLoading(true);
//         // Correct Way: Fetch ALL properties first (since we don't have individual endpoint yet)
//         const { data } = await api.get('/properties');
        
//         let allProperties = [];
        
//         // Handle different response structures
//         if (Array.isArray(data)) {
//             allProperties = data;
//         } else if (data.properties && Array.isArray(data.properties)) {
//             allProperties = data.properties; // <--- This line fixes your issue
//         }

//         // Find the property by ID
//         const found = allProperties.find((p: any) => p.id === id || p._id === id);
        
//         setProperty(found || null);
//       } catch (error) {
//         console.error("Error fetching property details", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (id) {
//         fetchProperty();
//     }
//   }, [id]);

//   if (loading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin w-8 h-8 text-primary" /></div>;
  
//   if (!property) return (
//     <div className="flex h-screen flex-col items-center justify-center space-y-4">
//         <p className="text-xl text-muted-foreground">Property not found</p>
//         <Button onClick={() => navigate('/properties')}>Go Back</Button>
//     </div>
//   );

//   return (
//     <DashboardLayout title="Property Details" subtitle={`ID: ${property.id}`}>
//       <div className="space-y-6">
//         <Button variant="ghost" onClick={() => navigate(-1)} className="mb-4 pl-0 hover:pl-2 transition-all">
//           <ArrowLeft className="w-4 h-4 mr-2" /> Back to List
//         </Button>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
//           {/* Left Column - Images & Info */}
//           <div className="lg:col-span-2 space-y-6">
//             <div className="rounded-xl overflow-hidden border border-border/50 h-[400px] bg-secondary/20 relative group">
//               {property.images && property.images.length > 0 ? (
//                  <img 
//                  src={property.images[0]} 
//                  alt={property.title}
//                  className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500"
//                />
//               ) : (
//                 <div className="flex h-full items-center justify-center text-muted-foreground bg-secondary/30">
//                     No Image Available
//                 </div>
//               )}
             
//               <Badge className={`absolute top-4 right-4 capitalize px-3 py-1 ${property.status === 'approved' ? 'bg-success' : 'bg-warning text-warning-foreground'}`}>
//                   {property.status}
//               </Badge>
//             </div>

//             <Card className="glass-card">
//               <CardHeader>
//                 <div className="flex flex-col md:flex-row justify-between items-start gap-4">
//                     <div>
//                         <CardTitle className="text-2xl mb-2">{property.title}</CardTitle>
//                         <div className="flex items-center text-muted-foreground">
//                             <MapPin className="w-4 h-4 mr-1" />
//                             {property.area}, {property.city}
//                         </div>
//                     </div>
//                     <div className="text-left md:text-right">
//                         <p className="text-2xl font-bold text-primary">{formatCurrency(property.price)}</p>
//                         <Badge variant="outline" className="mt-1 capitalize">{property.category}</Badge>
//                     </div>
//                 </div>
//               </CardHeader>
//               <CardContent>
//                 <h3 className="font-semibold mb-2 text-lg">Description</h3>
//                 <p className="text-muted-foreground leading-relaxed text-sm">
//                     {property.description || "No description provided for this property."}
//                 </p>
                
//                 <h3 className="font-semibold mt-6 mb-3 text-lg">Amenities</h3>
//                 <div className="flex flex-wrap gap-2">
//                     {property.amenities && property.amenities.length > 0 ? property.amenities.map((am, idx) => (
//                         <Badge key={idx} variant="secondary" className="px-3 py-1">{am}</Badge>
//                     )) : <span className="text-sm text-muted-foreground italic">No amenities listed</span>}
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Right Column - Meta Data */}
//           <div className="space-y-6">
//             <Card className="glass-card">
//               <CardHeader><CardTitle className="text-lg">Seller Details</CardTitle></CardHeader>
//               <CardContent className="space-y-4">
//                 <div className="flex items-center gap-4 p-3 rounded-lg bg-secondary/30">
//                     <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
//                         <User className="w-6 h-6 text-primary" />
//                     </div>
//                     <div>
//                         <p className="font-semibold text-lg">{property.sellerName || 'Unknown'}</p>
//                         <p className="text-xs text-muted-foreground uppercase tracking-wider">Seller / Owner</p>
//                     </div>
//                 </div>
//               </CardContent>
//             </Card>

//             <Card className="glass-card">
//               <CardHeader><CardTitle className="text-lg">Property Info</CardTitle></CardHeader>
//               <CardContent className="space-y-4 text-sm">
//                 <div className="flex justify-between py-3 border-b border-border/50">
//                     <span className="text-muted-foreground flex items-center gap-2"><Tag className="w-4 h-4" /> Category</span>
//                     <span className="capitalize font-medium">{property.category}</span>
//                 </div>
//                 <div className="flex justify-between py-3 border-b border-border/50">
//                     <span className="text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4" /> Listed On</span>
//                     <span className="font-medium">{formatDate(property.createdAt)}</span>
//                 </div>
//                 <div className="flex justify-between py-3">
//                     <span className="text-muted-foreground flex items-center gap-2"><IndianRupee className="w-4 h-4" /> Price</span>
//                     <span className="font-medium">{formatCurrency(property.price)}</span>
//                 </div>
//               </CardContent>
//             </Card>
//           </div>

//         </div>
//       </div>
//     </DashboardLayout>
//   );
// }
// import { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { DashboardLayout } from '@/components/layout/DashboardLayout';
// import { Button } from '@/components/ui/button';
// import { Badge } from '@/components/ui/badge';
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
// import { Input } from '@/components/ui/input';
// import { Label } from '@/components/ui/label';
// import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
// import { ArrowLeft, MapPin, Building, Ruler, User, Lock, Phone, FileText, Loader2, Calendar, Edit, Home, TrendingDown } from 'lucide-react';
// import api from '@/lib/api';
// import { useAuth } from '@/contexts/AuthContext';
// import { formatCurrency } from '@/lib/mockData';
// import { toast } from 'sonner';

// export default function PropertyDetailsPage() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { user } = useAuth();
  
//   const [property, setProperty] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
  
//   // Edit State
//   const [isEditOpen, setIsEditOpen] = useState(false);
//   const [formData, setFormData] = useState<any>({});
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   const fetchProperty = async () => {
//     try {
//       setLoading(true);
//       const { data } = await api.get('/properties');
//       const found = data.find((p: any) => p.id === id || p._id === id);
//       if (found) {
//           setProperty(found);
//           setFormData({
//               title: found.title, city: found.city, area: found.area, 
//               budget: found.budget, description: found.description,
//               buyingRate: found.buyingRate || '',
//           });
//       }
//     } catch (err) { toast.error("Error loading property"); } 
//     finally { setLoading(false); }
//   };

//   useEffect(() => { fetchProperty(); }, [id]);

//   const handleEditSubmit = async (e: React.FormEvent) => {
//       e.preventDefault();
//       setIsSubmitting(true);
//       try {
//           await api.put(`/properties/${id}`, formData);
//           toast.success("Property Updated!");
//           setIsEditOpen(false);
//           fetchProperty();
//       } catch (e) { toast.error("Update failed"); }
//       finally { setIsSubmitting(false); }
//   };

//   const handleUnlock = async () => {
//       if(!confirm("Unlock this property?")) return;
//       try {
//           await api.patch(`/properties/${id}/status`, { status: 'published' });
//           toast.success("Unlocked");
//           fetchProperty();
//       } catch (e) { toast.error("Failed"); }
//   };

//   if (loading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin w-10 h-10 text-primary"/></div>;
//   if (!property) return <div>Property Not Found</div>;

//   const mapSrc = (property.location?.lat && property.location?.lat !== 0)
//     ? `https://maps.google.com/maps?q=${property.location.lat},${property.location.lng}&z=15&output=embed`
//     : `https://maps.google.com/maps?q=${property.area},${property.city}&z=14&output=embed`;

//   return (
//     <DashboardLayout title="Property Details" subtitle={`Ref ID: ${property._id?.slice(-6).toUpperCase()}`}>
//         <div className="space-y-6 max-w-7xl mx-auto pb-10">
            
//             {/* Header & Actions */}
//             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-lg border shadow-sm">
//                 <Button variant="ghost" onClick={() => navigate('/properties')}><ArrowLeft className="w-4 h-4 mr-2"/> Back</Button>
                
//                 <div className="flex items-center gap-3">
//                     <div className="hidden sm:flex items-center text-sm text-slate-500 bg-slate-50 px-3 py-1 rounded-full border">
//                         <User className="w-3 h-3 mr-2"/> Added By: <span className="font-semibold ml-1 text-slate-700">{property.createdBy?.name || 'Unknown'}</span>
//                     </div>
//                     <Badge className={`px-3 py-1 ${property.status==='sold'?'bg-slate-800':'bg-green-600'}`}>
//                         {property.status === 'sold' && <Lock className="w-3 h-3 mr-2" />}
//                         {property.status.toUpperCase()}
//                     </Badge>
//                     {user?.role === 'superadmin' && property.status === 'sold' && (
//                         <Button onClick={handleUnlock} variant="outline" size="sm" className="text-red-600 border-red-200">Unlock</Button>
//                     )}
//                 </div>
//             </div>

//             <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
//                 {/* === LEFT COLUMN (DETAILS) === */}
//                 <div className="lg:col-span-2 space-y-6">
                    
//                     {/* 1. Main Image */}
//                     <Card className="overflow-hidden border-none shadow-md">
//                         <div className="aspect-video bg-slate-200 w-full relative">
//                             {property.images?.[0] ? (
//                                 <img src={property.images[0]} className="w-full h-full object-cover"/>
//                             ) : (
//                                 <div className="flex items-center justify-center h-full text-slate-400">No Image Available</div>
//                             )}
//                             <div className="absolute bottom-4 left-4 bg-black/50 text-white px-3 py-1 rounded text-sm backdrop-blur-sm">
//                                 <MapPin className="w-3 h-3 inline mr-1"/> {property.area}, {property.city}
//                             </div>
//                         </div>
//                     </Card>

//                     {/* 2. Key Details (Type & Status) */}
//                     <div className="grid grid-cols-2 gap-4">
//                         <Card className="bg-blue-50/50 border-blue-100">
//                             <CardContent className="p-4 flex items-center gap-3">
//                                 <div className="p-2 bg-blue-100 rounded-full text-blue-600"><Ruler className="w-5 h-5"/></div>
//                                 <div>
//                                     <p className="text-xs text-slate-500 uppercase font-semibold">Property Type</p>
//                                     <p className="font-bold text-lg text-slate-800">{property.size || 'N/A'}</p>
//                                 </div>
//                             </CardContent>
//                         </Card>
//                         <Card className="bg-green-50/50 border-green-100">
//                             <CardContent className="p-4 flex items-center gap-3">
//                                 <div className="p-2 bg-green-100 rounded-full text-green-600"><Building className="w-5 h-5"/></div>
//                                 <div>
//                                     <p className="text-xs text-slate-500 uppercase font-semibold">Construction Status</p>
//                                     <p className="font-bold text-lg text-slate-800">{property.constructionStatus || 'N/A'}</p>
//                                 </div>
//                             </CardContent>
//                         </Card>
//                     </div>

//                     {/* 3. Description & Meta */}
//                     <Card>
//                         <CardHeader>
//                             <CardTitle className="text-xl">{property.title}</CardTitle>
//                         </CardHeader>
//                         <CardContent className="space-y-6">
//                             <div>
//                                 <h3 className="font-semibold flex items-center gap-2 mb-2 text-slate-700">
//                                     <FileText className="w-4 h-4"/> Description
//                                 </h3>
//                                 <div className="bg-slate-50 p-4 rounded-md text-slate-600 leading-relaxed text-sm whitespace-pre-wrap">
//                                     {property.description || "No detailed description provided."}
//                                 </div>
//                             </div>

//                             {/* Extra Info Grid */}
//                             <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t">
//                                  <div>
//                                     <span className="text-xs text-slate-400 block">Posted On</span>
//                                     <span className="text-sm font-medium flex items-center gap-1">
//                                         <Calendar className="w-3 h-3"/> {property.createdAt ? new Date(property.createdAt).toLocaleDateString() : 'N/A'}
//                                     </span>
//                                  </div>
//                                  <div>
//                                     <span className="text-xs text-slate-400 block">City</span>
//                                     <span className="text-sm font-medium">{property.city}</span>
//                                  </div>
//                                  <div>
//                                     <span className="text-xs text-slate-400 block">Area</span>
//                                     <span className="text-sm font-medium">{property.area}</span>
//                                  </div>
//                             </div>
//                         </CardContent>
//                     </Card>
//                 </div>

//                 {/* === RIGHT COLUMN (SIDEBAR) === */}
//                 <div className="space-y-6">
                    
//                     {/* 1. Price Card (With Original Price Logic) */}
//                     <Card className="border-l-4 border-l-blue-600 shadow-sm">
//                         <CardHeader className="pb-2">
//                             <CardTitle className="text-sm text-slate-500 uppercase">Financials</CardTitle>
//                         </CardHeader>
//                         <CardContent>
//                             <div className="space-y-1">
//                                 <p className="text-xs text-slate-400">Selling Price</p>
//                                 <div className="text-3xl font-bold text-blue-700">{formatCurrency(property.budget)}</div>
                                
//                                 {/* Show Old Price if different */}
//                                 {property.originalBudget && property.originalBudget != property.budget && (
//                                     <div className="flex items-center gap-2 text-red-500 text-sm">
//                                         <span className="line-through">{formatCurrency(property.originalBudget)}</span>
//                                         <Badge variant="destructive" className="h-5 px-1 text-[10px]">Price Drop</Badge>
//                                     </div>
//                                 )}
//                             </div>
                            
//                             {/* Superadmin Internal Cost */}
//                             {user?.role === 'superadmin' && (
//                                 <div className="mt-4 pt-4 border-t space-y-3">
//                                     <div className="flex justify-between text-xs p-2 bg-yellow-50 rounded border border-yellow-100">
//                                         <span className="text-yellow-800 font-medium">Internal Buying Cost:</span>
//                                         <span className="font-mono font-bold text-yellow-900">{formatCurrency(property.buyingRate || 0)}</span>
//                                     </div>
//                                     <Button onClick={() => setIsEditOpen(true)} size="sm" variant="outline" className="w-full">
//                                         <Edit className="w-3 h-3 mr-2"/> Edit Details
//                                     </Button>
//                                 </div>
//                             )}
//                         </CardContent>
//                     </Card>

//                     {/* 2. Map (Fixed Height Sidebar) */}
//                     <Card className="overflow-hidden">
//                         <CardHeader className="py-3 bg-slate-50 border-b">
//                             <CardTitle className="text-sm flex items-center gap-2">
//                                 <MapPin className="w-4 h-4 text-red-500"/> Location Map
//                             </CardTitle>
//                         </CardHeader>
//                         <CardContent className="p-0">
//                             {/* Map Container */}
//                             <div className="h-64 w-full bg-slate-100 relative">
//                                 <iframe width="100%" height="100%" src={mapSrc} style={{border:0}} loading="lazy" title="map"></iframe>
//                             </div>
//                             <div className="p-2 bg-white text-xs text-slate-500 flex justify-between border-t px-4">
//                                 <span>Lat: <b>{property.location?.lat?.toFixed(4) || '0'}</b></span>
//                                 <span>Lng: <b>{property.location?.lng?.toFixed(4) || '0'}</b></span>
//                             </div>
//                         </CardContent>
//                     </Card>

//                     {/* 3. Assigned Seller */}
//                     {property.sellerId && (
//                         <Card>
//                             <CardHeader className="py-3 bg-slate-50/50 border-b">
//                                 <CardTitle className="text-sm uppercase tracking-wider text-slate-500">Assigned Seller</CardTitle>
//                             </CardHeader>
//                             <CardContent className="pt-4">
//                                 <div className="flex items-center gap-4">
//                                     <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-lg shrink-0">
//                                         {property.sellerId.name?.[0]?.toUpperCase()}
//                                     </div>
//                                     <div className="overflow-hidden">
//                                         <p className="text-base font-bold text-slate-800 truncate">{property.sellerId.name}</p>
//                                         <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
//                                             <Phone className="w-3 h-3"/> {property.sellerId.phone || 'No Phone'}
//                                         </p>
//                                     </div>
//                                 </div>
//                             </CardContent>
//                         </Card>
//                     )}
//                 </div>
//             </div>

//             {/* Edit Dialog */}
//             <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
//                 <DialogContent className="max-w-md">
//                     <DialogHeader><DialogTitle>Edit Property</DialogTitle></DialogHeader>
//                     <form onSubmit={handleEditSubmit} className="space-y-4">
//                         <div><Label>Title</Label><Input value={formData.title} onChange={e=>setFormData({...formData, title: e.target.value})} /></div>
//                         <div><Label>Price</Label><Input type="number" value={formData.budget} onChange={e=>setFormData({...formData, budget: e.target.value})} /></div>
//                         <div className="grid grid-cols-2 gap-4">
//                             <div><Label>City</Label><Input value={formData.city} onChange={e=>setFormData({...formData, city: e.target.value})} /></div>
//                             <div><Label>Area</Label><Input value={formData.area} onChange={e=>setFormData({...formData, area: e.target.value})} /></div>
//                         </div>
//                         <div className="flex justify-end gap-2 mt-4">
//                             <Button type="button" variant="outline" onClick={()=>setIsEditOpen(false)}>Cancel</Button>
//                             <Button type="submit" disabled={isSubmitting}>{isSubmitting ? 'Saving...' : 'Save Changes'}</Button>
//                         </div>
//                     </form>
//                 </DialogContent>
//             </Dialog>

//         </div>
//     </DashboardLayout>
//   );
// }

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { 
  ArrowLeft, MapPin, Phone, Lock, Unlock, Loader2, Edit, User, 
  Home, Building, Ruler, CheckCircle, Calendar, ShieldAlert, Navigation
} from 'lucide-react';
import api from '@/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { formatCurrency } from '@/lib/mockData';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

// --- Theme Colors ---
const THEME = {
    primary: "bg-[#0056b3] hover:bg-[#004494] text-white", // Royal Blue
    primaryText: "text-[#0056b3]",
    lightBlue: "bg-[#f0f4f8]",
    cardBg: "bg-white",
};

export default function PropertyDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchProperty = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/properties');
      const found = data.find((p) => p.id === id || p._id === id);
      if (found) {
          setProperty(found);
          setFormData({
              title: found.title, city: found.city, area: found.area, 
              budget: found.budget, description: found.description,
              buyingRate: found.buyingRate || '',
          });
      }
    } catch (err) { toast.error("Error loading property"); } 
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProperty(); }, [id]);

  const handleEditSubmit = async (e) => {
      e.preventDefault();
      if (user?.role !== 'superadmin') return;
      setIsSubmitting(true);
      try {
          await api.put(`/properties/${id}`, formData);
          toast.success("Property Updated Successfully!");
          setIsEditOpen(false);
          fetchProperty();
      } catch (e) { toast.error("Update failed"); }
      finally { setIsSubmitting(false); }
  };

  const handleUnlock = async () => {
      if(!confirm("Are you sure? This will mark the property as Available again.")) return;
      try {
          await api.patch(`/properties/${id}/status`, { status: 'published' });
          toast.success("Property Unlocked & Republished!");
          fetchProperty();
      } catch (error) { toast.error("Action failed"); }
  };

  if (loading) return <div className="h-[80vh] flex flex-col items-center justify-center"><Loader2 className="animate-spin w-10 h-10 text-[#0056b3] mb-4"/><p className="text-slate-500">Loading Property Details...</p></div>;
  if (!property) return <div className="p-10 text-center">Property Not Found</div>;

  // Map URL
  const mapSrc = (property.location?.lat && property.location?.lat !== 0)
    ? `https://maps.google.com/maps?q=${property.location.lat},${property.location.lng}&z=15&output=embed`
    : `https://maps.google.com/maps?q=${property.area},${property.city}&z=14&output=embed`;

  // Status Badge Helper
  const getStatusBadge = (status) => {
      const styles = {
        published: "bg-green-100 text-green-700 border-green-200",
        sold: "bg-slate-800 text-white border-slate-800",
        rejected: "bg-red-100 text-red-700 border-red-200",
        pending: "bg-amber-100 text-amber-700 border-amber-200"
      };
      return (
        <Badge variant="outline" className={cn('px-3 py-1 text-sm font-medium capitalize flex items-center gap-1.5', styles[status] || styles.pending)}>
            {status === 'sold' && <Lock className="w-3 h-3" />}
            {status === 'published' && <CheckCircle className="w-3 h-3" />}
            {status}
        </Badge>
      );
  };

  return (
    <DashboardLayout title="Property Overview" subtitle={`Reference ID: #${property._id?.slice(-6).toUpperCase()}`}>
        <div className="max-w-7xl mx-auto space-y-6 pb-12">
            
            {/* --- TOP HEADER BAR --- */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <Button variant="ghost" onClick={() => navigate('/properties')} className="pl-0 hover:pl-2 transition-all text-slate-500 hover:text-[#0056b3]">
                    <ArrowLeft className="w-4 h-4 mr-2"/> Back to List
                </Button>
                <div className="flex items-center gap-3">
                    {/* Admin Actions */}
                    {property.status === 'sold' && user?.role === 'superadmin' && (
                        <Button onClick={handleUnlock} size="sm" variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50">
                            <Unlock className="w-4 h-4 mr-2" /> Mark Unsold
                        </Button>
                    )}
                    {user?.role === 'superadmin' && (
                         <Button onClick={() => setIsEditOpen(true)} size="sm" variant="outline" className="border-slate-300">
                            <Edit className="w-4 h-4 mr-2"/> Edit
                         </Button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* --- LEFT COLUMN (IMAGES & INFO) --- */}
                <div className="lg:col-span-2 space-y-8">
                    
                    {/* 1. Hero Image & Title */}
                    <div className="bg-white rounded-2xl p-2 border shadow-sm">
                        <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-slate-100">
                             {property.images?.[0] ? (
                                <img src={property.images[0]} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" alt="Property" />
                             ) : (
                                <div className="flex flex-col items-center justify-center h-full text-slate-400">
                                    <Home className="w-12 h-12 mb-2 opacity-20"/>
                                    <span className="text-sm">No Image Available</span>
                                </div>
                             )}
                             <div className="absolute top-4 right-4">
                                 {getStatusBadge(property.status)}
                             </div>
                        </div>
                        
                        <div className="px-4 py-5">
                            <h1 className="text-2xl md:text-3xl font-bold text-slate-800 mb-2">{property.title}</h1>
                            <div className="flex items-center text-slate-500 text-sm md:text-base">
                                <MapPin className="w-4 h-4 mr-1.5 text-[#0056b3]" /> 
                                {property.area}, {property.city}
                            </div>
                        </div>
                    </div>

                    {/* 2. Key Highlights Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="bg-white p-4 rounded-xl border shadow-sm flex flex-col items-center justify-center text-center">
                            <Building className="w-6 h-6 text-[#0056b3] mb-2" />
                            <p className="text-xs text-slate-500 uppercase tracking-wide">Type</p>
                            <p className="font-semibold text-slate-800">{property.constructionStatus}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border shadow-sm flex flex-col items-center justify-center text-center">
                            <Ruler className="w-6 h-6 text-[#0056b3] mb-2" />
                            <p className="text-xs text-slate-500 uppercase tracking-wide">Size</p>
                            <p className="font-semibold text-slate-800">{property.size}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border shadow-sm flex flex-col items-center justify-center text-center">
                            <Calendar className="w-6 h-6 text-[#0056b3] mb-2" />
                            <p className="text-xs text-slate-500 uppercase tracking-wide">Posted</p>
                            <p className="font-semibold text-slate-800">{new Date(property.createdAt).toLocaleDateString()}</p>
                        </div>
                        <div className="bg-white p-4 rounded-xl border shadow-sm flex flex-col items-center justify-center text-center">
                            <CheckCircle className="w-6 h-6 text-[#0056b3] mb-2" />
                            <p className="text-xs text-slate-500 uppercase tracking-wide">Ready</p>
                            <p className="font-semibold text-slate-800">Yes</p>
                        </div>
                    </div>

                    {/* 3. Description */}
                    <div className="bg-white p-6 rounded-xl border shadow-sm space-y-4">
                        <h3 className="text-lg font-bold text-slate-800 flex items-center">
                            <span className="w-1 h-6 bg-[#0056b3] rounded-full mr-3"></span>
                            Description
                        </h3>
                        <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                            {property.description || "No description provided for this property."}
                        </p>
                        
                        {property.amenities?.length > 0 && (
                            <>
                                <Separator className="my-4" />
                                <h4 className="font-semibold text-slate-700 mb-3">Amenities</h4>
                                <div className="flex flex-wrap gap-2">
                                    {property.amenities.map((amenity, idx) => (
                                        <Badge key={idx} variant="secondary" className="px-3 py-1 bg-slate-100 text-slate-600 hover:bg-slate-200">
                                            {amenity}
                                        </Badge>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* 4. Map Location */}
                    <div className="bg-white p-1 rounded-xl border shadow-sm overflow-hidden">
                        <div className="h-[300px] w-full bg-slate-100 rounded-lg relative overflow-hidden">
                            <iframe width="100%" height="100%" src={mapSrc} style={{border:0}} loading="lazy" title="Property Location"></iframe>
                        </div>
                    </div>

                </div>


                {/* --- RIGHT COLUMN (SIDEBAR) --- */}
                <div className="space-y-6">
                    
                    {/* 1. Price Card (Sticky) */}
                    <div className="bg-white rounded-xl border shadow-md overflow-hidden sticky top-24">
                        <div className="bg-[#0056b3] px-6 py-4 text-white">
                            <p className="text-blue-100 text-sm font-medium mb-1">Asking Price</p>
                            <h2 className="text-3xl font-bold">{formatCurrency(property.budget)}</h2>
                        </div>
                        
                        <div className="p-6 space-y-6">
                            {/* Superadmin Internal Data */}
                            {user?.role === 'superadmin' && (
                                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 space-y-2">
                                    <div className="flex items-center gap-2 text-amber-800 font-semibold text-sm">
                                        <ShieldAlert className="w-4 h-4"/> Internal Admin View
                                    </div>
                                    <div className="flex justify-between text-sm pt-2 border-t border-amber-100">
                                        <span className="text-slate-600">Buying Rate:</span>
                                        <span className="font-mono font-bold text-slate-800">{formatCurrency(property.buyingRate || 0)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-600">Original Demand:</span>
                                        <span className="font-mono font-bold text-slate-800">{formatCurrency(property.originalBudget || property.budget)}</span>
                                    </div>
                                </div>
                            )}

                            {/* Seller Info */}
                            <div>
                                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3">Seller Contact</h4>
                                {property.sellerId ? (
                                    <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-lg border">
                                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-[#0056b3] font-bold text-lg border border-blue-200">
                                            {property.sellerId.name?.[0]}
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-800">{property.sellerId.name}</p>
                                            <p className="text-sm text-slate-500 flex items-center gap-1">
                                                <Phone className="w-3 h-3"/> {property.sellerId.phone || 'N/A'}
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-sm text-slate-400 italic bg-slate-50 p-3 rounded border">No specific seller assigned.</div>
                                )}
                            </div>

                            {/* Contact/Action Button */}
                            <Button className="w-full bg-[#0056b3] hover:bg-[#004494] h-12 text-lg shadow-lg shadow-blue-200">
                                <Phone className="w-4 h-4 mr-2" /> Contact for Deal
                            </Button>
                        </div>
                    </div>

                    {/* 2. Added By Info (Small Card) */}
                    <div className="bg-white p-4 rounded-xl border shadow-sm">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Property Listed By</h4>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-slate-100 rounded-full">
                                <User className="w-5 h-5 text-slate-600"/>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-slate-700">{property.createdBy?.name || 'Unknown User'}</span>
                                <Badge variant="secondary" className="w-fit text-[10px] h-5 px-1.5 mt-0.5">
                                    {property.createdBy?.role || 'Agent'}
                                </Badge>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* --- EDIT DIALOG (Admin Only) --- */}
            {user?.role === 'superadmin' && (
                <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
                    <DialogContent className="max-w-lg">
                        <DialogHeader>
                            <DialogTitle className="text-xl font-bold text-[#0056b3]">Edit Property Details</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleEditSubmit} className="space-y-4 py-2">
                            <div className="space-y-2">
                                <Label>Property Title</Label>
                                <Input value={formData.title} onChange={e=>setFormData({...formData, title: e.target.value})} />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Selling Price (₹)</Label>
                                    <Input type="number" value={formData.budget} onChange={e=>setFormData({...formData, budget: e.target.value})} className="font-bold text-slate-700" />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-amber-700">Buying Rate (₹)</Label>
                                    <Input type="number" value={formData.buyingRate} onChange={e=>setFormData({...formData, buyingRate: e.target.value})} className="bg-amber-50 border-amber-200" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>City</Label>
                                    <Input value={formData.city} onChange={e=>setFormData({...formData, city: e.target.value})} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Area</Label>
                                    <Input value={formData.area} onChange={e=>setFormData({...formData, area: e.target.value})} />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <Label>Description</Label>
                                <textarea 
                                    className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={formData.description} 
                                    onChange={e=>setFormData({...formData, description: e.target.value})} 
                                />
                            </div>

                            <DialogFooter className="pt-4">
                                <Button type="button" variant="ghost" onClick={()=>setIsEditOpen(false)}>Cancel</Button>
                                <Button type="submit" className="bg-[#0056b3] hover:bg-[#004494]" disabled={isSubmitting}>
                                    {isSubmitting ? <Loader2 className="animate-spin w-4 h-4" /> : 'Save Changes'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            )}
        </div>
    </DashboardLayout>
  );
}