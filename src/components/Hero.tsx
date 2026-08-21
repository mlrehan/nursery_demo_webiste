import React from 'react';
import { Calendar, ArrowRight, ShieldCheck, Heart, Sparkles, Star, MapPin, CheckCircle2, Clock } from 'lucide-react';
import { nurseryImages } from '../data/nurseryConfig';
import { StarIcon } from './DecorativeShapes';
import { useCMS } from '../context/CMSContext';

interface HeroProps {
  onOpenTour: () => void;
  onExploreRooms: () => void;
  onOpenEnquiry: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenTour, onExploreRooms, onOpenEnquiry }) => {
  const { sections, settings } = useCMS();
  const heroSection = sections.find(s => s.sectionKey === 'hero');

  const title = heroSection?.title || "Little beginnings. Bright futures.";
  const subtitle = heroSection?.subtitle || "A loving, safe and engaging London Early Years setting where babies, toddlers and pre-schoolers feel deeply cherished, explore through purposeful play, and build confident foundations for life.";
  const badge = heroSection?.badge || "Welcome to Falgoon Little Star Nursery";
  const variant = heroSection?.variant || 'default';

  // Extract primary & secondary words from title for styling
  const words = title.split(' ');
  const firstPart = words.slice(0, Math.max(1, words.length - 2)).join(' ');
  const highlightPart = words.slice(Math.max(1, words.length - 2)).join(' ');

  // -------------------------------------------------------------
  // VARIANT 1: Default (Approved Nursery Layout)
  // -------------------------------------------------------------
  if (variant === 'default') {
    return (
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-[#FFFDF8] via-[#FFF9EE] to-[#FFFDF8] pt-8 pb-16 md:pt-14 md:pb-24 lg:pt-16 lg:pb-28">
        {/* Playful organic background blobs */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden select-none">
          <div className="absolute -top-12 -left-20 w-80 h-80 rounded-full bg-[#DDF4F2]/50 blur-2xl"></div>
          <div className="absolute top-1/3 -right-20 w-96 h-96 rounded-full bg-[#FFF4CF]/60 blur-3xl"></div>
          <div className="absolute bottom-10 left-1/4 w-72 h-72 rounded-full bg-[#FBE4E7]/40 blur-2xl"></div>
          
          <div className="absolute top-12 left-10 text-[#F5CB59] animate-pulse">
            <StarIcon className="w-8 h-8 opacity-80" />
          </div>
          <div className="absolute top-48 right-12 text-[#F27D88]">
            <StarIcon className="w-6 h-6 opacity-70" />
          </div>
          <div className="absolute bottom-20 left-1/2 text-[#159EAA]">
            <StarIcon className="w-5 h-5 opacity-60" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left / Text Content Column */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              {badge && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DDF4F2] border border-[#159EAA]/20 text-[#087681] text-xs sm:text-sm font-bold tracking-wide">
                  <Sparkles className="w-4 h-4 text-[#159EAA]" />
                  <span>{badge}</span>
                </div>
              )}

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[66px] font-bold text-[#263638] leading-[1.12] tracking-tight">
                {firstPart}{' '}
                <span className="relative inline-block text-[#159EAA]">
                  {highlightPart}
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#F5CB59]/80" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                    <path d="M2 9C50 3 150 3 198 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>

              <p className="text-[#657477] text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
                {subtitle}
              </p>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={onOpenTour}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#F27D88] hover:bg-[#e26975] text-white font-bold text-base shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  <Calendar className="w-5 h-5" />
                  <span>Book a Nursery Tour</span>
                </button>

                <button
                  onClick={onExploreRooms}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#DDF4F2]/50 text-[#087681] font-bold text-base border-2 border-[#159EAA]/30 hover:border-[#159EAA] shadow-xs hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <span>Explore Our Rooms</span>
                  <ArrowRight className="w-4 h-4 text-[#159EAA]" />
                </button>
              </div>

              {/* Trust Cues */}
              <div className="pt-6 border-t border-[#E2ECEB]/80 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
                <div className="flex items-center gap-2.5 bg-white/70 p-2.5 rounded-xl border border-[#E2ECEB]">
                  <div className="w-7 h-7 rounded-lg bg-[#FBE4E7] text-[#F27D88] flex items-center justify-center shrink-0">
                    <Heart className="w-4 h-4 fill-current" />
                  </div>
                  <span className="text-xs font-semibold text-[#263638] leading-tight">
                    Caring Early Years Environment
                  </span>
                </div>

                <div className="flex items-center gap-2.5 bg-white/70 p-2.5 rounded-xl border border-[#E2ECEB]">
                  <div className="w-7 h-7 rounded-lg bg-[#DDF4F2] text-[#159EAA] flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-[#263638] leading-tight">
                    Learning Through Purposeful Play
                  </span>
                </div>

                <div className="flex items-center gap-2.5 bg-white/70 p-2.5 rounded-xl border border-[#E2ECEB]">
                  <div className="w-7 h-7 rounded-lg bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-[#263638] leading-tight">
                    Strong Parent Partnerships
                  </span>
                </div>
              </div>
            </div>

            {/* Right / Visual Layered Photography Column */}
            <div className="lg:col-span-6 relative">
              <div className="relative mx-auto max-w-lg lg:max-w-none">
                <div className="relative z-10 rounded-[36px] overflow-hidden border-8 border-white shadow-2xl bg-white aspect-[4/3] sm:aspect-[16/11]">
                  <img
                    src={nurseryImages.hero}
                    alt="Happy children learning through play at Falgoon Little Star Nursery"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                </div>

                {/* Floating Card 1: Age Range */}
                <div className="absolute -bottom-6 -left-4 sm:-left-8 z-20 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-[#E2ECEB] flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center font-bold text-lg">
                    👶
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-wider font-bold text-[#657477]">Nursery Age Groups</p>
                    <p className="text-sm font-bold text-[#263638]">{settings.ageRange || '3 Months to 5 Years'}</p>
                  </div>
                </div>

                {/* Floating Card 2: Funded Places */}
                <div className="absolute -top-4 -right-2 sm:-right-6 z-20 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-[#E2ECEB] flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E7F5E9] text-[#2E7D32] flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-[#2E7D32]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#263638]">15 & 30h Funded Hours</p>
                    <p className="text-[11px] text-[#657477]">Government Scheme Accepted</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------
  // VARIANT 2: Split 50/50 Dual Column Layout
  // -------------------------------------------------------------
  if (variant === 'split') {
    return (
      <section className="relative w-full bg-[#FFFDF8] py-12 md:py-20 border-b border-[#E2ECEB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="px-3.5 py-1 rounded-full bg-[#DDF4F2] text-[#087681] text-xs font-bold uppercase tracking-wider">
              {badge}
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold font-heading text-[#263638] leading-tight">
              {title}
            </h1>
            <p className="text-lg text-[#657477] leading-relaxed">
              {subtitle}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onOpenTour}
                className="px-8 py-4 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-base shadow-md transition-all cursor-pointer flex items-center gap-2"
              >
                <Calendar className="w-5 h-5" />
                <span>Book a Tour</span>
              </button>
              <button
                onClick={onOpenEnquiry}
                className="px-6 py-4 rounded-full border-2 border-[#159EAA] text-[#087681] font-bold text-base hover:bg-[#DDF4F2] transition-all cursor-pointer"
              >
                Register Interest
              </button>
            </div>
          </div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
            <img src={nurseryImages.hero} alt="Nursery" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------
  // VARIANT 3: Full Width Image with Overlay Card
  // -------------------------------------------------------------
  if (variant === 'full_width_image') {
    return (
      <section className="relative w-full min-h-[550px] flex items-center py-16 px-4 sm:px-8">
        <div className="absolute inset-0 z-0">
          <img src={nurseryImages.hero} alt="Nursery" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-2xs" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="max-w-2xl bg-white/95 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-2xl border border-white space-y-6">
            <span className="px-3 py-1 rounded-full bg-[#FFF4CF] text-[#8C6B00] text-xs font-bold">
              {badge}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold font-heading text-[#263638] leading-tight">
              {title}
            </h1>
            <p className="text-base sm:text-lg text-[#657477]">
              {subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onOpenTour}
                className="px-8 py-3.5 rounded-full bg-[#F27D88] hover:bg-[#e26975] text-white font-bold text-base shadow-lg cursor-pointer"
              >
                Book a Tour
              </button>
              <button
                onClick={onExploreRooms}
                className="px-6 py-3.5 rounded-full bg-[#DDF4F2] text-[#087681] font-bold text-base hover:bg-[#159EAA] hover:text-white transition-all cursor-pointer"
              >
                Explore Rooms
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------
  // VARIANT 4: Centered Editorial Hero
  // -------------------------------------------------------------
  if (variant === 'centered') {
    return (
      <section className="relative w-full bg-gradient-to-b from-[#FFF9EE] to-[#FFFDF8] py-16 sm:py-24 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#DDF4F2] text-[#087681] text-xs font-bold">
            {badge}
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold font-heading text-[#263638] leading-tight">
            {title}
          </h1>
          <p className="text-lg sm:text-xl text-[#657477] max-w-2xl mx-auto">
            {subtitle}
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={onOpenTour}
              className="px-8 py-4 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-base shadow-lg cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Book a Nursery Tour</span>
            </button>
          </div>
          <div className="pt-8 max-w-3xl mx-auto rounded-3xl overflow-hidden shadow-xl border-4 border-white aspect-[16/9]">
            <img src={nurseryImages.hero} alt="Hero" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------
  // VARIANT 5: Minimal Fast Hero
  // -------------------------------------------------------------
  return (
    <section className="relative w-full bg-[#FFFDF8] py-12 px-4 sm:px-8 border-b border-[#E2ECEB]">
      <div className="max-w-4xl mx-auto text-center space-y-4">
        <p className="text-xs font-bold uppercase tracking-wider text-[#159EAA]">{badge}</p>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#263638] font-heading">{title}</h1>
        <p className="text-base text-[#657477]">{subtitle}</p>
        <div className="pt-2 flex justify-center gap-3">
          <button onClick={onOpenTour} className="px-6 py-3 rounded-full bg-[#F27D88] text-white font-bold text-sm">
            Book a Tour
          </button>
          <button onClick={onExploreRooms} className="px-6 py-3 rounded-full border border-[#159EAA] text-[#087681] font-bold text-sm">
            Our Rooms
          </button>
        </div>
      </div>
    </section>
  );
};
