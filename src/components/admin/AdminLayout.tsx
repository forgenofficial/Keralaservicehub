import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  Sliders,
  Tag,
  Calendar,
  AlertCircle,
  DollarSign,
  LogOut,
  ExternalLink,
  Menu,
  X
} from 'lucide-react';

export type AdminTab =
  | 'approvals'
  | 'commission'
  | 'categories'
  | 'bookings'
  | 'complaints'
  | 'coupons';

interface AdminLayoutProps {
  activeTab: AdminTab;
  onTabChange: (tab: AdminTab) => void;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  activeTab,
  onTabChange,
  children,
}) => {
  const {
    providers,
    categories,
    bookings,
    complaints,
    coupons,
    commissionRate,
    logoutAdmin,
    exitAdminToSite,
  } = useApp();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pendingCount = providers.filter((p) => p.verificationStatus === 'pending').length;
  const openComplaintsCount = complaints.filter(
    (c) => c.status !== 'Resolved' && c.status !== 'Closed'
  ).length;

  const navItems: {
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number;
    highlight?: boolean;
  }[] = [
    {
      id: 'approvals',
      label: 'Provider Approvals',
      icon: ShieldCheck,
      badge: pendingCount > 0 ? pendingCount : undefined,
      highlight: pendingCount > 0,
    },
    {
      id: 'commission',
      label: 'Commission Settings',
      icon: Sliders,
      badge: `${commissionRate}%`,
    },
    {
      id: 'categories',
      label: 'Service Categories',
      icon: Tag,
      badge: categories.length,
    },
    {
      id: 'bookings',
      label: 'All Bookings',
      icon: Calendar,
      badge: bookings.length,
    },
    {
      id: 'complaints',
      label: 'Complaints Desk',
      icon: AlertCircle,
      badge: openComplaintsCount > 0 ? openComplaintsCount : complaints.length,
      highlight: openComplaintsCount > 0,
    },
    {
      id: 'coupons',
      label: 'Discounts & Coupons',
      icon: DollarSign,
      badge: coupons.length,
    },
  ];

  const activeItem = navItems.find((item) => item.id === activeTab) || navItems[0];

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-black text-white">
      {/* Admin Brand */}
      <div className="p-5 border-b border-zinc-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-lime-400 text-black flex items-center justify-center shadow-md shadow-lime-400/20">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-sm font-black tracking-tight text-white block leading-none">
              KSH <span className="text-lime-400">ADMIN</span>
            </span>
            <span className="text-[10px] text-zinc-400 font-medium mt-1 block">
              Operations Control
            </span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Live Pilot Pill */}
      <div className="px-4 pt-4">
        <div className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between text-[11px]">
          <span className="flex items-center gap-2 text-zinc-300 font-semibold">
            <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
            Kottakkal Pilot
          </span>
          <span className="font-mono text-[10px] text-lime-400">LIVE</span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-4 space-y-1.5 overflow-y-auto" data-lenis-prevent>
        <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-zinc-500 block mb-2">
          Management
        </span>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onTabChange(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                isActive
                  ? 'bg-lime-400 text-black font-black shadow-md shadow-lime-400/20'
                  : 'text-zinc-300 hover:bg-zinc-900 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge !== undefined && (
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                    isActive
                      ? 'bg-black text-lime-400'
                      : item.highlight
                      ? 'bg-lime-400 text-black'
                      : 'bg-zinc-800 text-zinc-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom Controls */}
      <div className="p-4 border-t border-zinc-800 space-y-2">
        <button
          type="button"
          onClick={exitAdminToSite}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-bold text-zinc-200 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 text-lime-400" />
          <span>View Public Website</span>
        </button>

        <button
          type="button"
          onClick={logoutAdmin}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-xs font-bold text-red-400 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out Admin</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-0 h-screen border-r border-zinc-800">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Sidebar */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex" data-lenis-prevent>
          <button
            type="button"
            aria-label="Close admin menu"
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm admin-backdrop-in"
          />
          <aside className="relative w-72 max-w-[85%] h-full z-10 shadow-2xl admin-slide-in">
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Operations Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Standalone Admin Top Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-zinc-200 h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-zinc-200 text-black hover:bg-zinc-100"
              aria-label="Open admin navigation"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-lime-400 text-black">
                  Admin Panel
                </span>
                <span className="text-[11px] font-mono text-zinc-400 hidden sm:inline">/admin</span>
              </div>
              <h1 className="text-sm sm:text-base font-extrabold text-black truncate mt-0.5">
                {activeItem.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-shrink-0">
            <button
              type="button"
              onClick={exitAdminToSite}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-zinc-200 hover:border-black text-xs font-bold text-zinc-700 hover:text-black transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Public Site</span>
            </button>
          </div>
        </header>

        {/* Admin Dashboard Body */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
};
