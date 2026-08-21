import React, { useState, useEffect } from 'react';
import { Calendar, Phone } from 'lucide-react';
import { nurseryConfig } from '../data/nurseryConfig';

interface MobileStickyCTAProps {
  onOpenTour: () => void;
}

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({ onOpenTour }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-40 animate-in slide-in-from-bottom duration-300">
      <div className="bg-white/95 backdrop-blur-md p-2.5 rounded-full shadow-2xl border border-[#E2ECEB] flex items-center gap-2">
        <a
          href={`tel:${nurseryConfig.contactPhone.replace(/\s+/g, '')}`}
          className="w-11 h-11 rounded-full bg-[#DDF4F2] text-[#087681] flex items-center justify-center shrink-0"
          aria-label="Call Nursery"
        >
          <Phone className="w-5 h-5" />
        </a>

        <button
          onClick={onOpenTour}
          className="flex-1 py-3 px-4 rounded-full bg-[#F27D88] text-white font-bold text-xs shadow-coral-glow flex items-center justify-center gap-2 cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>Book a Nursery Tour</span>
        </button>
      </div>
    </div>
  );
};
