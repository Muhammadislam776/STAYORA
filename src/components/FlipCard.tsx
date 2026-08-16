import React from 'react';
import { TrendingUp, Sparkles } from 'lucide-react';

interface FlipCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  backTitle: string;
  backDetail: string;
  trend: string;
  colorScheme?: 'gold' | 'navy' | 'emerald' | 'royal';
}

export const FlipCard: React.FC<FlipCardProps> = ({
  title,
  value,
  icon,
  backTitle,
  backDetail,
  trend,
  colorScheme = 'gold',
}) => {
  return (
    <div className="w-full h-44 perspective-1000 group cursor-pointer">
      <div className="flip-card-inner rounded-2xl shadow-xl transition-all duration-700">
        
        {/* FRONT SIDE */}
        <div className="flip-card-front bg-gradient-to-br from-navy to-navy-dark border border-gold/30 p-6 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-300 uppercase tracking-widest font-semibold">{title}</span>
            <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/40 flex items-center justify-center text-gold">
              {icon}
            </div>
          </div>

          <div>
            <span className="font-serif text-3xl font-bold text-white tracking-wide">{value}</span>
            <div className="flex items-center space-x-1 text-[10px] text-gold mt-1">
              <Sparkles className="w-3 h-3 fill-gold" />
              <span>Hover for detailed metrics</span>
            </div>
          </div>
        </div>

        {/* BACK SIDE */}
        <div className="flip-card-back bg-gradient-to-br from-gold to-gold-warm border border-gold/40 p-6 flex flex-col justify-between text-navy">
          <div className="flex items-center justify-between">
            <span className="text-xs text-navy font-bold uppercase tracking-wider">{backTitle}</span>
            <TrendingUp className="w-5 h-5 text-navy" />
          </div>

          <div>
            <div className="font-serif text-xl font-extrabold text-navy">{trend}</div>
            <p className="text-xs font-semibold text-navy/80 mt-1">{backDetail}</p>
          </div>
        </div>

      </div>
    </div>
  );
};
