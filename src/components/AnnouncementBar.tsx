import React, { useState, useEffect } from 'react';
import { Sparkles, X, ArrowRight, Bell, AlertCircle, Calendar, Star, Heart } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-3.5 h-3.5" />,
  Bell: <Bell className="w-3.5 h-3.5" />,
  AlertCircle: <AlertCircle className="w-3.5 h-3.5" />,
  Calendar: <Calendar className="w-3.5 h-3.5" />,
  Star: <Star className="w-3.5 h-3.5" />,
  Heart: <Heart className="w-3.5 h-3.5" />
};

export const AnnouncementBar: React.FC<{ onNavigateSection?: (id: string) => void }> = ({ onNavigateSection }) => {
  const { announcement } = useCMS();
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (!announcement || !announcement.isActive) {
      setIsDismissed(false);
      return;
    }
    const currentVer = announcement.version || 1;
    const dismissedVer = localStorage.getItem(`falgoon_announcement_dismissed_v${currentVer}`);
    if (dismissedVer === 'true') {
      setIsDismissed(true);
    } else {
      setIsDismissed(false);
    }
  }, [announcement?.version, announcement?.isActive, announcement?.message]);

  if (!announcement || !announcement.isActive || isDismissed) {
    return null;
  }

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem(`falgoon_announcement_dismissed_v${announcement.version || 1}`, 'true');
  };

  const handleLinkClick = (e: React.MouseEvent) => {
    if (announcement.linkUrl.startsWith('#') && onNavigateSection) {
      e.preventDefault();
      const target = announcement.linkUrl.replace('#', '');
      onNavigateSection(target);
    }
  };

  const selectedIcon = iconMap[announcement.iconName] || <Sparkles className="w-3.5 h-3.5" />;

  return (
    <div
      id="site-announcement-bar"
      role="banner"
      className="relative z-50 w-full transition-all duration-300 py-2 px-4 sm:px-8 border-b"
      style={{
        backgroundColor: announcement.bgColor || '#FFF4CF',
        color: announcement.textColor || '#263638',
        borderColor: 'rgba(0,0,0,0.06)'
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 text-xs sm:text-sm font-medium">
        <div className="flex items-center gap-2.5 flex-1 justify-center sm:justify-start flex-wrap">
          {announcement.badgeText && (
            <span
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold shadow-2xs"
              style={{
                backgroundColor: 'rgba(255,255,255,0.7)',
                color: announcement.textColor || '#263638'
              }}
            >
              {selectedIcon}
              <span>{announcement.badgeText}</span>
            </span>
          )}

          <span className="font-semibold text-center sm:text-left">
            {announcement.message}
          </span>

          {announcement.linkLabel && announcement.linkUrl && (
            <a
              href={announcement.linkUrl}
              onClick={handleLinkClick}
              target={announcement.isExternal ? '_blank' : undefined}
              rel={announcement.isExternal ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-1 font-bold underline hover:opacity-80 transition-opacity ml-1 cursor-pointer"
            >
              <span>{announcement.linkLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {announcement.isDismissible && (
          <button
            onClick={handleDismiss}
            aria-label="Dismiss announcement"
            className="p-1 rounded-full hover:bg-black/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
