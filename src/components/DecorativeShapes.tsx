import React from 'react';

export const StarIcon = ({ className = 'w-6 h-6 text-[#F5CB59]', fill = 'currentColor' }: { className?: string; fill?: string }) => (
  <svg viewBox="0 0 24 24" fill={fill} className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L14.8 8.6L22 9.3L16.6 14.1L18.2 21.2L12 17.5L5.8 21.2L7.4 14.1L2 9.3L9.2 8.6L12 2Z" stroke="currentColor" strokeWidth="0.5" strokeLinejoin="round" />
  </svg>
);

export const CloudShape = ({ className = 'w-24 h-16 text-white opacity-80' }: { className?: string }) => (
  <svg viewBox="0 0 100 60" fill="currentColor" className={className} xmlns="http://www.w3.org/2000/svg">
    <path d="M25 50C16.7157 50 10 43.2843 10 35C10 27.5303 15.4851 21.3418 22.6514 20.1772C24.4173 11.5161 32.0628 5 41.25 5C48.8143 5 55.3524 9.42944 58.2618 15.8286C60.4042 14.6644 62.8719 14 65.5 14C74.6127 14 82 21.3873 82 30.5C82 31.0664 81.9713 31.626 81.9152 32.1777C86.5888 34.0205 90 38.6186 90 44C90 51.1797 84.1797 57 77 57L25 50Z" />
  </svg>
);

export const WaveDivider = ({ fillColor = '#DDF4F2', className = 'w-full h-12' }: { fillColor?: string; className?: string }) => (
  <div className={`overflow-hidden leading-none ${className}`}>
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-full" fill={fillColor}>
      <path d="M0,0 C150,90 350,-40 500,60 C650,160 900,10 1200,40 L1200,120 L0,120 Z"></path>
    </svg>
  </div>
);

export const BrandLogo = ({ isLight = false }: { isLight?: boolean }) => (
  <div className="flex items-center gap-3 group select-none">
    <div className="relative flex items-center justify-center w-11 h-11 rounded-2xl bg-[#159EAA] shadow-sm group-hover:scale-105 transition-transform duration-300">
      <div className="absolute inset-0 bg-gradient-to-tr from-[#087681] to-[#159EAA] rounded-2xl opacity-90"></div>
      {/* Handcrafted Little Star Icon */}
      <svg className="w-7 h-7 text-[#F5CB59] relative z-10 drop-shadow-sm" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.5C12.5 2.5 13 3 13.3 3.8L15.4 8.7C15.6 9.1 16 9.4 16.5 9.5L21.7 10.1C22.6 10.2 23 11.3 22.3 11.9L18.4 15.3C18 15.6 17.8 16.1 18 16.6L19.1 21.7C19.3 22.6 18.3 23.3 17.5 22.8L12.9 20.1C12.4 19.8 11.8 19.8 11.4 20.1L6.7 22.8C5.9 23.3 4.9 22.6 5.1 21.7L6.2 16.6C6.3 16.1 6.2 15.6 5.8 15.3L1.9 11.9C1.2 11.3 1.6 10.2 2.5 10.1L7.7 9.5C8.2 9.4 8.6 9.1 8.8 8.7L10.9 3.8C11.2 3 11.7 2.5 12 2.5Z" />
        <circle cx="10" cy="11.5" r="1" fill="#263638" />
        <circle cx="14" cy="11.5" r="1" fill="#263638" />
        <path d="M10.5 14C11 14.7 13 14.7 13.5 14" stroke="#263638" strokeWidth="1" strokeLinecap="round" />
      </svg>
      {/* Tiny sprout leaf */}
      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#48BB78] rounded-full border-2 border-white shadow-xs"></span>
    </div>
    <div className="flex flex-col leading-tight">
      <div className="flex items-center gap-1">
        <span className={`font-display text-xl font-bold tracking-tight ${isLight ? 'text-white' : 'text-[#087681]'}`}>
          Falgoon
        </span>
        <span className="text-[#F27D88] font-display text-xl font-bold">Little Star</span>
      </div>
      <span className={`text-[11px] font-semibold tracking-wider uppercase ${isLight ? 'text-teal-100' : 'text-[#657477]'}`}>
        Day Nursery • London
      </span>
    </div>
  </div>
);
