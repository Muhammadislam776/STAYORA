import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HotelCard } from '../components/HotelCard';
import {
  Search,
  Calendar,
  Users,
  MapPin,
  Sparkles,
  ShieldCheck,
  Star,
  Compass,
  ArrowRight
} from 'lucide-react';

interface PublicHomeProps {
  navigate: (path: string) => void;
  onSelectHotel: (hotelId: string) => void;
}

export const PublicHome: React.FC<PublicHomeProps> = ({ navigate, onSelectHotel }) => {
  const { hotels } = useApp();
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  // Filter only approved & active hotels for public view
  const publicHotels = hotels.filter((h) => h.status === 'APPROVED' || h.status === 'ACTIVE');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/hotels');
  };

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. LUXURY HERO SECTION WITH FLOATING SEARCH */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-navy">
        {/* HERO BACKDROP IMAGE */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80"
            alt="Luxury Resort"
            className="w-full h-full object-cover animate-hero-zoom opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-navy/30" />
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6 pt-12">
          
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
            <Sparkles className="w-4 h-4 fill-gold" />
            <span>The Premier Global Luxury Hospitality Collection</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-gold-warm to-gold">Perfect Stay.</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Discover extraordinary hotels, beautiful destinations, and unforgettable experiences curated for discerning travelers.
          </p>

          {/* FLOATING SEARCH BOX */}
          <div className="pt-6 max-w-4xl mx-auto">
            <form
              onSubmit={handleSearch}
              className="bg-white/95 backdrop-blur-xl p-4 sm:p-5 rounded-3xl border border-gold/30 shadow-2xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-left text-navy"
            >
              
              {/* DESTINATION */}
              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Destination</label>
                <div className="flex items-center space-x-2 bg-ivory px-3 py-2.5 rounded-xl border border-slate-200">
                  <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
                  <input
                    type="text"
                    placeholder="Nice, Monaco, Zermatt..."
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full text-xs font-semibold text-navy bg-transparent focus:outline-none placeholder-slate-400"
                  />
                </div>
              </div>

              {/* DATES */}
              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Check In / Out</label>
                <div className="flex items-center space-x-2 bg-ivory px-3 py-2.5 rounded-xl border border-slate-200">
                  <Calendar className="w-4 h-4 text-gold flex-shrink-0" />
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full text-xs font-semibold text-navy bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              {/* GUESTS */}
              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Guests</label>
                <div className="flex items-center space-x-2 bg-ivory px-3 py-2.5 rounded-xl border border-slate-200">
                  <Users className="w-4 h-4 text-gold flex-shrink-0" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full text-xs font-semibold text-navy bg-transparent focus:outline-none"
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="4">4+ Guests</option>
                  </select>
                </div>
              </div>

              {/* SEARCH BUTTON */}
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-navy via-navy-light to-navy text-gold font-bold text-xs uppercase tracking-wider hover:shadow-gold-glow hover:text-white transition-all flex items-center justify-center space-x-2 border border-gold/40"
                >
                  <Search className="w-4 h-4" />
                  <span>Search Hotels</span>
                </button>
              </div>

            </form>
          </div>

        </div>
      </section>


      {/* 2. FEATURED HOTELS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs uppercase tracking-widest font-mono text-gold font-bold">Handpicked Sanctuary</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy mt-1">Featured Luxury Stays</h2>
          </div>

          <button
            onClick={() => navigate('/hotels')}
            className="mt-4 md:mt-0 flex items-center space-x-2 text-xs font-bold text-royal hover:text-gold transition-colors"
          >
            <span>View All {publicHotels.length} Verified Hotels</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {publicHotels.slice(0, 3).map((hotel) => (
            <HotelCard
              key={hotel.id}
              hotel={hotel}
              onClick={() => {
                onSelectHotel(hotel.id);
                navigate(`/hotels/${hotel.id}`);
              }}
            />
          ))}
        </div>
      </section>


      {/* 3. DESTINATIONS SHOWCASE */}
      <section className="bg-navy py-16 text-white border-y border-gold/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs uppercase font-mono text-gold tracking-widest">Iconic Locations</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">Discover Global Destinations</h2>
            <p className="text-xs text-slate-300">From the French Riviera to the Swiss Alps, explore legendary retreats.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { title: 'French Riviera', subtitle: 'Nice & Cannes', img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&q=80' },
              { title: 'Monte Carlo', subtitle: 'Monaco Harbor', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&q=80' },
              { title: 'Swiss Alps', subtitle: 'Zermatt Chalets', img: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80' },
              { title: 'Amalfi Coast', subtitle: 'Positano Cliffs', img: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80' }
            ].map((dest, idx) => (
              <div
                key={idx}
                onClick={() => navigate('/hotels')}
                className="group relative h-72 rounded-2xl overflow-hidden border border-gold/30 cursor-pointer shadow-xl"
              >
                <img
                  src={dest.img}
                  alt={dest.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <h4 className="font-serif text-xl font-bold text-white group-hover:text-gold transition-colors">{dest.title}</h4>
                  <p className="text-xs text-slate-300">{dest.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>


      {/* 4. HOTEL OWNER ONBOARDING BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-navy via-navy-light to-navy border border-gold/30 p-8 sm:p-12 text-white overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          
          <div className="space-y-4 max-w-xl">
            <span className="px-3 py-1 bg-gold/15 border border-gold/40 text-gold text-xs font-bold rounded-full uppercase tracking-wider">
              Hotel Partner Onboarding
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
              Are you a luxury hotel owner? Join Stayora.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Submit your property for verification through our 7-step onboarding wizard. Receive dedicated concierge support, inventory automation, and direct high-value guest reservations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <button
              onClick={() => navigate('/register-owner')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-gold to-gold-warm text-navy font-bold text-xs uppercase tracking-wider shadow-gold-glow hover:scale-105 transition-all text-center"
            >
              Start Hotel Registration
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
