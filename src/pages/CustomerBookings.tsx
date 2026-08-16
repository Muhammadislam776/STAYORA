import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { StatusBadge } from '../components/StatusBadge';
import { Calendar, MapPin, Star, MessageSquare, ShieldCheck } from 'lucide-react';

export const CustomerBookings: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => {
  const { bookings, addReview, currentUser } = useApp();
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [activeReviewBookingId, setActiveReviewBookingId] = useState<string | null>(null);

  const customerBookings = bookings.filter((b) => b.customerId === currentUser?.id || b.customerId === 'cust-10');

  const handleReviewSubmit = (booking: any) => {
    if (!reviewComment.trim()) return;
    addReview({
      bookingId: booking.id,
      customerId: currentUser?.id || 'cust-10',
      customerName: currentUser?.fullName || 'Lord Harrison Blake',
      hotelId: booking.hotelId,
      rating: reviewRating,
      comment: reviewComment,
    });
    setActiveReviewBookingId(null);
    setReviewComment('');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12 space-y-8">
      
      <div className="border-b border-gold/20 pb-6">
        <span className="text-xs uppercase font-mono text-gold font-bold">Guest Reservations</span>
        <h1 className="font-serif text-3xl font-bold text-navy mt-1">My Luxury Bookings</h1>
        <p className="text-xs text-slate-500">Manage your active reservations and leave reviews for completed stays.</p>
      </div>

      <div className="space-y-6">
        {customerBookings.map((b) => (
          <div key={b.id} className="bg-white rounded-3xl border border-gold/20 p-6 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
              <div>
                <span className="font-mono text-xs text-gold font-bold">Booking #{b.id}</span>
                <h3 className="font-serif text-xl font-bold text-navy">{b.hotelName}</h3>
                <p className="text-xs text-slate-500">{b.roomName}</p>
              </div>

              <StatusBadge status={b.status} size="lg" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-ivory p-4 rounded-2xl border border-gold/10 text-xs">
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Check-In</span>
                <span className="font-bold text-navy">{b.checkIn}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Check-Out</span>
                <span className="font-bold text-navy">{b.checkOut}</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Guests</span>
                <span className="font-bold text-navy">{b.guestsCount} Guest(s)</span>
              </div>
              <div>
                <span className="text-slate-400 font-bold uppercase text-[10px] block">Total Amount</span>
                <span className="font-serif font-extrabold text-gold text-sm">${b.totalAmount}</span>
              </div>
            </div>

            {/* REVIEW TRIGGER */}
            <div>
              {activeReviewBookingId === b.id ? (
                <div className="p-4 bg-ivory rounded-2xl border border-gold/30 space-y-3">
                  <h4 className="font-serif font-bold text-navy text-sm">Write Review for {b.hotelName}</h4>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-600 font-bold">Rating:</span>
                    <div className="flex text-gold cursor-pointer">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          onClick={() => setReviewRating(star)}
                          className={`w-5 h-5 ${star <= reviewRating ? 'fill-gold' : 'text-slate-300'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <textarea
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your stay experience..."
                    className="w-full p-3 text-xs bg-white border border-slate-300 rounded-xl focus:outline-none focus:border-gold"
                  />

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleReviewSubmit(b)}
                      className="px-4 py-2 bg-gold text-navy font-bold text-xs rounded-xl shadow-md"
                    >
                      Publish Review
                    </button>
                    <button
                      onClick={() => setActiveReviewBookingId(null)}
                      className="px-4 py-2 text-slate-500 text-xs"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setActiveReviewBookingId(b.id)}
                  className="px-4 py-2 rounded-xl bg-navy text-gold font-bold text-xs hover:bg-navy-dark shadow-sm flex items-center space-x-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Leave Guest Review</span>
                </button>
              )}
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
