import React, { useState } from 'react';
import { Hotel, Room } from '../types';
import { useApp } from '../context/AppContext';
import { X, Calendar, Users, ShieldCheck, CheckCircle } from 'lucide-react';

interface BookingModalProps {
  hotel: Hotel;
  room: Room;
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  hotel,
  room,
  isOpen,
  onClose,
}) => {
  const { createBooking, currentUser } = useApp();
  const [checkIn, setCheckIn] = useState('2026-08-20');
  const [checkOut, setCheckOut] = useState('2026-08-23');
  const [guestsCount, setGuestsCount] = useState(2);
  const [guestName, setGuestName] = useState(currentUser?.fullName || 'Harrison Blake');
  const [guestEmail, setGuestEmail] = useState(currentUser?.email || 'harrison.blake@luxurytravel.com');
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  // Calculate nights
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const nights = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  const subtotal = room.pricePerNight * nights;
  const taxAndFees = Math.round(subtotal * 0.12);
  const totalAmount = subtotal + taxAndFees;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBooking({
      customerId: currentUser?.id || 'cust-10',
      customerName: guestName,
      customerEmail: guestEmail,
      hotelId: hotel.id,
      hotelName: hotel.name,
      roomId: room.id,
      roomName: room.name,
      checkIn,
      checkOut,
      guestsCount,
      totalAmount,
      status: 'CONFIRMED',
    });
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-xl w-full border border-gold/30 shadow-2xl overflow-hidden animate-fadeIn">
        
        {/* HEADER */}
        <div className="bg-gradient-to-r from-navy to-navy-soft p-6 text-white flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-widest text-gold">Stayora Reservation</span>
            <h3 className="font-serif text-xl font-bold text-white">{room.name}</h3>
            <p className="text-xs text-slate-300">{hotel.name} • {hotel.city}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-gold hover:text-navy text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSuccess ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-navy">Reservation Confirmed!</h3>
            <p className="text-xs text-slate-600">
              Your booking confirmation has been issued. A copy of your stay details has been sent to <span className="font-bold text-navy">{guestEmail}</span>.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {/* DATES SELECTION */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-navy uppercase mb-1">Check-In Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-4 h-4 text-gold" />
                  <input
                    type="date"
                    required
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 bg-ivory border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-navy uppercase mb-1">Check-Out Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 w-4 h-4 text-gold" />
                  <input
                    type="date"
                    required
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full pl-10 pr-3 py-2 bg-ivory border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-gold"
                  />
                </div>
              </div>
            </div>

            {/* GUEST INFO */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-navy uppercase mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-navy uppercase mb-1">Guests</label>
                <div className="relative">
                  <Users className="absolute left-3 top-3 w-4 h-4 text-gold" />
                  <select
                    value={guestsCount}
                    onChange={(e) => setGuestsCount(Number(e.target.value))}
                    className="w-full pl-10 pr-3 py-2 bg-ivory border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:border-gold"
                  >
                    {[1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* SUMMARY BREAKDOWN */}
            <div className="bg-ivory rounded-2xl p-4 border border-gold/20 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>${room.pricePerNight} x {nights} night{nights > 1 ? 's' : ''}</span>
                <span className="font-semibold text-navy">${subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Hospitality taxes & service fee</span>
                <span className="font-semibold text-navy">${taxAndFees}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-bold text-navy">
                <span className="font-serif">Total Due</span>
                <span className="font-serif text-lg text-gold font-extrabold">${totalAmount}</span>
              </div>
            </div>

            {/* ACTION */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-navy via-navy-light to-navy text-white font-bold text-sm shadow-xl hover:shadow-gold-glow hover:text-gold transition-all flex items-center justify-center space-x-2"
            >
              <ShieldCheck className="w-5 h-5 text-gold" />
              <span>Confirm Stay & Pay ${totalAmount}</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
