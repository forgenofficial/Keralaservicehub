import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StarRating } from '../components/common/StarRating';
import { Badge } from '../components/common/Badge';
import type { AdminTab } from '../components/admin/AdminLayout';
import { 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Tag, 
  Plus, 
  Trash2, 
  Save, 
  Sliders, 
  FileText,
  MapPin,
  Calendar,
  DollarSign
} from 'lucide-react';

interface AdminDashboardPageProps {
  activeTab?: AdminTab;
  onTabChange?: (tab: AdminTab) => void;
  embedded?: boolean;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  activeTab: controlledTab,
  onTabChange,
  embedded = false,
}) => {
  const { 
    providers, 
    verifyProvider, 
    categories, 
    addCategory, 
    updateCategory, 
    deleteCategory, 
    bookings, 
    updateBookingStatus, 
    commissionRate, 
    updateCommissionRate, 
    complaints, 
    updateComplaint, 
    coupons,
    revenueStats,
    pageParams
  } = useApp();

  const [internalTab, setInternalTab] = useState<AdminTab>(
    (pageParams?.tab as AdminTab) || 'approvals'
  );
  const activeTab = controlledTab ?? internalTab;
  const setActiveTab = (tab: AdminTab) => {
    if (onTabChange) onTabChange(tab);
    else setInternalTab(tab);
  };

  // Commission Setting State
  const [tempCommissionRate, setTempCommissionRate] = useState<number>(commissionRate);
  const [commissionSavedMsg, setCommissionSavedMsg] = useState<boolean>(false);

  // New Category Form State
  const [showAddCategoryModal, setShowAddCategoryModal] = useState<boolean>(false);
  const [newCatName, setNewCatName] = useState<string>('');
  const [newCatNameMl, setNewCatNameMl] = useState<string>('');
  const [newCatGroup, setNewCatGroup] = useState<any>('HOME SERVICES');
  const [newCatPrice, setNewCatPrice] = useState<number>(450);
  const [newCatDesc, setNewCatDesc] = useState<string>('');
  const [newCatImage, setNewCatImage] = useState<string>('https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80');

  // Complaint Response Modal State
  const [selectedComplaint, setSelectedComplaint] = useState<any | null>(null);
  const [complaintResponseText, setComplaintResponseText] = useState<string>('');
  const [complaintNewStatus, setComplaintNewStatus] = useState<any>('Resolved');

  // Bookings Filter
  const [adminBookingFilter, setAdminBookingFilter] = useState<string>('ALL');

  // Pending Providers
  const pendingProviders = providers.filter(p => p.verificationStatus === 'pending');
  const verifiedProviders = providers.filter(p => p.verificationStatus === 'verified');

  const handleSaveCommission = (e: React.FormEvent) => {
    e.preventDefault();
    updateCommissionRate(tempCommissionRate);
    setCommissionSavedMsg(true);
    setTimeout(() => setCommissionSavedMsg(false), 3000);
  };

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (newCatName.trim()) {
      addCategory({
        name: newCatName,
        nameMl: newCatNameMl || newCatName,
        slug: newCatName.toLowerCase().replace(/\s+/g, '-'),
        group: newCatGroup,
        iconName: 'Tool',
        description: newCatDesc || `${newCatName} services in Kerala.`,
        descriptionMl: `${newCatName} സർവീസുകൾ.`,
        startingPrice: Number(newCatPrice),
        image: newCatImage,
        active: true,
        popular: false
      });
      setShowAddCategoryModal(false);
      setNewCatName('');
      setNewCatNameMl('');
      setNewCatDesc('');
    }
  };

  const handleResolveComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedComplaint) {
      updateComplaint(selectedComplaint.id, complaintNewStatus, complaintResponseText);
      setSelectedComplaint(null);
      setComplaintResponseText('');
    }
  };

  return (
    <div key={activeTab} className={`admin-anim ${embedded ? 'max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6' : 'max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8'}`}>
      
      {/* Admin Header (only shown when rendered standalone outside AdminLayout) */}
      {!embedded && (
        <div className="relative overflow-hidden border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white rounded-3xl p-6 sm:p-8 text-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-bold border border-lime-300 mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Central Operations Control Center</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Kerala Service Hub Admin Dashboard
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Real-time management for Kottakkal Pilot and district expansion: provider verification, bookings, commission, and grievances.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-mono text-slate-700">
              System Mode: Pilot Live
            </span>
          </div>
        </div>
      )}

      {/* KPI METRIC CARDS */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        
        {/* Total Customers */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Customers</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{revenueStats.totalCustomersCount}</p>
          <span className="text-[10px] text-black font-bold font-semibold">Active accounts</span>
        </div>

        {/* Total Providers & Pending */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Providers</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{providers.length}</p>
          <span className={`text-[10px] font-bold ${pendingProviders.length > 0 ? 'text-zinc-600' : 'text-slate-400'}`}>
            {pendingProviders.length} pending review
          </span>
        </div>

        {/* Total Gross Volume */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Booking Volume</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">₹{revenueStats.totalBookingVolume}</p>
          <span className="text-[10px] text-slate-400 font-medium">{bookings.length} total bookings</span>
        </div>

        {/* Platform Revenue */}
        <div className="bg-white p-4 rounded-2xl border border-lime-400 bg-zinc-50/50 shadow-xs">
          <span className="text-[11px] font-bold text-black font-bold uppercase">Platform Revenue</span>
          <p className="text-2xl font-extrabold text-black font-black mt-1">₹{revenueStats.platformRevenue}</p>
          <span className="text-[10px] text-black font-bold font-bold">{commissionRate}% configured rate</span>
        </div>

        {/* Complaints */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs col-span-2 md:col-span-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Grievances</span>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{complaints.length}</p>
          <span className="text-[10px] text-zinc-700 font-semibold">
            {complaints.filter(c => c.status !== 'Resolved' && c.status !== 'Closed').length} open tickets
          </span>
        </div>

      </div>

      {/* TAB 1: PROVIDER APPROVALS */}
      {activeTab === 'approvals' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Pending Provider Verifications ({pendingProviders.length})
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Review submitted Aadhaar, trade licenses and experience certificates before approving public listing.
              </p>
            </div>
          </div>

          {pendingProviders.length === 0 ? (
            <div className="bg-white p-10 rounded-3xl border border-slate-200 text-center">
              <CheckCircle2 className="w-12 h-12 text-lime-500 mx-auto mb-2" />
              <p className="text-sm font-bold text-slate-800">All provider applications have been reviewed!</p>
              <p className="text-xs text-slate-500 mt-1">New registrations from Kottakkal & Malappuram will appear here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingProviders.map(prov => (
                <div key={prov.id} className="bg-white p-6 rounded-3xl border-2 border-zinc-300 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <img src={prov.avatar} alt={prov.name} className="w-14 h-14 rounded-2xl object-cover ring-2 ring-lime-400" />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-extrabold text-base text-slate-900">{prov.name}</h3>
                          <Badge variant="pending" text="Awaiting Approval" />
                        </div>
                        <p className="text-xs text-slate-600">{prov.email} • {prov.phone}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-lime-600" />
                          {prov.city}, {prov.district} (Serving: {prov.serviceAreas.join(', ')})
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => verifyProvider(prov.id, false)}
                        className="px-4 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => verifyProvider(prov.id, true)}
                        className="px-5 py-2 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 text-xs font-bold shadow-md flex items-center gap-1.5"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Approve & Grant Verified Badge</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-700">
                    <span className="font-bold text-slate-800 block mb-1">Submitted Description & Skills:</span>
                    <p className="italic mb-2">"{prov.description}"</p>
                    <div className="flex flex-wrap gap-1.5">
                      {prov.skills.map((s, i) => (
                        <span key={i} className="px-2 py-0.5 bg-white rounded border border-slate-200 text-[11px] font-medium">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold text-slate-800 block mb-2">Uploaded Verification Proofs:</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {prov.documents.map(doc => (
                        <div key={doc.id} className="p-3 bg-white rounded-xl border border-slate-200 flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-black font-bold" />
                            <div>
                              <p className="font-bold text-slate-800">{doc.name}</p>
                              <p className="text-[10px] text-slate-400">{doc.type}</p>
                            </div>
                          </div>
                          <span className="text-[10px] text-blue-600 font-semibold underline cursor-pointer">
                            Inspect Doc
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Active Verified Providers Table */}
          <div className="pt-6 border-t border-slate-200">
            <h3 className="text-sm font-extrabold text-slate-900 mb-4">
              Active Verified Providers ({verifiedProviders.length})
            </h3>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[640px]">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold">
                  <tr>
                    <th className="p-3.5">Provider</th>
                    <th className="p-3.5">Location</th>
                    <th className="p-3.5">Rating</th>
                    <th className="p-3.5">Completed Jobs</th>
                    <th className="p-3.5">Status</th>
                    <th className="p-3.5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {verifiedProviders.map(p => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="p-3.5 font-bold text-slate-900">{p.name}</td>
                      <td className="p-3.5 text-slate-500">{p.city}, {p.district}</td>
                      <td className="p-3.5">
                        <StarRating rating={p.rating} reviewsCount={p.reviewsCount} size="sm" />
                      </td>
                      <td className="p-3.5 font-semibold text-slate-700">{p.completedJobsCount} jobs</td>
                      <td className="p-3.5">
                        <Badge variant="verified" />
                      </td>
                      <td className="p-3.5">
                        <button
                          onClick={() => verifyProvider(p.id, false)}
                          className="text-red-600 hover:text-red-800 font-bold text-[11px]"
                        >
                          Revoke Badge
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: COMMISSION SETTINGS */}
      {activeTab === 'commission' && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 space-y-6 max-w-2xl">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">Configure Platform Commission Rate</h3>
            <p className="text-xs text-slate-500 mt-1">
              Kerala Service Hub earns revenue from completed service bookings. Change the commission percentage below without hardcoding.
            </p>
          </div>

          <form onSubmit={handleSaveCommission} className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800">Platform Commission Percentage (%):</label>
                <span className="text-xl font-extrabold text-black font-bold">{tempCommissionRate}%</span>
              </div>

              <input
                type="range"
                min={5}
                max={25}
                step={1}
                value={tempCommissionRate}
                onChange={(e) => setTempCommissionRate(Number(e.target.value))}
                className="w-full accent-lime-500 cursor-pointer"
              />

              <div className="flex justify-between text-[11px] text-slate-400">
                <span>5% (Subsidized pilot)</span>
                <span>10% (Standard default)</span>
                <span>25% (Maximum)</span>
              </div>
            </div>

            {/* Illustrative Simulation */}
            <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 text-xs space-y-2 text-slate-700">
              <span className="font-bold text-black font-black block">Live Calculation Example:</span>
              <div className="flex justify-between">
                <span>Service Amount:</span>
                <span className="font-bold">₹1,000</span>
              </div>
              <div className="flex justify-between text-black font-bold font-bold">
                <span>Platform Commission ({tempCommissionRate}%):</span>
                <span>₹{Math.round((1000 * tempCommissionRate) / 100)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Provider Net Remittance:</span>
                <span className="font-bold">₹{1000 - Math.round((1000 * tempCommissionRate) / 100)}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black text-xs shadow-md shadow-lime-400/20 flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>Save Commission Rate</span>
              </button>

              {commissionSavedMsg && (
                <span className="text-xs text-black font-bold font-bold">✓ Commission rate updated system-wide!</span>
              )}
            </div>
          </form>
        </div>
      )}

      {/* TAB 3: CATEGORY MANAGEMENT */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Service Category Management</h3>
              <p className="text-xs text-slate-500 mt-0.5">Add, edit starting prices, or toggle active status of platform trades</p>
            </div>
            <button
              onClick={() => setShowAddCategoryModal(true)}
              className="px-4 py-2 bg-lime-400 hover:bg-lime-300 text-black font-black rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Category</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map(cat => (
              <div key={cat.id} className="bg-white p-4 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-3">
                <div className="flex items-start gap-3">
                  <img src={cat.image} alt={cat.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div className="flex-1">
                    <span className="text-[10px] text-slate-400 font-bold uppercase">{cat.group.split(' ')[0]}</span>
                    <h4 className="font-bold text-sm text-slate-900">{cat.name}</h4>
                    <p className="text-[11px] text-black font-bold font-medium">{cat.nameMl}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Starting Fee</span>
                    <span className="font-extrabold text-slate-800">₹{cat.startingPrice}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateCategory(cat.id, { active: !cat.active })}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                        cat.active ? 'bg-lime-100 text-black font-bold' : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {cat.active ? 'Active' : 'Disabled'}
                    </button>
                    <button
                      onClick={() => deleteCategory(cat.id)}
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                      title="Delete category"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: BOOKINGS MANAGEMENT */}
      {activeTab === 'bookings' && (
        <div className="space-y-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {['ALL', 'Pending', 'Accepted', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'].map(st => (
              <button
                key={st}
                onClick={() => setAdminBookingFilter(st)}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors ${
                  adminBookingFilter === st
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-xs">
            <table className="w-full text-left text-xs min-w-[760px]">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase font-bold">
                <tr>
                  <th className="p-3.5">ID</th>
                  <th className="p-3.5">Service</th>
                  <th className="p-3.5">Customer</th>
                  <th className="p-3.5">Provider</th>
                  <th className="p-3.5">Date</th>
                  <th className="p-3.5">Gross (₹)</th>
                  <th className="p-3.5">Platform Fee</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings
                  .filter(b => adminBookingFilter === 'ALL' || b.status === adminBookingFilter)
                  .map(b => (
                    <tr key={b.id} className="hover:bg-slate-50">
                      <td className="p-3.5 font-mono font-bold text-slate-800">{b.id}</td>
                      <td className="p-3.5 font-semibold text-slate-900">{b.serviceName}</td>
                      <td className="p-3.5 text-slate-600">{b.customerName}</td>
                      <td className="p-3.5 text-black font-bold font-medium">{b.providerName}</td>
                      <td className="p-3.5 text-slate-500">{b.date}</td>
                      <td className="p-3.5 font-bold">₹{b.finalAmount || b.estimatedAmount}</td>
                      <td className="p-3.5 text-black font-bold font-bold">₹{b.platformCommission}</td>
                      <td className="p-3.5">
                        <Badge variant={b.status.toLowerCase().replace(' ', '-') as any} text={b.status} />
                      </td>
                      <td className="p-3.5">
                        <button
                          onClick={() => updateBookingStatus(b.id, 'Completed')}
                          className="text-[11px] font-bold text-black font-bold hover:underline mr-2"
                        >
                          Mark Done
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: COMPLAINTS DESK */}
      {activeTab === 'complaints' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">Grievances & Complaint Resolution Desk</h3>
              <p className="text-xs text-slate-500 mt-0.5">Manage customer support tickets, provider delays, and refunds</p>
            </div>
          </div>

          <div className="space-y-3">
            {complaints.map(comp => (
              <div key={comp.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-600">{comp.id}</span>
                    <span className="text-slate-300">•</span>
                    <h4 className="font-bold text-sm text-slate-900">{comp.subject}</h4>
                    <span className="text-[11px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                      {comp.category}
                    </span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    comp.status === 'Resolved' ? 'bg-lime-100 text-black font-bold' : 'bg-zinc-100 text-zinc-800'
                  }`}>
                    {comp.status}
                  </span>
                </div>

                <p className="text-xs text-slate-600">{comp.description}</p>
                <div className="text-[11px] text-slate-400">
                  Customer: <strong>{comp.customerName}</strong> ({comp.customerPhone}) • Filed: {new Date(comp.createdAt).toLocaleDateString()}
                </div>

                {comp.adminResponse ? (
                  <div className="p-3 bg-zinc-50 rounded-xl text-xs text-black font-black border border-zinc-200">
                    <span className="font-bold text-black font-bold block text-[11px] mb-0.5">Admin Response Given:</span>
                    <span>{comp.adminResponse}</span>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setSelectedComplaint(comp);
                      setComplaintResponseText('');
                    }}
                    className="px-4 py-2 bg-black hover:bg-lime-400 hover:text-black text-white rounded-xl text-xs font-bold shadow-xs transition-colors"
                  >
                    Resolve & Send Response
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: COUPONS */}
      {activeTab === 'coupons' && (
        <div className="space-y-4">
          <h3 className="text-base font-extrabold text-slate-900">Promotional Discounts</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {coupons.map(cp => (
              <div key={cp.code} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
                <span className="font-mono text-xs font-bold px-2 py-1 bg-lime-100 text-black font-bold rounded">
                  {cp.code}
                </span>
                <p className="text-xs text-slate-600 mt-2">{cp.description}</p>
                <p className="text-[11px] text-slate-400">Min value: ₹{cp.minBookingValue}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ADD CATEGORY MODAL */}
      {showAddCategoryModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleCreateCategory} className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Add Service Category</h3>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Service Name (English)</label>
              <input
                type="text"
                required
                value={newCatName}
                onChange={(e) => setNewCatName(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
                placeholder="E.g. Solar Panel Cleaning"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Service Name (Malayalam)</label>
              <input
                type="text"
                value={newCatNameMl}
                onChange={(e) => setNewCatNameMl(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
                placeholder="സോളാർ പാനൽ ക്ലീനിംഗ്"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Category Group</label>
                <select
                  value={newCatGroup}
                  onChange={(e) => setNewCatGroup(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
                >
                  <option value="HOME SERVICES">HOME SERVICES</option>
                  <option value="CONSTRUCTION SERVICES">CONSTRUCTION SERVICES</option>
                  <option value="VEHICLE SERVICES">VEHICLE SERVICES</option>
                  <option value="OTHER SERVICES">OTHER SERVICES</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Starting Fee (₹)</label>
                <input
                  type="number"
                  required
                  min={100}
                  value={newCatPrice}
                  onChange={(e) => setNewCatPrice(Number(e.target.value))}
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Short Description</label>
              <textarea
                rows={2}
                value={newCatDesc}
                onChange={(e) => setNewCatDesc(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
                placeholder="Brief description of service offerings..."
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowAddCategoryModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 text-xs font-bold"
              >
                Create Category
              </button>
            </div>
          </form>
        </div>
      )}

      {/* RESOLVE COMPLAINT MODAL */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleResolveComplaint} className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Resolve Complaint {selectedComplaint.id}</h3>
            <p className="text-xs text-slate-500">
              Customer: <strong>{selectedComplaint.customerName}</strong> • {selectedComplaint.subject}
            </p>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Update Status</label>
              <select
                value={complaintNewStatus}
                onChange={(e) => setComplaintNewStatus(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
              >
                <option value="Under Review">Under Review</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Admin Response & Resolution Note</label>
              <textarea
                rows={4}
                required
                value={complaintResponseText}
                onChange={(e) => setComplaintResponseText(e.target.value)}
                placeholder="Describe resolution (e.g. issued refund, assigned replacement pro)..."
                className="w-full p-3 rounded-xl border border-slate-300 text-xs font-medium"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedComplaint(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-black text-xs font-black"
              >
                Save Resolution
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
};
