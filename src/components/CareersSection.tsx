import React from 'react';
import { Award, Heart, GraduationCap, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { teamRolesData } from '../data/nurseryConfig';

interface CareersSectionProps {
  onOpenEnquiry: () => void;
}

export const CareersSection: React.FC<CareersSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="careers" className="py-20 lg:py-28 bg-[#FFF9EE]/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4CF] border border-[#F5CB59]/30 text-[#8C6B00] text-xs sm:text-sm font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#F5CB59]" />
            <span>Join Our Dedicated Team</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            Help little stars shine
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            We are always excited to connect with qualified, passionate, and nurturing Early Years Educators, Room Leaders, and Apprentices who share our commitment to exceptional childcare.
          </p>
        </div>

        {/* Roles Structure Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {teamRolesData.map((role, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#159EAA] bg-[#DDF4F2] px-2.5 py-1 rounded-full">
                  {role.category}
                </span>

                <h3 className="font-display font-bold text-lg text-[#263638] mt-3 mb-2 leading-snug">
                  {role.roleTitle}
                </h3>

                <div className="text-[11px] font-semibold text-[#8C6B00] mb-3">
                  {role.qualificationFocus}
                </div>

                <p className="text-xs text-[#657477] leading-relaxed mb-4 italic">
                  "{role.philosophy}"
                </p>

                <div className="space-y-1.5 pt-3 border-t border-[#F0F5F5]">
                  {role.responsibilities.map((resp, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-1.5 text-[11px] text-[#263638]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#159EAA] shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recruitment CTA Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E2ECEB] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="font-display font-bold text-xl text-[#263638]">
              Interested in joining our Early Years team in London?
            </h4>
            <p className="text-xs text-[#657477]">
              Send your CV or career enquiry directly to our nursery management.
            </p>
          </div>

          <button
            onClick={onOpenEnquiry}
            className="px-7 py-3.5 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-xs sm:text-sm shadow-teal-glow transition-all cursor-pointer flex items-center gap-2 shrink-0"
          >
            <span>Send Careers Enquiry</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
