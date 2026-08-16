import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';

interface ImageGalleryProps {
  images: string[];
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

export const ImageGalleryModal: React.FC<ImageGalleryProps> = ({
  images,
  initialIndex = 0,
  isOpen,
  onClose,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isZoomed, setIsZoomed] = useState(false);

  if (!isOpen || images.length === 0) return null;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-navy/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-fadeIn">
      
      {/* HEADER CONTROLS */}
      <div className="flex items-center justify-between text-white border-b border-white/10 pb-4">
        <div className="flex items-center space-x-3">
          <span className="font-serif text-lg font-bold text-gold">Stayora Gallery</span>
          <span className="text-xs text-slate-400 font-mono">
            {currentIndex + 1} / {images.length}
          </span>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsZoomed(!isZoomed)}
            className="p-2 rounded-lg bg-navy-soft border border-white/20 text-slate-200 hover:text-gold transition-colors"
          >
            {isZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-gold text-navy hover:bg-gold-warm transition-colors font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* MAIN VIEWPORT */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        
        {/* PREVIOUS BUTTON */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-6 z-20 p-3 rounded-full bg-navy/70 border border-gold/40 text-gold hover:bg-gold hover:text-navy transition-all shadow-2xl"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* IMAGE */}
        <div className={`transition-all duration-300 max-h-[75vh] max-w-5xl overflow-hidden rounded-2xl border border-gold/30 shadow-2xl ${isZoomed ? 'scale-125 cursor-zoom-out' : 'cursor-zoom-in'}`}>
          <img
            src={images[currentIndex]}
            alt={`Gallery view ${currentIndex + 1}`}
            onClick={() => setIsZoomed(!isZoomed)}
            className="w-full h-full object-contain max-h-[75vh]"
          />
        </div>

        {/* NEXT BUTTON */}
        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-6 z-20 p-3 rounded-full bg-navy/70 border border-gold/40 text-gold hover:bg-gold hover:text-navy transition-all shadow-2xl"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

      </div>

      {/* THUMBNAILS NAV BAR */}
      <div className="flex items-center justify-center space-x-3 overflow-x-auto py-2">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => {
              setCurrentIndex(idx);
              setIsZoomed(false);
            }}
            className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
              currentIndex === idx ? 'border-gold scale-105 shadow-gold-glow' : 'border-white/20 opacity-50 hover:opacity-100'
            }`}
          >
            <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>

    </div>
  );
};
