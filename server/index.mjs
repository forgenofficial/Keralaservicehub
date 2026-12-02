import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import {
  readDb,
  writeDb,
  updateDb,
  createInitialState,
  computeRevenueStats,
} from './store.mjs';

// Use KSH_API_PORT (not PORT): some dev harnesses export PORT for the web app.
const PORT = Number(process.env.KSH_API_PORT || 4000);
const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin@keralaservicehub.com').toLowerCase();
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const TOKEN_SECRET = process.env.ADMIN_TOKEN_SECRET || 'ksh-dev-secret-2026';

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Signed HMAC Token Helpers (24h expiry)
function signAdminToken(payload) {
  const body = {
    ...payload,
    exp: Date.now() + 24 * 60 * 60 * 1000,
  };
  const encoded = Buffer.from(JSON.stringify(body)).toString('base64url');
  const sig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyAdminToken(token) {
  if (!token || !token.includes('.')) return null;
  const [encoded, sig] = token.split('.');
  const expectedSig = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed.exp || parsed.exp < Date.now() || parsed.role !== 'admin') {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

// Honour a client-supplied id (so optimistic UI state matches the server record)
// as long as it is a non-empty string that is not already used in the list.
function pickId(list, candidate, fallback) {
  if (typeof candidate === 'string' && candidate.trim() && !list.some((x) => x.id === candidate)) {
    return candidate.trim();
  }
  return fallback;
}

// Public bootstrap must not leak customer e-mail addresses.
function publicBooking(bk) {
  const { customerEmail, ...rest } = bk;
  return rest;
}

function requireAdmin(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  const session = verifyAdminToken(token);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized: Valid admin session required.' });
  }
  req.admin = session;
  next();
}

// -----------------------------------------------------------------------------
// Health & Public Bootstrap
// -----------------------------------------------------------------------------
app.get('/api/health', (_req, res) => {
  const db = readDb();
  res.json({
    ok: true,
    status: 'healthy',
    service: 'kerala-service-hub-api',
    timestamp: new Date().toISOString(),
    stats: computeRevenueStats(db),
  });
});

app.get('/api/bootstrap', (_req, res) => {
  const db = readDb();
  // Complaints are personal and admin-only (see /api/admin/dashboard).
  res.json({
    categories: db.categories,
    providers: db.providers,
    bookings: db.bookings.map(publicBooking),
    reviews: db.reviews,
    coupons: db.coupons,
    commissionRate: db.commissionRate,
    notifications: db.notifications,
    revenueStats: computeRevenueStats(db),
  });
});

// -----------------------------------------------------------------------------
// Admin Auth
// -----------------------------------------------------------------------------
app.post('/api/admin/login', (req, res) => {
  const { email = '', password = '' } = req.body || {};
  const normalizedEmail = String(email).trim().toLowerCase();
  const normalizedPass = String(password).trim();

  if (normalizedEmail !== ADMIN_EMAIL || normalizedPass !== ADMIN_PASSWORD) {
    return res.status(401).json({
      error: 'Invalid administrator credentials.',
    });
  }

  const adminUser = {
    id: 'admin-1',
    name: 'Kerala Hub Admin',
    email: ADMIN_EMAIL,
    role: 'admin',
  };
  const token = signAdminToken(adminUser);

  return res.json({ token, admin: adminUser });
});

app.post('/api/admin/logout', (_req, res) => {
  // Tokens are stateless; the client discards its token. Endpoint kept for symmetry.
  res.json({ ok: true });
});

app.get('/api/admin/me', requireAdmin, (req, res) => {
  res.json({ admin: req.admin });
});

// -----------------------------------------------------------------------------
// Protected Admin Operations (/api/admin/*)
// -----------------------------------------------------------------------------
app.get('/api/admin/dashboard', requireAdmin, (_req, res) => {
  const db = readDb();
  res.json({
    categories: db.categories,
    providers: db.providers,
    bookings: db.bookings,
    complaints: db.complaints,
    coupons: db.coupons,
    commissionRate: db.commissionRate,
    revenueStats: computeRevenueStats(db),
  });
});

app.patch('/api/admin/providers/:id/verify', requireAdmin, (req, res) => {
  const { id } = req.params;
  const approved = Boolean(req.body?.approved);
  let updatedProvider = null;

  updateDb((db) => {
    db.providers = db.providers.map((p) => {
      if (p.id === id) {
        updatedProvider = {
          ...p,
          verificationStatus: approved ? 'verified' : 'rejected',
          isAvailable: approved,
        };
        return updatedProvider;
      }
      return p;
    });
    return db;
  });

  if (!updatedProvider) {
    return res.status(404).json({ error: 'Provider not found.' });
  }
  return res.json({ provider: updatedProvider });
});

app.patch('/api/admin/commission', requireAdmin, (req, res) => {
  const rate = Number(req.body?.commissionRate);
  if (!Number.isFinite(rate) || rate < 1 || rate > 50) {
    return res.status(400).json({ error: 'Commission rate must be between 1% and 50%.' });
  }
  updateDb((db) => {
    db.commissionRate = rate;
    return db;
  });
  return res.json({ commissionRate: rate });
});

app.post('/api/admin/categories', requireAdmin, (req, res) => {
  const body = req.body || {};
  if (!body.name || !String(body.name).trim()) {
    return res.status(400).json({ error: 'Category name is required.' });
  }
  const slug =
    body.slug ||
    String(body.name)
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');

  const newCat = {
    id: `cat-${slug}-${Date.now().toString().slice(-4)}`,
    name: String(body.name).trim(),
    nameMl: body.nameMl || String(body.name).trim(),
    slug,
    group: body.group || 'HOME SERVICES',
    iconName: body.iconName || 'Tool',
    description: body.description || `${body.name} services in Kerala.`,
    descriptionMl: body.descriptionMl || `${body.name} സർവീസുകൾ.`,
    startingPrice: Number(body.startingPrice || 450),
    image:
      body.image ||
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80',
    active: body.active !== undefined ? Boolean(body.active) : true,
    popular: Boolean(body.popular),
  };

  updateDb((db) => {
    db.categories.push(newCat);
    return db;
  });

  return res.status(201).json({ category: newCat });
});

app.patch('/api/admin/categories/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const updates = req.body || {};
  let updatedCategory = null;

  updateDb((db) => {
    db.categories = db.categories.map((c) => {
      if (c.id === id) {
        updatedCategory = { ...c, ...updates, id: c.id };
        return updatedCategory;
      }
      return c;
    });
    return db;
  });

  if (!updatedCategory) {
    return res.status(404).json({ error: 'Category not found.' });
  }
  return res.json({ category: updatedCategory });
});

app.delete('/api/admin/categories/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  let removed = false;
  updateDb((db) => {
    const before = db.categories.length;
    db.categories = db.categories.filter((c) => c.id !== id);
    removed = db.categories.length < before;
    return db;
  });
  if (!removed) {
    return res.status(404).json({ error: 'Category not found.' });
  }
  return res.json({ deletedId: id });
});

app.patch('/api/admin/bookings/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const { status, paymentDetails } = req.body || {};
  let updatedBooking = null;

  updateDb((db) => {
    db.bookings = db.bookings.map((bk) => {
      if (bk.id === id) {
        const finalAmt =
          paymentDetails?.finalAmount || bk.finalAmount || bk.estimatedAmount;
        const comm = Math.round((finalAmt * bk.commissionRate) / 100);
        const provEarn = finalAmt - comm;

        updatedBooking = {
          ...bk,
          status: status || bk.status,
          finalAmount: finalAmt,
          platformCommission: comm,
          providerEarnings: provEarn,
          paymentStatus: paymentDetails?.transactionId
            ? 'Paid'
            : status === 'Completed'
            ? 'Paid'
            : bk.paymentStatus,
          paymentMethod: paymentDetails?.method || bk.paymentMethod,
          transactionId: paymentDetails?.transactionId || bk.transactionId,
          updatedAt: new Date().toISOString(),
        };
        return updatedBooking;
      }
      return bk;
    });
    return db;
  });

  if (!updatedBooking) {
    return res.status(404).json({ error: 'Booking not found.' });
  }
  const db = readDb();
  return res.json({ booking: updatedBooking, revenueStats: computeRevenueStats(db) });
});

app.patch('/api/admin/complaints/:id', requireAdmin, (req, res) => {
  const { id } = req.params;
  const { status, adminResponse } = req.body || {};
  let updatedComplaint = null;

  updateDb((db) => {
    db.complaints = db.complaints.map((c) => {
      if (c.id === id) {
        const nextStatus = status || c.status;
        updatedComplaint = {
          ...c,
          status: nextStatus,
          adminResponse: adminResponse ?? c.adminResponse,
          resolvedAt:
            nextStatus === 'Resolved' || nextStatus === 'Closed'
              ? new Date().toISOString()
              : c.resolvedAt,
        };
        return updatedComplaint;
      }
      return c;
    });
    return db;
  });

  if (!updatedComplaint) {
    return res.status(404).json({ error: 'Complaint not found.' });
  }
  return res.json({ complaint: updatedComplaint });
});

app.post('/api/admin/coupons', requireAdmin, (req, res) => {
  const body = req.body || {};
  const code = String(body.code || '').trim().toUpperCase();
  if (!code) {
    return res.status(400).json({ error: 'Coupon code is required.' });
  }

  let exists = false;
  const newCoupon = {
    code,
    discountType: body.discountType === 'percentage' ? 'percentage' : 'fixed',
    discountValue: Number(body.discountValue || 100),
    maxDiscount: body.maxDiscount ? Number(body.maxDiscount) : undefined,
    minBookingValue: Number(body.minBookingValue || 400),
    description: body.description || `Special discount coupon ${code}.`,
    validUntil: body.validUntil || '2026-12-31',
    active: body.active !== undefined ? Boolean(body.active) : true,
  };

  updateDb((db) => {
    if (db.coupons.some((c) => c.code === code)) {
      exists = true;
      return db;
    }
    db.coupons.unshift(newCoupon);
    return db;
  });

  if (exists) {
    return res.status(409).json({ error: `Coupon ${code} already exists.` });
  }
  return res.status(201).json({ coupon: newCoupon });
});

app.patch('/api/admin/coupons/:code', requireAdmin, (req, res) => {
  const code = req.params.code.toUpperCase();
  const updates = req.body || {};
  let updatedCoupon = null;

  updateDb((db) => {
    db.coupons = db.coupons.map((c) => {
      if (c.code === code) {
        updatedCoupon = { ...c, ...updates, code: c.code };
        return updatedCoupon;
      }
      return c;
    });
    return db;
  });

  if (!updatedCoupon) {
    return res.status(404).json({ error: 'Coupon not found.' });
  }
  return res.json({ coupon: updatedCoupon });
});

app.delete('/api/admin/coupons/:code', requireAdmin, (req, res) => {
  const code = req.params.code.toUpperCase();
  let removed = false;
  updateDb((db) => {
    const before = db.coupons.length;
    db.coupons = db.coupons.filter((c) => c.code !== code);
    removed = db.coupons.length < before;
    return db;
  });
  if (!removed) {
    return res.status(404).json({ error: 'Coupon not found.' });
  }
  return res.json({ deletedCode: code });
});

app.post('/api/admin/reset-demo', requireAdmin, (_req, res) => {
  const fresh = writeDb(createInitialState());
  res.json({
    ...fresh,
    revenueStats: computeRevenueStats(fresh),
  });
});

// -----------------------------------------------------------------------------
// Public / Customer / Provider Endpoints (synced with Admin DB)
// -----------------------------------------------------------------------------
app.post('/api/providers/register', (req, res) => {
  const data = req.body || {};
  const newProv = {
    id: `prov-${Date.now()}`,
    name: data.name || 'New Provider',
    email: data.email || '',
    phone: data.phone || '',
    avatar:
      data.avatar ||
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    district: data.district || 'Malappuram',
    city: data.city || 'Kottakkal',
    serviceAreas: data.serviceAreas || ['Kottakkal'],
    serviceCategoryIds: data.serviceCategoryIds || ['cat-plumbing'],
    skills: data.skills || ['Professional Handyman'],
    experienceYears: Number(data.experienceYears || 2),
    description: data.description || 'Experienced service provider in Kerala.',
    startingRate: Number(data.startingRate || 350),
    rateType: data.rateType || 'inspection_fee',
    rating: 0,
    reviewsCount: 0,
    completedJobsCount: 0,
    verificationStatus: 'pending',
    documents: data.documents || [
      {
        id: `doc-${Date.now()}`,
        name: 'Government ID / Trade Proof',
        type: 'Aadhaar Card',
        fileUrl: '/docs/sample_id.pdf',
        uploadDate: new Date().toISOString().split('T')[0],
      },
    ],
    isAvailable: false,
    joinedDate: new Date().toISOString().split('T')[0],
  };

  updateDb((db) => {
    newProv.id = pickId(db.providers, data.id, newProv.id);
    db.providers.unshift(newProv);
    return db;
  });

  res.status(201).json({ provider: newProv });
});

app.patch('/api/providers/:id/availability', (req, res) => {
  const { id } = req.params;
  let updatedProvider = null;

  updateDb((db) => {
    db.providers = db.providers.map((p) => {
      if (p.id === id) {
        updatedProvider = { ...p, isAvailable: !p.isAvailable };
        return updatedProvider;
      }
      return p;
    });
    return db;
  });

  if (!updatedProvider) {
    return res.status(404).json({ error: 'Provider not found.' });
  }
  res.json({ provider: updatedProvider });
});

app.patch('/api/providers/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body || {};
  let updatedProvider = null;

  updateDb((db) => {
    db.providers = db.providers.map((p) => {
      if (p.id === id) {
        updatedProvider = { ...p, ...updates, id: p.id };
        return updatedProvider;
      }
      return p;
    });
    return db;
  });

  if (!updatedProvider) {
    return res.status(404).json({ error: 'Provider not found.' });
  }
  res.json({ provider: updatedProvider });
});

app.post('/api/bookings', (req, res) => {
  const data = req.body || {};
  let createdBooking = null;
  let createdNotif = null;

  updateDb((db) => {
    const estimated = Number(data.estimatedAmount || 500);
    const currentRate = db.commissionRate;
    const platformCommission = Math.round((estimated * currentRate) / 100);
    const providerEarnings = estimated - platformCommission;

    createdBooking = {
      id: pickId(db.bookings, data.id, `KSH-BK-${Math.floor(1000 + Math.random() * 9000)}`),
      customerId: data.customerId || 'cust-1',
      customerName: data.customerName || 'Valued Customer',
      customerPhone: data.customerPhone || '+91 94951 88200',
      customerEmail: data.customerEmail || 'user@keralaservicehub.com',
      providerId: data.providerId || 'prov-1',
      providerName: data.providerName || 'Verified Service Professional',
      providerPhone: data.providerPhone || '+91 94471 28910',
      serviceId: data.serviceId || 'cat-electrical',
      serviceName: data.serviceName || 'Service',
      categoryGroup: data.categoryGroup || 'HOME SERVICES',
      date: data.date || new Date().toISOString().split('T')[0],
      timeSlot: data.timeSlot || '10:00 AM - 12:00 PM',
      address: data.address || {
        line1: 'Changuvetty',
        city: 'Kottakkal',
        district: 'Malappuram',
        pinCode: '676503',
      },
      notes: data.notes || '',
      estimatedAmount: estimated,
      finalAmount: estimated,
      commissionRate: currentRate,
      platformCommission,
      providerEarnings,
      paymentStatus: data.paymentStatus || 'Pending',
      paymentMethod: data.paymentMethod || 'UPI',
      transactionId: data.transactionId || `pay_test_${Date.now()}`,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    createdNotif = {
      id: `notif-${Date.now()}`,
      recipientRole: 'provider',
      recipientId: createdBooking.providerId,
      title: `New Booking Request: ${createdBooking.serviceName}`,
      message: `${createdBooking.customerName} has booked ${createdBooking.serviceName} for ${createdBooking.date} (${createdBooking.timeSlot}) in ${createdBooking.address.city}.`,
      date: 'Just now',
      read: false,
      type: 'booking',
    };

    db.bookings.unshift(createdBooking);
    db.notifications.unshift(createdNotif);
    return db;
  });

  res.status(201).json({ booking: createdBooking, notification: createdNotif });
});

app.patch('/api/bookings/:id/status', (req, res) => {
  const { id } = req.params;
  const { status, paymentDetails } = req.body || {};
  let updatedBooking = null;

  updateDb((db) => {
    db.bookings = db.bookings.map((bk) => {
      if (bk.id === id) {
        const finalAmt =
          paymentDetails?.finalAmount || bk.finalAmount || bk.estimatedAmount;
        const comm = Math.round((finalAmt * bk.commissionRate) / 100);
        const provEarn = finalAmt - comm;

        updatedBooking = {
          ...bk,
          status: status || bk.status,
          finalAmount: finalAmt,
          platformCommission: comm,
          providerEarnings: provEarn,
          paymentStatus: paymentDetails?.transactionId
            ? 'Paid'
            : status === 'Completed'
            ? 'Paid'
            : bk.paymentStatus,
          paymentMethod: paymentDetails?.method || bk.paymentMethod,
          transactionId: paymentDetails?.transactionId || bk.transactionId,
          updatedAt: new Date().toISOString(),
        };
        return updatedBooking;
      }
      return bk;
    });
    return db;
  });

  if (!updatedBooking) {
    return res.status(404).json({ error: 'Booking not found.' });
  }
  res.json({ booking: updatedBooking });
});

app.post('/api/bookings/:id/cancel', (req, res) => {
  const { id } = req.params;
  const reason = req.body?.reason || 'Cancelled by user';
  let updatedBooking = null;

  updateDb((db) => {
    db.bookings = db.bookings.map((bk) => {
      if (bk.id === id) {
        updatedBooking = {
          ...bk,
          status: 'Cancelled',
          cancellationReason: reason,
          paymentStatus: bk.paymentStatus === 'Paid' ? 'Refunded' : bk.paymentStatus,
          updatedAt: new Date().toISOString(),
        };
        return updatedBooking;
      }
      return bk;
    });
    return db;
  });

  if (!updatedBooking) {
    return res.status(404).json({ error: 'Booking not found.' });
  }
  res.json({ booking: updatedBooking });
});

app.post('/api/reviews', (req, res) => {
  const review = req.body || {};
  const newRev = {
    ...review,
    id: `rev-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    verifiedBooking: true,
    status: 'published',
  };

  updateDb((db) => {
    newRev.id = pickId(db.reviews, review.id, newRev.id);
    db.reviews.unshift(newRev);
    db.providers = db.providers.map((p) => {
      if (p.id === review.providerId) {
        const newCount = p.reviewsCount + 1;
        const newRating = Number(
          ((p.rating * p.reviewsCount + Number(review.rating || 5)) / newCount).toFixed(1)
        );
        return { ...p, reviewsCount: newCount, rating: newRating };
      }
      return p;
    });
    db.bookings = db.bookings.map((b) =>
      b.id === review.bookingId ? { ...b, reviewGiven: true } : b
    );
    return db;
  });

  res.status(201).json({ review: newRev });
});

app.post('/api/complaints', (req, res) => {
  const complaint = req.body || {};
  const newComp = {
    ...complaint,
    id: `KSH-CMP-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    status: 'Submitted',
    createdAt: new Date().toISOString(),
  };

  updateDb((db) => {
    newComp.id = pickId(db.complaints, complaint.id, newComp.id);
    db.complaints.unshift(newComp);
    return db;
  });

  res.status(201).json({ complaint: newComp });
});

app.listen(PORT, () => {
  readDb();
  console.log(`Kerala Service Hub API running on http://localhost:${PORT}`);
});
