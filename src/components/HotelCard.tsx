import React, { useState } from 'react';
import { Hotel } from '../types';
import { StatusBadge } from './StatusBadge';
import { MapPin, Star, Heart, ArrowRight, Building } from 'lucide-react';

interface HotelCardProps {
  hotel: Hotel;
  onClick: () => void;
}

export const HotelCard: React.FC<HotelCardProps> = ({ hotel, onClick }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div
      onClick={onClick}
      className="group relative bg-white rounded-2xl overflow-hidden border border-gold/15 shadow-luxury hover:shadow-gold-card transition-all duration-500 transform hover:-translate-y-2 cursor-pointer flex flex-col h-full"
    >
      {/* COVER IMAGE CONTAINER */}
      <div className="relative h-64 overflow-hidden bg-navy">
        <img
          src={hotel.coverImageUrl || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80'}
          alt={hotel.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/20 to-transparent" />

        {/* TOP BADGES */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className="px-3 py-1 bg-navy/80 backdrop-blur-md border border-gold/40 text-gold text-xs font-semibold rounded-full shadow-md">
            {hotel.category}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className="w-9 h-9 rounded-full bg-navy/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:text-gold hover:border-gold transition-colors"
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
          </button>
        </div>

        {/* HOTEL LOGO & RATING OVERLAY */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-10">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-xl bg-white p-1 shadow-lg border border-gold/30 flex-shrink-0">
              <img
                src={hotel.logoUrl || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=300&q=80'}
                alt={hotel.name}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold transition-colors line-clamp-1">
                {hotel.name}
              </h3>
              <div className="flex items-center space-x-1 text-slate-300 text-xs mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                <span>{hotel.city}, {hotel.country}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-1 bg-gold text-navy px-2.5 py-1 rounded-lg font-bold text-xs shadow-md">
            <Star className="w-3.5 h-3.5 fill-navy" />
            <span>{hotel.rating > 0 ? hotel.rating.toFixed(1) : 'NEW'}</span>
          </div>
        </div>
      </div>

      {/* CARD BODY */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
          {hotel.description}
        </p>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Starting from</span>
            <div className="flex items-baseline space-x-1">
              <span className="font-serif text-xl font-bold text-navy">$650</span>
              <span className="text-xs text-slate-500">/ night</span>
            </div>
          </div>

          <div className="flex items-center space-x-1 text-xs font-bold text-royal group-hover:text-gold transition-colors">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </div>
    </div>
  );
};
