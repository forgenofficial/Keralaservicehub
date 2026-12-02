import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserRole,
  Language,
  ColorPalette,
  PaletteConfig,
  ServiceCategory,
  ServiceProvider,
  Booking,
  Review,
  Complaint,
  Coupon,
  AppNotification,
  BookingStatus
} from '../types';
import {
  initialCategories,
  initialProviders,
  initialBookings,
  initialReviews,
  initialComplaints,
  initialCoupons
} from '../data/initialData';
import { translations } from '../i18n/translations';
import { api, getAdminToken, setAdminToken } from '../services/api';

interface CurrentUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  location: string;
}

interface AppContextType {
  role: UserRole;
  currentUser: CurrentUser;
  switchRole: (newRole: UserRole) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: keyof typeof translations['en']) => string;

  // Theme / Color Palette
  palette: ColorPalette;
  setPalette: (newPalette: ColorPalette) => void;
  availablePalettes: PaletteConfig[];

  // Location
  selectedDistrict: string;
  selectedCity: string;
  selectedPinCode: string;
  setSelectedLocation: (district: string, city: string, pinCode?: string) => void;

  // Admin Auth & Separation
  isAdminAuthenticated: boolean;
  loginAdmin: (email: string, password: string) => Promise<void>;
  logoutAdmin: () => void;
  exitAdminToSite: () => void;

  // Navigation
  currentPage: string;
  pageParams: Record<string, any>;
  navigateTo: (page: string, params?: Record<string, any>) => void;

  // Data Collections
  categories: ServiceCategory[];
  providers: ServiceProvider[];
  bookings: Booking[];
  reviews: Review[];
  complaints: Complaint[];
  coupons: Coupon[];
  commissionRate: number;
  favorites: string[];
  notifications: AppNotification[];

  // Actions
  createBooking: (data: Partial<Booking>) => Booking;
  updateBookingStatus: (bookingId: string, status: BookingStatus, paymentDetails?: { method?: any; transactionId?: string; finalAmount?: number }) => void;
  cancelBooking: (bookingId: string, reason: string) => void;
  addReview: (review: Omit<Review, 'id' | 'date' | 'verifiedBooking' | 'status'>) => void;
  submitComplaint: (complaint: Omit<Complaint, 'id' | 'createdAt' | 'status'>) => Complaint;
  updateComplaint: (complaintId: string, status: Complaint['status'], adminResponse?: string) => void;

  // Provider Actions
  registerProvider: (data: Partial<ServiceProvider>) => ServiceProvider;
  verifyProvider: (providerId: string, approved: boolean) => void;
  toggleProviderAvailability: (providerId: string) => void;
  updateProviderProfile: (providerId: string, updates: Partial<ServiceProvider>) => void;

  // Admin Actions
  updateCommissionRate: (rate: number) => void;
  addCategory: (category: Omit<ServiceCategory, 'id'>) => void;
  updateCategory: (id: string, updates: Partial<ServiceCategory>) => void;
  deleteCategory: (id: string) => void;

  // Favorites & Notifications
  toggleFavorite: (providerId: string) => void;
  markNotificationAsRead: (id: string) => void;
  clearNotifications: () => void;

  // Stats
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

const mockUsers: Record<UserRole, CurrentUser> = {
  customer: {
    id: "cust-1",
    name: "Priya Nair",
    email: "priya.nair@gmail.com",
    phone: "+91 94951 88200",
    role: "customer",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    location: "Changuvetty, Kottakkal"
  },
  provider: {
    id: "prov-1",
    name: "Manaf Kottakkal (K. Manaf)",
    email: "manaf.electrician@gmail.com",
    phone: "+91 94471 28910",
    role: "provider",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    location: "Kottakkal, Malappuram"
  },
  admin: {
    id: "admin-1",
    name: "Kerala Hub Admin",
    email: "admin@keralaservicehub.com",
    phone: "+91 483 2742000",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    location: "Kerala Service Hub HQ, Kottakkal"
  },
  guest: {
    id: "guest-user",
    name: "Guest Visitor",
    email: "",
    phone: "",
    role: "guest",
    avatar: "",
    location: "Kottakkal, Malappuram"
  }
};

export const availablePalettes: PaletteConfig[] = [
  {
    id: 'lime',
    name: 'Electric Lime',
    nameMl: 'ഇലക്ട്രിക് ലൈം',
    badge: 'Linear / Tech',
    colorHex: '#a3e635',
    bgHex: '#09090b'
  },
  {
    id: 'emerald',
    name: 'Kerala Emerald',
    nameMl: 'കേരള എമറാൾഡ്',
    badge: 'Royal & Heritage',
    colorHex: '#10b981',
    bgHex: '#064e3b'
  },
  {
    id: 'teal',
    name: 'Electric Teal',
    nameMl: 'ഇലക്ട്രിക് ടീല്',
    badge: 'Modern SaaS',
    colorHex: '#06b6d4',
    bgHex: '#0f172a'
  },
  {
    id: 'amber',
    name: 'Safety Amber',
    nameMl: 'സേഫ്റ്റി ആംബർ',
    badge: 'Contractor Trade',
    colorHex: '#f59e0b',
    bgHex: '#0a0a0a'
  }
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme / Color Palette
  const [palette, setPaletteState] = useState<ColorPalette>(() => {
    return (localStorage.getItem('ksh_palette') as ColorPalette) || 'lime';
  });

  const setPalette = (newPalette: ColorPalette) => {
    setPaletteState(newPalette);
    localStorage.setItem('ksh_palette', newPalette);
    document.documentElement.setAttribute('data-palette', newPalette);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
  }, [palette]);

  // Role & User
  const [role, setRole] = useState<UserRole>(() => {
    const savedRole = (localStorage.getItem('ksh_role') as UserRole) || 'customer';
    const isAdminUrl = typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');
    if (!isAdminUrl && savedRole === 'admin') return 'customer';
    return savedRole;
  });

  // Admin Portal Session: a real signed token issued by /api/admin/login
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(() => Boolean(getAdminToken()));

  // Language
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('ksh_lang') as Language) || 'en';
  });

  // Navigation (detect standalone /admin route on load)
  const [currentPage, setCurrentPage] = useState<string>(() => {
    if (
      typeof window !== 'undefined' &&
      (window.location.pathname.startsWith('/admin') || window.location.hash.startsWith('#/admin'))
    ) {
      return 'admin-dashboard';
    }
    return 'home';
  });
  const [pageParams, setPageParams] = useState<Record<string, any>>({});

  // Location
  const [selectedDistrict, setSelectedDistrict] = useState<string>("Malappuram");
  const [selectedCity, setSelectedCity] = useState<string>("Kottakkal");
  const [selectedPinCode, setSelectedPinCode] = useState<string>("676503");

  // Server-backed collections. The seed data is only a first-paint fallback;
  // the API (server/store.mjs -> server/data/db.json) is the source of truth.
  const [categories, setCategories] = useState<ServiceCategory[]>(initialCategories);
  const [providers, setProviders] = useState<ServiceProvider[]>(initialProviders);
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [complaints, setComplaints] = useState<Complaint[]>(initialComplaints);
  const [coupons, setCoupons] = useState<Coupon[]>(initialCoupons);
  const [commissionRate, setCommissionRate] = useState<number>(10); // Default 10%
  const [serverCustomerCount, setServerCustomerCount] = useState<number>(148);

  // Per-viewer convenience (not business data)
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('ksh_favorites');
    return saved ? JSON.parse(saved) : ['prov-1', 'prov-2'];
  });

  const [notifications, setNotifications] = useState<AppNotification[]>([
    {
      id: "notif-1",
      recipientRole: "all",
      title: "Welcome to Kerala Service Hub!",
      message: "Pilot testing active in Kottakkal, Malappuram. Enjoy reliable services.",
      date: "Just now",
      read: false,
      type: "system"
    },
    {
      id: "notif-2",
      recipientRole: "customer",
      title: "Booking Update #KSH-BK-1001",
      message: "Manaf Kottakkal accepted your Electrical Works request for Nov 26.",
      date: "2 hours ago",
      read: false,
      type: "booking"
    }
  ]);

  // Persist per-viewer state only
  useEffect(() => {
    localStorage.setItem('ksh_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('ksh_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('ksh_favorites', JSON.stringify(favorites));
  }, [favorites]);

  // ---------------------------------------------------------------------------
  // Server sync
  // ---------------------------------------------------------------------------
  const endAdminSession = () => {
    setAdminToken(null);
    setIsAdminAuthenticated(false);
    // Admin-only records (complaints, full booking contact details) leave memory with the session
    setComplaints([]);
  };

  // Pulls public data, then admin-only data when an admin session exists.
  const refreshFromServer = async () => {
    try {
      const pub = await api.bootstrap();
      setCategories(pub.categories);
      setProviders(pub.providers);
      setBookings(pub.bookings);
      setReviews(pub.reviews);
      setCoupons(pub.coupons);
      setCommissionRate(pub.commissionRate);
      setServerCustomerCount(pub.revenueStats.totalCustomersCount);
    } catch (err) {
      console.warn('Kerala Service Hub API unreachable; using local seed data.', err);
    }

    if (!getAdminToken()) return;
    try {
      const admin = await api.adminDashboard();
      setCategories(admin.categories);
      setProviders(admin.providers);
      setBookings(admin.bookings);
      setComplaints(admin.complaints);
      setCoupons(admin.coupons);
      setCommissionRate(admin.commissionRate);
    } catch (err) {
      if ((err as { status?: number })?.status === 401) {
        endAdminSession();
      } else {
        console.warn('Admin data refresh failed.', err);
      }
    }
  };

  // Sends a mutation to the server; the server's copy is re-read afterwards so
  // any optimistic local change is corrected if the request failed.
  const syncWithServer = (label: string, request: Promise<unknown>) => {
    request
      .catch((err) => console.error(`${label} failed:`, err))
      .finally(() => {
        refreshFromServer();
      });
  };

  useEffect(() => {
    refreshFromServer();
    // Runs once on load; the admin token (if any) is validated by the admin endpoints.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Navigation Helper
  // Pages that need a signed-in account; guests are sent to login and returned afterwards
  const pendingRedirect = React.useRef<{ page: string; params: Record<string, any> } | null>(null);
  const PROTECTED_PAGES = ['booking', 'payment'];

  const navigateTo = (page: string, params: Record<string, any> = {}) => {
    if (role === 'guest' && PROTECTED_PAGES.includes(page)) {
      pendingRedirect.current = { page, params };
      page = 'login';
      params = { reason: 'booking' };
    }
    setCurrentPage(page);
    setPageParams(params);

    if (typeof window !== 'undefined') {
      if (page === 'admin-dashboard' && !window.location.pathname.startsWith('/admin')) {
        window.history.pushState({ page: 'admin-dashboard' }, '', '/admin');
      } else if (page !== 'admin-dashboard' && window.location.pathname.startsWith('/admin')) {
        window.history.pushState({ page }, '', '/');
      }
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname.startsWith('/admin') || window.location.hash.startsWith('#/admin')) {
        setCurrentPage('admin-dashboard');
      } else {
        setCurrentPage((prev) => (prev === 'admin-dashboard' ? 'home' : prev));
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Throws the server's error message on bad credentials so the login page can show it
  const loginAdmin = async (email: string, password: string) => {
    const { token } = await api.adminLogin(email, password);
    setAdminToken(token);
    setIsAdminAuthenticated(true);
    setRole('admin');
    await refreshFromServer();
    navigateTo('admin-dashboard');
  };

  const logoutAdmin = () => {
    endAdminSession();
    setRole('customer');
    setCurrentPage('admin-dashboard');
    refreshFromServer();
  };

  const exitAdminToSite = () => {
    if (role === 'admin') {
      setRole('customer');
    }
    navigateTo('home');
  };

  const switchRole = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole !== 'guest' && pendingRedirect.current) {
      const target = pendingRedirect.current;
      pendingRedirect.current = null;
      setCurrentPage(target.page);
      setPageParams(target.params);
      return;
    }
    if (newRole === 'customer') {
      navigateTo('customer-dashboard');
    } else if (newRole === 'provider') {
      navigateTo('provider-dashboard');
    } else if (newRole === 'admin') {
      // Never grants access by itself: without a valid admin token the portal shows the login page
      navigateTo('admin-dashboard');
    } else {
      navigateTo('home');
    }
  };

  const toggleLanguage = () => {
    setLanguage(prev => (prev === 'en' ? 'ml' : 'en'));
  };

  const t = (key: keyof typeof translations['en']): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  const setSelectedLocation = (district: string, city: string, pinCode: string = "676503") => {
    setSelectedDistrict(district);
    setSelectedCity(city);
    setSelectedPinCode(pinCode);
  };

  // Commission & Booking Calculations
  const createBooking = (data: Partial<Booking>): Booking => {
    const estimated = data.estimatedAmount || 500;
    const currentRate = commissionRate;
    const platformCommission = Math.round((estimated * currentRate) / 100);
    const providerEarnings = estimated - platformCommission;

    const newBooking: Booking = {
      id: `KSH-BK-${Math.floor(1000 + Math.random() * 9000)}`,
      customerId: mockUsers[role]?.id || "cust-1",
      customerName: data.customerName || mockUsers[role]?.name || "Valued Customer",
      customerPhone: data.customerPhone || mockUsers[role]?.phone || "+91 94951 88200",
      customerEmail: data.customerEmail || mockUsers[role]?.email || "user@keralaservicehub.com",
      providerId: data.providerId || "prov-1",
      providerName: data.providerName || "Verified Service Professional",
      providerPhone: data.providerPhone || "+91 94471 28910",
      serviceId: data.serviceId || "cat-electrical",
      serviceName: data.serviceName || "Service",
      categoryGroup: data.categoryGroup || "HOME SERVICES",
      date: data.date || new Date().toISOString().split('T')[0],
      timeSlot: data.timeSlot || "10:00 AM - 12:00 PM",
      address: data.address || {
        line1: "Changuvetty",
        city: selectedCity,
        district: selectedDistrict,
        pinCode: selectedPinCode
      },
      notes: data.notes || "",
      estimatedAmount: estimated,
      finalAmount: estimated,
      commissionRate: currentRate,
      platformCommission: platformCommission,
      providerEarnings: providerEarnings,
      paymentStatus: (data.paymentStatus as any) || "Pending",
      paymentMethod: (data.paymentMethod as any) || "UPI",
      transactionId: data.transactionId || `pay_test_${Date.now()}`,
      status: "Pending",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setBookings(prev => [newBooking, ...prev]);

    // Send notifications
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}`,
      recipientRole: "provider",
      recipientId: newBooking.providerId,
      title: `New Booking Request: ${newBooking.serviceName}`,
      message: `${newBooking.customerName} has booked ${newBooking.serviceName} for ${newBooking.date} (${newBooking.timeSlot}) in ${newBooking.address.city}.`,
      date: "Just now",
      read: false,
      type: "booking"
    };
    setNotifications(prev => [newNotif, ...prev]);

    syncWithServer('Create booking', api.createBooking(newBooking));

    return newBooking;
  };

  const updateBookingStatus = (
    bookingId: string,
    status: BookingStatus,
    paymentDetails?: { method?: any; transactionId?: string; finalAmount?: number }
  ) => {
    setBookings(prev => prev.map(bk => {
      if (bk.id === bookingId) {
        const finalAmt = paymentDetails?.finalAmount || bk.finalAmount || bk.estimatedAmount;
        const comm = Math.round((finalAmt * bk.commissionRate) / 100);
        const provEarn = finalAmt - comm;

        return {
          ...bk,
          status,
          finalAmount: finalAmt,
          platformCommission: comm,
          providerEarnings: provEarn,
          paymentStatus: paymentDetails?.transactionId ? 'Paid' : (status === 'Completed' ? 'Paid' : bk.paymentStatus),
          paymentMethod: paymentDetails?.method || bk.paymentMethod,
          transactionId: paymentDetails?.transactionId || bk.transactionId,
          updatedAt: new Date().toISOString()
        };
      }
      return bk;
    }));

    const request = isAdminAuthenticated
      ? api.adminUpdateBooking(bookingId, status, paymentDetails)
      : api.updateBookingStatus(bookingId, status, paymentDetails);
    syncWithServer('Update booking', request);
  };

  const cancelBooking = (bookingId: string, reason: string) => {
    setBookings(prev => prev.map(bk => {
      if (bk.id === bookingId) {
        return {
          ...bk,
          status: 'Cancelled',
          cancellationReason: reason,
          paymentStatus: bk.paymentStatus === 'Paid' ? 'Refunded' : bk.paymentStatus,
          updatedAt: new Date().toISOString()
        };
      }
      return bk;
    }));
    syncWithServer('Cancel booking', api.cancelBooking(bookingId, reason));
  };

  const addReview = (review: Omit<Review, 'id' | 'date' | 'verifiedBooking' | 'status'>) => {
    const newRev: Review = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      verifiedBooking: true,
      status: 'published'
    };
    setReviews(prev => [newRev, ...prev]);

    // Update provider rating
    setProviders(prev => prev.map(p => {
      if (p.id === review.providerId) {
        const newCount = p.reviewsCount + 1;
        const newRating = Number(((p.rating * p.reviewsCount + review.rating) / newCount).toFixed(1));
        return {
          ...p,
          reviewsCount: newCount,
          rating: newRating
        };
      }
      return p;
    }));

    // Mark booking as review given
    setBookings(prev => prev.map(b => b.id === review.bookingId ? { ...b, reviewGiven: true } : b));

    syncWithServer('Submit review', api.addReview({ ...review, id: newRev.id }));
  };

  const submitComplaint = (complaint: Omit<Complaint, 'id' | 'createdAt' | 'status'>): Complaint => {
    const newComp: Complaint = {
      ...complaint,
      id: `KSH-CMP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Submitted',
      createdAt: new Date().toISOString()
    };
    setComplaints(prev => [newComp, ...prev]);
    syncWithServer('Submit complaint', api.submitComplaint(newComp));
    return newComp;
  };

  const updateComplaint = (complaintId: string, status: Complaint['status'], adminResponse?: string) => {
    setComplaints(prev => prev.map(c => {
      if (c.id === complaintId) {
        return {
          ...c,
          status,
          adminResponse: adminResponse || c.adminResponse,
          resolvedAt: status === 'Resolved' || status === 'Closed' ? new Date().toISOString() : c.resolvedAt
        };
      }
      return c;
    }));
    syncWithServer('Update complaint', api.adminUpdateComplaint(complaintId, status, adminResponse));
  };

  // Provider Registration & Approval
  const registerProvider = (data: Partial<ServiceProvider>): ServiceProvider => {
    const newProv: ServiceProvider = {
      id: `prov-${Date.now()}`,
      name: data.name || "New Provider",
      email: data.email || "",
      phone: data.phone || "",
      avatar: data.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80",
      district: data.district || "Malappuram",
      city: data.city || "Kottakkal",
      serviceAreas: data.serviceAreas || ["Kottakkal"],
      serviceCategoryIds: data.serviceCategoryIds || ["cat-plumbing"],
      skills: data.skills || ["Professional Handyman"],
      experienceYears: data.experienceYears || 2,
      description: data.description || "Experienced service provider in Kerala.",
      startingRate: data.startingRate || 350,
      rateType: data.rateType || "inspection_fee",
      rating: 0,
      reviewsCount: 0,
      completedJobsCount: 0,
      verificationStatus: "pending",
      documents: data.documents || [
        {
          id: `doc-${Date.now()}`,
          name: "Government ID / Trade Proof",
          type: "Aadhaar Card",
          fileUrl: "/docs/sample_id.pdf",
          uploadDate: new Date().toISOString().split('T')[0]
        }
      ],
      isAvailable: false,
      joinedDate: new Date().toISOString().split('T')[0]
    };

    setProviders(prev => [newProv, ...prev]);
    syncWithServer('Register provider', api.registerProvider(newProv));
    return newProv;
  };

  const verifyProvider = (providerId: string, approved: boolean) => {
    setProviders(prev => prev.map(p => {
      if (p.id === providerId) {
        return {
          ...p,
          verificationStatus: approved ? 'verified' : 'rejected',
          isAvailable: approved ? true : false
        };
      }
      return p;
    }));
    syncWithServer('Verify provider', api.verifyProvider(providerId, approved));
  };

  const toggleProviderAvailability = (providerId: string) => {
    setProviders(prev => prev.map(p => {
      if (p.id === providerId) {
        return { ...p, isAvailable: !p.isAvailable };
      }
      return p;
    }));
    syncWithServer('Toggle availability', api.toggleProviderAvailability(providerId));
  };

  const updateProviderProfile = (providerId: string, updates: Partial<ServiceProvider>) => {
    setProviders(prev => prev.map(p => p.id === providerId ? { ...p, ...updates } : p));
    syncWithServer('Update provider profile', api.updateProviderProfile(providerId, updates));
  };

  // Admin Actions
  const updateCommissionRate = (rate: number) => {
    setCommissionRate(rate);
    syncWithServer('Update commission rate', api.updateCommissionRate(rate));
  };

  const addCategory = (category: Omit<ServiceCategory, 'id'>) => {
    const newCat: ServiceCategory = {
      ...category,
      id: `cat-${category.slug || Date.now()}`
    };
    setCategories(prev => [...prev, newCat]);
    syncWithServer('Create category', api.createCategory(category));
  };

  const updateCategory = (id: string, updates: Partial<ServiceCategory>) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    syncWithServer('Update category', api.updateCategory(id, updates));
  };

  const deleteCategory = (id: string) => {
    setCategories(prev => prev.filter(c => c.id !== id));
    syncWithServer('Delete category', api.deleteCategory(id));
  };

  const toggleFavorite = (providerId: string) => {
    setFavorites(prev =>
      prev.includes(providerId) ? prev.filter(id => id !== providerId) : [...prev, providerId]
    );
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Computed Revenue & Marketplace Analytics
  const revenueStats = {
    totalBookingVolume: bookings.reduce((sum, b) => sum + (b.finalAmount || b.estimatedAmount || 0), 0),
    platformRevenue: bookings.reduce((sum, b) => sum + (b.platformCommission || 0), 0),
    providerEarnings: bookings.reduce((sum, b) => sum + (b.providerEarnings || 0), 0),
    completedBookingsCount: bookings.filter(b => b.status === 'Completed').length,
    pendingBookingsCount: bookings.filter(b => b.status === 'Pending').length,
    totalCustomersCount: serverCustomerCount,
    totalProvidersCount: providers.length
  };

  return (
    <AppContext.Provider value={{
      role,
      currentUser: mockUsers[role],
      switchRole,
      language,
      setLanguage,
      toggleLanguage,
      t,
      palette,
      setPalette,
      availablePalettes,
      isAdminAuthenticated,
      loginAdmin,
      logoutAdmin,
      exitAdminToSite,
      selectedDistrict,
      selectedCity,
      selectedPinCode,
      setSelectedLocation,
      currentPage,
      pageParams,
      navigateTo,
      categories,
      providers,
      bookings,
      reviews,
      complaints,
      coupons,
      commissionRate,
      favorites,
      notifications,
      createBooking,
      updateBookingStatus,
      cancelBooking,
      addReview,
      submitComplaint,
      updateComplaint,
      registerProvider,
      verifyProvider,
      toggleProviderAvailability,
      updateProviderProfile,
      updateCommissionRate,
      addCategory,
      updateCategory,
      deleteCategory,
      toggleFavorite,
      markNotificationAsRead,
      clearNotifications,
      revenueStats
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
