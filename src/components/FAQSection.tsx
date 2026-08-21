import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Search, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

interface FAQSectionProps {
  onOpenEnquiry: () => void;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ onOpenEnquiry }) => {
  const { faqs } = useCMS();
  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id || null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredFaqs = faqs.filter((item) => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-20 lg:py-28 bg-[#FFFDF8] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DDF4F2] border border-[#159EAA]/20 text-[#087681] text-xs sm:text-sm font-bold">
            <HelpCircle className="w-3.5 h-3.5 text-[#159EAA]" />
            <span>Common Questions</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            Frequently asked questions
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            Everything you need to know about nursery routines, settling in, government funding, meals, and booking visits.
          </p>

          {/* Search bar & filter pills */}
          <div className="pt-4 space-y-3">
            <div className="relative max-w-md mx-auto">
              <Search className="w-4 h-4 text-[#657477] absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search questions (e.g. funding, settling in, meals)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm rounded-full border border-[#E2ECEB] bg-white focus:outline-none focus:ring-2 focus:ring-[#159EAA] shadow-xs"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {[
                { id: 'all', label: 'All Questions' },
                { id: 'settling', label: 'Settling & Visits' },
                { id: 'fees', label: 'Fees & Funding' },
                { id: 'learning', label: 'Learning & Key Person' },
                { id: 'health', label: 'Meals & Health' },
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#087681] text-white shadow-xs'
                      : 'bg-[#F4FBFA] text-[#657477] hover:bg-[#DDF4F2]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen ? 'bg-[#FFFDF8] border-[#159EAA] shadow-md' : 'bg-white border-[#E2ECEB] hover:border-[#159EAA]/40'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full text-left p-5 sm:p-6 font-display font-bold text-base sm:text-lg text-[#263638] flex items-center justify-between gap-4 cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.question}</span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'bg-[#159EAA] text-white rotate-180' : 'bg-[#DDF4F2] text-[#087681]'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-6 sm:px-6 text-sm text-[#657477] leading-relaxed border-t border-[#F0F5F5] pt-4 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-10 bg-white rounded-2xl border border-[#E2ECEB] p-6 text-sm text-[#657477]">
              No questions found matching your search. Please reach out to our team below!
            </div>
          )}
        </div>

        {/* Still have a question banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#FFF9EE] border border-[#F5CB59]/30 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-[#263638]">
                Still have a question?
              </h3>
              <p className="text-xs text-[#657477]">
                Our admissions team is here to help with any queries regarding places, funding or routines.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenEnquiry}
            className="px-6 py-3 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-xs sm:text-sm shadow-teal-glow transition-all cursor-pointer flex items-center gap-2 shrink-0"
          >
            <span>Ask Us Directly</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
