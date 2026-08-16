import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HotelCard } from '../components/HotelCard';
import { Search, Filter, SlidersHorizontal, MapPin, Building, Star, DollarSign } from 'lucide-react';

interface HotelsSearchProps {
  navigate: (path: string) => void;
  onSelectHotel: (hotelId: string) => void;
}

export const HotelsSearch: React.FC<HotelsSearchProps> = ({ navigate, onSelectHotel }) => {
  const { hotels } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<'rating' | 'price-low' | 'price-high'>('rating');

  // Filter only APPROVED and ACTIVE hotels for customers
  const approvedHotels = hotels.filter((h) => h.status === 'APPROVED' || h.status === 'ACTIVE');

  // Unique cities & categories
  const cities = Array.from(new Set(approvedHotels.map((h) => h.city)));
  const categories = Array.from(new Set(approvedHotels.map((h) => h.category)));

  // Filter & Sort Logic
  const filteredHotels = approvedHotels
    .filter((h) => {
      const matchesSearch =
        h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.country.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCity = selectedCity === 'ALL' || h.city === selectedCity;
      const matchesCategory = selectedCategory === 'ALL' || h.category === selectedCategory;
      const matchesRating = h.rating >= minRating;

      return matchesSearch && matchesCity && matchesCategory && matchesRating;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'price-low') return 650 - 800; // Simulated base pricing comparison
      return 800 - 650;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* PAGE HEADER */}
      <div className="border-b border-gold/20 pb-6">
        <span className="text-xs uppercase font-mono text-gold font-bold tracking-widest">Global Collection</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-navy mt-1">Explore Luxury Hotels & Resorts</h1>
        <p className="text-xs text-slate-500 mt-1">Showing verified stay destinations approved by Stayora Admin Audit.</p>
      </div>

      {/* FILTER & SEARCH BAR */}
      <div className="bg-white p-6 rounded-3xl border border-gold/20 shadow-xl space-y-4">
        
        {/* TOP ROW SEARCH */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-gold" />
            <input
              type="text"
              placeholder="Search by hotel name, city, or country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-ivory border border-slate-200 rounded-xl text-xs font-semibold text-navy focus:outline-none focus:border-gold"
            />
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold text-navy flex items-center space-x-1">
              <SlidersHorizontal className="w-4 h-4 text-gold" />
              <span>Sort By:</span>
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-3 bg-ivory border border-slate-200 rounded-xl text-xs font-semibold text-navy focus:outline-none focus:border-gold"
            >
              <option value="rating">Highest Rating</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* BOTTOM ROW MULTI-FILTERS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-100 text-xs">
          
          {/* CITY FILTER */}
          <div>
            <label className="block font-bold text-navy uppercase text-[10px] mb-1">Filter by City</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full px-3 py-2 bg-ivory border border-slate-200 rounded-xl font-semibold text-navy focus:outline-none focus:border-gold"
            >
              <option value="ALL">All Cities ({cities.length})</option>
              {cities.map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* CATEGORY FILTER */}
          <div>
            <label className="block font-bold text-navy uppercase text-[10px] mb-1">Filter by Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 bg-ivory border border-slate-200 rounded-xl font-semibold text-navy focus:outline-none focus:border-gold"
            >
              <option value="ALL">All Categories ({categories.length})</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* RATING FILTER */}
          <div>
            <label className="block font-bold text-navy uppercase text-[10px] mb-1">Min Rating</label>
            <select
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full px-3 py-2 bg-ivory border border-slate-200 rounded-xl font-semibold text-navy focus:outline-none focus:border-gold"
            >
              <option value={0}>All Ratings</option>
              <option value={4.5}>4.5★ & Above</option>
              <option value={4.8}>4.8★ Luxury Elite</option>
            </select>
          </div>

        </div>

      </div>

      {/* RESULTS GRID */}
      <div>
        {filteredHotels.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 space-y-3">
            <Building className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="font-serif text-xl font-bold text-navy">No Hotels Match Your Search</h3>
            <p className="text-xs text-slate-500">Try adjusting your filters or clearing search keywords.</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCity('ALL');
                setSelectedCategory('ALL');
                setMinRating(0);
              }}
              className="px-4 py-2 bg-gold text-navy font-bold text-xs rounded-xl shadow-md"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredHotels.map((hotel) => (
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
        )}
      </div>

    </div>
  );
};
