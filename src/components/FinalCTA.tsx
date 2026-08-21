import React from 'react';
import { Calendar, MessageSquare, Sparkles, Star } from 'lucide-react';
import { StarIcon } from './DecorativeShapes';

interface FinalCTAProps {
  onOpenTour: () => void;
  onOpenEnquiry: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenTour, onOpenEnquiry }) => {
  return (
    <section className="py-12 sm:py-16 bg-[#FFFDF8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Large Rounded Primary Teal Panel */}
        <div className="relative rounded-[40px] bg-gradient-to-br from-[#159EAA] to-[#087681] text-white p-8 sm:p-14 lg:p-16 shadow-2xl overflow-hidden text-center">
          
          {/* Subtle star decorative accents */}
          <div className="absolute top-8 left-8 text-[#F5CB59] opacity-50 animate-pulse">
            <StarIcon className="w-8 h-8" />
          </div>
          <div className="absolute bottom-8 right-8 text-[#F27D88] opacity-60">
            <StarIcon className="w-10 h-10" />
          </div>
          <div className="absolute top-1/2 right-12 text-[#FFF4CF] opacity-30">
            <StarIcon className="w-6 h-6" />
          </div>

          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 text-[#FFF4CF] text-xs font-bold backdrop-blur-xs border border-white/20">
              <Sparkles className="w-3.5 h-3.5 text-[#F5CB59]" />
              <span>Begin Your Child's Journey</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Looking for a nursery place? We'd love to meet your family.
            </h2>

            <p className="text-teal-100 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Spaces are currently open for 2026/27 registrations across our Baby, Toddler, and Pre-School rooms. Book a personalised tour or submit an enquiry today.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={onOpenTour}
                className="px-8 py-4 rounded-full bg-[#F27D88] hover:bg-[#e46a76] text-white font-bold text-base shadow-coral-glow hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-2.5"
              >
                <Calendar className="w-5 h-5" />
                <span>Book a Nursery Tour</span>
              </button>

              <button
                onClick={onOpenEnquiry}
                className="px-8 py-4 rounded-full bg-white hover:bg-[#DDF4F2] text-[#087681] font-bold text-base shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-2"
              >
                <MessageSquare className="w-5 h-5 text-[#159EAA]" />
                <span>Send an Enquiry</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
