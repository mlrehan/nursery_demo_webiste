import React, { useState, useEffect } from 'react';
import { Cookie, Shield, X } from 'lucide-react';

export const CookieConsent: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consentGiven = localStorage.getItem('nursery_cookie_consent');
    if (!consentGiven) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('nursery_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('nursery_cookie_consent', 'declined_non_essential');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-6 sm:max-w-lg z-50 bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-[#E2ECEB] shadow-2xl animate-in slide-in-from-bottom duration-300">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-2xl bg-[#FFF4CF] text-[#8C6B00] flex items-center justify-center shrink-0">
          <Cookie className="w-5 h-5" />
        </div>
        <div className="space-y-2">
          <h4 className="font-display font-bold text-sm text-[#263638]">
            We value your family's privacy
          </h4>
          <p className="text-xs text-[#657477] leading-relaxed">
            We use essential cookies to make our nursery website operate safely and smoothly. You can choose whether to enable optional performance and analytics cookies.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              onClick={handleAccept}
              className="px-4 py-2 rounded-full bg-[#159EAA] hover:bg-[#087681] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Accept All
            </button>
            <button
              onClick={handleDecline}
              className="px-4 py-2 rounded-full border border-[#E2ECEB] hover:bg-slate-100 text-[#263638] text-xs font-bold transition-colors cursor-pointer"
            >
              Essential Only
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
