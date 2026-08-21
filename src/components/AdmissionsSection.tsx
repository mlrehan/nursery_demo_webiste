import React from 'react';
import { MessageSquare, Calendar, CheckCircle, FileCheck, ArrowRight, Sparkles } from 'lucide-react';

interface AdmissionsSectionProps {
  onOpenEnquiry: () => void;
  onOpenTour: () => void;
}

export const AdmissionsSection: React.FC<AdmissionsSectionProps> = ({ onOpenEnquiry, onOpenTour }) => {
  const steps = [
    {
      num: '01',
      title: 'Send an Enquiry',
      desc: 'Share your child’s age, desired start period, and whether you require full-time or sessional care.',
      icon: <MessageSquare className="w-5 h-5 text-[#159EAA]" />,
      bg: 'bg-[#DDF4F2]',
      border: 'border-[#DDF4F2]'
    },
    {
      num: '02',
      title: 'Book a Nursery Tour',
      desc: 'Come and meet our warm team, tour our three age-tailored rooms, and explore our outdoor discovery garden.',
      icon: <Calendar className="w-5 h-5 text-[#F27D88]" />,
      bg: 'bg-[#FBE4E7]',
      border: 'border-[#FBE4E7]'
    },
    {
      num: '03',
      title: 'Discuss Your Place',
      desc: 'We review availability, answer all your questions regarding routines and funding, and hold your place.',
      icon: <CheckCircle className="w-5 h-5 text-[#8C6B00]" />,
      bg: 'bg-[#FFF4CF]',
      border: 'border-[#FFF4CF]'
    },
    {
      num: '04',
      title: 'Settling In & Welcome',
      desc: 'Complete simple registration, meet your child’s dedicated Key Person, and begin gentle phased settling visits.',
      icon: <FileCheck className="w-5 h-5 text-[#2E7D32]" />,
      bg: 'bg-[#E7F5E9]',
      border: 'border-[#E7F5E9]'
    }
  ];

  return (
    <section id="admissions" className="py-20 lg:py-28 bg-[#FFFDF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DDF4F2] border border-[#159EAA]/20 text-[#087681] text-xs sm:text-sm font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#159EAA]" />
            <span>Simple 4-Step Process</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            Starting your journey with Falgoon
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            Joining our nursery family is simple, transparent, and supportive every step of the way. We help you choose the best session pattern for your family.
          </p>
        </div>

        {/* 4 Steps Visual Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl ${step.bg} flex items-center justify-center`}>
                    {step.icon}
                  </div>
                  <span className="font-display font-bold text-2xl text-[#E2ECEB]">
                    {step.num}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl text-[#263638] mb-2">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#657477] leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#F0F5F5]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#159EAA]">
                  Step {idx + 1} of 4
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={onOpenEnquiry}
            className="px-8 py-4 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-sm shadow-teal-glow transition-all cursor-pointer flex items-center gap-2"
          >
            <span>Start Your Enquiry Today</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenTour}
            className="px-7 py-4 rounded-full bg-white hover:bg-[#DDF4F2]/50 text-[#087681] font-bold text-sm border-2 border-[#159EAA]/30 hover:border-[#159EAA] transition-colors cursor-pointer flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-[#159EAA]" />
            <span>Book a Nursery Tour</span>
          </button>
        </div>

      </div>
    </section>
  );
};
