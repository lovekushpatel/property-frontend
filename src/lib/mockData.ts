import { Property, Lead, User, Booking, Payment, Enquiry, DashboardStats } from '@/types';

export const mockProperties: Property[] = [
  {
    id: '1',
    title: 'Luxury Villa in Vijay Nagar',
    description: 'Beautiful 4BHK villa with garden and swimming pool',
    city: 'Indore',
    area: 'Vijay Nagar',
    category: 'villa',
    price: 15000000,
    images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800'],
    amenities: ['Swimming Pool', 'Garden', 'Parking', 'Security'],
    sellerId: 's1',
    sellerName: 'Rajesh Properties',
    status: 'approved',
    createdBy: '1',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    title: 'Modern Flat in Palasia',
    description: 'Spacious 3BHK flat with modern amenities',
    city: 'Indore',
    area: 'Palasia',
    category: 'flat',
    price: 8500000,
    images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'],
    amenities: ['Gym', 'Parking', 'Lift', 'Power Backup'],
    sellerId: 's2',
    sellerName: 'Sharma Realty',
    status: 'pending',
    createdBy: '2',
    createdAt: '2024-01-16T10:00:00Z',
    updatedAt: '2024-01-16T10:00:00Z',
  },
  {
    id: '3',
    title: 'Commercial Plot in Scheme 78',
    description: 'Prime commercial plot with road facing',
    city: 'Indore',
    area: 'Scheme 78',
    category: 'plot',
    price: 25000000,
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'],
    amenities: ['Road Facing', 'Corner Plot'],
    sellerId: 's3',
    sellerName: 'Prime Lands',
    status: 'approved',
    createdBy: '1',
    createdAt: '2024-01-17T10:00:00Z',
    updatedAt: '2024-01-17T10:00:00Z',
  },
  {
    id: '4',
    title: 'Farm House in Sanwer Road',
    description: 'Peaceful farmhouse with organic farm',
    city: 'Indore',
    area: 'Sanwer Road',
    category: 'farmhouse',
    price: 12000000,
    images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800'],
    amenities: ['Farm', 'Garden', 'Borewell', 'Caretaker Room'],
    sellerId: 's4',
    sellerName: 'Green Farms',
    status: 'pending',
    createdBy: '2',
    createdAt: '2024-01-18T10:00:00Z',
    updatedAt: '2024-01-18T10:00:00Z',
  },
];

export const mockLeads: Lead[] = [
  {
    id: 'l1',
    propertyId: '1',
    propertyTitle: 'Luxury Villa in Vijay Nagar',
    userId: 'u1',
    userName: 'Amit Kumar',
    userPhone: '+91 9898989898',
    assignedTo: '2',
    assignedToName: 'Sub Admin',
    status: 'in_progress',
    notes: [
      { id: 'n1', content: 'Customer interested, scheduled call', createdBy: '2', createdAt: '2024-01-20T10:00:00Z' },
    ],
    nextFollowUp: '2024-01-25T10:00:00Z',
    createdAt: '2024-01-19T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
  },
  {
    id: 'l2',
    propertyId: '3',
    propertyTitle: 'Commercial Plot in Scheme 78',
    userId: 'u2',
    userName: 'Priya Sharma',
    userPhone: '+91 9797979797',
    status: 'open',
    notes: [],
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
  },
  {
    id: 'l3',
    propertyId: '2',
    propertyTitle: 'Modern Flat in Palasia',
    userId: 'u3',
    userName: 'Rahul Verma',
    userPhone: '+91 9696969696',
    assignedTo: '2',
    assignedToName: 'Sub Admin',
    status: 'closed',
    notes: [
      { id: 'n2', content: 'Deal closed successfully!', createdBy: '2', createdAt: '2024-01-22T10:00:00Z' },
    ],
    createdAt: '2024-01-18T10:00:00Z',
    updatedAt: '2024-01-22T10:00:00Z',
  },
];

export const mockUsers: User[] = [
  {
    id: 'u1',
    name: 'Amit Kumar',
    email: 'amit@example.com',
    phone: '+91 9898989898',
    role: 'user',
    isBlocked: false,
    createdAt: '2024-01-10T10:00:00Z',
    updatedAt: '2024-01-10T10:00:00Z',
  },
  {
    id: 'u2',
    name: 'Priya Sharma',
    email: 'priya@example.com',
    phone: '+91 9797979797',
    role: 'user',
    isBlocked: false,
    createdAt: '2024-01-12T10:00:00Z',
    updatedAt: '2024-01-12T10:00:00Z',
  },
  {
    id: 'u3',
    name: 'Rahul Verma',
    email: 'rahul@example.com',
    phone: '+91 9696969696',
    role: 'user',
    isBlocked: true,
    createdAt: '2024-01-14T10:00:00Z',
    updatedAt: '2024-01-14T10:00:00Z',
  },
];

export const mockSubAdmins: User[] = [
  {
    id: '2',
    name: 'Sub Admin',
    email: 'subadmin@aasmo.in',
    phone: '+91 9876543211',
    role: 'subadmin',
    isBlocked: false,
    permissions: ['leads', 'properties', 'bookings'],
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-01-01T10:00:00Z',
  },
  {
    id: '3',
    name: 'Vikram Singh',
    email: 'vikram@aasmo.in',
    phone: '+91 9876543212',
    role: 'subadmin',
    isBlocked: false,
    permissions: ['leads', 'bookings'],
    createdAt: '2024-01-05T10:00:00Z',
    updatedAt: '2024-01-05T10:00:00Z',
  },
];

export const mockBookings: Booking[] = [
  {
    id: 'b1',
    propertyId: '1',
    propertyTitle: 'Luxury Villa in Vijay Nagar',
    userId: 'u1',
    userName: 'Amit Kumar',
    date: '2024-01-25',
    time: '10:00 AM',
    fare: 500,
    vehicleOption: 'provided',
    status: 'confirmed',
    createdAt: '2024-01-20T10:00:00Z',
  },
  {
    id: 'b2',
    propertyId: '3',
    propertyTitle: 'Commercial Plot in Scheme 78',
    userId: 'u2',
    userName: 'Priya Sharma',
    date: '2024-01-26',
    time: '11:00 AM',
    fare: 0,
    vehicleOption: 'own',
    status: 'pending',
    createdAt: '2024-01-21T10:00:00Z',
  },
];

export const mockPayments: Payment[] = [
  {
    id: 'p1',
    bookingId: 'b1',
    userId: 'u1',
    userName: 'Amit Kumar',
    amount: 500,
    method: 'upi',
    status: 'success',
    transactionId: 'TXN123456789',
    createdAt: '2024-01-20T10:30:00Z',
  },
  {
    id: 'p2',
    bookingId: 'b2',
    userId: 'u2',
    userName: 'Priya Sharma',
    amount: 300,
    method: 'card',
    status: 'pending',
    createdAt: '2024-01-21T10:30:00Z',
  },
];

export const mockEnquiries: Enquiry[] = [
  {
    id: 'e1',
    userId: 'u1',
    userName: 'Amit Kumar',
    userPhone: '+91 9898989898',
    message: 'I want to sell my 2BHK flat in Vijay Nagar',
    propertyDetails: '2BHK, 1200 sqft, 5 years old',
    status: 'open',
    createdAt: '2024-01-22T10:00:00Z',
  },
];

export const mockDashboardStats: DashboardStats = {
  totalUsers: 156,
  totalProperties: 89,
  totalLeads: 234,
  totalRevenue: 4500000,
  pendingApprovals: 12,
  activeBookings: 28,
  conversionRate: 23.5,
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};
