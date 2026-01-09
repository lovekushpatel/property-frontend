import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

// Pages
import LoginPage from "@/pages/auth/LoginPage";
import DashboardPage from "@/pages/dashboard/DashboardPage";
import PropertiesPage from "@/pages/properties/PropertiesPage";
import PropertyDetailsPage from "@/pages/properties/PropertyDetailsPage"; // New
import LeadsPage from "@/pages/leads/LeadsPage";
import UsersPage from "@/pages/users/UsersPage";
import UserDetailsPage from "@/pages/users/UserDetailsPage"; // New
import SubAdminsPage from "@/pages/subadmins/SubAdminsPage";
import BookingsPage from "@/pages/bookings/BookingsPage";
import PaymentsPage from "@/pages/payments/PaymentsPage";
import EnquiriesPage from "@/pages/enquiries/EnquiriesPage";
import SettingsPage from "@/pages/settings/SettingsPage";
import ProfilePage from "@/pages/profile/ProfilePage";
import Simulator from "@/pages/Simulator";
import NotFound from "@/pages/NotFound";
import SellersPage from "./pages/Sellers/SellersPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            {/* Protected routes - Both roles */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/properties"
              element={
                <ProtectedRoute>
                  <PropertiesPage />
                </ProtectedRoute>
              }
            />
            {/* Property Details Route */}
            <Route
              path="/properties/:id"
              element={
                <ProtectedRoute>
                  <PropertyDetailsPage />
                </ProtectedRoute>
              }
            />
            
            <Route
              path="/leads"
              element={
                <ProtectedRoute>
                  <LeadsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/bookings"
              element={
                <ProtectedRoute>
                  <BookingsPage />
                </ProtectedRoute>
              }
            />
             <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />

            {/* SuperAdmin only routes */}
            <Route
              path="/users"
              element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <UsersPage />
                </ProtectedRoute>
              }
            />
            {/* User Details Route */}
            <Route
              path="/users/:id"
              element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <UserDetailsPage />
                </ProtectedRoute>
              }
            />

            <Route
              path="/subadmins"
              element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <SubAdminsPage />
                </ProtectedRoute>
              }
            />


             <Route
              path="/sellers"
              element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <SellersPage  />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payments"
              element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <PaymentsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/enquiries"
              element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <EnquiriesPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/settings"
              element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <SettingsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/simulator"
              element={
                <ProtectedRoute allowedRoles={['superadmin']}>
                  <Simulator />
                </ProtectedRoute>
              }
            />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;