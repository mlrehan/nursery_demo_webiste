import React from 'react';
import { TreePine, Sun, Sparkles, Activity, ShieldCheck, ArrowRight, Heart } from 'lucide-react';
import { nurseryImages } from '../data/nurseryConfig';

interface OutdoorPlaySectionProps {
  onOpenTour: () => void;
}

export const OutdoorPlaySection: React.FC<OutdoorPlaySectionProps> = ({ onOpenTour }) => {
  return (
    <section id="outdoor" className="py-20 lg:py-28 bg-[#E7F5E9]/50 relative overflow-hidden">
      
      {/* Soft nature glow backdrop */}
      <div className="absolute top-1/2 left-0 w-96 h-96 rounded-full bg-[#DDF4F2]/60 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-10 right-10 w-80 h-80 rounded-full bg-[#FFF4CF]/50 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Outdoor Philosophy & 4 Feature Blocks */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E7F5E9] border border-[#48BB78]/30 text-[#2E7D32] text-xs sm:text-sm font-bold">
              <TreePine className="w-3.5 h-3.5" />
              <span>All-Weather Outdoor Learning</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638] leading-tight">
              Big discoveries happen outdoors too
            </h2>

            <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
              Our secure outdoor garden and nature area offer fresh London air and rich hands-on exploration every single day. From sensory mud kitchens to tactile herb planters and balance logs, outdoor play builds resilience, physical agility, and environmental appreciation.
            </p>

            {/* 4 Outdoor Focus Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              
              <div className="bg-white p-4 rounded-2xl border border-[#E2ECEB] shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center mb-2">
                  <Activity className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#263638]">Gross Motor Agility</h3>
                <p className="text-xs text-[#657477] mt-1">Wooden balance courses, climbing ramps, and trike roadways.</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E2ECEB] shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center mb-2">
                  <Sun className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#263638]">Nature & Gardening</h3>
                <p className="text-xs text-[#657477] mt-1">Planting seed beds, bug hotels, and sensory herb discovery.</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E2ECEB] shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center mb-2">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#263638]">Mud Kitchen & Messy Play</h3>
                <p className="text-xs text-[#657477] mt-1">Mixing natural potions with twigs, leaves, and water textures.</p>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E2ECEB] shadow-xs">
                <div className="w-8 h-8 rounded-xl bg-[#FBE4E7] text-[#C24151] flex items-center justify-center mb-2">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-sm text-[#263638]">Safe All-Weather Gear</h3>
                <p className="text-xs text-[#657477] mt-1">Covered sheltered canopies, waterproof suits, and high security.</p>
              </div>

            </div>

            <div className="pt-2">
              <button
                onClick={onOpenTour}
                className="px-7 py-3.5 rounded-full bg-[#2E7D32] hover:bg-[#256629] text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Visit Our Outdoor Garden</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Right Column: Outdoor Garden Image with Leaf Accents */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-4 bg-[#48BB78]/20 rounded-[44px] -rotate-2 transform"></div>
            
            <div className="relative rounded-[36px] overflow-hidden shadow-xl border-4 border-white bg-white">
              <img
                src={nurseryImages.outdoor}
                alt="Children exploring the outdoor nursery sensory garden safely in London"
                className="w-full h-[420px] sm:h-[480px] object-cover object-center transform hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Floating Reassurance Tag */}
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-full shadow-md text-xs font-bold text-[#2E7D32] border border-[#E7F5E9] flex items-center gap-2">
                <Sun className="w-4 h-4 text-[#F5CB59]" />
                <span>Daily Fresh Air Guarantee</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
