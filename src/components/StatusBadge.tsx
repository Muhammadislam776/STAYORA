import React from 'react';
import { HotelStatus, BookingStatus, CleaningStatus } from '../types';

interface StatusBadgeProps {
  status: HotelStatus | BookingStatus | CleaningStatus | string;
  size?: 'sm' | 'md' | 'lg';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getColors = () => {
    switch (status) {
      case 'APPROVED':
      case 'ACTIVE':
      case 'CONFIRMED':
      case 'COMPLETED':
        return 'bg-emerald-500/10 text-emerald-700 border-emerald-500/30';
      case 'PENDING_APPROVAL':
      case 'PENDING':
      case 'WAITING':
      case 'ELIGIBLE':
      case 'REQUESTED':
        return 'bg-amber-500/10 text-amber-700 border-amber-500/30';
      case 'DRAFT':
        return 'bg-slate-500/10 text-slate-700 border-slate-500/30';
      case 'REJECTED':
      case 'SUSPENDED':
      case 'CANCELLED':
        return 'bg-rose-500/10 text-rose-700 border-rose-500/30';
      case 'CHECKED_IN':
      case 'ASSIGNED':
      case 'IN_PROGRESS':
        return 'bg-blue-500/10 text-royal border-blue-500/30';
      default:
        return 'bg-slate-500/10 text-slate-700 border-slate-500/30';
    }
  };

  const formattedText = status.replace('_', ' ');

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs font-semibold',
    md: 'px-3 py-1 text-xs font-bold tracking-wider uppercase',
    lg: 'px-4 py-1.5 text-sm font-bold tracking-wider uppercase',
  }[size];

  return (
    <span
      className={`inline-flex items-center space-x-1.5 rounded-full border shadow-sm ${getColors()} ${sizeClasses}`}
    >
      <span className="w-2 h-2 rounded-full bg-current animate-pulse"></span>
      <span>{formattedText}</span>
    </span>
  );
};
