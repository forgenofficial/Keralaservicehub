import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  seedCategories,
  seedProviders,
  seedBookings,
  seedReviews,
  seedComplaints,
  seedCoupons,
  seedNotifications,
} from './seedData.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

export function createInitialState() {
  return {
    commissionRate: 10,
    totalCustomersCount: 148,
    categories: structuredClone(seedCategories),
    providers: structuredClone(seedProviders),
    bookings: structuredClone(seedBookings),
    reviews: structuredClone(seedReviews),
    complaints: structuredClone(seedComplaints),
    coupons: structuredClone(seedCoupons),
    notifications: structuredClone(seedNotifications),
  };
}

function ensureDbFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial = createInitialState();
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf8');
  }
}

export function readDb() {
  ensureDbFile();
  const raw = fs.readFileSync(DB_FILE, 'utf8');
  return JSON.parse(raw);
}

export function writeDb(nextState) {
  ensureDbFile();
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(nextState, null, 2), 'utf8');
  fs.renameSync(tmpFile, DB_FILE);
  return nextState;
}

export function updateDb(mutator) {
  const current = readDb();
  const updated = mutator(current) || current;
  return writeDb(updated);
}

export function computeRevenueStats(db) {
  const bookings = db.bookings || [];
  return {
    totalBookingVolume: bookings.reduce(
      (sum, b) => sum + (b.finalAmount || b.estimatedAmount || 0),
      0
    ),
    platformRevenue: bookings.reduce(
      (sum, b) => sum + (b.platformCommission || 0),
      0
    ),
    providerEarnings: bookings.reduce(
      (sum, b) => sum + (b.providerEarnings || 0),
      0
    ),
    completedBookingsCount: bookings.filter((b) => b.status === 'Completed').length,
    pendingBookingsCount: bookings.filter((b) => b.status === 'Pending').length,
    totalCustomersCount: db.totalCustomersCount || 148,
    totalProvidersCount: (db.providers || []).length,
  };
}
