import React from 'react';
import { CheckCircle2, ShieldCheck, Clock, AlertTriangle, XCircle, Sparkles } from 'lucide-react';

interface BadgeProps {
  variant: 'verified' | 'pending' | 'rejected' | 'in-progress' | 'completed' | 'cancelled' | 'gold' | 'category';
  text?: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ variant, text, className = '' }) => {
  switch (variant) {
    case 'verified':
      return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-black bg-lime-400 text-black border border-lime-500 shadow-xs ${className}`}>
          <ShieldCheck className="w-3.5 h-3.5 text-black" />
          <span>{text || 'Verified Pro'}</span>
        </span>
      );

    case 'pending':
      return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-800 border border-zinc-300 ${className}`}>
          <Clock className="w-3.5 h-3.5 text-zinc-500" />
          <span>{text || 'Pending Approval'}</span>
        </span>
      );

    case 'rejected':
    case 'cancelled':
      return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-zinc-100 text-zinc-900 border border-zinc-300 ${className}`}>
          <XCircle className="w-3.5 h-3.5 text-zinc-600" />
          <span>{text || 'Cancelled'}</span>
        </span>
      );

    case 'in-progress':
      return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-black bg-black text-lime-400 border border-lime-400/60 animate-pulse ${className}`}>
          <Clock className="w-3.5 h-3.5 text-lime-400" />
          <span>{text || 'In Progress'}</span>
        </span>
      );

    case 'completed':
      return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-black bg-black text-white border border-zinc-800 ${className}`}>
          <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />
          <span>{text || 'Completed'}</span>
        </span>
      );

    case 'gold':
      return (
        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-black bg-black text-lime-400 border border-lime-400 ${className}`}>
          <Sparkles className="w-3.5 h-3.5 text-lime-400" />
          <span>{text || 'Top Rated'}</span>
        </span>
      );

    default:
      return (
        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-zinc-100 text-zinc-800 border border-zinc-200 ${className}`}>
          {text}
        </span>
      );
  }
};
