import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Sparkles,
  Bell,
  Building2,
  User,
  ShieldCheck,
  Search,
  Menu,
  X,
  CheckCheck,
  ChevronDown
} from 'lucide-react';
import { UserRole } from '../types';

interface NavbarProps {
  currentPath: string;
  navigate: (path: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, navigate }) => {
  const {
    currentRole,
    setRole,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    currentUser,
    isSupabaseActive
  } = useApp();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  // Exact Real-Time Unread Notification Counter
  const unreadNotifs = notifications.filter((n) => !n.isRead);

  const rolesList: { role: UserRole | 'GUEST'; label: string; icon: React.ReactNode }[] = [
    { role: 'ADMIN', label: 'Platform Admin', icon: <ShieldCheck className="w-4 h-4 text-gold" /> },
    { role: 'HOTEL_OWNER', label: 'Hotel Owner', icon: <Building2 className="w-4 h-4 text-royal" /> },
    { role: 'CUSTOMER', label: 'Customer Guest', icon: <User className="w-4 h-4 text-emerald-600" /> },
    { role: 'GUEST', label: 'Public Visitor', icon: <Sparkles className="w-4 h-4 text-amber-500" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-navy/95 backdrop-blur-md border-b border-gold/20 shadow-xl text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO */}
          <div
            onClick={() => navigate('/')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gold to-gold-warm flex items-center justify-center shadow-gold-glow group-hover:scale-105 transition-transform">
              <Sparkles className="w-6 h-6 text-navy fill-navy" />
            </div>
            <div>
              <span className="font-serif text-2xl font-bold tracking-wider text-white group-hover:text-gold transition-colors">
                STAYORA
              </span>
              <span className="block text-[10px] uppercase tracking-widest text-gold/80 font-mono -mt-1">
                Luxury Hospitality
              </span>
            </div>
          </div>

          {/* DESKTOP NAVIGATION LINKS */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <button
              onClick={() => navigate('/')}
              className={`transition-colors hover:text-gold ${
                currentPath === '/' ? 'text-gold font-bold border-b-2 border-gold pb-1' : 'text-slate-300'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => navigate('/hotels')}
              className={`transition-colors hover:text-gold ${
                currentPath === '/hotels' ? 'text-gold font-bold border-b-2 border-gold pb-1' : 'text-slate-300'
              }`}
            >
              Explore Hotels
            </button>
            
            {currentRole === 'HOTEL_OWNER' && (
              <button
                onClick={() => navigate('/owner/dashboard')}
                className={`transition-colors hover:text-gold ${
                  currentPath.startsWith('/owner') ? 'text-gold font-bold border-b-2 border-gold pb-1' : 'text-slate-300'
                }`}
              >
                Owner Dashboard
              </button>
            )}

            {currentRole === 'ADMIN' && (
              <button
                onClick={() => navigate('/admin/dashboard')}
                className={`transition-colors hover:text-gold ${
                  currentPath.startsWith('/admin') ? 'text-gold font-bold border-b-2 border-gold pb-1' : 'text-slate-300'
                }`}
              >
                Admin Console
              </button>
            )}

            {currentRole === 'CUSTOMER' && (
              <button
                onClick={() => navigate('/customer/bookings')}
                className={`transition-colors hover:text-gold ${
                  currentPath === '/customer/bookings' ? 'text-gold font-bold border-b-2 border-gold pb-1' : 'text-slate-300'
                }`}
              >
                My Bookings
              </button>
            )}

            <button
              onClick={() => navigate('/register-owner')}
              className="px-4 py-2 rounded-lg bg-navy-light border border-gold/30 text-gold hover:bg-gold hover:text-navy font-semibold transition-all shadow-sm flex items-center space-x-2"
            >
              <Building2 className="w-4 h-4" />
              <span>List Your Hotel</span>
            </button>
          </nav>

          {/* RIGHT ACTIONS: NOTIFICATIONS & ROLE SWITCHER */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* SUPABASE CONNECTIVITY BADGE */}
            {isSupabaseActive && (
              <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-semibold text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Supabase PostgreSQL Connected</span>
              </div>
            )}

            {/* REAL-TIME NOTIFICATION BELL WITH UNREAD BADGE COUNTER */}
            <div className="relative">
              <button
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="relative p-2.5 rounded-xl bg-navy-soft border border-white/10 hover:border-gold/40 text-slate-300 hover:text-gold transition-colors shadow-inner"
              >
                <Bell className="w-5 h-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gold text-navy font-extrabold text-[11px] rounded-full flex items-center justify-center animate-bounce shadow-gold-glow">
                    {unreadNotifs.length}
                  </span>
                )}
              </button>

              {/* REAL-TIME NOTIFICATION FLYOUT DRAWER */}
              {isNotifOpen && (
                <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-navy-dark border border-gold/30 rounded-2xl shadow-2xl z-50 p-4 divide-y divide-white/10 animate-fadeIn">
                  <div className="flex items-center justify-between pb-3">
                    <div>
                      <h3 className="font-serif text-sm font-bold text-gold">Activity Notifications</h3>
                      <span className="text-[10px] text-slate-400 font-mono">
                        {unreadNotifs.length} unread alert{unreadNotifs.length !== 1 ? 's' : ''}
                      </span>
                    </div>

                    {unreadNotifs.length > 0 && (
                      <button
                        onClick={markAllNotificationsRead}
                        className="text-[11px] text-gold hover:underline font-semibold flex items-center space-x-1"
                      >
                        <CheckCheck className="w-3.5 h-3.5" />
                        <span>Mark all read</span>
                      </button>
                    )}
                  </div>

                  <div className="py-2 max-h-80 overflow-y-auto space-y-2">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center italic">No notifications recorded.</p>
                    ) : (
                      notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => markNotificationRead(n.id)}
                          className={`p-3 rounded-xl text-xs cursor-pointer transition-all duration-200 ${
                            n.isRead
                              ? 'bg-navy/30 text-slate-400 opacity-60'
                              : 'bg-navy-soft text-white border-l-4 border-gold shadow-md hover:bg-gold/10'
                          }`}
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span className={n.isRead ? 'text-slate-300' : 'text-gold font-serif'}>
                              {n.title}
                            </span>
                            <span className="text-[9px] text-slate-400 font-mono">
                              {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-[11px] mt-1 leading-relaxed">{n.message}</p>
                          {!n.isRead && (
                            <span className="inline-block mt-1 text-[9px] text-emerald-400 font-bold uppercase tracking-wider">
                              ● Click to mark read
                            </span>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Role Switcher Pill */}
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-navy-soft border border-gold/40 text-xs font-semibold text-gold hover:bg-gold/10 transition-colors shadow-inner"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Role: {currentRole.replace('_', ' ')}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {isRoleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-navy-dark border border-gold/30 rounded-xl shadow-2xl z-50 p-2 space-y-1">
                  <div className="px-3 py-1.5 text-[10px] uppercase font-bold tracking-widest text-slate-400 border-b border-white/10">
                    Switch Test View
                  </div>
                  {rolesList.map((r) => (
                    <button
                      key={r.role}
                      onClick={() => {
                        setRole(r.role);
                        setIsRoleDropdownOpen(false);
                        if (r.role === 'ADMIN') navigate('/admin/dashboard');
                        else if (r.role === 'HOTEL_OWNER') navigate('/owner/dashboard');
                        else if (r.role === 'CUSTOMER') navigate('/customer/bookings');
                        else navigate('/hotels');
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg transition-colors ${
                        currentRole === r.role ? 'bg-gold/20 text-gold font-bold' : 'text-slate-300 hover:bg-navy-soft'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        {r.icon}
                        <span>{r.label}</span>
                      </div>
                      {currentRole === r.role && <span className="text-[10px] bg-gold text-navy font-bold px-1.5 rounded">Active</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="md:hidden flex items-center space-x-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-navy-dark border-t border-white/10 px-4 pt-3 pb-6 space-y-3">
          <button
            onClick={() => { navigate('/'); setIsMobileMenuOpen(false); }}
            className="block w-full text-left py-2 text-slate-200 hover:text-gold"
          >
            Home
          </button>
          <button
            onClick={() => { navigate('/hotels'); setIsMobileMenuOpen(false); }}
            className="block w-full text-left py-2 text-slate-200 hover:text-gold"
          >
            Explore Hotels
          </button>
          <button
            onClick={() => { navigate('/register-owner'); setIsMobileMenuOpen(false); }}
            className="block w-full text-left py-2 text-gold font-semibold"
          >
            Register Hotel
          </button>
          {currentRole === 'HOTEL_OWNER' && (
            <button
              onClick={() => { navigate('/owner/dashboard'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-slate-200 hover:text-gold"
            >
              Owner Dashboard
            </button>
          )}
          {currentRole === 'ADMIN' && (
            <button
              onClick={() => { navigate('/admin/dashboard'); setIsMobileMenuOpen(false); }}
              className="block w-full text-left py-2 text-slate-200 hover:text-gold"
            >
              Admin Dashboard
            </button>
          )}
        </div>
      )}
    </header>
  );
};
