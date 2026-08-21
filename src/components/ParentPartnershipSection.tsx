import React from 'react';
import { HeartHandshake, Smartphone, Heart, Sparkles, MessageCircle, ArrowRight, Quote } from 'lucide-react';
import { nurseryImages } from '../data/nurseryConfig';

interface ParentPartnershipSectionProps {
  onOpenTour: () => void;
  onOpenEnquiry: () => void;
}

export const ParentPartnershipSection: React.FC<ParentPartnershipSectionProps> = ({ onOpenTour, onOpenEnquiry }) => {
  return (
    <section id="parents" className="py-20 lg:py-28 bg-[#FFFDF8] relative overflow-hidden">
      
      {/* Decorative backdrop shapes */}
      <div className="absolute top-0 right-10 w-96 h-96 rounded-full bg-[#FBE4E7]/40 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Partnership Features & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBE4E7] border border-[#F27D88]/30 text-[#C24151] text-xs sm:text-sm font-bold">
              <Heart className="w-3.5 h-3.5 fill-current" />
              <span>Families & Nursery Together</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638] leading-tight">
              Working together with families
            </h2>

            <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
              We know you are your child's first and most important educator. That’s why we build open, communicative, and warm partnerships with parents from day one, sharing daily joy, developmental milestones, and collaborative care.
            </p>

            {/* 3 Partnership Channels */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              
              <div className="p-4 rounded-2xl bg-[#FFF8F9] border border-[#FBE4E7]">
                <div className="w-9 h-9 rounded-xl bg-[#FBE4E7] text-[#C24151] flex items-center justify-center mb-2.5">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#263638]">Real-Time App Updates</h3>
                <p className="text-xs text-[#657477] mt-1">Live photos, meal tracking, nap times, and daily learning observations.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F4FBFA] border border-[#DDF4F2]">
                <div className="w-9 h-9 rounded-xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center mb-2.5">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#263638]">Daily Handover Chats</h3>
                <p className="text-xs text-[#657477] mt-1">Friendly, unhurried morning and evening conversations with your Key Person.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFCF0] border border-[#FFF4CF]">
                <div className="w-9 h-9 rounded-xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center mb-2.5">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#263638]">Gentle Settling In</h3>
                <p className="text-xs text-[#657477] mt-1">Customised, phased settling visits to ensure emotional confidence.</p>
              </div>

            </div>

            {/* Quote Card */}
            <div className="p-6 rounded-3xl bg-[#FFF4CF]/40 border border-[#F5CB59]/30 relative">
              <Quote className="w-8 h-8 text-[#F5CB59] opacity-40 absolute top-4 right-4" />
              <p className="text-sm sm:text-base font-semibold text-[#263638] italic leading-relaxed">
                “Great childcare starts with strong, transparent relationships between children, families, and early years educators.”
              </p>
              <div className="text-xs font-bold text-[#8C6B00] mt-2">
                — Falgoon Little Star Nursery Care Philosophy
              </div>
            </div>

          </div>

          {/* Right Column: Interaction Image with Rounded Framing */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-[#F27D88]/15 rounded-[44px] rotate-3 transform"></div>
            
            <div className="relative rounded-[36px] overflow-hidden shadow-xl border-4 border-white bg-white">
              <img
                src={nurseryImages.educator}
                alt="Early Years practitioner speaking warmly and guiding children at nursery"
                className="w-full h-[420px] sm:h-[460px] object-cover object-center transform hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-nursery border border-[#E2ECEB] text-center">
                <div className="font-display font-bold text-sm text-[#263638]">Key Person Guarantee</div>
                <div className="text-xs text-[#657477]">Your dedicated contact for every step of your child’s nursery journey</div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
