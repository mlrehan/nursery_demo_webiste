import React, { useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star, Heart, ArrowRight } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

interface TestimonialsSectionProps {
  onOpenEnquiry: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onOpenEnquiry }) => {
  const { testimonials } = useCMS();
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 lg:py-28 bg-[#FFFDF8] relative overflow-hidden">
      
      {/* Decorative blobs */}
      <div className="absolute top-10 left-1/3 w-80 h-80 rounded-full bg-[#DDF4F2]/50 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBE4E7] text-[#C24151] text-xs sm:text-sm font-bold">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Family Community</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            What families value about nursery life
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            Parents share their experiences of our warm settling-in support, joyful learning milestones, and the peace of mind our dedicated team provides.
          </p>
        </div>

        {/* Testimonials Desktop 3-Card Grid / Mobile Carousel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item, idx) => (
            <div
              key={item.id}
              className={`bg-white rounded-[32px] p-7 sm:p-8 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover transition-all duration-300 flex flex-col justify-between relative ${
                idx === 1 ? 'border-2 border-[#159EAA]/30 ring-4 ring-[#DDF4F2]/40' : ''
              }`}
            >
              <div className="space-y-4">
                <Quote className="w-10 h-10 text-[#F5CB59] opacity-70" />
                <p className="text-[#263638] text-sm sm:text-base italic leading-relaxed">
                  "{item.parentQuote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#F0F5F5] flex items-center justify-between">
                <div>
                  <div className="font-display font-bold text-sm text-[#087681]">
                    {item.childStage}
                  </div>
                  <div className="text-xs text-[#657477]">
                    {item.location} • <span className="text-[#8C6B00] font-medium">{item.familyNote}</span>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#FFF4CF] flex items-center justify-center text-[#8C6B00]">
                  <Star className="w-4 h-4 fill-current" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Prompt */}
        <div className="mt-12 text-center">
          <button
            onClick={onOpenEnquiry}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-sm shadow-teal-glow transition-all cursor-pointer"
          >
            <span>Enquire About a Place for Your Child</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
