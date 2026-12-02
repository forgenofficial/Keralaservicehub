import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Contact Kerala Service Hub</h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Have questions about our Kottakkal pilot services or want to partner as a trade professional? We're here for you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Contact Info Card */}
        <div className="relative overflow-hidden border border-lime-200/70 bg-gradient-to-br from-lime-50 via-white to-white text-slate-900 p-6 sm:p-10 rounded-3xl space-y-8 flex flex-col justify-between">
          <div className="space-y-6">
            <span className="text-xs font-bold text-lime-700 tracking-wider uppercase block">
              Pilot Headquarters
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">Get in Touch Directly</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Our central operations office is situated in Changuvetty, Kottakkal, close to Arya Vaidya Sala hospital campus.
            </p>

            <div className="space-y-4 pt-2 text-xs text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-lime-600 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>Pilot Operations Office:</strong><br />
                  Kerala Service Hub, 2nd Floor, Malabar Commercial Complex, Near Arya Vaidya Sala Junction, Changuvetty, Kottakkal, Malappuram, Kerala - 676503, India
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-lime-600 flex-shrink-0" />
                <span>+91 94471 00000 / 0483 2742000 (Helpline)</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-lime-600 flex-shrink-0" />
                <span>support@keralaservicehub.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-lime-600 flex-shrink-0" />
                <span>Mon - Sat: 8:00 AM – 8:00 PM (Emergency breakdown 24x7)</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-lime-200 text-[11px] text-slate-500">
            Serving Kottakkal, Tirur, Edappal, Ponnani, Parappur & all Malappuram.
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200/90 shadow-xl space-y-5">
          <h3 className="text-lg font-bold text-slate-900">Send an Inquiry</h3>

          {sent && (
            <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 text-xs text-black font-black font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-lime-600" />
              <span>Thank you! Your message has been received by our Kottakkal desk.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 94471 ..."
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gmail.com"
                  className="w-full p-2.5 rounded-xl border border-slate-300 text-xs font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Message / Requirements</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we assist you?"
                className="w-full p-3 rounded-xl border border-slate-300 text-xs font-medium"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-lime-400 hover:bg-lime-300 text-black font-black shadow-md shadow-lime-400/20 font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Message</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
