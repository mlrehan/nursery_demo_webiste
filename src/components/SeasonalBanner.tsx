import React from 'react';
import { Calendar, Sparkles, Star, ArrowRight, Heart } from 'lucide-react';
import { nurseryImages } from '../data/nurseryConfig';

interface SeasonalBannerProps {
  onOpenTour: () => void;
  onOpenEnquiry: () => void;
}

export const SeasonalBanner: React.FC<SeasonalBannerProps> = ({ onOpenTour, onOpenEnquiry }) => {
  return (
    <section className="py-12 sm:py-16 bg-[#FFFDF8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Full-width colourful campaign container */}
        <div className="relative rounded-[40px] overflow-hidden bg-gradient-to-r from-[#FFF4CF] via-[#FBE4E7] to-[#DDF4F2] border-2 border-white shadow-xl p-8 sm:p-12 lg:p-14">
          
          {/* Decorative shapes */}
          <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full bg-[#159EAA]/15 blur-2xl pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-64 h-64 rounded-full bg-[#F27D88]/20 blur-2xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            
            {/* Left Content Area */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 text-[#087681] text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-[#F5CB59]" />
                <span>Ready for their next little adventure?</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638] leading-tight">
                Come and discover Falgoon Little Star Nursery
              </h2>

              <p className="text-[#657477] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
                Experience our calm baby sanctuaries, vibrant toddler areas, and inspiring pre-school rooms. Meet our practitioners and see why London families trust us with their children's earliest years.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={onOpenTour}
                  className="px-8 py-4 rounded-full bg-[#F27D88] hover:bg-[#e46a76] text-white font-bold text-base shadow-coral-glow hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-2.5"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book Your Nursery Tour</span>
                </button>

                <button
                  onClick={onOpenEnquiry}
                  className="px-7 py-4 rounded-full bg-white text-[#087681] font-bold text-base border border-[#159EAA]/30 hover:bg-[#DDF4F2] transition-colors cursor-pointer"
                >
                  <span>Enquire Online</span>
                </button>
              </div>

            </div>

            {/* Right Photo Column with Large "VISIT US" Badge */}
            <div className="lg:col-span-5 relative flex justify-center items-center">
              
              <div className="relative rounded-[32px] overflow-hidden shadow-xl border-4 border-white bg-white w-full max-w-sm">
                <img
                  src={nurseryImages.preschool}
                  alt="Happy young children engaged in playful creative nursery activity"
                  className="w-full h-64 sm:h-72 object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Large circular decorative badge: VISIT US */}
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#159EAA] text-white shadow-teal-glow flex flex-col items-center justify-center rotate-[-12deg] border-4 border-white animate-bounce-slow">
                <Star className="w-5 h-5 text-[#F5CB59] fill-[#F5CB59]" />
                <span className="font-display font-bold text-xs sm:text-sm tracking-wider uppercase">VISIT US</span>
                <span className="text-[9px] font-semibold text-teal-100">London</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
