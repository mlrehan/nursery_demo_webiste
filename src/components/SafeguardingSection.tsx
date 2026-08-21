import React from 'react';
import { ShieldCheck, Lock, Sparkles, HeartHandshake, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { safeguardingPillarsData } from '../data/nurseryConfig';

interface SafeguardingSectionProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenTour: () => void;
}

export const SafeguardingSection: React.FC<SafeguardingSectionProps> = ({ onNavigateSection, onOpenTour }) => {
  const renderIcon = (name: string) => {
    switch (name) {
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#159EAA]" />;
      case 'Lock': return <Lock className="w-6 h-6 text-[#159EAA]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#159EAA]" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-[#159EAA]" />;
      default: return <ShieldCheck className="w-6 h-6 text-[#159EAA]" />;
    }
  };

  return (
    <section id="safeguarding" className="py-20 lg:py-28 bg-[#DDF4F2]/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#159EAA]/20 text-[#087681] text-xs sm:text-sm font-bold shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#159EAA]" />
            <span>Highest Welfare Standards</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            Your child's safety comes first
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            We maintain an uncompromising culture of safety, thorough vetting, secure premises, and emotional protection, giving you complete reassurance while your child is in our care.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {safeguardingPillarsData.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#DDF4F2] flex items-center justify-center mb-4">
                  {renderIcon(pillar.icon)}
                </div>

                <h3 className="font-display font-bold text-lg text-[#263638] mb-2 leading-snug">
                  {pillar.title}
                </h3>

                <p className="text-xs text-[#657477] leading-relaxed mb-4">
                  {pillar.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 pt-3 border-t border-[#F0F5F5]">
                  {pillar.highlights.map((item, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-[11px] font-medium text-[#263638]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#159EAA] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Safeguarding Policy & Contact Bar */}
        <div className="mt-12 bg-white rounded-3xl p-6 sm:p-8 border border-[#E2ECEB] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display font-bold text-base text-[#263638]">
                Read Our Formal Safeguarding & Child Protection Policy
              </div>
              <p className="text-xs text-[#657477]">
                Available online in our parent policies hub or in print at nursery reception.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateSection('policies')}
            className="px-6 py-3 rounded-full border-2 border-[#159EAA] text-[#087681] font-bold text-xs sm:text-sm hover:bg-[#DDF4F2] transition-colors cursor-pointer flex items-center gap-2 shrink-0"
          >
            <span>View Policies Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
