import React, { useState } from 'react';
import { CMSProvider, useCMS } from './context/CMSContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuickInfoStrip } from './components/QuickInfoStrip';
import { AboutSection } from './components/AboutSection';
import { RoomsSection } from './components/RoomsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { EYFSSection } from './components/EYFSSection';
import { DailyRoutineSection } from './components/DailyRoutineSection';
import { MealsNutritionSection } from './components/MealsNutritionSection';
import { OutdoorPlaySection } from './components/OutdoorPlaySection';
import { SafeguardingSection } from './components/SafeguardingSection';
import { ParentPartnershipSection } from './components/ParentPartnershipSection';
import { FeesFundingSection } from './components/FeesFundingSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { SeasonalBanner } from './components/SeasonalBanner';
import { TourBookingSection } from './components/TourBookingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { GallerySection } from './components/GallerySection';
import { FAQSection } from './components/FAQSection';
import { NewsEventsSection } from './components/NewsEventsSection';
import { PoliciesSection } from './components/PoliciesSection';
import { CareersSection } from './components/CareersSection';
import { LocationSection } from './components/LocationSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { MultiStepEnquiryModal } from './components/MultiStepEnquiryModal';
import { CookieConsent } from './components/CookieConsent';
import { MobileStickyCTA } from './components/MobileStickyCTA';
import { LoginModal } from './components/auth/LoginModal';
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { GuardianDashboard } from './components/dashboards/GuardianDashboard';
import { TutorDashboard } from './components/dashboards/TutorDashboard';

function AppContent() {
  const { sections, activeView, isInitialized } = useCMS();
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);

  const handleOpenTour = () => {
    const el = document.getElementById('book-a-tour');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenEnquiry = () => {
    setIsEnquiryModalOpen(true);
  };

  const handleNavigateSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Role-Specific View Router
  if (activeView === 'admin') {
    return (
      <>
        <AdminDashboard />
        <LoginModal />
      </>
    );
  }

  if (activeView === 'guardian') {
    return (
      <>
        <GuardianDashboard />
        <LoginModal />
      </>
    );
  }

  if (activeView === 'tutor') {
    return (
      <>
        <TutorDashboard />
        <LoginModal />
      </>
    );
  }

  const renderSectionByKey = (sectionKey: string) => {
    const key = (sectionKey || '').trim().toLowerCase();
    switch (key) {
      case 'hero':
      case 'hero_banner':
        return (
          <Hero
            key="hero"
            onOpenTour={handleOpenTour}
            onOpenEnquiry={handleOpenEnquiry}
            onNavigateSection={handleNavigateSection}
          />
        );
      case 'quick_info':
      case 'quickinfo':
      case 'quick_info_strip':
        return <QuickInfoStrip key="quick_info" />;
      case 'about':
      case 'about_philosophy':
        return <AboutSection key="about" onOpenTour={handleOpenTour} />;
      case 'rooms':
      case 'rooms_showcase':
        return (
          <RoomsSection
            key="rooms"
            onOpenTour={handleOpenTour}
            onOpenEnquiry={handleOpenEnquiry}
          />
        );
      case 'facilities':
      case 'facilities_grid':
        return <FacilitiesSection key="facilities" onOpenTour={handleOpenTour} />;
      case 'eyfs':
      case 'eyfs_curriculum':
        return <EYFSSection key="eyfs" onOpenTour={handleOpenTour} />;
      case 'routines':
      case 'daily_routines':
      case 'daily_routine':
        return <DailyRoutineSection key="routines" />;
      case 'meals':
      case 'meals_nutrition':
        return <MealsNutritionSection key="meals" onOpenTour={handleOpenTour} />;
      case 'outdoor':
      case 'outdoor_play':
        return <OutdoorPlaySection key="outdoor" onOpenTour={handleOpenTour} />;
      case 'safeguarding':
      case 'safeguarding_security':
        return (
          <SafeguardingSection
            key="safeguarding"
            onNavigateSection={handleNavigateSection}
            onOpenTour={handleOpenTour}
          />
        );
      case 'parents':
      case 'parent_partnership':
        return (
          <ParentPartnershipSection
            key="parents"
            onOpenTour={handleOpenTour}
            onOpenEnquiry={handleOpenEnquiry}
          />
        );
      case 'fees':
      case 'fees_funding':
        return (
          <FeesFundingSection
            key="fees"
            onOpenEnquiry={handleOpenEnquiry}
            onOpenTour={handleOpenTour}
          />
        );
      case 'admissions':
      case 'admissions_process':
        return (
          <AdmissionsSection
            key="admissions"
            onOpenEnquiry={handleOpenEnquiry}
            onOpenTour={handleOpenTour}
          />
        );
      case 'seasonal':
      case 'seasonal_banner':
        return (
          <SeasonalBanner
            key="seasonal"
            onOpenTour={handleOpenTour}
            onOpenEnquiry={handleOpenEnquiry}
          />
        );
      case 'tour_booking':
      case 'tour':
      case 'tour_booking_form':
        return <TourBookingSection key="tour_booking" onSuccess={() => {}} />;
      case 'testimonials':
      case 'testimonials_carousel':
        return <TestimonialsSection key="testimonials" onOpenEnquiry={handleOpenEnquiry} />;
      case 'gallery':
      case 'photo_gallery':
        return <GallerySection key="gallery" />;
      case 'faqs':
      case 'faqs_accordion':
        return <FAQSection key="faqs" onOpenEnquiry={handleOpenEnquiry} />;
      case 'news':
      case 'news_and_events':
        return <NewsEventsSection key="news" onOpenEnquiry={handleOpenEnquiry} />;
      case 'policies':
      case 'policies_downloads':
        return <PoliciesSection key="policies" onOpenEnquiry={handleOpenEnquiry} />;
      case 'careers':
      case 'careers_section':
        return <CareersSection key="careers" onOpenEnquiry={handleOpenEnquiry} />;
      case 'location':
      case 'location_contact':
        return <LocationSection key="location" onOpenTour={handleOpenTour} />;
      case 'final_cta':
      case 'finalcta':
      case 'final_call_to_action':
        return (
          <FinalCTA
            key="final_cta"
            onOpenTour={handleOpenTour}
            onOpenEnquiry={handleOpenEnquiry}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#263638] font-sans antialiased selection:bg-[#159EAA]/20 selection:text-[#087681]">
      {/* 0. Top Announcement Bar */}
      <AnnouncementBar onNavigateSection={handleNavigateSection} />

      {/* 1. Header & Navigation */}
      <Header
        onOpenTour={handleOpenTour}
        onOpenEnquiry={handleOpenEnquiry}
        onNavigateSection={handleNavigateSection}
      />

      <main id="main-content">
        {/* Render sections dynamically driven by CMS, sorting by sortOrder and filtering isVisible */}
        {sections && sections.length > 0
          ? sections
              .filter((sec) => sec.isVisible !== false && (sec as any).is_visible !== false)
              .sort((a, b) => ((a.sortOrder ?? (a as any).sort_order ?? 0) - (b.sortOrder ?? (b as any).sort_order ?? 0)))
              .map((sec) => renderSectionByKey(sec.sectionKey || (sec as any).section_key || sec.sectionType || (sec as any).section_type))
          : (
            <>
              <Hero onOpenTour={handleOpenTour} onOpenEnquiry={handleOpenEnquiry} onNavigateSection={handleNavigateSection} />
              <QuickInfoStrip />
              <AboutSection onOpenTour={handleOpenTour} />
              <RoomsSection onOpenTour={handleOpenTour} onOpenEnquiry={handleOpenEnquiry} />
              <FacilitiesSection onOpenTour={handleOpenTour} />
              <EYFSSection onOpenTour={handleOpenTour} />
              <DailyRoutineSection />
              <MealsNutritionSection onOpenTour={handleOpenTour} />
              <OutdoorPlaySection onOpenTour={handleOpenTour} />
              <SafeguardingSection onNavigateSection={handleNavigateSection} onOpenTour={handleOpenTour} />
              <ParentPartnershipSection onOpenTour={handleOpenTour} onOpenEnquiry={handleOpenEnquiry} />
              <FeesFundingSection onOpenEnquiry={handleOpenEnquiry} onOpenTour={handleOpenTour} />
              <AdmissionsSection onOpenEnquiry={handleOpenEnquiry} onOpenTour={handleOpenTour} />
              <SeasonalBanner onOpenTour={handleOpenTour} onOpenEnquiry={handleOpenEnquiry} />
              <TourBookingSection onSuccess={() => {}} />
              <TestimonialsSection onOpenEnquiry={handleOpenEnquiry} />
              <GallerySection />
              <FAQSection onOpenEnquiry={handleOpenEnquiry} />
              <NewsEventsSection onOpenEnquiry={handleOpenEnquiry} />
              <PoliciesSection onOpenEnquiry={handleOpenEnquiry} />
              <CareersSection onOpenEnquiry={handleOpenEnquiry} />
              <LocationSection onOpenTour={handleOpenTour} />
              <FinalCTA onOpenTour={handleOpenTour} onOpenEnquiry={handleOpenEnquiry} />
            </>
          )}
      </main>

      {/* Comprehensive Footer */}
      <Footer
        onNavigateSection={handleNavigateSection}
        onOpenTourModal={handleOpenTour}
        onOpenEnquiryModal={handleOpenEnquiry}
      />

      {/* Interactive Multi-step Registration Modal */}
      <MultiStepEnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
      />

      {/* UK GDPR Cookie Consent */}
      <CookieConsent />

      {/* Mobile Sticky Quick-Action Bar */}
      <MobileStickyCTA onOpenTour={handleOpenTour} />

      {/* Authentication & Role Switcher Modal */}
      <LoginModal />
    </div>
  );
}

export default function App() {
  return (
    <CMSProvider>
      <AppContent />
    </CMSProvider>
  );
}

