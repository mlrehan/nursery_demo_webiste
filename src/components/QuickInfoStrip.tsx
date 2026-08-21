import React from 'react';
import { Baby, Clock, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { nurseryConfig } from '../data/nurseryConfig';

interface QuickInfoStripProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenTour: () => void;
  onOpenEnquiry: () => void;
}

export const QuickInfoStrip: React.FC<QuickInfoStripProps> = ({
  onNavigateSection,
  onOpenTour,
  onOpenEnquiry
}) => {
  return (
    <section className="relative z-20 -mt-8 sm:-mt-12 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Ages */}
        <div 
          onClick={() => onNavigateSection('rooms')}
          className="group bg-white rounded-3xl p-5 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FBE4E7] text-[#C24151] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Baby className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#C24151] bg-[#FBE4E7]/60 px-2.5 py-1 rounded-full">
                3m – 5 yrs
              </span>
            </div>
            <h2 className="font-display font-bold text-lg text-[#263638] group-hover:text-[#159EAA] transition-colors">
              Ages We Care For
            </h2>
            <p className="text-xs text-[#657477] mt-1 leading-relaxed">
              Tailored rooms for Babies, Toddlers, and Pre-School children with dedicated key practitioners.
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#159EAA] mt-4 pt-3 border-t border-[#F0F5F5]">
            <span>Explore our 3 rooms</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Card 2: Hours */}
        <div 
          onClick={() => onNavigateSection('routine')}
          className="group bg-white rounded-3xl p-5 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-2xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Clock className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#087681] bg-[#DDF4F2] px-2.5 py-1 rounded-full">
                Mon – Fri
              </span>
            </div>
            <h2 className="font-display font-bold text-lg text-[#263638] group-hover:text-[#159EAA] transition-colors">
              Opening Hours
            </h2>
            <p className="text-xs text-[#657477] mt-1 leading-relaxed">
              Full-day care, morning and afternoon sessions structured to support working London parents.
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#159EAA] mt-4 pt-3 border-t border-[#F0F5F5]">
            <span>View daily schedule</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Card 3: Funding */}
        <div 
          onClick={() => onNavigateSection('fees')}
          className="group bg-white rounded-3xl p-5 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C6B00] bg-[#FFF4CF] px-2.5 py-1 rounded-full">
                15 & 30 Hrs
              </span>
            </div>
            <h2 className="font-display font-bold text-lg text-[#263638] group-hover:text-[#159EAA] transition-colors">
              Fees & Funding
            </h2>
            <p className="text-xs text-[#657477] mt-1 leading-relaxed">
              Accepting 15 & 30 hours UK government childcare funding, Tax-Free Childcare, and vouchers.
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#159EAA] mt-4 pt-3 border-t border-[#F0F5F5]">
            <span>Check funding eligibility</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Card 4: Tour CTA */}
        <div 
          onClick={onOpenTour}
          className="group bg-gradient-to-br from-[#159EAA] to-[#087681] text-white rounded-3xl p-5 shadow-teal-glow hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 rounded-2xl bg-white/20 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                <Calendar className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-white bg-white/20 px-2.5 py-1 rounded-full">
                Book a Visit
              </span>
            </div>
            <h2 className="font-display font-bold text-lg text-white">
              Personalised Tour
            </h2>
            <p className="text-xs text-teal-50 mt-1 leading-relaxed">
              Experience our classrooms, meet our team, and see our happy children learning in action.
            </p>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-[#FFF4CF] mt-4 pt-3 border-t border-white/20">
            <span>Schedule your visit today</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

      </div>
    </section>
  );
};
