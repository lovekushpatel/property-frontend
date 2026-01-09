// import { useEffect, useState } from 'react';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Check, X, Loader2 } from 'lucide-react';
// import api from '@/lib/api';
// import { Property } from '@/types';
// import { formatCurrency } from '@/lib/mockData';
// import { toast } from 'sonner';

// export function PropertyApprovals() {
//   const [pendingProperties, setPendingProperties] = useState<Property[]>([]);
//   const [loading, setLoading] = useState(true);

//   const fetchPending = async () => {
//     try {
//         // Fetch all properties then filter (or create specific API endpoint)
//         const { data } = await api.get('/properties');
//         setPendingProperties(data.filter((p: Property) => p.status === 'pending'));
//     } catch (error) {
//         console.error(error);
//     } finally {
//         setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchPending();
//   }, []);

//   const handleStatusUpdate = async (id: string, status: 'approved' | 'rejected') => {
//     try {
//         await api.patch(`/properties/${id}/status`, { status });
//         toast.success(`Property ${status} successfully`);
//         fetchPending(); // Refresh list
//     } catch (error) {
//         toast.error("Failed to update status");
//     }
//   };

//   if (loading) return <div className="glass-card p-6 flex justify-center"><Loader2 className="animate-spin" /></div>;

//   return (
//     <div className="glass-card p-6">
//       <div className="flex items-center justify-between mb-6">
//         <h3 className="text-lg font-semibold text-foreground">Pending Approvals</h3>
//         <Badge className="bg-warning/15 text-warning border-warning/20">
//           {pendingProperties.length} Pending
//         </Badge>
//       </div>
      
//       <div className="space-y-4">
//         {pendingProperties.length === 0 ? (
//           <p className="text-center text-muted-foreground py-8">No pending approvals</p>
//         ) : (
//           pendingProperties.slice(0, 5).map((property) => (
//             <div 
//               key={property.id}
//               className="p-4 rounded-lg bg-secondary/30 border border-border/50"
//             >
//               <div className="flex gap-4">
//                 {/* Fallback image if empty array */}
//                 <img 
//                   src={property.images?.[0] || 'https://via.placeholder.com/100'} 
//                   alt={property.title}
//                   className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
//                 />
//                 <div className="flex-1 min-w-0">
//                   <h4 className="font-medium text-foreground truncate">{property.title}</h4>
//                   <p className="text-sm text-muted-foreground">{property.area}, {property.city}</p>
//                   <p className="text-primary font-semibold mt-1">{formatCurrency(property.price)}</p>
//                 </div>
//               </div>
//               <div className="flex gap-2 mt-4">
//                 <Button size="sm" className="flex-1 bg-success hover:bg-success/90" onClick={() => handleStatusUpdate(property.id, 'approved')}>
//                   <Check className="w-4 h-4 mr-1" /> Approve
//                 </Button>
//                 <Button size="sm" variant="outline" className="flex-1 border-destructive text-destructive hover:bg-destructive/10" onClick={() => handleStatusUpdate(property.id, 'rejected')}>
//                   <X className="w-4 h-4 mr-1" /> Reject
//                 </Button>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X, Loader2, Home } from 'lucide-react';
import api from '@/lib/api';
import { formatCurrency } from '@/lib/mockData';
import { toast } from 'sonner';

export function PropertyApprovals() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPendingProperties = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/properties');
      // सिर्फ Pending वाली प्रॉपर्टीज फिल्टर करें
      const pending = Array.isArray(data) ? data.filter((p: any) => p.status === 'pending') : [];
      setProperties(pending);
    } catch (error) {
      console.error("Failed to load approvals", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingProperties();
  }, []);

  const handleAction = async (id: string, action: 'approve' | 'reject') => {
    try {
        // ✅ FIX 1: Backend को 'published' भेजें, 'approved' नहीं
        const statusToSend = action === 'approve' ? 'published' : 'rejected';
        
        await api.patch(`/properties/${id}/status`, { status: statusToSend });
        
        toast.success(action === 'approve' ? "Property Published!" : "Property Rejected");
        fetchPendingProperties(); // लिस्ट रिफ्रेश करें
    } catch (error: any) {
        toast.error(error.response?.data?.message || "Action failed");
    }
  };

  if (loading) return <div className="flex justify-center p-4"><Loader2 className="animate-spin" /></div>;

  return (
    <Card className="h-full border-orange-200 bg-orange-50/30">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-bold text-orange-800">Pending Approvals</CardTitle>
        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-bold">
            {properties.length} Pending
        </span>
      </CardHeader>
      <CardContent>
        {properties.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">No pending approvals</div>
        ) : (
          <div className="space-y-4">
            {properties.map((prop) => (
              <div key={prop.id || prop._id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 flex flex-col gap-3">
                <div className="flex gap-3">
                  {/* Image */}
                  <div className="w-16 h-16 rounded bg-slate-200 overflow-hidden flex-shrink-0">
                    {prop.images?.[0] ? (
                      <img src={prop.images[0]} alt="Prop" className="w-full h-full object-cover" />
                    ) : (
                      <Home className="w-full h-full p-4 text-slate-400" />
                    )}
                  </div>
                  
                  {/* Details */}
                  <div>
                    <p className="font-bold text-slate-800 line-clamp-1">{prop.title}</p>
                    <p className="text-xs text-slate-500">{prop.area}, {prop.city}</p>
                    
                    {/* ✅ FIX 2: यहाँ 'budget' का use करें ताकि NaN हट जाए */}
                    <p className="text-blue-600 font-bold mt-1">
                      {formatCurrency(prop.budget)}
                    </p>

                    <p className="text-[10px] text-slate-400 mt-1">
                        By: {prop.createdBy?.name || 'Subadmin'}
                    </p>
                  </div>
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-2 gap-3 mt-1">
                  <Button 
                    onClick={() => handleAction(prop.id || prop._id, 'approve')} 
                    className="w-full bg-green-600 hover:bg-green-700 h-8 text-xs"
                  >
                    <Check className="w-3 h-3 mr-1" /> Approve
                  </Button>
                  <Button 
                    onClick={() => handleAction(prop.id || prop._id, 'reject')} 
                    variant="outline" 
                    className="w-full text-red-600 border-red-200 hover:bg-red-50 h-8 text-xs"
                  >
                    <X className="w-3 h-3 mr-1" /> Reject
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}