import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Clock, 
  Calendar, 
  ChevronDown, 
  Menu, 
  X, 
  Sparkles, 
  Baby, 
  Smile, 
  GraduationCap, 
  BookOpen, 
  ShieldCheck, 
  Utensils, 
  Compass, 
  HelpCircle, 
  FileText,
  MapPin,
  ArrowRight,
  ShieldAlert,
  User,
  Heart,
  Crown,
  LayoutGrid
} from 'lucide-react';
import { BrandLogo } from './DecorativeShapes';
import { useCMS } from '../context/CMSContext';

interface HeaderProps {
  onOpenTourModal?: () => void;
  onOpenEnquiryModal?: () => void;
  onOpenTour?: () => void;
  onOpenEnquiry?: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onOpenTourModal, 
  onOpenEnquiryModal,
  onOpenTour,
  onOpenEnquiry,
  onNavigateSection 
}) => {
  const { 
    settings, 
    currentUser, 
    currentRole, 
    activeView, 
    setActiveView, 
    setIsLoginModalOpen 
  } = useCMS();

  const handleOpenTour = onOpenTourModal || onOpenTour || (() => {});
  const handleOpenEnquiry = onOpenEnquiryModal || onOpenEnquiry || (() => {});

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  const headerVariant = settings.headerVariant || 'default';
  const isSticky = settings.headerSticky !== false;

  // Render Role Portal Button Label
  const getRoleButton = () => {
    if (currentUser) {
      if (currentUser.role.name === 'platform_admin') {
        return (
          <button
            onClick={() => setActiveView(activeView === 'admin' ? 'public' : 'admin')}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#263638] text-white hover:bg-[#159EAA] text-[11px] font-bold transition-all shadow-xs cursor-pointer"
            title="Platform Admin Dashboard"
          >
            <Crown className="w-3 h-3 text-[#F5CB59]" />
            <span>Admin CMS</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#48BB78] animate-pulse" />
          </button>
        );
      }
      if (currentUser.role.name === 'guardian') {
        return (
          <button
            onClick={() => setActiveView(activeView === 'guardian' ? 'public' : 'guardian')}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#087681] text-white hover:bg-[#159EAA] text-[11px] font-bold transition-all shadow-xs cursor-pointer"
            title="Guardian Parent Portal"
          >
            <Heart className="w-3 h-3 text-[#F5CB59]" />
            <span>Parent Portal</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#48BB78] animate-pulse" />
          </button>
        );
      }
      if (currentUser.role.name === 'tutor') {
        return (
          <button
            onClick={() => setActiveView(activeView === 'tutor' ? 'public' : 'tutor')}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2B6CB0] text-white hover:bg-[#159EAA] text-[11px] font-bold transition-all shadow-xs cursor-pointer"
            title="Tutor Staff Dashboard"
          >
            <GraduationCap className="w-3 h-3 text-[#F5CB59]" />
            <span>Tutor Staff</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#48BB78] animate-pulse" />
          </button>
        );
      }
    }

    return (
      <button
        onClick={() => setIsLoginModalOpen(true)}
        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#263638] text-white hover:bg-[#159EAA] text-[11px] font-bold transition-all shadow-xs cursor-pointer"
        title="Sign In to Nursery Portal"
      >
        <User className="w-3 h-3 text-[#F5CB59]" />
        <span>Staff & Parent Sign In</span>
      </button>
    );
  };

  return (
    <header className={`${isSticky ? 'sticky top-0' : 'relative'} z-40 w-full transition-all duration-300`}>
      {/* 1. Utility Top Bar */}
      <div 
        className="border-b text-xs py-1.5 px-4 sm:px-8 transition-all"
        style={{
          backgroundColor: '#FFF4CF',
          color: '#263638',
          borderColor: 'rgba(245, 203, 89, 0.3)'
        }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-medium">
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#F5CB59] text-white">
              <Sparkles className="w-3 h-3 text-[#8C6B00]" />
            </span>
            <span className="line-clamp-1">{settings.openingHoursDescription}</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-[#657477]">
            <a 
              href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 hover:text-[#087681] font-semibold text-[#087681] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#159EAA]" />
              <span>{settings.contactPhone}</span>
            </a>

            <button 
              onClick={() => handleNavClick('fees')}
              className="hover:text-[#087681] font-medium text-[#263638] hover:underline cursor-pointer"
            >
              Funded Hours Accepted
            </button>

            {getRoleButton()}

            <button
              onClick={() => setIsLoginModalOpen(true)}
              className="text-[11px] text-[#657477] hover:text-[#087681] underline cursor-pointer"
            >
              Switch Role
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar (With Variant Switching) */}
      <div 
        className={`backdrop-blur-md border-b transition-all duration-300 ${
          isScrolled ? 'py-2.5 shadow-md' : 'py-3.5'
        }`}
        style={{
          backgroundColor: settings.headerBg ? `${settings.headerBg}F2` : '#FFFDF8F2',
          borderColor: '#E2ECEB',
          color: settings.headerTextColor || '#263638'
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          {/* VARIANT A: Default Classic Nursery Layout */}
          {headerVariant === 'default' && (
            <div className="flex items-center justify-between">
              {/* Brand Logo */}
              <button 
                onClick={() => handleNavClick('hero')} 
                className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#159EAA] rounded-xl cursor-pointer"
                aria-label="Falgoon Little Star Nursery Home"
              >
                <BrandLogo />
              </button>

              {/* Desktop Navigation Links */}
              <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
                <button
                  onClick={() => handleNavClick('about')}
                  className="px-3 py-2 text-[15px] font-semibold text-[#263638] hover:text-[#159EAA] rounded-xl hover:bg-[#DDF4F2]/50 transition-all cursor-pointer"
                >
                  About Us
                </button>

                {/* Rooms Dropdown */}
                <div 
                  className="relative"
                  onMouseEnter={() => setActiveDropdown('rooms')}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    onClick={() => handleNavClick('rooms')}
                    className="flex items-center gap-1 px-3 py-2 text-[15px] font-semibold text-[#263638] hover:text-[#159EAA] rounded-xl hover:bg-[#DDF4F2]/50 transition-all cursor-pointer"
                  >
                    <span>Our Rooms</span>
                    <ChevronDown className={`w-4 h-4 text-[#657477] transition-transform duration-200 ${activeDropdown === 'rooms' ? 'rotate-180 text-[#159EAA]' : ''}`} />
                  </button>

                  {activeDropdown === 'rooms' && (
                    <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-[#E2ECEB] p-2.5 mt-1 animate-fadeIn z-50">
                      <button
                        onClick={() => handleNavClick('rooms-babies')}
                        className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FFF4CF]/50 text-left transition-colors cursor-pointer group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F5CB59]/30 text-[#8C6B00] flex items-center justify-center shrink-0">
                          <Baby className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-[#263638] group-hover:text-[#8C6B00]">Little Stars Baby Room</p>
                          <p className="text-xs text-[#657477]">3 to 18 months • 1:3 ratio</p>
                        </div>
                      </button>

                      <button
                        onClick={() => handleNavClick('rooms-toddlers')}
                        className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#DDF4F2]/50 text-left transition-colors cursor-pointer group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#159EAA]/20 text-[#087681] flex items-center justify-center shrink-0">
                          <Smile className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-[#263638] group-hover:text-[#087681]">Shining Toddlers Room</p>
                          <p className="text-xs text-[#657477]">18 months to 3 years • 1:4/1:5 ratio</p>
                        </div>
                      </button>

                      <button
                        onClick={() => handleNavClick('rooms-preschool')}
                        className="w-full flex items-start gap-3 p-2.5 rounded-xl hover:bg-[#FDECEE]/50 text-left transition-colors cursor-pointer group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#F27D88]/20 text-[#D94F5C] flex items-center justify-center shrink-0">
                          <GraduationCap className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-[#263638] group-hover:text-[#D94F5C]">Bright Futures Pre-School</p>
                          <p className="text-xs text-[#657477]">3 to 5 years • School readiness</p>
                        </div>
                      </button>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleNavClick('eyfs')}
                  className="px-3 py-2 text-[15px] font-semibold text-[#263638] hover:text-[#159EAA] rounded-xl hover:bg-[#DDF4F2]/50 transition-all cursor-pointer"
                >
                  Learning & EYFS
                </button>

                <button
                  onClick={() => handleNavClick('routine')}
                  className="px-3 py-2 text-[15px] font-semibold text-[#263638] hover:text-[#159EAA] rounded-xl hover:bg-[#DDF4F2]/50 transition-all cursor-pointer"
                >
                  Daily Rhythm
                </button>

                <button
                  onClick={() => handleNavClick('fees')}
                  className="px-3 py-2 text-[15px] font-semibold text-[#263638] hover:text-[#159EAA] rounded-xl hover:bg-[#DDF4F2]/50 transition-all cursor-pointer relative"
                >
                  <span>Fees & Funding</span>
                  <span className="ml-1.5 px-2 py-0.5 text-[11px] font-bold bg-[#E7F5E9] text-[#2E7D32] rounded-full">
                    15/30h
                  </span>
                </button>

                <button
                  onClick={() => handleNavClick('safeguarding')}
                  className="px-3 py-2 text-[15px] font-semibold text-[#263638] hover:text-[#159EAA] rounded-xl hover:bg-[#DDF4F2]/50 transition-all cursor-pointer"
                >
                  Safeguarding
                </button>
              </nav>

              {/* Action Buttons */}
              <div className="hidden lg:flex items-center gap-3">
                <button
                  onClick={() => handleOpenTour()}
                  className="px-5 py-2.5 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{settings.headerCtaLabel || 'Book a Tour'}</span>
                </button>

                <button
                  onClick={() => handleOpenEnquiry()}
                  className="px-4 py-2.5 rounded-full border-2 border-[#159EAA] text-[#087681] hover:bg-[#DDF4F2] font-bold text-sm transition-all cursor-pointer"
                >
                  Register Interest
                </button>
              </div>

              {/* Mobile Menu Button */}
              <div className="flex lg:hidden items-center gap-2">
                <button
                  onClick={() => handleOpenTour()}
                  className="px-3 py-1.5 rounded-full bg-[#159EAA] text-white font-bold text-xs shadow-xs"
                >
                  Tour
                </button>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 rounded-xl text-[#263638] hover:bg-[#DDF4F2] transition-colors"
                  aria-label="Toggle Menu"
                >
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          )}

          {/* VARIANT B: Centered Logo with Split Navigation */}
          {headerVariant === 'centered_logo' && (
            <div className="flex items-center justify-between">
              <nav className="hidden lg:flex items-center gap-2">
                <button onClick={() => handleNavClick('about')} className="px-3 py-1.5 text-sm font-semibold hover:text-[#159EAA]">About</button>
                <button onClick={() => handleNavClick('rooms')} className="px-3 py-1.5 text-sm font-semibold hover:text-[#159EAA]">Our Rooms</button>
                <button onClick={() => handleNavClick('eyfs')} className="px-3 py-1.5 text-sm font-semibold hover:text-[#159EAA]">EYFS</button>
              </nav>

              <button onClick={() => handleNavClick('hero')} className="text-center focus:outline-none">
                <BrandLogo />
              </button>

              <div className="hidden lg:flex items-center gap-3">
                <button onClick={() => handleNavClick('fees')} className="px-3 py-1.5 text-sm font-semibold hover:text-[#159EAA]">Fees & Funding</button>
                <button
                  onClick={() => handleOpenTour()}
                  className="px-4 py-2 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-xs shadow-md"
                >
                  {settings.headerCtaLabel || 'Book a Tour'}
                </button>
              </div>

              <div className="flex lg:hidden">
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          )}

          {/* VARIANT C: Minimal Header */}
          {headerVariant === 'minimal' && (
            <div className="flex items-center justify-between">
              <button onClick={() => handleNavClick('hero')} className="focus:outline-none">
                <BrandLogo />
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => handleOpenTour()}
                  className="px-5 py-2.5 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white font-bold text-sm shadow-md"
                >
                  {settings.headerCtaLabel || 'Book a Tour'}
                </button>
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2.5 rounded-xl border border-[#D5E2E1] hover:bg-[#DDF4F2]"
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
          )}

          {/* VARIANT D: Split Navigation Header */}
          {headerVariant === 'split_navigation' && (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <button onClick={() => handleNavClick('hero')} className="focus:outline-none">
                  <BrandLogo />
                </button>
                <nav className="hidden xl:flex items-center gap-1">
                  <button onClick={() => handleNavClick('about')} className="px-3 py-1.5 text-sm font-semibold hover:text-[#159EAA]">About</button>
                  <button onClick={() => handleNavClick('rooms')} className="px-3 py-1.5 text-sm font-semibold hover:text-[#159EAA]">Rooms</button>
                  <button onClick={() => handleNavClick('eyfs')} className="px-3 py-1.5 text-sm font-semibold hover:text-[#159EAA]">Curriculum</button>
                  <button onClick={() => handleNavClick('meals')} className="px-3 py-1.5 text-sm font-semibold hover:text-[#159EAA]">Meals</button>
                </nav>
              </div>

              <div className="hidden lg:flex items-center gap-3">
                <a href={`tel:${settings.contactPhone.replace(/\s+/g, '')}`} className="text-xs font-bold text-[#087681] mr-2">
                  📞 {settings.contactPhone}
                </a>
                <button
                  onClick={() => handleOpenTour()}
                  className="px-4 py-2 rounded-full bg-[#159EAA] text-white font-bold text-xs"
                >
                  {settings.headerCtaLabel || 'Book a Tour'}
                </button>
              </div>

              <div className="flex lg:hidden">
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2">
                  {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E2ECEB] p-6 max-h-[85vh] overflow-y-auto animate-fadeIn shadow-2xl">
          <div className="space-y-4">
            <div className="p-3 bg-[#FFF4CF] rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#263638]">Current Role</p>
                <p className="text-sm font-semibold text-[#087681]">{currentUser?.role.displayName || 'Visitor'}</p>
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsLoginModalOpen(true);
                }}
                className="px-3 py-1 rounded-full bg-[#263638] text-white text-xs font-bold"
              >
                Switch Role
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleNavClick('about')}
                className="p-3 rounded-xl bg-[#FFFDF8] border border-[#E2ECEB] text-left font-bold text-sm text-[#263638]"
              >
                About Us
              </button>
              <button
                onClick={() => handleNavClick('rooms')}
                className="p-3 rounded-xl bg-[#FFFDF8] border border-[#E2ECEB] text-left font-bold text-sm text-[#263638]"
              >
                Our Rooms
              </button>
              <button
                onClick={() => handleNavClick('eyfs')}
                className="p-3 rounded-xl bg-[#FFFDF8] border border-[#E2ECEB] text-left font-bold text-sm text-[#263638]"
              >
                Learning & EYFS
              </button>
              <button
                onClick={() => handleNavClick('routine')}
                className="p-3 rounded-xl bg-[#FFFDF8] border border-[#E2ECEB] text-left font-bold text-sm text-[#263638]"
              >
                Daily Routine
              </button>
              <button
                onClick={() => handleNavClick('fees')}
                className="p-3 rounded-xl bg-[#FFFDF8] border border-[#E2ECEB] text-left font-bold text-sm text-[#263638]"
              >
                Fees & Funding
              </button>
              <button
                onClick={() => handleNavClick('safeguarding')}
                className="p-3 rounded-xl bg-[#FFFDF8] border border-[#E2ECEB] text-left font-bold text-sm text-[#263638]"
              >
                Safeguarding
              </button>
            </div>

            <div className="pt-4 border-t border-[#E2ECEB] space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOpenTour();
                }}
                className="w-full py-3 rounded-full bg-[#159EAA] text-white font-bold text-sm shadow-md"
              >
                {settings.headerCtaLabel || 'Book a Tour'}
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOpenEnquiry();
                }}
                className="w-full py-3 rounded-full border-2 border-[#159EAA] text-[#087681] font-bold text-sm"
              >
                Register Interest
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
