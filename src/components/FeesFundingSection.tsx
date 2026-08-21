import React, { useState } from 'react';
import { Sparkles, HelpCircle, CheckCircle2, ArrowRight, ExternalLink, Calculator, Calendar } from 'lucide-react';
import { nurseryConfig } from '../data/nurseryConfig';

interface FeesFundingSectionProps {
  onOpenEnquiry: () => void;
  onOpenTour: () => void;
}

export const FeesFundingSection: React.FC<FeesFundingSectionProps> = ({ onOpenEnquiry, onOpenTour }) => {
  const [selectedAgeBand, setSelectedAgeBand] = useState<'under2' | 'twoYears' | 'threeToFour'>('threeToFour');

  const getFundingAdvice = () => {
    switch (selectedAgeBand) {
      case 'under2':
        return {
          title: 'Eligible 9m+ Working Parent Funding (15 Hours)',
          desc: 'Eligible working parents of children from 9 months old may receive up to 15 hours of funded childcare per week during term time (or stretched across the full year).',
          taxFree: 'Eligible for UK Tax-Free Childcare saving up to £2,000/year.'
        };
      case 'twoYears':
        return {
          title: '2-Year-Old Working Parent & Targeted Funding (15 Hours)',
          desc: 'Eligible working parents as well as families receiving qualifying support can access 15 hours of government-funded Early Years provision.',
          taxFree: 'Combined with Tax-Free Childcare for additional fee savings.'
        };
      case 'threeToFour':
        return {
          title: '3 & 4-Year-Old Universal (15 Hrs) & Extended (30 Hrs) Funding',
          desc: 'All 3 & 4-year-olds receive 15 universal funded hours from the term after their 3rd birthday. Eligible working parents can access up to 30 funded hours per week.',
          taxFree: 'Compatible with Tax-Free Childcare and workplace nursery schemes.'
        };
    }
  };

  const advice = getFundingAdvice();

  return (
    <section id="fees" className="py-20 lg:py-28 bg-[#FFFDF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4CF] border border-[#F5CB59]/40 text-[#8C6B00] text-xs sm:text-sm font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#F5CB59]" />
            <span>Transparent & Supportive Childcare</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            Clear information about fees and funded childcare
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            We are committed to helping families make full use of UK government childcare funding, Tax-Free Childcare, and employer voucher schemes to make exceptional nursery education accessible.
          </p>
        </div>

        {/* 3 Main Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: Nursery Fees */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#DDF4F2] text-[#087681] flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#263638] mb-2">
                Nursery Fees & Sessions
              </h3>
              <p className="text-xs sm:text-sm text-[#657477] leading-relaxed mb-4">
                We offer flexible full-day and core sessional patterns. To receive our up-to-date schedule of fees and current session availability tailored to your requirements, please get in touch with our team.
              </p>
              
              <div className="space-y-2 pt-3 border-t border-[#F0F5F5] text-xs font-semibold text-[#263638]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159EAA]" />
                  <span>Full-Day Care Options</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159EAA]" />
                  <span>Morning & Afternoon Sessions</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159EAA]" />
                  <span>Monthly Invoicing with Direct Debit</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenEnquiry}
              className="mt-6 w-full py-3 rounded-xl bg-[#DDF4F2] text-[#087681] font-bold text-xs hover:bg-[#159EAA] hover:text-white transition-colors cursor-pointer"
            >
              Request Current Fee Sheet
            </button>
          </div>

          {/* Card 2: Government Funded Childcare */}
          <div className="bg-[#FFFDF8] rounded-3xl p-6 sm:p-7 border-2 border-[#159EAA]/40 shadow-nursery hover:shadow-nursery-hover transition-all flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#159EAA] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl">
              Gov Support
            </div>
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center mb-4">
                <Calculator className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#263638] mb-2">
                15 & 30 Funded Hours
              </h3>
              <p className="text-xs sm:text-sm text-[#657477] leading-relaxed mb-4">
                We accept government funded hours for eligible 9-month-olds, 2-year-olds, and 3-to-4-year-olds. We can assist you in verifying your eligibility code and structuring funded sessions.
              </p>

              <div className="space-y-2 pt-3 border-t border-[#F0F5F5] text-xs font-semibold text-[#263638]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159EAA]" />
                  <span>15 Hours for Eligible 9m+ & 2y</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159EAA]" />
                  <span>15 Universal Hours for 3–4y</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159EAA]" />
                  <span>30 Extended Hours for 3–4y</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenEnquiry}
              className="mt-6 w-full py-3 rounded-xl bg-[#159EAA] text-white font-bold text-xs shadow-teal-glow hover:bg-[#087681] transition-colors cursor-pointer"
            >
              Enquire with Childcare Code
            </button>
          </div>

          {/* Card 3: Tax-Free Childcare & Inclusions */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FBE4E7] text-[#C24151] flex items-center justify-center mb-4">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-[#263638] mb-2">
                Tax-Free & What's Included
              </h3>
              <p className="text-xs sm:text-sm text-[#657477] leading-relaxed mb-4">
                Save up to 20% on your nursery fees through the UK Tax-Free Childcare scheme (up to £500 every 3 months per child).
              </p>

              <div className="space-y-2 pt-3 border-t border-[#F0F5F5] text-xs font-semibold text-[#263638]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159EAA]" />
                  <span>All Fresh Chef-Cooked Meals</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159EAA]" />
                  <span>Morning & Afternoon Healthy Snacks</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#159EAA]" />
                  <span>Enrichment & Outdoor Garden Play</span>
                </div>
              </div>
            </div>

            <a
              href="https://www.childcarechoices.gov.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full py-3 rounded-xl border border-[#E2ECEB] hover:bg-[#FFF4CF]/50 text-[#263638] font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <span>Check Official Gov Guidance</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#8C6B00]" />
            </a>
          </div>

        </div>

        {/* Interactive Funding Eligibility Selector Box */}
        <div className="bg-[#FFF9EE] rounded-[32px] p-6 sm:p-8 border border-[#F5CB59]/40 shadow-xs">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            
            <div className="space-y-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#8C6B00]">
                <Calculator className="w-4 h-4" />
                <span>Quick Funding Helper</span>
              </div>
              <h4 className="font-display font-bold text-xl sm:text-2xl text-[#263638]">
                What funding might your child be eligible for?
              </h4>
              <p className="text-xs sm:text-sm text-[#657477]">
                Select your child's age group to see applicable UK Early Years schemes:
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedAgeBand('under2')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedAgeBand === 'under2'
                    ? 'bg-[#087681] text-white shadow-xs'
                    : 'bg-white text-[#263638] border border-[#E2ECEB]'
                }`}
              >
                Baby (9m – 23m)
              </button>
              <button
                onClick={() => setSelectedAgeBand('twoYears')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedAgeBand === 'twoYears'
                    ? 'bg-[#087681] text-white shadow-xs'
                    : 'bg-white text-[#263638] border border-[#E2ECEB]'
                }`}
              >
                Toddler (2 Years)
              </button>
              <button
                onClick={() => setSelectedAgeBand('threeToFour')}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedAgeBand === 'threeToFour'
                    ? 'bg-[#087681] text-white shadow-xs'
                    : 'bg-white text-[#263638] border border-[#E2ECEB]'
                }`}
              >
                Pre-School (3 – 4 Years)
              </button>
            </div>

          </div>

          <div className="mt-6 pt-6 border-t border-[#F5CB59]/30 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-8 space-y-1">
              <div className="font-display font-bold text-base text-[#087681]">{advice.title}</div>
              <p className="text-xs text-[#263638] leading-relaxed">{advice.desc}</p>
              <p className="text-xs text-[#657477]">{advice.taxFree}</p>
            </div>
            <div className="md:col-span-4 flex justify-end">
              <button
                onClick={onOpenEnquiry}
                className="w-full md:w-auto px-6 py-3 rounded-full bg-[#F27D88] hover:bg-[#e26975] text-white font-bold text-xs shadow-coral-glow transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Ask Us About This Funding</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
