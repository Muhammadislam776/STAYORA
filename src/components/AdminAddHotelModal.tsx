import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Building2, User, Key, Mail, ShieldCheck } from 'lucide-react';

interface AdminAddHotelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminAddHotelModal: React.FC<AdminAddHotelModalProps> = ({ isOpen, onClose }) => {
  const { adminCreateHotel } = useApp();
  const [hotelName, setHotelName] = useState('');
  const [category, setCategory] = useState('5-Star Luxury Resort');
  const [city, setCity] = useState('Paris');
  const [country, setCountry] = useState('France');
  const [ownerName, setOwnerName] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [ownerPassword, setOwnerPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    adminCreateHotel(
      {
        name: hotelName,
        category,
        city,
        country,
      },
      {
        name: ownerName,
        email: ownerEmail,
      }
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-gold/30 shadow-2xl overflow-hidden animate-fadeIn">
        
        <div className="bg-navy p-6 text-white flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-gold uppercase tracking-widest">Option 1 Workflow</span>
            <h3 className="font-serif text-xl font-bold">Admin Direct Hotel Onboarding</h3>
          </div>
          <button onClick={onClose} className="p-2 text-white hover:text-gold">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block font-bold text-navy uppercase mb-1">Hotel Name</label>
            <input
              type="text"
              required
              placeholder="e.g. Royal Savoy Suites"
              value={hotelName}
              onChange={(e) => setHotelName(e.target.value)}
              className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-navy uppercase mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold"
              >
                <option>5-Star Luxury Resort</option>
                <option>Boutique Hotel</option>
                <option>Alpine Chalet</option>
                <option>Heritage Hotel</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-navy uppercase mb-1">City</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-200 space-y-3">
            <h4 className="font-serif font-bold text-navy text-sm">Assign Hotel Owner Credentials</h4>

            <div>
              <label className="block font-bold text-navy uppercase mb-1">Owner Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Jean-Luc Picard"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block font-bold text-navy uppercase mb-1">Owner Login Email</label>
              <input
                type="email"
                required
                placeholder="owner@hotel.com"
                value={ownerEmail}
                onChange={(e) => setOwnerEmail(e.target.value)}
                className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block font-bold text-navy uppercase mb-1">Temporary Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={ownerPassword}
                onChange={(e) => setOwnerPassword(e.target.value)}
                className="w-full px-3 py-2 bg-ivory border border-slate-300 rounded-xl focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-navy text-gold font-bold text-xs hover:bg-navy-dark hover:shadow-gold-glow transition-all flex items-center justify-center space-x-2 mt-4"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Create Hotel & Provision Owner Credentials</span>
          </button>
        </form>

      </div>
    </div>
  );
};
