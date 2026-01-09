import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Loader2, UserPlus, Heart, Calendar, CreditCard, MessageSquare } from 'lucide-react';

export default function Simulator() {
  const [loading, setLoading] = useState(false);

  // 1. Simulate New User Registration
  const simulateUser = async () => {
    try {
      setLoading(true);
      const randomId = Math.floor(Math.random() * 10000);
      await api.post('/auth/register', {
        name: `Test User ${randomId}`,
        email: `user${randomId}@test.com`,
        password: 'password123',
        phone: `+91 90000${randomId}`,
        role: 'user'
      });
      toast.success(`New User "Test User ${randomId}" Registered!`);
    } catch (error) {
      toast.error("Failed to create user");
    } finally { setLoading(false); }
  };

  // 2. Simulate Lead (User swipes right on a property)
  const simulateLead = async () => {
    try {
      setLoading(true);
      // Get a random property
      const { data: props } = await api.get('/properties');
      if (props.length === 0) { toast.error("Create a property first!"); return; }
      const randomProp = props[0]; // Picking first for demo

      // We need to act as a user. In real app, user is logged in.
      // Here we assume current admin is creating lead for testing or we create a user first.
      // NOTE: Since admin token is used, admin will become the lead creator in this simulation
      // To test properly, Create a property first.
      
      await api.post('/leads', {
        propertyId: randomProp.id,
        propertyTitle: randomProp.title,
        userId: "dummy_user_id_123", // In real app, this comes from token
        userName: "Simulated Mobile User",
        userPhone: "+91 9876543210",
        status: "open"
      });

      toast.success("New Lead Generated!");
    } catch (error) {
      toast.error("Failed to generate lead");
    } finally { setLoading(false); }
  };

  // 3. Simulate Booking
  const simulateBooking = async () => {
    try {
      setLoading(true);
      const { data: props } = await api.get('/properties');
      if (props.length === 0) { toast.error("No properties"); return; }
      
      await api.post('/bookings', {
        propertyId: props[0].id,
        propertyTitle: props[0].title,
        date: new Date(),
        time: "10:00 AM",
        vehicleOption: "own"
      });
      toast.success("New Booking Received!");
    } catch (error) {
      toast.error("Failed to booking");
    } finally { setLoading(false); }
  };

  // 4. Simulate Payment
  const simulatePayment = async () => {
    try {
      setLoading(true);
      await api.post('/payments', {
        amount: 500,
        method: 'upi',
        status: 'success',
        transactionId: `TXN${Date.now()}`,
        userName: "Paying User"
      });
      toast.success("New Payment Received!");
    } catch (error) {
      toast.error("Failed to pay");
    } finally { setLoading(false); }
  };

    // 5. Simulate Enquiry
  const simulateEnquiry = async () => {
    try {
      setLoading(true);
      await api.post('/enquiries', {
        name: "Interested Buyer",
        phone: "+91 8888888888",
        message: "I am interested in buying a Villa.",
        type: "buy"
      });
      toast.success("New Enquiry Received!");
    } catch (error) {
      toast.error("Failed to send enquiry");
    } finally { setLoading(false); }
  };

  return (
    <DashboardLayout title="Data Simulator" subtitle="Generate fake data to test the Dashboard">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <Card className="hover:shadow-lg transition-all border-l-4 border-l-blue-500">
          <CardHeader><CardTitle className="flex items-center gap-2"><UserPlus /> New User</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Simulates a new user signing up on the Mobile App.</p>
            <Button onClick={simulateUser} disabled={loading} className="w-full">Create Fake User</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all border-l-4 border-l-pink-500">
          <CardHeader><CardTitle className="flex items-center gap-2"><Heart /> New Lead (Like)</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Simulates a user swiping RIGHT on a property.</p>
            <Button onClick={simulateLead} disabled={loading} className="w-full" variant="secondary">Generate Lead</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all border-l-4 border-l-purple-500">
          <CardHeader><CardTitle className="flex items-center gap-2"><Calendar /> New Booking</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Simulates a user booking a site visit.</p>
            <Button onClick={simulateBooking} disabled={loading} className="w-full" variant="outline">Book Visit</Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all border-l-4 border-l-green-500">
          <CardHeader><CardTitle className="flex items-center gap-2"><CreditCard /> New Payment</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Simulates a successful payment transaction.</p>
            <Button onClick={simulatePayment} disabled={loading} className="w-full bg-green-600 hover:bg-green-700">Receive Payment</Button>
          </CardContent>
        </Card>

         <Card className="hover:shadow-lg transition-all border-l-4 border-l-yellow-500">
          <CardHeader><CardTitle className="flex items-center gap-2"><MessageSquare /> New Enquiry</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Simulates a contact form submission.</p>
            <Button onClick={simulateEnquiry} disabled={loading} className="w-full bg-yellow-600 hover:bg-yellow-700">Send Enquiry</Button>
          </CardContent>
        </Card>

      </div>
    </DashboardLayout>
  );
}