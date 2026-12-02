export type UserRole = 'customer' | 'provider' | 'admin' | 'guest';

export type Language = 'en' | 'ml';

export type ColorPalette = 'lime' | 'emerald' | 'teal' | 'amber';

export interface PaletteConfig {
  id: ColorPalette;
  name: string;
  nameMl: string;
  badge: string;
  colorHex: string;
  bgHex: string;
}

export interface LocationArea {
  district: string;
  city: string;
  pinCode: string;
  popularLocalities: string[];
}

export interface ServiceCategory {
  id: string;
  name: string;
  nameMl: string;
  slug: string;
  group: 'HOME SERVICES' | 'CONSTRUCTION SERVICES' | 'VEHICLE SERVICES' | 'OTHER SERVICES';
  iconName: string;
  description: string;
  descriptionMl: string;
  startingPrice: number;
  image: string;
  active: boolean;
  popular: boolean;
}

export interface ProviderVerificationDoc {
  id: string;
  name: string;
  type: 'Aadhaar Card' | 'Trade License' | 'Police Clearance' | 'Experience Certificate' | 'Skill Diploma';
  fileUrl: string;
  uploadDate: string;
}

export interface ServiceProvider {
  id: string;
  name: string;
  nameMl?: string;
  email: string;
  phone: string;
  avatar: string;
  district: string;
  city: string;
  serviceAreas: string[];
  serviceCategoryIds: string[];
  skills: string[];
  experienceYears: number;
  description: string;
  startingRate: number;
  rateType: 'hourly' | 'fixed' | 'inspection_fee';
  rating: number;
  reviewsCount: number;
  completedJobsCount: number;
  verificationStatus: 'verified' | 'pending' | 'rejected';
  documents: ProviderVerificationDoc[];
  isAvailable: boolean;
  featured?: boolean;
  joinedDate: string;
}

export type BookingStatus = 
  | 'Pending'
  | 'Accepted'
  | 'Rejected'
  | 'Confirmed'
  | 'In Progress'
  | 'Completed'
  | 'Cancelled';

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  providerId: string;
  providerName: string;
  providerPhone: string;
  serviceId: string;
  serviceName: string;
  categoryGroup: string;
  date: string;
  timeSlot: string;
  address: {
    line1: string;
    city: string;
    district: string;
    pinCode: string;
    landmark?: string;
  };
  notes?: string;
  estimatedAmount: number;
  finalAmount?: number;
  commissionRate: number; // e.g. 10 for 10%
  platformCommission: number; // e.g. 100
  providerEarnings: number; // e.g. 900
  paymentStatus: 'Pending' | 'Paid' | 'Refunded' | 'Failed';
  paymentMethod?: 'UPI' | 'Card' | 'NetBanking' | 'Cash on Service' | 'Wallet';
  transactionId?: string;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  cancellationReason?: string;
  reviewGiven?: boolean;
}

export interface Review {
  id: string;
  bookingId: string;
  customerId: string;
  customerName: string;
  customerAvatar?: string;
  providerId: string;
  providerName: string;
  serviceName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
  verifiedBooking: boolean;
  response?: string;
  status: 'published' | 'flagged' | 'hidden';
}

export type ComplaintStatus = 'Submitted' | 'Under Review' | 'In Progress' | 'Resolved' | 'Closed';

export type ComplaintCategory = 
  | 'Provider Not Arrived'
  | 'Poor Service Quality'
  | 'Pricing Issues'
  | 'Booking Problems'
  | 'Payment Problems'
  | 'Refund Requests'
  | 'Other Complaints';

export interface Complaint {
  id: string; // e.g. KSH-CMP-2026-8491
  bookingId?: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  providerId?: string;
  providerName?: string;
  category: ComplaintCategory;
  subject: string;
  description: string;
  status: ComplaintStatus;
  createdAt: string;
  adminResponse?: string;
  resolvedAt?: string;
}

export interface Coupon {
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minBookingValue: number;
  maxDiscount?: number;
  description: string;
  validUntil: string;
  active: boolean;
}

export interface AppNotification {
  id: string;
  recipientRole: 'customer' | 'provider' | 'admin' | 'all';
  recipientId?: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'booking' | 'payment' | 'verification' | 'complaint' | 'system';
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  readTime: string;
  date: string;
  category: string;
}
