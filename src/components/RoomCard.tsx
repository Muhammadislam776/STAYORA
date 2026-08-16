import React from 'react';
import { Room } from '../types';
import { Users, Wifi, Tv, Coffee, Maximize, Check } from 'lucide-react';

interface RoomCardProps {
  room: Room;
  onBook: () => void;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onBook }) => {
  return (
    <div className="bg-white rounded-2xl border border-gold/20 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col md:flex-row">
      
      {/* ROOM IMAGE */}
      <div className="md:w-2/5 relative h-56 md:h-auto bg-navy overflow-hidden">
        <img
          src={room.images[0] || 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80'}
          alt={room.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 bg-navy/80 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-mono text-gold border border-gold/30">
          Room #{room.roomNumber}
        </div>
      </div>

      {/* ROOM CONTENT */}
      <div className="p-6 md:w-3/5 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-navy">{room.name}</h3>
              <div className="flex items-center space-x-4 text-xs text-slate-500 mt-1">
                <span className="flex items-center space-x-1">
                  <Users className="w-3.5 h-3.5 text-gold" />
                  <span>Up to {room.capacity} Guests</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Maximize className="w-3.5 h-3.5 text-gold" />
                  <span>550 sq.ft</span>
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="font-serif text-2xl font-bold text-navy">${room.pricePerNight}</span>
              <span className="block text-[10px] text-slate-400">per night + taxes</span>
            </div>
          </div>

          {/* AMENITIES */}
          <div className="mt-4 pt-3 border-t border-slate-100">
            <h4 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-2">Room Amenities</h4>
            <div className="flex flex-wrap gap-2">
              {room.amenities.slice(0, 5).map((amenity, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center space-x-1 px-2.5 py-1 bg-ivory text-slate-700 rounded-lg text-xs font-medium border border-gold/15"
                >
                  <Check className="w-3 h-3 text-gold" />
                  <span>{amenity}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BOOK ACTION */}
        <div className="pt-4 flex items-center justify-between">
          <span className={`text-xs font-semibold ${room.isAvailable ? 'text-emerald-600' : 'text-rose-600'}`}>
            {room.isAvailable ? '● Available for instant booking' : '● Currently Reserved'}
          </span>

          <button
            onClick={onBook}
            disabled={!room.isAvailable}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold to-gold-warm text-navy font-bold text-xs hover:shadow-gold-glow transition-all disabled:opacity-50"
          >
            Reserve Room
          </button>
        </div>

      </div>
    </div>
  );
};
