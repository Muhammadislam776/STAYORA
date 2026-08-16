import React from 'react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import {
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileEdit,
  ArrowRight,
  ShieldCheck,
  Building
} from 'lucide-react';

export const OwnerStatusPage: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => {
  const { activeOwnerHotel, currentUser } = useApp();

  const hotel = activeOwnerHotel;
  const status = hotel?.status || 'PENDING_APPROVAL';
  const isPending = status === 'PENDING_APPROVAL';
  const isRejected = status === 'REJECTED';
  const isApproved = status === 'APPROVED' || status === 'ACTIVE';

  const timelineSteps = [
    { label: 'Submitted', done: true, time: hotel?.submittedAt },
    { label: 'Under Review', done: isPending || isApproved || isRejected, active: isPending },
    { label: 'Approved', done: isApproved, active: status === 'APPROVED' },
    { label: 'Active', done: status === 'ACTIVE', active: status === 'ACTIVE' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 space-y-10">
      
      {/* HEADER CARD */}
      <div className="bg-white rounded-3xl border border-gold/30 p-8 sm:p-12 shadow-2xl space-y-6 text-center">
        
        <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/40 text-gold flex items-center justify-center mx-auto shadow-gold-glow animate-pulse">
          {isApproved ? <CheckCircle2 className="w-10 h-10 text-emerald-600" /> : isRejected ? <AlertTriangle className="w-10 h-10 text-rose-600" /> : <Clock className="w-10 h-10 text-gold" />}
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase font-mono tracking-widest text-slate-400">Application Onboarding Tracker</span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy">
            {hotel ? hotel.name : 'Your Hotel Registration Application'}
          </h1>
          <div className="flex justify-center pt-1">
            <StatusBadge status={status} size="lg" />
          </div>
        </div>

        {/* STATUS MESSAGE DESCRIPTION */}
        <div className="max-w-xl mx-auto p-4 rounded-2xl bg-ivory border border-gold/20 text-xs sm:text-sm text-slate-700 leading-relaxed">
          {isPending && (
            <p>
              "Our Stayora Admin Audit team is currently reviewing your hotel business license, owner identity document, and property specs. Applications are typically processed within 24 hours."
            </p>
          )}

          {isRejected && (
            <div className="space-y-2 text-rose-900 bg-rose-50 p-4 rounded-xl border border-rose-300">
              <span className="font-bold text-xs uppercase block">Admin Revision Feedback Required</span>
              <p className="italic font-mono text-xs">"{hotel?.rejectionReason || 'Please provide updated documentation.'}"</p>
            </div>
          )}

          {isApproved && (
            <p className="text-emerald-800 bg-emerald-50 p-4 rounded-xl border border-emerald-300 font-semibold">
              🎉 Congratulations! Your property has been approved by Stayora Admin. You can now access your full Owner Management Dashboard to list rooms and accept guest reservations.
            </p>
          )}
        </div>

        {/* TIMELINE VISUAL */}
        <div className="pt-8 border-t border-slate-100">
          <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-6">Onboarding Verification Pipeline</h3>

          <div className="grid grid-cols-4 gap-2 relative">
            {timelineSteps.map((s, idx) => (
              <div key={idx} className="flex flex-col items-center space-y-2 relative z-10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    s.done
                      ? 'bg-emerald-600 text-white shadow-md'
                      : s.active
                      ? 'bg-gold text-navy shadow-gold-glow animate-bounce'
                      : 'bg-slate-200 text-slate-400'
                  }`}
                >
                  {s.done ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                </div>
                <span className={`text-xs font-bold ${s.active ? 'text-gold' : s.done ? 'text-navy' : 'text-slate-400'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          {isRejected && (
            <button
              onClick={() => navigate('/register-owner')}
              className="px-6 py-3 rounded-xl bg-gold text-navy font-bold text-xs uppercase tracking-wider hover:bg-gold-warm shadow-gold-glow flex items-center space-x-2"
            >
              <FileEdit className="w-4 h-4" />
              <span>Edit Application & Resubmit</span>
            </button>
          )}

          {isApproved && (
            <button
              onClick={() => navigate('/owner/dashboard')}
              className="px-8 py-3.5 rounded-xl bg-navy text-gold font-bold text-xs uppercase tracking-wider hover:bg-navy-dark shadow-xl flex items-center space-x-2 border border-gold/30"
            >
              <Building className="w-4 h-4" />
              <span>Enter Owner Management Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => navigate('/')}
            className="px-5 py-3 rounded-xl border border-slate-300 text-slate-700 font-bold text-xs hover:bg-slate-100"
          >
            Back to Home
          </button>
        </div>

      </div>

    </div>
  );
};
