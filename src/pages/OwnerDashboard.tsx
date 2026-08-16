import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { UploadZone } from '../components/UploadZone';
import {
  Building2,
  Calendar,
  DollarSign,
  Star,
  Users,
  Sparkles,
  Plus,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  MessageSquare,
  ArrowRight,
  ShieldAlert,
  Image as ImageIcon
} from 'lucide-react';
import { Room } from '../types';

export const OwnerDashboard: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => {
  const {
    activeOwnerHotel,
    updateHotelProfile,
    rooms,
    addRoom,
    updateRoom,
    deleteRoom,
    bookings,
    updateBookingStatus,
    reviews,
    replyToReview,
    requestCleaning,
    cleaningRequests
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'rooms' | 'calendar' | 'bookings' | 'reviews' | 'cleaning'>('overview');
  
  // New Room Form State
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomNumber, setNewRoomNumber] = useState('');
  const [newRoomPrice, setNewRoomPrice] = useState('750');
  const [newRoomCapacity, setNewRoomCapacity] = useState('2');

  // Review Reply State
  const [replyingReviewId, setReplyingReviewId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Profile Editor State
  const [editName, setEditName] = useState(activeOwnerHotel?.name || '');
  const [editDesc, setEditDesc] = useState(activeOwnerHotel?.description || '');
  const [editCity, setEditCity] = useState(activeOwnerHotel?.city || '');
  const [editCountry, setEditCountry] = useState(activeOwnerHotel?.country || '');
  const [galleryInputUrl, setGalleryInputUrl] = useState('');

  const hotel = activeOwnerHotel;
  const isApproved = hotel?.status === 'APPROVED' || hotel?.status === 'ACTIVE';
  const ownerRooms = rooms.filter((r) => r.hotelId === hotel?.id);
  const ownerBookings = bookings.filter((b) => b.hotelId === hotel?.id);
  const ownerReviews = reviews.filter((r) => r.hotelId === hotel?.id);

  if (!isApproved) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <ShieldAlert className="w-10 h-10" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-navy">Management Dashboard Locked</h2>
        <p className="text-xs text-slate-600 leading-relaxed">
          Your hotel application for <span className="font-bold text-navy">{hotel?.name}</span> is currently <StatusBadge status={hotel?.status || 'PENDING'} />.
          Full room inventory management and booking reception unlock automatically upon Admin Audit approval.
        </p>
        <button
          onClick={() => navigate('/owner/status')}
          className="px-6 py-3 rounded-xl bg-navy text-gold font-bold text-xs uppercase tracking-wider hover:bg-navy-dark shadow-md"
        >
          Check Application Status Timeline
        </button>
      </div>
    );
  }

  const handleAddRoomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRoom({
      hotelId: hotel.id,
      roomNumber: newRoomNumber,
      name: newRoomName,
      pricePerNight: Number(newRoomPrice),
      capacity: Number(newRoomCapacity),
      isAvailable: true,
      amenities: ['King Bed', 'Ocean Balcony', 'Wi-Fi', 'Smart TV', 'Mini Bar'],
      images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'],
    });
    setShowAddRoom(false);
    setNewRoomName('');
    setNewRoomNumber('');
  };

  const handleReplySubmit = (reviewId: string) => {
    if (!replyText.trim()) return;
    replyToReview(reviewId, replyText);
    setReplyingReviewId(null);
    setReplyText('');
  };

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateHotelProfile(hotel.id, {
      name: editName,
      description: editDesc,
      city: editCity,
      country: editCountry,
    });
  };

  const handleAddGalleryImage = () => {
    if (!galleryInputUrl.trim()) return;
    const current = hotel.galleryImages || [];
    updateHotelProfile(hotel.id, {
      galleryImages: [...current, galleryInputUrl]
    });
    setGalleryInputUrl('');
  };

  const handleRemoveGalleryImage = (index: number) => {
    const updated = hotel.galleryImages.filter((_, idx) => idx !== index);
    updateHotelProfile(hotel.id, { galleryImages: updated });
  };

  return (
    <div className="min-h-screen bg-ivory flex">
      
      {/* SIDEBAR */}
      <aside className="w-64 bg-navy text-white p-6 space-y-8 flex-shrink-0 hidden md:flex flex-col justify-between border-r border-gold/20">
        <div className="space-y-8">
          
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-gold flex items-center justify-center text-navy shadow-gold-glow">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl font-bold tracking-wider text-white">STAYORA</span>
              <span className="block text-[9px] uppercase tracking-widest text-gold font-mono">Owner Portal</span>
            </div>
          </div>

          <nav className="space-y-1 text-xs font-semibold">
            {[
              { id: 'overview', label: 'Overview', icon: <Building2 className="w-4 h-4" /> },
              { id: 'profile', label: 'My Hotel Profile', icon: <Edit className="w-4 h-4" /> },
              { id: 'rooms', label: `Rooms (${ownerRooms.length})`, icon: <Plus className="w-4 h-4" /> },
              { id: 'calendar', label: 'Availability Schedule', icon: <Calendar className="w-4 h-4" /> },
              { id: 'bookings', label: `Bookings (${ownerBookings.length})`, icon: <DollarSign className="w-4 h-4" /> },
              { id: 'reviews', label: `Guest Reviews (${ownerReviews.length})`, icon: <MessageSquare className="w-4 h-4" /> },
              { id: 'cleaning', label: 'Cleaning Services', icon: <Sparkles className="w-4 h-4 text-gold" /> },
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

        <div className="pt-6 border-t border-white/10">
          <button onClick={() => navigate('/')} className="text-xs text-slate-400 hover:text-white">
            ← Exit Owner Console
          </button>
        </div>
      </aside>


      {/* MAIN CONTENT AREA */}
      <main className="flex-1 p-6 sm:p-10 space-y-8 overflow-y-auto">
        
        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-gold/20 pb-6">
          <div>
            <span className="text-xs uppercase font-mono text-gold font-bold">Property Manager</span>
            <h1 className="font-serif text-3xl font-bold text-navy mt-1">{hotel.name}</h1>
          </div>

          <StatusBadge status={hotel.status} size="lg" />
        </div>


        {/* TAB 1: OVERVIEW METRICS */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            
            {/* STAT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gold/20 shadow-md">
                <span className="text-xs text-slate-400 font-bold uppercase">Total Bookings</span>
                <span className="font-serif text-3xl font-bold text-navy block mt-2">{ownerBookings.length}</span>
                <span className="text-[10px] text-emerald-600 font-semibold">● 100% Verified Reservations</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gold/20 shadow-md">
                <span className="text-xs text-slate-400 font-bold uppercase">Total Revenue</span>
                <span className="font-serif text-3xl font-bold text-gold block mt-2">$10,570</span>
                <span className="text-[10px] text-emerald-600 font-semibold">+18.4% vs last month</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gold/20 shadow-md">
                <span className="text-xs text-slate-400 font-bold uppercase">Occupancy Rate</span>
                <span className="font-serif text-3xl font-bold text-navy block mt-2">84%</span>
                <span className="text-[10px] text-royal font-semibold">High season active</span>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-gold/20 shadow-md">
                <span className="text-xs text-slate-400 font-bold uppercase">Average Rating</span>
                <span className="font-serif text-3xl font-bold text-navy block mt-2">{hotel.rating.toFixed(1)} ★</span>
                <span className="text-[10px] text-gold font-semibold">{ownerReviews.length} guest reviews</span>
              </div>
            </div>

            {/* RECENT BOOKINGS TABLE */}
            <div className="bg-white rounded-3xl border border-gold/20 p-6 shadow-xl space-y-4">
              <h3 className="font-serif text-xl font-bold text-navy">Recent Guest Reservations</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-navy text-gold uppercase text-[10px] font-mono">
                      <th className="p-3">Booking ID</th>
                      <th className="p-3">Guest Name</th>
                      <th className="p-3">Room</th>
                      <th className="p-3">Dates</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ownerBookings.map((b) => (
                      <tr key={b.id}>
                        <td className="p-3 font-mono font-bold text-navy">{b.id}</td>
                        <td className="p-3 font-semibold text-navy">{b.customerName}</td>
                        <td className="p-3 text-slate-600">{b.roomName}</td>
                        <td className="p-3 text-slate-500">{b.checkIn} to {b.checkOut}</td>
                        <td className="p-3 font-serif font-bold text-navy">${b.totalAmount}</td>
                        <td className="p-3"><StatusBadge status={b.status} size="sm" /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}


        {/* TAB 2: MY HOTEL PROFILE & GALLERY MANAGEMENT */}
        {activeTab === 'profile' && (
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-gold/20 shadow-xl space-y-6">
              <h2 className="font-serif text-2xl font-bold text-navy">Edit Hotel Profile</h2>
              
              <form onSubmit={handleProfileSave} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-navy uppercase mb-1">Hotel Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl font-semibold text-navy"
                  />
                </div>

                <div>
                  <label className="block font-bold text-navy uppercase mb-1">Overview Description</label>
                  <textarea
                    rows={4}
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className="w-full p-3 bg-ivory border border-slate-300 rounded-xl font-semibold text-navy leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">City</label>
                    <input
                      type="text"
                      value={editCity}
                      onChange={(e) => setEditCity(e.target.value)}
                      className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl font-semibold text-navy"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Country</label>
                    <input
                      type="text"
                      value={editCountry}
                      onChange={(e) => setEditCountry(e.target.value)}
                      className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl font-semibold text-navy"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gold text-navy font-bold text-xs uppercase tracking-wider hover:bg-gold-warm shadow-md"
                >
                  Save Profile Changes
                </button>
              </form>
            </div>

            {/* UNLIMITED GALLERY MANAGEMENT */}
            <div className="bg-white p-8 rounded-3xl border border-gold/20 shadow-xl space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold text-navy">Hotel Gallery Showcase</h3>
                  <p className="text-xs text-slate-500">Upload unlimited high-resolution photos of your rooms & amenities.</p>
                </div>
              </div>

              <div className="flex space-x-3">
                <input
                  type="url"
                  placeholder="Paste Image URL..."
                  value={galleryInputUrl}
                  onChange={(e) => setGalleryInputUrl(e.target.value)}
                  className="flex-1 px-4 py-2 bg-ivory border border-slate-300 rounded-xl text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddGalleryImage}
                  className="px-4 py-2 bg-navy text-gold font-bold text-xs rounded-xl hover:bg-navy-dark"
                >
                  Add Photo URL
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {hotel.galleryImages.map((img, idx) => (
                  <div key={idx} className="relative group rounded-xl overflow-hidden border border-gold/20 h-36">
                    <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" />
                    <button
                      onClick={() => handleRemoveGalleryImage(idx)}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}


        {/* TAB 3: ROOMS & CATEGORIES */}
        {activeTab === 'rooms' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-bold text-navy">Room & Suite Inventory</h2>
              <button
                onClick={() => setShowAddRoom(!showAddRoom)}
                className="px-4 py-2 rounded-xl bg-gold text-navy font-bold text-xs uppercase tracking-wider hover:bg-gold-warm shadow-md flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add Room</span>
              </button>
            </div>

            {showAddRoom && (
              <form onSubmit={handleAddRoomSubmit} className="bg-white p-6 rounded-3xl border border-gold/30 shadow-xl space-y-4 text-xs">
                <h3 className="font-serif font-bold text-navy text-lg">Create New Room Specification</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Room Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Royal Ocean Suite"
                      value={newRoomName}
                      onChange={(e) => setNewRoomName(e.target.value)}
                      className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Room Number</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 104"
                      value={newRoomNumber}
                      onChange={(e) => setNewRoomNumber(e.target.value)}
                      className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Price Per Night ($)</label>
                    <input
                      type="number"
                      required
                      value={newRoomPrice}
                      onChange={(e) => setNewRoomPrice(e.target.value)}
                      className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-navy uppercase mb-1">Capacity (Guests)</label>
                    <input
                      type="number"
                      required
                      value={newRoomCapacity}
                      onChange={(e) => setNewRoomCapacity(e.target.value)}
                      className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl"
                    />
                  </div>
                </div>

                <button type="submit" className="px-6 py-2 bg-navy text-gold font-bold text-xs rounded-xl">
                  Add Room to Inventory
                </button>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ownerRooms.map((room) => (
                <div key={room.id} className="bg-white rounded-3xl border border-gold/20 p-6 shadow-xl space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-gold font-bold">Room #{room.roomNumber}</span>
                      <h3 className="font-serif text-xl font-bold text-navy">{room.name}</h3>
                    </div>
                    <span className="font-serif text-2xl font-bold text-navy">${room.pricePerNight}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-3 border-t border-slate-100">
                    <span className="text-slate-500">Availability: {room.isAvailable ? '● Active' : '● Blocked'}</span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => updateRoom(room.id, { isAvailable: !room.isAvailable })}
                        className="px-3 py-1 bg-ivory text-navy border border-slate-300 font-bold rounded-lg"
                      >
                        Toggle Status
                      </button>
                      <button
                        onClick={() => deleteRoom(room.id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}


        {/* TAB 4: AVAILABILITY CALENDAR */}
        {activeTab === 'calendar' && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-navy">Room Availability Schedule</h2>

            <div className="bg-white rounded-3xl border border-gold/20 p-6 shadow-xl space-y-6">
              <div className="flex items-center space-x-4 text-xs font-semibold">
                <span className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  <span>Available</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-royal"></span>
                  <span>Reserved</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-amber-500"></span>
                  <span>Maintenance</span>
                </span>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-navy">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                  <div key={day} className="py-2 bg-ivory rounded-lg">{day}</div>
                ))}
                {[...Array(31)].map((_, i) => {
                  const dayNum = i + 1;
                  const isReserved = dayNum >= 18 && dayNum <= 22;
                  return (
                    <div
                      key={i}
                      className={`h-16 rounded-xl p-2 border flex flex-col justify-between text-left text-[11px] font-bold ${
                        isReserved
                          ? 'bg-royal/10 border-royal text-royal'
                          : 'bg-emerald-500/10 border-emerald-300 text-emerald-800'
                      }`}
                    >
                      <span>Aug {dayNum}</span>
                      <span className="text-[9px] uppercase">{isReserved ? 'Reserved' : 'Available'}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}


        {/* TAB 5: BOOKING MANAGEMENT */}
        {activeTab === 'bookings' && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-navy">Booking Management</h2>

            <div className="bg-white rounded-3xl border border-gold/20 p-6 shadow-xl space-y-4">
              <div className="space-y-4">
                {ownerBookings.map((b) => (
                  <div key={b.id} className="p-4 bg-ivory rounded-2xl border border-gold/15 flex items-center justify-between">
                    <div>
                      <span className="font-mono text-xs font-bold text-gold">{b.id}</span>
                      <h4 className="font-serif font-bold text-navy text-sm">{b.customerName}</h4>
                      <p className="text-xs text-slate-500">{b.roomName} • {b.checkIn} to {b.checkOut}</p>
                    </div>

                    <div className="flex items-center space-x-3">
                      <StatusBadge status={b.status} />
                      <button
                        onClick={() => requestCleaning(b.id, b.roomId, b.roomName, b.hotelId)}
                        className="px-3 py-1.5 bg-navy text-gold font-bold text-xs rounded-xl"
                      >
                        Request Cleaning
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}


        {/* TAB 6: REVIEWS MANAGEMENT */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-navy">Guest Reviews & Responses</h2>

            <div className="space-y-4">
              {ownerReviews.map((rev) => (
                <div key={rev.id} className="bg-white rounded-3xl border border-gold/20 p-6 shadow-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="font-serif font-bold text-navy text-sm">{rev.customerName}</h4>
                    <div className="flex text-gold">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-gold" />
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-slate-700 italic">"{rev.comment}"</p>

                  {rev.ownerReply ? (
                    <div className="p-3 bg-navy/5 border-l-2 border-gold rounded-r-xl text-xs space-y-1">
                      <span className="font-bold text-navy text-[11px] block">Your Published Response:</span>
                      <p className="text-slate-600">{rev.ownerReply}</p>
                    </div>
                  ) : (
                    <div>
                      {replyingReviewId === rev.id ? (
                        <div className="space-y-2 pt-2">
                          <textarea
                            rows={2}
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Write your response to the guest..."
                            className="w-full p-2 text-xs border border-slate-300 rounded-xl"
                          />
                          <button
                            onClick={() => handleReplySubmit(rev.id)}
                            className="px-4 py-1.5 bg-gold text-navy font-bold text-xs rounded-lg"
                          >
                            Publish Response
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setReplyingReviewId(rev.id)}
                          className="px-3 py-1 bg-navy text-gold font-bold text-xs rounded-lg"
                        >
                          Respond to Review
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

    </div>
  );
};
