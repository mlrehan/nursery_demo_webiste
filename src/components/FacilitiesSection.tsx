import React from 'react';
import { Sparkles, Sun, Palette, BookOpen, Coffee, TreePine, ArrowRight, Check } from 'lucide-react';
import { nurseryImages } from '../data/nurseryConfig';

interface FacilitiesSectionProps {
  onOpenTour: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const FacilitiesSection: React.FC<FacilitiesSectionProps> = ({ onOpenTour, onNavigateSection }) => {
  return (
    <section className="py-20 lg:py-28 bg-[#FFFDF8] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4CF] border border-[#F5CB59]/30 text-[#8C6B00] text-xs sm:text-sm font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#F5CB59]" />
            <span>Nursery Spaces & Learning Zones</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            Designed for little explorers
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            Every corner of our London nursery is purposefully crafted to stimulate imagination, inspire scientific and artistic curiosity, and ensure comforting emotional safety.
          </p>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Big Feature Panel (Left - 7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-[36px] bg-[#DDF4F2]/50 border border-[#DDF4F2] p-6 sm:p-8 relative overflow-hidden shadow-nursery">
            <div className="space-y-4 mb-6 relative z-10">
              <span className="text-xs font-bold uppercase tracking-wider text-[#087681] bg-white px-3 py-1 rounded-full shadow-xs">
                Light-Filled & Safe
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#263638]">
                Welcoming indoor rooms and creative sensory areas
              </h3>
              <p className="text-sm sm:text-base text-[#657477] leading-relaxed">
                Natural wooden furnishings, soft pastel colour palettes, and accessible child-height shelving empower little ones to independently choose their learning journeys each day.
              </p>
            </div>

            {/* Feature Image inside Left Box */}
            <div className="rounded-2xl overflow-hidden h-64 sm:h-80 border-2 border-white shadow-md relative group">
              <img
                src={nurseryImages.hero}
                alt="Children exploring learning resources in bright playroom"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#263638]/60 via-transparent to-transparent flex items-end p-4">
                <span className="text-white text-xs font-bold bg-black/40 backdrop-blur-xs px-3 py-1 rounded-full">
                  Montessori-inspired natural resources
                </span>
              </div>
            </div>

            {/* Quick feature checks */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 pt-4 border-t border-[#159EAA]/20 text-xs font-semibold text-[#087681]">
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#159EAA]" />
                <span>Underfloor Heating</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#159EAA]" />
                <span>HEPA Air Filtration</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-[#159EAA]" />
                <span>Acoustic Soft Panels</span>
              </div>
            </div>
          </div>

          {/* Right Column (5 cols) - 2 Stacked Feature Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Card A: Outdoor Nature Zone */}
            <div className="rounded-[32px] bg-[#E7F5E9]/60 border border-[#E7F5E9] p-6 shadow-nursery hover:shadow-nursery-hover transition-all flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center">
                    <TreePine className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-[#2E7D32] bg-white px-2.5 py-0.5 rounded-full">
                    Fresh Air Discovery
                  </span>
                </div>
                <h4 className="font-display text-xl font-bold text-[#263638]">
                  Secure Outdoor Play & Mud Kitchen
                </h4>
                <p className="text-xs text-[#657477] mt-1.5 leading-relaxed">
                  Direct garden access for all weather nature play, herb planting, trikes, and balance courses.
                </p>
              </div>

              <div className="mt-4 rounded-2xl overflow-hidden h-36 border border-white shadow-xs">
                <img
                  src={nurseryImages.outdoor}
                  alt="Outdoor nature garden at nursery"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Card B: Cosy Nooks & Nutrition */}
            <div className="rounded-[32px] bg-[#FFF8F9] border border-[#FBE4E7] p-6 shadow-nursery hover:shadow-nursery-hover transition-all flex flex-col justify-between flex-1">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FBE4E7] text-[#C24151] flex items-center justify-center">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-[#C24151] bg-white px-2.5 py-0.5 rounded-full">
                    Quiet & Cosy
                  </span>
                </div>
                <h4 className="font-display text-xl font-bold text-[#263638]">
                  Quiet Cosy Nooks & Dining Spaces
                </h4>
                <p className="text-xs text-[#657477] mt-1.5 leading-relaxed">
                  Calm sleeping zones with individual cots, peaceful library teepees, and social family-style dining tables.
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#FBE4E7]">
                <button
                  onClick={onOpenTour}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C24151] hover:underline cursor-pointer"
                >
                  <span>Book a nursery tour to see all spaces</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
