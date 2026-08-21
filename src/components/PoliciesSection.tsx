import React, { useState } from 'react';
import { FileText, Download, ShieldCheck, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

interface PoliciesSectionProps {
  onOpenEnquiry: () => void;
}

export const PoliciesSection: React.FC<PoliciesSectionProps> = ({ onOpenEnquiry }) => {
  const { policies } = useCMS();
  const [requestedDocTitle, setRequestedDocTitle] = useState<string | null>(null);

  const handleRequestDoc = (title: string) => {
    setRequestedDocTitle(title);
    setTimeout(() => {
      setRequestedDocTitle(null);
    }, 3500);
  };

  return (
    <section id="policies" className="py-20 lg:py-28 bg-[#FFFDF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DDF4F2] border border-[#159EAA]/20 text-[#087681] text-xs sm:text-sm font-bold">
            <FileText className="w-3.5 h-3.5 text-[#159EAA]" />
            <span>Transparency & Governance</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            Nursery policies & important information
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            Our comprehensive statutory policies uphold the highest standards of safety, inclusion, food hygiene, data protection, and Early Years care.
          </p>
        </div>

        {/* Success toast if requested */}
        {requestedDocTitle && (
          <div className="max-w-md mx-auto mb-8 p-4 rounded-2xl bg-[#E7F5E9] border border-[#48BB78]/40 text-[#2E7D32] text-xs font-bold flex items-center gap-3 animate-in fade-in duration-200">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>
              Copy of <strong>"{requestedDocTitle}"</strong> requested. Our administration team will email you the latest PDF.
            </span>
          </div>
        )}

        {/* Policies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {policies.map((policy) => (
            <div
              key={policy.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold text-[#159EAA] bg-[#DDF4F2] px-2.5 py-0.5 rounded-full">
                    {policy.category}
                  </span>
                  <span className="text-[10px] text-[#657477] font-medium">
                    {policy.lastReviewed}
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-[#263638] mb-2 leading-snug">
                  {policy.title}
                </h3>

                <p className="text-xs text-[#657477] leading-relaxed">
                  {policy.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#F0F5F5] flex items-center justify-between">
                <button
                  onClick={() => handleRequestDoc(policy.title)}
                  className="text-xs font-bold text-[#087681] hover:text-[#159EAA] flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Request PDF Copy</span>
                </button>
                <span className="text-[10px] text-[#8C6B00] bg-[#FFF4CF] px-2 py-0.5 rounded-md font-semibold">
                  Official Standard
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
