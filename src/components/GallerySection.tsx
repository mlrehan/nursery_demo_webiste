import React, { useState } from 'react';
import { Sparkles, X, ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { GalleryImageItem } from '../types';
import { resolveImageUrl, handleImageError } from '../utils/imageUtils';
import { nurseryImages } from '../data/nurseryConfig';

export const GallerySection: React.FC = () => {
  const { gallery } = useCMS();
  const [activeCategory, setActiveCategory] = useState<'all' | 'learning' | 'creative' | 'outdoors' | 'spaces' | 'meals'>('all');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const displayItems = (gallery && gallery.length > 0) ? gallery : [];

  const filteredItems = activeCategory === 'all'
    ? displayItems
    : displayItems.filter(item => item.category === activeCategory);

  const openLightbox = (index: number) => {
    setActiveLightboxIndex(index);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex((activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FFF9EE]/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4CF] border border-[#F5CB59]/30 text-[#8C6B00] text-xs sm:text-sm font-bold">
            <Sparkles className="w-3.5 h-3.5 text-[#F5CB59]" />
            <span>A Glimpse into Nursery Life</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#263638]">
            Little moments, big memories
          </h2>

          <p className="text-[#657477] text-base sm:text-lg leading-relaxed">
            Take a visual tour through our daily adventures, sensory learning tables, outdoor explorations, and happy lunchtime gatherings.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {[
              { id: 'all', label: 'All Photos' },
              { id: 'learning', label: 'Books & Learning' },
              { id: 'creative', label: 'Creative & Sensory' },
              { id: 'outdoors', label: 'Outdoor Garden' },
              { id: 'spaces', label: 'Cosy Rooms' },
              { id: 'meals', label: 'Fresh Food' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === tab.id
                    ? 'bg-[#159EAA] text-white shadow-xs'
                    : 'bg-white text-[#657477] hover:bg-[#DDF4F2] border border-[#E2ECEB]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => openLightbox(idx)}
              className="group relative rounded-3xl overflow-hidden bg-white border border-[#E2ECEB] shadow-nursery hover:shadow-nursery-hover hover:-translate-y-1.5 transition-all duration-300 cursor-pointer aspect-4/3"
            >
              <img
                src={resolveImageUrl(item.src, nurseryImages.hero)}
                alt={item.alt}
                onError={(e) => handleImageError(e, nurseryImages.hero)}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Hover overlay with caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#263638]/80 via-[#263638]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#F5CB59] mb-1">
                  {item.category}
                </span>
                <p className="text-xs sm:text-sm font-semibold leading-snug">
                  {item.caption}
                </p>
                <div className="mt-2 flex items-center gap-1 text-[11px] text-teal-200">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Click to expand</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeLightboxIndex !== null && (
        <div 
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors cursor-pointer z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            onClick={prevImage}
            className="absolute left-4 sm:left-8 p-3 rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors cursor-pointer z-50"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={nextImage}
            className="absolute right-4 sm:right-8 p-3 rounded-full bg-white/20 text-white hover:bg-white/40 transition-colors cursor-pointer z-50"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Lightbox Content Container */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="max-w-4xl max-h-[85vh] flex flex-col items-center justify-center bg-transparent"
          >
            <img
              src={resolveImageUrl(filteredItems[activeLightboxIndex].src, nurseryImages.hero)}
              alt={filteredItems[activeLightboxIndex].alt}
              onError={(e) => handleImageError(e, nurseryImages.hero)}
              className="max-w-full max-h-[70vh] rounded-2xl object-contain shadow-2xl border-2 border-white/20"
              referrerPolicy="no-referrer"
            />
            <div className="mt-4 text-center text-white space-y-1">
              <p className="text-sm sm:text-base font-semibold">
                {filteredItems[activeLightboxIndex].caption}
              </p>
              <span className="text-xs text-white/60">
                Photo {activeLightboxIndex + 1} of {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
