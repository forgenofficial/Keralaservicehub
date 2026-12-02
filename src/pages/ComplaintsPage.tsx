import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ComplaintCategory } from '../types';
import { 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  Search, 
  Send, 
  ShieldCheck, 
  PhoneCall, 
  HelpCircle,
  FileText
} from 'lucide-react';

export const ComplaintsPage: React.FC = () => {
  const { complaints, submitComplaint, currentUser, bookings } = useApp();

  const [bookingId, setBookingId] = useState<string>('');
  const [category, setCategory] = useState<ComplaintCategory>('Poor Service Quality');
  const [subject, setSubject] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [submittedTicket, setSubmittedTicket] = useState<any | null>(null);

  // Tracking Search
  const [searchTicketId, setSearchTicketId] = useState<string>('');
  const [trackedComplaint, setTrackedComplaint] = useState<any | null>(null);
  const [searchError, setSearchError] = useState<string>('');

  const complaintCategories: ComplaintCategory[] = [
    'Provider Not Arrived',
    'Poor Service Quality',
    'Pricing Issues',
    'Booking Problems',
    'Payment Problems',
    'Refund Requests',
    'Other Complaints'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newComp = submitComplaint({
      bookingId: bookingId || undefined,
      customerId: currentUser.id,
      customerName: currentUser.name,
      customerPhone: currentUser.phone,
      customerEmail: currentUser.email,
      category: category,
      subject: subject,
      description: description
    });

    setSubmittedTicket(newComp);
    setSubject('');
    setDescription('');
    setBookingId('');
  };

  const handleTrackTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    const found = complaints.find(c => c.id.toLowerCase() === searchTicketId.trim().toLowerCase());
    if (found) {
      setTrackedComplaint(found);
    } else {
      setTrackedComplaint(null);
      setSearchError('No complaint ticket found with this Tracking ID.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      
      {/* Header Banner */}
      <div className="relative overflow-hidden border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white rounded-3xl p-8 sm:p-10 text-slate-900 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-100 text-black text-xs font-bold border border-lime-300 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Dedicated Customer Grievance Cell</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
            Customer Support & Complaints Desk
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-xl">
            Every booking is backed by our Kerala Service Hub resolution guarantee. Lodge an issue or track an existing ticket.
          </p>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-1">
          <p className="font-bold text-slate-900 flex items-center gap-1.5">
            <PhoneCall className="w-4 h-4 text-lime-600" />
            Helpline: 0483 2742000
          </p>
          <p className="text-[11px] text-lime-700">Mon - Sat: 8:00 AM - 8:00 PM</p>
          <p className="text-[11px] text-slate-500">Changuvetty, Kottakkal, Malappuram</p>
        </div>
      </div>

      {/* Track Existing Ticket */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/90 shadow-sm space-y-4">
        <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <Search className="w-4 h-4 text-black font-bold" />
          <span>Track Complaint by Ticket ID</span>
        </h2>

        <form onSubmit={handleTrackTicket} className="flex gap-2">
          <input
            type="text"
            placeholder="Enter Tracking ID (e.g. KSH-CMP-2026-1024)"
            value={searchTicketId}
            onChange={(e) => setSearchTicketId(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-mono uppercase focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 rounded-xl text-xs font-bold shadow-xs"
          >
            Track Status
          </button>
        </form>

        {searchError && <p className="text-xs text-red-600 font-medium">{searchError}</p>}

        {trackedComplaint && (
          <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 mt-3 animate-in fade-in">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-slate-400">{trackedComplaint.id}</span>
                <h4 className="font-bold text-sm text-slate-900 mt-0.5">{trackedComplaint.subject}</h4>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                trackedComplaint.status === 'Resolved' ? 'bg-lime-100 text-black font-bold' : 'bg-zinc-100 text-zinc-800'
              }`}>
                Status: {trackedComplaint.status}
              </span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{trackedComplaint.description}</p>

            {trackedComplaint.adminResponse ? (
              <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-200 text-xs text-black font-black">
                <span className="font-bold block text-black font-bold mb-0.5">Admin Resolution:</span>
                <span>{trackedComplaint.adminResponse}</span>
              </div>
            ) : (
              <p className="text-[11px] text-zinc-700 font-medium">
                Under review by Kerala Service Hub Operations Manager. You will receive an SMS and email update.
              </p>
            )}
          </div>
        )}
      </div>

      {/* Lodge New Complaint */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/90 shadow-lg space-y-6">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">Lodge a New Complaint / Support Ticket</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Select a verified grievance category to ensure prompt investigation by our Malappuram pilot team.
          </p>
        </div>

        {submittedTicket && (
          <div className="p-5 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs space-y-2 text-black font-black animate-in zoom-in-95">
            <div className="flex items-center gap-2 font-bold text-black font-black text-sm">
              <CheckCircle2 className="w-5 h-5 text-lime-600" />
              <span>Grievance Registered Successfully!</span>
            </div>
            <p>
              Your Tracking ID is <strong className="font-mono text-black font-black bg-white px-2 py-0.5 rounded border border-lime-400">{submittedTicket.id}</strong>.
            </p>
            <p className="text-[11px] text-slate-600">
              Our support desk will review the service log and contact both customer and provider within 4 working hours.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Grievance Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              >
                {complaintCategories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Related Booking ID (Optional)</label>
              <input
                type="text"
                value={bookingId}
                onChange={(e) => setBookingId(e.target.value)}
                placeholder="E.g. KSH-BK-1001"
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Subject</label>
            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Brief summary of the issue (e.g. Technician delayed by 2 hours)"
              className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Description</label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide clear details regarding what transpired, date, technician communication, or pricing discrepancy..."
              className="w-full p-3 rounded-xl border border-slate-300 text-xs font-medium focus:ring-2 focus:ring-lime-400 focus:outline-hidden"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 font-extrabold text-xs sm:text-sm rounded-xl shadow-md flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Submit Grievance</span>
          </button>
        </form>
      </div>

    </div>
  );
};
