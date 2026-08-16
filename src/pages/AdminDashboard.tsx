import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { FlipCard } from '../components/FlipCard';
import { ApplicationReviewModal } from '../components/ApplicationReviewModal';
import { AdminAddHotelModal } from '../components/AdminAddHotelModal';
import {
  Building2,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Users,
  Calendar,
  Sparkles,
  Plus,
  Search,
  Filter,
  Eye,
  Trash2,
  Shield,
  Layers,
  BarChart3,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { Hotel } from '../types';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar } from 'recharts';

export const AdminDashboard: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => {
  const { hotels, suspendHotel, reactivateHotel, bookings, cleaningRequests, assignCleaningTeam } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'pending' | 'hotels' | 'analytics' | 'cleaning'>('overview');
  const [selectedReviewHotel, setSelectedReviewHotel] = useState<Hotel | null>(null);
  const [isAdminAddOpen, setIsAdminAddOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Derived counts
  const pendingHotels = hotels.filter((h) => h.status === 'PENDING_APPROVAL');
  const approvedHotels = hotels.filter((h) => h.status === 'APPROVED' || h.status === 'ACTIVE');
  const rejectedHotels = hotels.filter((h) => h.status === 'REJECTED');
  const suspendedHotels = hotels.filter((h) => h.status === 'SUSPENDED');

  const filteredHotelsList = hotels.filter((h) =>
    h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    h.ownerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const revenueData = [
    { month: 'Jan', revenue: 45000 },
    { month: 'Feb', revenue: 52000 },
    { month: 'Mar', revenue: 68000 },
    { month: 'Apr', revenue: 84000 },
    { month: 'May', revenue: 95000 },
    { month: 'Jun', revenue: 120000 },
  ];

  return (
    <div className="min-h-screen bg-ivory flex">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-navy text-white p-6 space-y-8 flex-shrink-0 hidden md:flex flex-col justify-between border-r border-gold/20">
        <div className="space-y-8">
          
          {/* BRAND */}
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gold flex items-center justify-center text-navy shadow-gold-glow">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl font-bold tracking-wider text-white">STAYORA</span>
              <span className="block text-[9px] uppercase tracking-widest text-gold font-mono">Admin Portal</span>
            </div>
          </div>

          {/* NAVIGATION LINKS */}
          <nav className="space-y-1 text-xs font-semibold">
            {[
              { id: 'overview', label: 'Overview', icon: <Layers className="w-4 h-4" /> },
              { id: 'pending', label: `Pending Requests (${pendingHotels.length})`, icon: <Clock className="w-4 h-4 text-amber-400" /> },
              { id: 'hotels', label: `All Hotels (${hotels.length})`, icon: <Building2 className="w-4 h-4" /> },
              { id: 'cleaning', label: 'Cleaning Services', icon: <Sparkles className="w-4 h-4 text-gold" /> },
              { id: 'analytics', label: 'Revenue Analytics', icon: <BarChart3 className="w-4 h-4" /> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl transition-all ${
                  activeTab === item.id
                    ? 'bg-gold text-navy font-bold shadow-md'
                    : 'text-slate-300 hover:bg-navy-soft hover:text-white'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* OPTION 1 TRIGGER & BACK */}
        <div className="space-y-3 pt-6 border-t border-white/10">
          <button
            onClick={() => setIsAdminAddOpen(true)}
            className="w-full py-2.5 rounded-xl bg-gold/15 border border-gold/40 text-gold font-bold text-xs hover:bg-gold hover:text-navy transition-colors flex items-center justify-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Option 1: Add Hotel</span>
          </button>
          
          <button
            onClick={() => navigate('/')}
            className="w-full py-2 rounded-xl text-slate-400 hover:text-white text-xs text-center block"
          >
            ← Exit Console
          </button>
        </div>
      </aside>


      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-6 sm:p-10 space-y-8 overflow-y-auto">
        
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gold/20 pb-6">
          <div>
            <span className="text-xs uppercase font-mono text-gold font-bold">Platform Executive Console</span>
            <h1 className="font-serif text-3xl font-bold text-navy mt-1">Admin Dashboard</h1>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsAdminAddOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-navy text-gold border border-gold/30 font-bold text-xs hover:bg-navy-dark shadow-md flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Direct Add Hotel (Option 1)</span>
            </button>
          </div>
        </div>


        {/* TAB 1: OVERVIEW METRICS WITH 3D FLIP CARDS */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            
            {/* 3D FLIP CARDS GRID (Requirement #32) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <FlipCard
                title="Approved Hotels"
                value={approvedHotels.length}
                icon={<Building2 className="w-5 h-5 text-gold" />}
                backTitle="Growth Metrics"
                trend="+18 this month"
                backDetail="Growth +7.8% over last quarter"
              />

              <FlipCard
                title="Pending Requests"
                value={pendingHotels.length}
                icon={<Clock className="w-5 h-5 text-amber-500" />}
                backTitle="Audit Queue"
                trend={`${pendingHotels.length} Requires Action`}
                backDetail="Avg review time: 1.4 hours"
              />

              <FlipCard
                title="Total Bookings"
                value={bookings.length}
                icon={<Calendar className="w-5 h-5 text-royal" />}
                backTitle="Occupancy Stats"
                trend="82% Occupancy Rate"
                backDetail="Revenue up +14.2% YoY"
              />

              <FlipCard
                title="Suspended Properties"
                value={suspendedHotels.length}
                icon={<AlertTriangle className="w-5 h-5 text-rose-500" />}
                backTitle="Risk Audit"
                trend="Compliance Active"
                backDetail="Zero safety violations reported"
              />
            </div>


            {/* PENDING REQUESTS PREVIEW SECTION */}
            <div className="bg-white rounded-3xl border border-gold/20 p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-navy">Pending Hotel Applications</h3>
                  <p className="text-xs text-slate-500">Owner registration applications waiting for your approval.</p>
                </div>
                <button
                  onClick={() => setActiveTab('pending')}
                  className="text-xs font-bold text-royal hover:text-gold flex items-center space-x-1"
                >
                  <span>View All ({pendingHotels.length})</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {pendingHotels.length === 0 ? (
                <p className="text-xs text-slate-400 py-6 text-center italic">No pending hotel requests currently.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pendingHotels.map((hotel) => (
                    <div
                      key={hotel.id}
                      className="p-4 rounded-2xl bg-ivory border border-gold/20 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={hotel.logoUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=80'}
                          alt={hotel.name}
                          className="w-12 h-12 rounded-xl object-cover border border-gold/30"
                        />
                        <div>
                          <h4 className="font-serif font-bold text-sm text-navy">{hotel.name}</h4>
                          <p className="text-[11px] text-slate-500">{hotel.city}, {hotel.country} • Owner: {hotel.ownerName}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => setSelectedReviewHotel(hotel)}
                        className="px-3 py-1.5 rounded-lg bg-navy text-gold font-bold text-xs hover:bg-navy-dark transition-colors flex items-center space-x-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect Application</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}


        {/* TAB 2: PENDING HOTEL REQUESTS */}
        {activeTab === 'pending' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-navy">Pending Hotel Applications</h2>
              <span className="text-xs text-amber-600 font-bold bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                {pendingHotels.length} Applications Requiring Review
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pendingHotels.map((hotel) => (
                <div key={hotel.id} className="bg-white rounded-3xl border border-gold/30 p-6 shadow-xl space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={hotel.coverImageUrl}
                        alt={hotel.name}
                        className="w-16 h-16 rounded-2xl object-cover border border-gold/30"
                      />
                      <div>
                        <h3 className="font-serif text-lg font-bold text-navy">{hotel.name}</h3>
                        <p className="text-xs text-slate-500">{hotel.city}, {hotel.country} • {hotel.category}</p>
                      </div>
                    </div>
                    <StatusBadge status={hotel.status} />
                  </div>

                  <div className="bg-ivory p-3 rounded-xl border border-gold/15 text-xs text-slate-700 space-y-1">
                    <p><span className="font-bold text-navy">Owner:</span> {hotel.ownerName} ({hotel.ownerEmail})</p>
                    <p><span className="font-bold text-navy">Rooms:</span> {hotel.roomsCount} guest rooms</p>
                    <p><span className="font-bold text-navy">Submitted:</span> {new Date(hotel.submittedAt).toLocaleDateString()}</p>
                  </div>

                  <button
                    onClick={() => setSelectedReviewHotel(hotel)}
                    className="w-full py-2.5 rounded-xl bg-navy text-gold font-bold text-xs hover:bg-navy-dark shadow-md flex items-center justify-center space-x-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>View Application & Verify Documents</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* TAB 3: ALL HOTELS MANAGEMENT */}
        {activeTab === 'hotels' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <h2 className="font-serif text-2xl font-bold text-navy">Platform Hotel Directory</h2>

              <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gold" />
                <input
                  type="text"
                  placeholder="Search hotel, city, owner..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-gold"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gold/20 shadow-xl overflow-hidden">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-navy text-gold uppercase tracking-wider text-[10px] font-mono border-b border-gold/20">
                    <th className="p-4">Hotel Property</th>
                    <th className="p-4">Owner</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredHotelsList.map((h) => (
                    <tr key={h.id} className="hover:bg-ivory transition-colors">
                      <td className="p-4 font-bold text-navy flex items-center space-x-3">
                        <img src={h.logoUrl} alt={h.name} className="w-9 h-9 rounded-lg object-cover border border-gold/20" />
                        <div>
                          <span className="block font-serif text-sm">{h.name}</span>
                          <span className="text-[10px] text-slate-400 font-normal">{h.category}</span>
                        </div>
                      </td>
                      <td className="p-4 text-slate-700">
                        <span className="font-semibold block">{h.ownerName}</span>
                        <span className="text-[10px] text-slate-400">{h.ownerEmail}</span>
                      </td>
                      <td className="p-4 text-slate-700">{h.city}, {h.country}</td>
                      <td className="p-4"><StatusBadge status={h.status} size="sm" /></td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => setSelectedReviewHotel(h)}
                          className="px-2.5 py-1 bg-navy/10 text-navy font-bold rounded-lg hover:bg-navy hover:text-gold transition-colors"
                        >
                          View
                        </button>

                        {h.status === 'ACTIVE' || h.status === 'APPROVED' ? (
                          <button
                            onClick={() => suspendHotel(h.id)}
                            className="px-2.5 py-1 bg-rose-50 text-rose-600 border border-rose-200 font-bold rounded-lg hover:bg-rose-600 hover:text-white transition-colors"
                          >
                            Suspend
                          </button>
                        ) : h.status === 'SUSPENDED' ? (
                          <button
                            onClick={() => reactivateHotel(h.id)}
                            className="px-2.5 py-1 bg-emerald-50 text-emerald-600 border border-emerald-200 font-bold rounded-lg hover:bg-emerald-600 hover:text-white transition-colors"
                          >
                            Reactivate
                          </button>
                        ) : null}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}


        {/* TAB 4: CLEANING SERVICES */}
        {activeTab === 'cleaning' && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-navy">Cleaning Service Requests</h2>

            <div className="bg-white rounded-3xl border border-gold/20 p-6 shadow-xl space-y-4">
              {cleaningRequests.map((req) => (
                <div key={req.id} className="p-4 bg-ivory rounded-2xl border border-gold/15 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-mono text-gold font-bold">Request #{req.id}</span>
                    <h4 className="font-serif font-bold text-navy text-sm">{req.roomName}</h4>
                    <p className="text-xs text-slate-500">Booking: {req.bookingId} • Requested: {new Date(req.requestedAt).toLocaleTimeString()}</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <StatusBadge status={req.status} />
                    <button
                      onClick={() => assignCleaningTeam(req.id, 'Gold Star Housekeeping')}
                      className="px-3 py-1.5 bg-gold text-navy font-bold text-xs rounded-xl shadow-sm"
                    >
                      Assign Team
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* TAB 5: REVENUE ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-navy">Platform Revenue Analytics</h2>

            <div className="bg-white p-6 rounded-3xl border border-gold/20 shadow-xl space-y-4">
              <h3 className="font-serif font-bold text-navy text-lg">Monthly Booking Revenue Trend</h3>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueData}>
                    <XAxis dataKey="month" stroke="#172033" fontSize={12} />
                    <YAxis stroke="#172033" fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="revenue" fill="#D4A72C" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

      </main>

      {/* APPLICATION REVIEW MODAL */}
      {selectedReviewHotel && (
        <ApplicationReviewModal
          hotel={selectedReviewHotel}
          isOpen={Boolean(selectedReviewHotel)}
          onClose={() => setSelectedReviewHotel(null)}
        />
      )}

      {/* ADMIN OPTION 1 ADD HOTEL MODAL */}
      <AdminAddHotelModal
        isOpen={isAdminAddOpen}
        onClose={() => setIsAdminAddOpen(false)}
      />

    </div>
  );
};
