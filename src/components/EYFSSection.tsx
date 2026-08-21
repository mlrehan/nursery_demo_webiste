import React, { useState } from 'react';
import { 
  MessageCircleHeart, 
  HeartHandshake, 
  Activity, 
  BookOpenCheck, 
  Shapes, 
  Globe2, 
  Palette, 
  Sparkles, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { eyfsAreasData } from '../data/nurseryConfig';
import { EYFSArea } from '../types';

interface EYFSSectionProps {
  onOpenTour: () => void;
  onOpenEnquiry: () => void;
}

export const EYFSSection: React.FC<EYFSSectionProps> = ({ onOpenTour, onOpenEnquiry }) => {
  const [activeArea, setActiveArea] = useState<EYFSArea>(eyfsAreasData[0]);

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageCircleHeart': return <MessageCircleHeart className="w-5 h-5" />;
      case 'HeartHandshake': return <HeartHandshake className="w-5 h-5" />;
      case 'Activity': return <Activity className="w-5 h-5" />;
      case 'BookOpenCheck': return <BookOpenCheck className="w-5 h-5" />;
      case 'Shapes': return <Shapes className="w-5 h-5" />;
      case 'Globe2': return <Globe2 className="w-5 h-5" />;
      case 'Palette': return <Palette className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <section id="eyfs" className="py-20 lg:py-28 bg-[#087681] text-white relative overflow-hidden">
      
      {/* Decorative stars and organic glow */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-[#159EAA]/40 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#F5CB59]/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#FFF4CF] text-xs sm:text-sm font-bold backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#F5CB59]" />
            <span>UK Statutory Framework</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Learning through play, curiosity and connection
          </h2>

          <p className="text-teal-100 text-base sm:text-lg leading-relaxed">
            We deliver the UK Early Years Foundation Stage (EYFS) through an inspiring balance of child-initiated play and responsive practitioner guidance, honouring the unique learning pace of every child.
          </p>
        </div>

        {/* 7 EYFS Areas Visual Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3 mb-8">
          {eyfsAreasData.map((area) => {
            const isSelected = activeArea.id === area.id;
            return (
              <button
                key={area.id}
                onClick={() => setActiveArea(area)}
                className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white text-[#087681] border-white shadow-lg scale-[1.03]'
                    : 'bg-[#159EAA]/50 text-white border-white/15 hover:bg-[#159EAA]/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-[#DDF4F2] text-[#087681]' : 'bg-white/20 text-white'
                    }`}>
                      {renderIcon(area.icon)}
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md ${
                      isSelected ? 'bg-[#DDF4F2] text-[#087681]' : 'bg-black/20 text-teal-100'
                    }`}>
                      {area.category}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-xs sm:text-sm leading-snug">
                    {area.name}
                  </h3>
                </div>
                <span className={`text-[10px] font-bold mt-2 inline-block ${isSelected ? 'text-[#159EAA]' : 'text-teal-200'}`}>
                  {isSelected ? 'Viewing details ↓' : 'Click to view'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Selected Area Spotlight Card */}
        <div className="bg-white rounded-[32px] p-6 sm:p-10 text-[#263638] shadow-2xl border border-white/40">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center shrink-0">
                  {renderIcon(activeArea.icon)}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#159EAA]">
                    {activeArea.category} Area of Learning
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#263638]">
                    {activeArea.name}
                  </h3>
                </div>
              </div>

              <p className="text-[#657477] text-base leading-relaxed">
                {activeArea.description}
              </p>

              <div className="pt-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#263638] mb-3">
                  Sample Daily Activities in Our Rooms:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeArea.activities.map((act, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-medium text-[#263638] bg-[#F4FBFA] p-2.5 rounded-xl border border-[#DDF4F2]">
                      <CheckCircle2 className="w-4 h-4 text-[#159EAA] shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side Guide Callout */}
            <div className="lg:col-span-5 bg-[#FFFDF8] rounded-2xl p-6 border border-[#E2ECEB] space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF4CF] text-[#8C6B00] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>The Key Person Approach</span>
              </div>
              <h4 className="font-display font-bold text-lg text-[#263638]">
                How we track and celebrate your child's milestones
              </h4>
              <p className="text-xs text-[#657477] leading-relaxed">
                Rather than standardised testing, our practitioners use unobtrusive natural observations during play to tailor learning experiences to your child's passions, sharing photos and updates directly with you.
              </p>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={onOpenTour}
                  className="w-full py-3 rounded-full bg-[#F27D88] hover:bg-[#e26975] text-white font-bold text-sm shadow-coral-glow flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Book a Tour to Discuss EYFS</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
