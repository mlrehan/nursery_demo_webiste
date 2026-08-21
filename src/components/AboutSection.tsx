import React from 'react';
import { Heart, Sparkles, Sprout, ArrowRight, CheckCircle2 } from 'lucide-react';
import { nurseryImages } from '../data/nurseryConfig';

interface AboutSectionProps {
  onOpenTour: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenTour, onNavigateSection }) => {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FFFDF8] relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-1/2 -right-32 w-96 h-96 rounded-full bg-[#DDF4F2]/40 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-20 left-10 w-80 h-80 rounded-full bg-[#FFF4CF]/50 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with floating card & decorative pastel base */}
          <div className="lg:col-span-6 relative">
            
            {/* Irregular pastel backing accent */}
            <div className="absolute -inset-4 sm:-inset-6 bg-gradient-to-tr from-[#DDF4F2] via-[#FFF4CF] to-[#FBE4E7] rounded-[48px] -rotate-2 transform"></div>
            
            <div className="relative rounded-[36px] overflow-hidden shadow-xl border-4 border-white bg-white">
              <img
                src={nurseryImages.educator}
                alt="Early Years educator gently guiding a young child with educational wooden toys at Falgoon Little Star Nursery"
                className="w-full h-[420px] sm:h-[480px] object-cover object-center transform hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Overlapping Floating Milestone Card */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-white p-4 sm:p-5 rounded-3xl shadow-nursery border border-[#E2ECEB] max-w-xs animate-in fade-in duration-300">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center shrink-0">
                  <Sprout className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-display font-bold text-base text-[#263638]">Every Star Shines</div>
                  <p className="text-xs text-[#657477]">Attuned key-person care celebrating each child's unique pace</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Narrative & Values */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4CF] border border-[#F5CB59]/30 text-[#8C6B00] text-xs sm:text-sm font-bold">
              <Heart className="w-3.5 h-3.5 text-[#F27D88] fill-current" />
              <span>A place to feel at home</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638] leading-tight">
              Nurturing confident, curious little learners
            </h2>

            <div className="space-y-4 text-[#657477] text-base sm:text-lg leading-relaxed">
              <p>
                At <strong className="text-[#263638] font-bold">Falgoon Little Star Nursery</strong>, we believe the early years are magical. In our warm London setting, every child is welcomed into a safe, joyful environment where curiosity is celebrated and individuality thrives.
              </p>
              <p>
                Through purposeful play, rich sensory experiences, and attentive key-person relationships, we support children in developing emotional resilience, creative expression, and a lifelong love of discovery.
              </p>
            </div>

            {/* 3 Core Values Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              
              <div className="p-4 rounded-2xl bg-[#FFF8F9] border border-[#FBE4E7]">
                <div className="w-9 h-9 rounded-xl bg-[#FBE4E7] text-[#C24151] flex items-center justify-center mb-2 font-bold">
                  <Heart className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-[#263638]">Nurture</h3>
                <p className="text-xs text-[#657477] mt-1">Loving care, emotional security, and trusted key relationships.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F4FBFA] border border-[#DDF4F2]">
                <div className="w-9 h-9 rounded-xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center mb-2 font-bold">
                  <Sparkles className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-[#263638]">Discover</h3>
                <p className="text-xs text-[#657477] mt-1">Child-led investigation, sensory play, and creative freedom.</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFFCF0] border border-[#FFF4CF]">
                <div className="w-9 h-9 rounded-xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center mb-2 font-bold">
                  <Sprout className="w-4 h-4" />
                </div>
                <h3 className="font-display font-bold text-base text-[#263638]">Grow</h3>
                <p className="text-xs text-[#657477] mt-1">Physical confidence, social empathy, and school readiness.</p>
              </div>

            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={onOpenTour}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-base shadow-teal-glow transition-all duration-200 cursor-pointer"
              >
                <span>Meet Falgoon Little Star</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigateSection('eyfs')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-[#DDF4F2]/60 text-[#087681] font-bold text-base border border-[#159EAA]/30 transition-colors cursor-pointer"
              >
                <span>Our EYFS Approach</span>
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
