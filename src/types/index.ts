// User & Auth Types
export type UserRole = 'superadmin' | 'subadmin' | 'user';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  isBlocked: boolean;
  permissions?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

// Property Types
export type PropertyStatus = 'pending' | 'approved' | 'rejected' | 'published';
export type PropertyCategory = 'villa' | 'plot' | 'flat' | 'commercial' | 'farmhouse';

export interface Property {
  id: string;
  title: string;
  description: string;
  city: string;
  area: string;
  category: PropertyCategory;
  price: number;
  images: string[];
  amenities: string[];
  sellerId: string;
  sellerName?: string;
  status: PropertyStatus;
  createdBy: string;
  location?: {
    lat: number;
    lng: number;
  };
  createdAt: string;
  updatedAt: string;
}

// Lead Types
export type LeadStatus = 'open' | 'in_progress' | 'closed' | 'rejected';

export interface LeadNote {
  id: string;
  content: string;
  createdBy: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  propertyId: string;
  propertyTitle?: string;
  userId: string;
  userName?: string;
  userPhone?: string;
  assignedTo?: string;
  assignedToName?: string;
  status: LeadStatus;
  notes: LeadNote[];
  nextFollowUp?: string;
  createdAt: string;
  updatedAt: string;
}

// Booking Types
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Booking {
  id: string;
  propertyId: string;
  propertyTitle?: string;
  userId: string;
  userName?: string;
  date: string;
  time: string;
  fare: number;
  vehicleOption: 'provided' | 'own';
  status: BookingStatus;
  createdAt: string;
}

// Payment Types
export type PaymentStatus = 'pending' | 'success' | 'failed';
export type PaymentMethod = 'upi' | 'card' | 'wallet' | 'manual';

export interface Payment {
  id: string;
  bookingId: string;
  userId: string;
  userName?: string;
  amount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  transactionId?: string;
  createdAt: string;
}

// Enquiry Types
export interface Enquiry {
  id: string;
  userId: string;
  userName?: string;
  userPhone?: string;
  message: string;
  propertyDetails?: string;
  assignedTo?: string;
  status: 'open' | 'resolved';
  createdAt: string;
}

// Analytics Types
export interface DashboardStats {
  totalUsers: number;
  totalProperties: number;
  totalLeads: number;
  totalRevenue: number;
  pendingApprovals: number;
  activeBookings: number;
  conversionRate: number;
}

// Settings Types
export interface FareSettings {
  areaId: string;
  areaName: string;
  fare: number;
}

export interface Settings {
  fareByArea: FareSettings[];
  paymentConfig: {
    upiEnabled: boolean;
    cardEnabled: boolean;
    walletEnabled: boolean;
  };
}
