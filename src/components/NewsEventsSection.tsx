import React from 'react';
import { Calendar, ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { nurseryImages } from '../data/nurseryConfig';
import { useCMS } from '../context/CMSContext';

interface NewsEventsSectionProps {
  onOpenEnquiry: () => void;
}

export const NewsEventsSection: React.FC<NewsEventsSectionProps> = ({ onOpenEnquiry }) => {
  const { news } = useCMS();

  const getImageForNews = (idx: number, postImg?: string) => {
    if (postImg) return postImg;
    switch (idx) {
      case 0: return nurseryImages.outdoor;
      case 1: return nurseryImages.toddlers;
      case 2: return nurseryImages.preschool;
      default: return nurseryImages.hero;
    }
  };

  return (
    <section id="news" className="py-20 lg:py-28 bg-[#FFFDF8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4CF] border border-[#F5CB59]/30 text-[#8C6B00] text-xs sm:text-sm font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#F5CB59]" />
            <span>Nursery Articles & Updates</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            News from our little stars
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            Helpful insights, Early Years parenting guidance, and highlights from our creative seasonal adventures.
          </p>
        </div>

        {/* 3 News Editorial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {news.map((post, idx) => (
            <article
              key={post.id}
              className="group bg-white rounded-3xl overflow-hidden border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={getImageForNews(idx, post.image)}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/95 backdrop-blur-xs text-[#087681] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                      {post.tag}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-xs text-[#657477]">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#159EAA]" />
                      {post.date}
                    </span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-[#263638] group-hover:text-[#159EAA] transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#657477] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={onOpenEnquiry}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#159EAA] group-hover:text-[#087681] cursor-pointer"
                >
                  <span>Read full guidance</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
