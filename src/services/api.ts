import type {
  Booking,
  BookingStatus,
  Complaint,
  Coupon,
  Review,
  ServiceCategory,
  ServiceProvider,
} from '../types';

const ADMIN_TOKEN_KEY = 'ksh_admin_token';

export function getAdminToken(): string | null {
  return localStorage.getItem(ADMIN_TOKEN_KEY);
}

export function setAdminToken(token: string | null) {
  if (token) {
    localStorage.setItem(ADMIN_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
  }
}

async function request<T>(
  path: string,
  options: RequestInit & { auth?: boolean } = {}
): Promise<T> {
  const { auth = false, headers = {}, ...rest } = options;
  const finalHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(headers as Record<string, string>),
  };

  if (auth) {
    const token = getAdminToken();
    if (token) {
      finalHeaders.Authorization = `Bearer ${token}`;
    }
  }

  const res = await fetch(path, {
    ...rest,
    headers: finalHeaders,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err: any = new Error(data?.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data as T;
}

export interface BootstrapResponse {
  categories: ServiceCategory[];
  providers: ServiceProvider[];
  bookings: Booking[];
  reviews: Review[];
  coupons: Coupon[];
  commissionRate: number;
  notifications: any[];
  revenueStats: {
    totalBookingVolume: number;
    platformRevenue: number;
    providerEarnings: number;
    completedBookingsCount: number;
    pendingBookingsCount: number;
    totalCustomersCount: number;
    totalProvidersCount: number;
  };
}

export interface AdminDashboardResponse {
  categories: ServiceCategory[];
  providers: ServiceProvider[];
  bookings: Booking[];
  complaints: Complaint[];
  coupons: Coupon[];
  commissionRate: number;
  revenueStats: BootstrapResponse['revenueStats'];
}

export const api = {
  health: () => request<{ ok: boolean; status: string }>('/api/health'),
  bootstrap: () => request<BootstrapResponse>('/api/bootstrap'),

  // Admin Auth
  adminLogin: (email: string, password: string) =>
    request<{ token: string; admin: { id: string; name: string; email: string; role: string } }>(
      '/api/admin/login',
      {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }
    ),
  adminMe: () => request<{ admin: any }>('/api/admin/me', { auth: true }),

  // Admin Dashboard & Operations
  adminDashboard: () =>
    request<AdminDashboardResponse>('/api/admin/dashboard', {
      auth: true,
    }),
  verifyProvider: (providerId: string, approved: boolean) =>
    request<{ provider: ServiceProvider }>(`/api/admin/providers/${providerId}/verify`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ approved }),
    }),
  updateCommissionRate: (commissionRate: number) =>
    request<{ commissionRate: number }>('/api/admin/commission', {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ commissionRate }),
    }),
  createCategory: (category: Omit<ServiceCategory, 'id'>) =>
    request<{ category: ServiceCategory }>('/api/admin/categories', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(category),
    }),
  updateCategory: (id: string, updates: Partial<ServiceCategory>) =>
    request<{ category: ServiceCategory }>(`/api/admin/categories/${id}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify(updates),
    }),
  deleteCategory: (id: string) =>
    request<{ deletedId: string }>(`/api/admin/categories/${id}`, {
      method: 'DELETE',
      auth: true,
    }),
  adminUpdateBooking: (
    id: string,
    status: BookingStatus,
    paymentDetails?: { method?: any; transactionId?: string; finalAmount?: number }
  ) =>
    request<{ booking: Booking }>(`/api/admin/bookings/${id}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ status, paymentDetails }),
    }),
  adminUpdateComplaint: (
    id: string,
    status: Complaint['status'],
    adminResponse?: string
  ) =>
    request<{ complaint: Complaint }>(`/api/admin/complaints/${id}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify({ status, adminResponse }),
    }),
  createCoupon: (coupon: Partial<Coupon>) =>
    request<{ coupon: Coupon }>('/api/admin/coupons', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(coupon),
    }),
  updateCoupon: (code: string, updates: Partial<Coupon>) =>
    request<{ coupon: Coupon }>(`/api/admin/coupons/${encodeURIComponent(code)}`, {
      method: 'PATCH',
      auth: true,
      body: JSON.stringify(updates),
    }),
  deleteCoupon: (code: string) =>
    request<{ deletedCode: string }>(`/api/admin/coupons/${encodeURIComponent(code)}`, {
      method: 'DELETE',
      auth: true,
    }),

  // Public / Customer / Provider Sync
  registerProvider: (data: Partial<ServiceProvider>) =>
    request<{ provider: ServiceProvider }>('/api/providers/register', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  toggleProviderAvailability: (providerId: string) =>
    request<{ provider: ServiceProvider }>(`/api/providers/${providerId}/availability`, {
      method: 'PATCH',
    }),
  updateProviderProfile: (providerId: string, updates: Partial<ServiceProvider>) =>
    request<{ provider: ServiceProvider }>(`/api/providers/${providerId}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    }),
  createBooking: (data: Partial<Booking>) =>
    request<{ booking: Booking; notification: any }>('/api/bookings', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  updateBookingStatus: (
    bookingId: string,
    status: BookingStatus,
    paymentDetails?: { method?: any; transactionId?: string; finalAmount?: number }
  ) =>
    request<{ booking: Booking }>(`/api/bookings/${bookingId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, paymentDetails }),
    }),
  cancelBooking: (bookingId: string, reason: string) =>
    request<{ booking: Booking }>(`/api/bookings/${bookingId}/cancel`, {
      method: 'POST',
      body: JSON.stringify({ reason }),
    }),
  addReview: (review: Partial<Review>) =>
    request<{ review: Review }>('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(review),
    }),
  submitComplaint: (complaint: Partial<Complaint>) =>
    request<{ complaint: Complaint }>('/api/complaints', {
      method: 'POST',
      body: JSON.stringify(complaint),
    }),
};
