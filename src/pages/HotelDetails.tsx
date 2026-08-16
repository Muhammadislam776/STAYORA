import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { RoomCard } from '../components/RoomCard';
import { BookingModal } from '../components/BookingModal';
import { ImageGalleryModal } from '../components/ImageGallery';
import {
  MapPin,
  Star,
  ShieldCheck,
  Building,
  CheckCircle,
  Clock,
  ChevronRight,
  Maximize2,
  Award,
  Sparkles,
  MessageSquare
} from 'lucide-react';
import { Room } from '../types';

interface HotelDetailsProps {
  hotelId: string;
  navigate: (path: string) => void;
}

export const HotelDetails: React.FC<HotelDetailsProps> = ({ hotelId, navigate }) => {
  const { hotels, rooms, reviews } = useApp();
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [galleryInitialIndex, setGalleryInitialIndex] = useState(0);

  const hotel = hotels.find((h) => h.id === hotelId) || hotels[0];
  const hotelRooms = rooms.filter((r) => r.hotelId === hotel.id);
  const hotelReviews = reviews.filter((r) => r.hotelId === hotel.id);

  // Combine cover and gallery images for the full modal gallery
  const allImages = [
    hotel.coverImageUrl || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80',
    ...(hotel.galleryImages || [])
  ];

  return (
    <div className="space-y-12 pb-20">
      
      {/* 1. HERO GALLERY SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* BREADCRUMB */}
        <div className="flex items-center space-x-2 text-xs text-slate-500 mb-4">
          <span className="hover:text-gold cursor-pointer" onClick={() => navigate('/')}>Home</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="hover:text-gold cursor-pointer" onClick={() => navigate('/hotels')}>Hotels</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-navy font-bold">{hotel.name}</span>
        </div>

        {/* HERO IMAGE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-3xl overflow-hidden border border-gold/20 shadow-2xl bg-navy">
          
          {/* MAIN COVER IMAGE */}
          <div
            onClick={() => {
              setGalleryInitialIndex(0);
              setIsGalleryOpen(true);
            }}
            className="md:col-span-2 relative h-96 md:h-[480px] cursor-pointer group overflow-hidden"
          >
            <img
              src={allImages[0]}
              alt={hotel.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 z-10 flex items-center space-x-2 text-white">
              <span className="px-3 py-1 rounded-full bg-gold text-navy text-xs font-bold uppercase tracking-widest">
                {hotel.category}
              </span>
              <span className="text-xs text-slate-200">● Verified Luxury Partner</span>
            </div>
          </div>

          {/* SIDE GALLERY THUMBNAILS */}
          <div className="grid grid-rows-2 gap-4 h-full">
            {allImages.slice(1, 3).map((img, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setGalleryInitialIndex(idx + 1);
                  setIsGalleryOpen(true);
                }}
                className="relative h-44 md:h-full cursor-pointer group overflow-hidden"
              >
                <img
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors" />
                {idx === 1 && allImages.length > 3 && (
                  <div className="absolute inset-0 bg-navy/70 flex items-center justify-center text-gold font-bold text-sm space-x-1">
                    <Maximize2 className="w-4 h-4" />
                    <span>View All {allImages.length} Photos</span>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>

      </section>


      {/* 2. HOTEL HEADER INFO & SPECS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* MAIN DETAILS */}
          <div className="lg:col-span-2 space-y-8">
            
            <div>
              <div className="flex items-center space-x-3">
                <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-navy">{hotel.name}</h1>
                <div className="flex items-center space-x-1 bg-gold text-navy px-3 py-1 rounded-xl font-bold text-sm shadow-md">
                  <Star className="w-4 h-4 fill-navy" />
                  <span>{hotel.rating > 0 ? hotel.rating.toFixed(1) : '5.0'}</span>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-xs font-semibold text-slate-600 mt-2">
                <span className="flex items-center space-x-1">
                  <MapPin className="w-4 h-4 text-gold" />
                  <span>{hotel.address}, {hotel.city}, {hotel.country}</span>
                </span>
                <span>•</span>
                <span className="text-emerald-600 flex items-center space-x-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Stayora Verified Partner</span>
                </span>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="bg-white p-6 rounded-3xl border border-gold/15 shadow-sm space-y-3">
              <h3 className="font-serif text-xl font-bold text-navy">About {hotel.name}</h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {hotel.description}
              </p>
            </div>

            {/* AMENITIES & FEATURES */}
            <div className="bg-white p-6 rounded-3xl border border-gold/15 shadow-sm space-y-4">
              <h3 className="font-serif text-xl font-bold text-navy">Resort Amenities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {[
                  'Michelin Dining', 'Infinity Ocean Pool', '24/7 Butler Concierge',
                  'Private Helipad', 'Thermal Wellness Spa', 'High-Speed Wi-Fi',
                  'Chauffeur Airport Pickup', 'Champagne Lounge', 'Private Beach'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-2 p-2 bg-ivory rounded-xl border border-gold/10">
                    <CheckCircle className="w-4 h-4 text-gold flex-shrink-0" />
                    <span className="font-semibold text-navy">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ROOM INVENTORY & SELECTION */}
            <div className="space-y-6 pt-4">
              <h2 className="font-serif text-2xl font-bold text-navy">Available Rooms & Suites</h2>
              
              <div className="space-y-6">
                {hotelRooms.length === 0 ? (
                  <p className="text-xs text-slate-500 italic py-4">No specific room category added yet. Contact concierge.</p>
                ) : (
                  hotelRooms.map((room) => (
                    <RoomCard
                      key={room.id}
                      room={room}
                      onBook={() => {
                        setSelectedRoom(room);
                        setIsBookingOpen(true);
                      }}
                    />
                  ))
                )}
              </div>
            </div>

            {/* CUSTOMER REVIEWS */}
            <div className="bg-white p-8 rounded-3xl border border-gold/15 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="font-serif text-2xl font-bold text-navy flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5 text-gold" />
                  <span>Guest Reviews ({hotelReviews.length})</span>
                </h3>

                <div className="flex items-center space-x-1 text-gold font-bold text-sm">
                  <Star className="w-4 h-4 fill-gold" />
                  <span>4.9 / 5.0 Overall</span>
                </div>
              </div>

              <div className="space-y-6">
                {hotelReviews.map((rev) => (
                  <div key={rev.id} className="p-4 bg-ivory rounded-2xl border border-gold/10 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={rev.customerAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80'}
                          alt={rev.customerName}
                          className="w-10 h-10 rounded-full object-cover border border-gold/30"
                        />
                        <div>
                          <h4 className="font-bold text-xs text-navy">{rev.customerName}</h4>
                          <span className="text-[10px] text-slate-400">{new Date(rev.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex text-gold">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-gold" />
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-slate-700 italic">"{rev.comment}"</p>

                    {rev.ownerReply && (
                      <div className="ml-4 p-3 bg-navy/5 border-l-2 border-gold rounded-r-xl text-xs space-y-1">
                        <span className="font-bold text-navy text-[11px] block">Response from Hotel Owner:</span>
                        <p className="text-slate-600 italic">{rev.ownerReply}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT SIDEBAR - QUICK RESERVATION CARD */}
          <div className="space-y-6">
            <div className="sticky top-28 bg-navy text-white p-8 rounded-3xl border border-gold/30 shadow-2xl space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-[10px] uppercase font-mono text-gold tracking-widest block">Stayora Direct Rate</span>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="font-serif text-3xl font-extrabold text-white">$650</span>
                  <span className="text-xs text-slate-300">/ night</span>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between py-2 border-b border-white/10 text-slate-300">
                  <span className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gold" />
                    <span>Check-in Time</span>
                  </span>
                  <span className="font-bold text-white">15:00 PM</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-white/10 text-slate-300">
                  <span className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gold" />
                    <span>Check-out Time</span>
                  </span>
                  <span className="font-bold text-white">11:00 AM</span>
                </div>

                <div className="flex items-center justify-between py-2 text-slate-300">
                  <span className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-gold" />
                    <span>Cancellation Policy</span>
                  </span>
                  <span className="font-bold text-emerald-400">Free before 48h</span>
                </div>
              </div>

              <button
                onClick={() => {
                  if (hotelRooms.length > 0) {
                    setSelectedRoom(hotelRooms[0]);
                    setIsBookingOpen(true);
                  }
                }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-gold to-gold-warm text-navy font-bold text-xs uppercase tracking-wider shadow-gold-glow hover:scale-105 transition-all text-center"
              >
                Reserve Stay Now
              </button>

              <div className="text-center">
                <span className="text-[10px] text-slate-400">Protected by Stayora Supabase Security & RLS</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FULLSCREEN GALLERY MODAL */}
      <ImageGalleryModal
        images={allImages}
        initialIndex={galleryInitialIndex}
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
      />

      {/* BOOKING MODAL */}
      {selectedRoom && (
        <BookingModal
          hotel={hotel}
          room={selectedRoom}
          isOpen={isBookingOpen}
          onClose={() => setIsBookingOpen(false)}
        />
      )}

    </div>
  );
};
