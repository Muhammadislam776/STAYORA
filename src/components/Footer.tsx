import React from 'react';
import { Sparkles, Shield, Award, HeartHandshake } from 'lucide-react';

export const Footer: React.FC<{ navigate: (path: string) => void }> = ({ navigate }) => {
  return (
    <footer className="bg-navy border-t border-gold/20 text-white pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP VALUE PROPOSITIONS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-white/10">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold flex-shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-gold text-lg">Curated Luxury</h4>
              <p className="text-xs text-slate-400 mt-1">Every hotel is strictly audited and verified for unmatched hospitality excellence.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold flex-shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-gold text-lg">Owner Partner Verification</h4>
              <p className="text-xs text-slate-400 mt-1">Seamless multi-step identity verification ensuring 100% trust & security.</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold flex-shrink-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif font-bold text-gold text-lg">Seamless Guest Experience</h4>
              <p className="text-xs text-slate-400 mt-1">Instant reservations, custom amenity requests, and dedicated 24/7 concierge support.</p>
            </div>
          </div>
        </div>

        {/* MAIN FOOTER CONTENT */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 py-12">
          
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-gold flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-navy fill-navy" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-wider text-white">STAYORA</span>
            </div>
            <p className="text-xs text-slate-400 italic">
              "Where Exceptional Stays Begin."
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              The premium global standard for luxury hotel onboarding, guest booking, and hospitality management.
            </p>
          </div>

          <div>
            <h5 className="font-serif font-semibold text-gold text-sm tracking-wider uppercase mb-4">Discover</h5>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li><button onClick={() => navigate('/hotels')} className="hover:text-gold transition-colors">Explore Hotels</button></li>
              <li><button onClick={() => navigate('/hotels')} className="hover:text-gold transition-colors">Top Destinations</button></li>
              <li><button onClick={() => navigate('/hotels')} className="hover:text-gold transition-colors">Boutique Resorts</button></li>
              <li><button onClick={() => navigate('/hotels')} className="hover:text-gold transition-colors">Special Offers</button></li>
            </ul>
          </div>

          <div>
            <h5 className="font-serif font-semibold text-gold text-sm tracking-wider uppercase mb-4">Hotel Partners</h5>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li><button onClick={() => navigate('/register-owner')} className="hover:text-gold transition-colors">Register Your Hotel</button></li>
              <li><button onClick={() => navigate('/owner/dashboard')} className="hover:text-gold transition-colors">Owner Console</button></li>
              <li><button onClick={() => navigate('/register-owner')} className="hover:text-gold transition-colors">Approval Guidelines</button></li>
              <li><button onClick={() => navigate('/admin/dashboard')} className="hover:text-gold transition-colors">Admin Portal</button></li>
            </ul>
          </div>

          <div>
            <h5 className="font-serif font-semibold text-gold text-sm tracking-wider uppercase mb-4">Subscribe to Luxury</h5>
            <p className="text-xs text-slate-400 mb-3">Get private invitations to newly onboarded luxury suites & secret retreats.</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-3 py-2 bg-navy-dark border border-white/20 rounded-l-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-gold flex-1"
              />
              <button className="px-4 py-2 bg-gold text-navy font-bold text-xs rounded-r-lg hover:bg-gold-warm transition-colors">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Stayora Inc. All rights reserved.</p>
          <div className="flex space-x-6">
            <span className="hover:text-gold cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gold cursor-pointer">Terms of Service</span>
            <span className="hover:text-gold cursor-pointer">Supabase Security & RLS</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
