import React from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Heart, 
  ShieldCheck, 
  Sparkles, 
  ArrowUp,
  Facebook,
  Instagram,
  Linkedin,
  Calendar,
  Lock
} from 'lucide-react';
import { BrandLogo } from './DecorativeShapes';
import { useCMS } from '../context/CMSContext';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenTourModal: () => void;
  onOpenEnquiryModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onOpenTourModal,
  onOpenEnquiryModal
}) => {
  const { settings, setIsLoginModalOpen, currentUser } = useCMS();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerVariant = settings.footerVariant || 'default';
  const footerBg = settings.footerBg || '#087681';
  const footerTextColor = settings.footerTextColor || '#FFFFFF';

  // -------------------------------------------------------------
  // VARIANT 1: Default / Columns 4 (Approved Nursery Layout)
  // -------------------------------------------------------------
  if (footerVariant === 'default' || footerVariant === 'columns_4') {
    return (
      <footer 
        id="site-footer"
        style={{ backgroundColor: footerBg, color: footerTextColor }}
        className="pt-16 pb-12 border-t border-[#065b64] text-sm relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
          
          {/* Top Row: Brand & Quick Contact Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white p-3 rounded-2xl inline-block shadow-md">
                <BrandLogo />
              </div>
              <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                A warm, safe and nurturing London Early Years haven. Empowering babies, toddlers and pre-schoolers to discover their unique brilliance through loving relationships and playful discovery.
              </p>
              <div className="flex items-center gap-3 pt-2">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" aria-label="Facebook">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" aria-label="Instagram">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {/* Col 1 */}
              <div>
                <h4 className="font-bold text-white mb-4 text-base font-heading">Our Nursery</h4>
                <ul className="space-y-2.5 text-white/80 text-xs">
                  <li><button onClick={() => onNavigateSection('about')} className="hover:text-white transition-colors cursor-pointer">About Falgoon</button></li>
                  <li><button onClick={() => onNavigateSection('rooms-babies')} className="hover:text-white transition-colors cursor-pointer">Little Stars (3–18m)</button></li>
                  <li><button onClick={() => onNavigateSection('rooms-toddlers')} className="hover:text-white transition-colors cursor-pointer">Shining Toddlers (18m–3y)</button></li>
                  <li><button onClick={() => onNavigateSection('rooms-preschool')} className="hover:text-white transition-colors cursor-pointer">Bright Futures (3–5y)</button></li>
                  <li><button onClick={() => onNavigateSection('careers')} className="hover:text-white transition-colors cursor-pointer">Careers & Team</button></li>
                </ul>
              </div>

              {/* Col 2 */}
              <div>
                <h4 className="font-bold text-white mb-4 text-base font-heading">Learning & Care</h4>
                <ul className="space-y-2.5 text-white/80 text-xs">
                  <li><button onClick={() => onNavigateSection('eyfs')} className="hover:text-white transition-colors cursor-pointer">EYFS Curriculum (7 Areas)</button></li>
                  <li><button onClick={() => onNavigateSection('routine')} className="hover:text-white transition-colors cursor-pointer">Daily Rhythm & Routine</button></li>
                  <li><button onClick={() => onNavigateSection('meals')} className="hover:text-white transition-colors cursor-pointer">Fresh Nutrition & Menus</button></li>
                  <li><button onClick={() => onNavigateSection('outdoor')} className="hover:text-white transition-colors cursor-pointer">Outdoor Sensory Garden</button></li>
                  <li><button onClick={() => onNavigateSection('gallery')} className="hover:text-white transition-colors cursor-pointer">Photo Gallery</button></li>
                </ul>
              </div>

              {/* Col 3 */}
              <div>
                <h4 className="font-bold text-white mb-4 text-base font-heading">Parents & Fees</h4>
                <ul className="space-y-2.5 text-white/80 text-xs">
                  <li><button onClick={() => onNavigateSection('fees')} className="hover:text-white transition-colors cursor-pointer">Fees & 15/30h Funding</button></li>
                  <li><button onClick={() => onNavigateSection('admissions')} className="hover:text-white transition-colors cursor-pointer">4-Step Admissions</button></li>
                  <li><button onClick={() => onNavigateSection('faqs')} className="hover:text-white transition-colors cursor-pointer">Help & FAQs</button></li>
                  <li><button onClick={() => onNavigateSection('testimonials')} className="hover:text-white transition-colors cursor-pointer">Parent Reviews</button></li>
                  <li><button onClick={() => onNavigateSection('parents')} className="hover:text-white transition-colors cursor-pointer">Parent Partnership</button></li>
                </ul>
              </div>

              {/* Col 4 */}
              <div>
                <h4 className="font-bold text-white mb-4 text-base font-heading">Safeguarding & Trust</h4>
                <ul className="space-y-2.5 text-white/80 text-xs">
                  <li><button onClick={() => onNavigateSection('safeguarding')} className="hover:text-white transition-colors cursor-pointer">Safeguarding & Safety</button></li>
                  <li><button onClick={() => onNavigateSection('policies')} className="hover:text-white transition-colors cursor-pointer">Statutory Policies</button></li>
                  <li><button onClick={() => onNavigateSection('news')} className="hover:text-white transition-colors cursor-pointer">News & Term Dates</button></li>
                  <li><button onClick={() => onNavigateSection('location')} className="hover:text-white transition-colors cursor-pointer">London Location</button></li>
                  <li><button onClick={onOpenTourModal} className="text-[#F5CB59] font-bold hover:underline cursor-pointer">Book a Tour</button></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright & Staff Access */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
            <p>{settings.footerCopyright || '© 2026 Falgoon Little Star Nursery. All Rights Reserved. Registered in England & Wales.'}</p>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsLoginModalOpen(true)}
                className="hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Lock className="w-3 h-3 text-[#F5CB59]" />
                <span>{currentUser ? `${currentUser.role.displayName} Active` : 'Staff & Parent Portal'}</span>
              </button>
              
              <button 
                onClick={scrollToTop}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </footer>
    );
  }

  // -------------------------------------------------------------
  // VARIANT 2: Centered Modern Footer
  // -------------------------------------------------------------
  if (footerVariant === 'centered') {
    return (
      <footer 
        id="site-footer"
        style={{ backgroundColor: footerBg, color: footerTextColor }}
        className="py-12 border-t border-[#065b64] text-center"
      >
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <div className="bg-white p-3 rounded-2xl inline-block shadow-md">
            <BrandLogo />
          </div>
          <p className="text-white/80 text-sm max-w-xl mx-auto">
            {settings.tagline || 'Little beginnings. Bright futures.'}
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/90">
            <button onClick={() => onNavigateSection('about')} className="hover:underline">About</button>
            <button onClick={() => onNavigateSection('rooms')} className="hover:underline">Rooms</button>
            <button onClick={() => onNavigateSection('eyfs')} className="hover:underline">EYFS</button>
            <button onClick={() => onNavigateSection('fees')} className="hover:underline">Fees</button>
            <button onClick={() => onNavigateSection('safeguarding')} className="hover:underline">Safeguarding</button>
            <button onClick={onOpenTourModal} className="text-[#F5CB59] font-bold">Book a Tour</button>
          </div>
          <p className="text-xs text-white/60 pt-4 border-t border-white/10">
            {settings.footerCopyright}
          </p>
        </div>
      </footer>
    );
  }

  // -------------------------------------------------------------
  // VARIANT 3: Minimal Single Bar Footer
  // -------------------------------------------------------------
  return (
    <footer 
      id="site-footer"
      style={{ backgroundColor: footerBg, color: footerTextColor }}
      className="py-6 border-t border-[#065b64] text-xs text-white/80"
    >
      <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span>{settings.footerCopyright}</span>
        <div className="flex items-center gap-4">
          <button onClick={() => setIsLoginModalOpen(true)} className="hover:underline text-[#F5CB59]">
            Staff Portal
          </button>
          <button onClick={scrollToTop} className="p-1 rounded bg-white/10 hover:bg-white/20">
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
