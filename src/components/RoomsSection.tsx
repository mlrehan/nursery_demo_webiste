import React, { useState } from 'react';
import { Baby, Smile, GraduationCap, ArrowRight, CheckCircle2, Sparkles, X, Calendar } from 'lucide-react';
import { RoomInfo } from '../types';
import { useCMS } from '../context/CMSContext';
import { resolveImageUrl, handleImageError } from '../utils/imageUtils';
import { nurseryImages } from '../data/nurseryConfig';

interface RoomsSectionProps {
  onOpenTour: () => void;
  onOpenEnquiry: () => void;
}

export const RoomsSection: React.FC<RoomsSectionProps> = ({ onOpenTour, onOpenEnquiry }) => {
  const { rooms } = useCMS();
  const [selectedRoom, setSelectedRoom] = useState<RoomInfo | null>(null);

  const getRoomIcon = (id: string) => {
    switch (id) {
      case 'babies': return <Baby className="w-5 h-5" />;
      case 'toddlers': return <Smile className="w-5 h-5" />;
      case 'preschool': return <GraduationCap className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="rooms" className="py-20 lg:py-28 bg-[#DDF4F2]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#159EAA]/20 text-[#087681] text-xs sm:text-sm font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#159EAA]" />
            <span>Age-Tailored Environments</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            A space for every stage
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            Our nursery is thoughtfully divided into three distinct learning rooms, each specifically designed to support the physical, sensory, emotional, and social development of your child.
          </p>
        </div>

        {/* 3 Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              id={`rooms-${room.id}`}
              className={`group bg-white rounded-[32px] overflow-hidden border ${room.borderColor} shadow-nursery hover:shadow-nursery-hover hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                {/* Room Image with Zoom on Hover */}
                <div className="relative h-64 sm:h-72 overflow-hidden bg-slate-100">
                  <img
                    src={resolveImageUrl(room.image, nurseryImages.hero)}
                    alt={room.name}
                    onError={(e) => handleImageError(e, nurseryImages.hero)}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Age Tag */}
                  <div className="absolute top-4 left-4">
                    <span className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md ${room.badgeBg}`}>
                      {getRoomIcon(room.id)}
                      <span>{room.ageGroup}</span>
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-6 sm:p-7 space-y-4">
                  <h3 className="font-display font-bold text-2xl text-[#263638] group-hover:text-[#159EAA] transition-colors">
                    {room.name}
                  </h3>

                  <p className="text-[#657477] text-sm leading-relaxed">
                    {room.shortDescription}
                  </p>

                  {/* Highlights checklist */}
                  <div className="space-y-2 pt-2 border-t border-[#F0F5F5]">
                    {room.keyFeatures.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#263638]">
                        <CheckCircle2 className="w-4 h-4 text-[#159EAA] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedRoom(room)}
                  className="w-full py-3 px-4 rounded-2xl bg-[#FFFDF8] hover:bg-[#DDF4F2] text-[#087681] font-bold text-sm border border-[#159EAA]/20 flex items-center justify-center gap-2 group-hover:border-[#159EAA] transition-all cursor-pointer"
                >
                  <span>Explore Room Details</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Booking Prompt Strip */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-[#E2ECEB] shadow-nursery flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h4 className="font-display font-bold text-xl text-[#263638]">
              Would you like to see these rooms in person?
            </h4>
            <p className="text-sm text-[#657477] mt-1">
              Join us for a calm, guided walk-through of all three rooms during a morning nursery tour.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onOpenTour}
              className="px-6 py-3 rounded-full bg-[#F27D88] hover:bg-[#e26975] text-white font-bold text-sm shadow-coral-glow transition-all cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Room Tour</span>
            </button>
          </div>
        </div>

      </div>

      {/* Room Details Modal */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#263638]/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[32px] shadow-2xl border border-[#E2ECEB] p-6 sm:p-8 relative space-y-6">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedRoom(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-[#263638] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-2 pr-10">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${selectedRoom.badgeBg}`}>
                {selectedRoom.ageGroup}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#263638]">
                {selectedRoom.name}
              </h3>
            </div>

            {/* Room Photo in Modal */}
            <div className="rounded-2xl overflow-hidden h-56 sm:h-64 border border-[#E2ECEB]">
              <img
                src={resolveImageUrl(selectedRoom.image, nurseryImages.hero)}
                alt={selectedRoom.name}
                onError={(e) => handleImageError(e, nurseryImages.hero)}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Narrative & Full Description */}
            <div className="text-sm text-[#657477] leading-relaxed">
              {selectedRoom.fullDescription}
            </div>

            {/* Detailed Feature List */}
            <div className="space-y-3 bg-[#FFFDF8] p-5 rounded-2xl border border-[#E2ECEB]">
              <h4 className="font-display font-bold text-base text-[#263638] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#159EAA]" />
                <span>Room Highlights & Resources</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedRoom.keyFeatures.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#263638]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#159EAA] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Information Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[#DDF4F2]/50 border border-[#DDF4F2]">
                <div className="font-bold text-[#087681] mb-1">Learning Focus</div>
                <div className="text-[#263638]">{selectedRoom.learningFocus}</div>
              </div>
              <div className="p-4 rounded-xl bg-[#FFF4CF]/50 border border-[#FFF4CF]">
                <div className="font-bold text-[#8C6B00] mb-1">Daily Routine Rhythm</div>
                <div className="text-[#263638]">{selectedRoom.routineHighlight}</div>
              </div>
            </div>

            {/* Action buttons inside modal */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-[#E2ECEB]">
              <button
                onClick={() => {
                  setSelectedRoom(null);
                  onOpenTour();
                }}
                className="w-full sm:w-1/2 py-3 rounded-full bg-[#F27D88] hover:bg-[#e26975] text-white font-bold text-sm shadow-coral-glow flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Tour of This Room</span>
              </button>

              <button
                onClick={() => {
                  setSelectedRoom(null);
                  onOpenEnquiry();
                }}
                className="w-full sm:w-1/2 py-3 rounded-full border-2 border-[#159EAA] text-[#087681] font-bold text-sm hover:bg-[#DDF4F2] flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Enquire About a Place</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
