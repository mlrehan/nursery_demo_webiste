import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  NurseryConfig,
  RoomInfo,
  EYFSArea,
  DailyRoutineStep,
  SafeguardingPillar,
  TeamMemberRole,
  TestimonialItem,
  FAQItem,
  PolicyItem,
  NewsItem,
  GalleryImageItem,
  MediaItem,
  PageSectionItem,
  AnnouncementItem,
  AuthUser,
  RoleInfo,
  RoleType,
  PermissionInfo
} from '../types';

import {
  nurseryApi,
  ThemeSettingsState,
  defaultThemeSettings,
  defaultPageSections,
  defaultAnnouncement,
  defaultRoles,
  defaultPermissions,
  sampleUsers,
  StoredEnquiryItem
} from '../services/api';

import {
  nurseryConfig as defaultNurseryConfig,
  roomsData as defaultRoomsData,
  eyfsAreasData as defaultEyfsAreasData,
  dailyRoutineData as defaultDailyRoutineData,
  mealsFeatureData as defaultMealsFeaturesData,
  safeguardingPillarsData as defaultSafeguardingPillarsData,
  teamRolesData as defaultTeamRolesData,
  testimonialsData as defaultTestimonialsData,
  faqsData as defaultFaqItemsData,
  policiesData as defaultPolicyItemsData,
  newsData as defaultNewsItemsData,
  galleryItemsData as defaultGalleryImagesData
} from '../data/nurseryConfig';

interface CMSContextType {
  // Public & Content State
  settings: NurseryConfig;
  theme: ThemeSettingsState;
  announcement: AnnouncementItem;
  sections: PageSectionItem[];
  rooms: RoomInfo[];
  facilities: any[];
  eyfs: EYFSArea[];
  routines: DailyRoutineStep[];
  meals: any[];
  safeguarding: SafeguardingPillar[];
  teamRoles: TeamMemberRole[];
  testimonials: TestimonialItem[];
  faqs: FAQItem[];
  news: NewsItem[];
  policies: PolicyItem[];
  gallery: GalleryImageItem[];
  mediaLibrary: MediaItem[];
  enquiriesInbox: StoredEnquiryItem[];
  isInitialized: boolean;

  // RBAC & Auth State
  currentUser: AuthUser | null;
  currentRole: RoleType;
  activeView: 'public' | 'admin' | 'guardian' | 'tutor';
  setActiveView: (view: 'public' | 'admin' | 'guardian' | 'tutor') => void;
  isLoginModalOpen: boolean;
  setIsLoginModalOpen: (open: boolean) => void;
  usersList: AuthUser[];
  rolesList: RoleInfo[];
  permissionsList: PermissionInfo[];

  // Auth Helpers
  hasPermission: (permissionName: string) => boolean;
  hasRole: (role: RoleType | RoleType[]) => boolean;
  loginAsUser: (email: string, password?: string) => Promise<boolean>;
  switchUserRole: (role: RoleType) => void;
  logout: () => void;

  // CMS Modifiers
  updateSettings: (newSettings: Partial<NurseryConfig>) => void;
  updateTheme: (newTheme: Partial<ThemeSettingsState>) => void;
  updateAnnouncement: (newAnnouncement: Partial<AnnouncementItem>) => void;
  toggleSectionVisibility: (sectionKey: string) => void;
  updateSectionVariant: (sectionKey: string, variant: string) => void;
  updateSectionStatus: (sectionKey: string, status: 'published' | 'draft') => void;
  updateSectionMeta: (sectionKey: string, updates: { title?: string; subtitle?: string; badge?: string; variant?: string }) => void;
  reorderSections: (newSections: PageSectionItem[]) => void;
  updateRoom: (room: RoomInfo) => void;
  updateTestimonials: (items: TestimonialItem[]) => void;
  updateFAQs: (items: FAQItem[]) => void;
  updateNews: (items: NewsItem[]) => void;
  updatePolicies: (items: PolicyItem[]) => void;
  updateGallery: (items: GalleryImageItem[]) => void;
  createGalleryItem: (item: Partial<GalleryImageItem>) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  updateDailyRoutines: (steps: DailyRoutineStep[]) => void;

  // Media Library Modifiers
  uploadMediaFile: (file: File, meta?: { title?: string; category?: string; altText?: string }) => Promise<MediaItem>;
  createMediaItem: (item: Partial<MediaItem>) => Promise<MediaItem>;
  updateMediaItem: (id: string, updates: Partial<MediaItem>) => Promise<void>;
  deleteMediaItem: (id: string) => Promise<void>;
  
  // RBAC Modifiers
  updateRolePermissions: (roleId: string, permissionNames: string[]) => void;
  createUser: (user: Partial<AuthUser> & { password?: string }) => void;
  updateUser: (userId: string, updates: Partial<AuthUser>) => void;
  deleteUser: (userId: string) => void;

  // Enquiries & Inbox
  refreshInbox: () => void;
  updateEnquiryStatus: (id: string, status: 'new' | 'contacted' | 'confirmed' | 'closed') => void;
  resetToDefaults: () => void;
}

const CMSContext = createContext<CMSContextType | undefined>(undefined);

export function CMSProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<NurseryConfig>(defaultNurseryConfig);
  const [theme, setTheme] = useState<ThemeSettingsState>(defaultThemeSettings);
  const [announcement, setAnnouncement] = useState<AnnouncementItem>(defaultAnnouncement);
  const [sections, setSections] = useState<PageSectionItem[]>(defaultPageSections);
  const [rooms, setRooms] = useState<RoomInfo[]>(defaultRoomsData);
  const [facilities, setFacilities] = useState<any[]>([]);
  const [eyfs, setEyfs] = useState<EYFSArea[]>(defaultEyfsAreasData);
  const [routines, setRoutines] = useState<DailyRoutineStep[]>(defaultDailyRoutineData);
  const [meals, setMeals] = useState<any[]>(defaultMealsFeaturesData);
  const [safeguarding, setSafeguarding] = useState<SafeguardingPillar[]>(defaultSafeguardingPillarsData);
  const [teamRoles, setTeamRoles] = useState<TeamMemberRole[]>(defaultTeamRolesData);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(defaultTestimonialsData);
  const [faqs, setFaqs] = useState<FAQItem[]>(defaultFaqItemsData);
  const [news, setNews] = useState<NewsItem[]>(defaultNewsItemsData);
  const [policies, setPolicies] = useState<PolicyItem[]>(defaultPolicyItemsData);
  const [gallery, setGallery] = useState<GalleryImageItem[]>(defaultGalleryImagesData);
  const [mediaLibrary, setMediaLibrary] = useState<MediaItem[]>([]);
  const [enquiriesInbox, setEnquiriesInbox] = useState<StoredEnquiryItem[]>([]);
  const [isInitialized, setIsInitialized] = useState(true);

  // RBAC & Auth State
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => nurseryApi.getCurrentUser());
  const [activeView, setActiveView] = useState<'public' | 'admin' | 'guardian' | 'tutor'>('public');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [usersList, setUsersList] = useState<AuthUser[]>(() => nurseryApi.getUsers());
  const [rolesList, setRolesList] = useState<RoleInfo[]>(() => nurseryApi.getRoles());
  const [permissionsList] = useState<PermissionInfo[]>(defaultPermissions);

  const currentRole: RoleType = currentUser?.role?.name || 'guardian';

  // Load Initial CMS Data
  useEffect(() => {
    async function loadData() {
      const data = await nurseryApi.fetchSiteData();
      if (data.settings) setSettings(data.settings);
      if (data.theme) setTheme(data.theme);
      if (data.announcement) setAnnouncement(data.announcement);
      if (data.sections) setSections(data.sections);
      if (data.rooms) setRooms(data.rooms);
      if (data.facilities) setFacilities(data.facilities);
      if (data.eyfs) setEyfs(data.eyfs);
      if (data.routines) setRoutines(data.routines);
      if (data.meals) setMeals(data.meals);
      if (data.safeguarding) setSafeguarding(data.safeguarding);
      if (data.team_roles) setTeamRoles(data.team_roles);
      if (data.testimonials) setTestimonials(data.testimonials);
      if (data.faqs) setFaqs(data.faqs);
      if (data.news) setNews(data.news);
      if (data.policies) setPolicies(data.policies);
      if (data.gallery) setGallery(data.gallery);

      const mediaItems = await nurseryApi.getMediaLibrary();
      setMediaLibrary(mediaItems);

      setEnquiriesInbox(nurseryApi.getEnquiriesInbox());
      setUsersList(nurseryApi.getUsers());
      setRolesList(nurseryApi.getRoles());
    }
    loadData();
  }, []);

  // Inject Dynamic Theme CSS Variables into document :root
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--color-primary', theme.colorPrimary);
    root.style.setProperty('--color-primary-dark', theme.colorPrimaryDark);
    root.style.setProperty('--color-secondary', theme.colorSecondary);
    root.style.setProperty('--color-accent-coral', theme.colorAccentCoral);
    root.style.setProperty('--color-accent-mint', theme.colorAccentMint);
    root.style.setProperty('--color-bg', theme.colorBackground);
    root.style.setProperty('--color-surface', theme.colorSurface || '#FFFFFF');
    root.style.setProperty('--color-text-main', theme.colorText);
    root.style.setProperty('--color-text-muted', theme.colorTextMuted);
    root.style.setProperty('--radius-card', theme.radiusCard);
    root.style.setProperty('--radius-button', theme.radiusButton);
    root.style.setProperty('--container-max', theme.containerMaxWidth);
    root.style.setProperty('--section-spacing', theme.sectionSpacing || '5rem');
    root.style.setProperty('--card-shadow', theme.cardShadow || '0 10px 25px -5px rgba(21, 158, 170, 0.08)');
  }, [theme]);

  // Auth Helpers
  const hasPermission = (permissionName: string): boolean => {
    if (!currentUser) return false;
    if (currentUser.role.name === 'platform_admin') return true;
    return currentUser.permissions?.includes(permissionName) || false;
  };

  const hasRole = (role: RoleType | RoleType[]): boolean => {
    if (!currentUser) return false;
    if (Array.isArray(role)) {
      return role.includes(currentUser.role.name);
    }
    return currentUser.role.name === role;
  };

  const loginAsUser = async (email: string, password = 'password'): Promise<boolean> => {
    const res = await nurseryApi.login(email, password);
    if (res.success && res.user) {
      setCurrentUser(res.user);
      if (res.user.role.name === 'platform_admin') {
        setActiveView('admin');
      } else if (res.user.role.name === 'guardian') {
        setActiveView('guardian');
      } else if (res.user.role.name === 'tutor') {
        setActiveView('tutor');
      }
      return true;
    }
    return false;
  };

  const switchUserRole = (role: RoleType) => {
    const matched = sampleUsers.find(u => u.role.name === role) || sampleUsers[0];
    setCurrentUser(matched);
    nurseryApi.login(matched.email, 'pass');
    if (role === 'platform_admin') setActiveView('admin');
    else if (role === 'guardian') setActiveView('guardian');
    else if (role === 'tutor') setActiveView('tutor');
  };

  const logout = () => {
    nurseryApi.logout();
    setCurrentUser(null);
    setActiveView('public');
  };

  // CMS Updates
  const updateSettings = (newSettings: Partial<NurseryConfig>) => {
    setSettings(prev => {
      const updated = { ...prev, ...newSettings };
      nurseryApi.saveSettings(updated);
      return updated;
    });
  };

  const updateTheme = (newTheme: Partial<ThemeSettingsState>) => {
    setTheme(prev => {
      const updated = { ...prev, ...newTheme };
      nurseryApi.saveTheme(updated);
      return updated;
    });
  };

  const updateAnnouncement = (newAnnouncement: Partial<AnnouncementItem>) => {
    setAnnouncement(prev => {
      const isActivating = newAnnouncement.isActive === true || (newAnnouncement.isActive === undefined && prev.isActive);
      const nextVersion = newAnnouncement.version ?? (prev.version ? prev.version + 1 : 2);
      const updated: AnnouncementItem = { 
        ...prev, 
        ...newAnnouncement,
        version: isActivating ? nextVersion : (newAnnouncement.version ?? prev.version ?? 1)
      };

      if (isActivating) {
        try {
          for (let i = 1; i <= 20; i++) {
            localStorage.removeItem(`falgoon_announcement_dismissed_v${i}`);
          }
          localStorage.removeItem(`falgoon_announcement_dismissed_v${nextVersion}`);
          localStorage.removeItem(`falgoon_announcement_dismissed_v${prev.version || 1}`);
        } catch (e) {}
      }

      nurseryApi.saveAnnouncement(updated);
      return updated;
    });
  };

  const toggleSectionVisibility = (sectionKey: string) => {
    setSections(prev => {
      const updated = prev.map(sec =>
        sec.sectionKey === sectionKey ? { ...sec, isVisible: !sec.isVisible } : sec
      );
      nurseryApi.saveSections(updated);
      return updated;
    });
  };

  const updateSectionVariant = (sectionKey: string, variant: string) => {
    setSections(prev => {
      const updated = prev.map(sec =>
        sec.sectionKey === sectionKey ? { ...sec, variant } : sec
      );
      nurseryApi.saveSections(updated);
      return updated;
    });
  };

  const updateSectionStatus = (sectionKey: string, status: 'published' | 'draft') => {
    setSections(prev => {
      const updated = prev.map(sec =>
        sec.sectionKey === sectionKey ? { ...sec, status } : sec
      );
      nurseryApi.saveSections(updated);
      return updated;
    });
  };

  const updateSectionMeta = (sectionKey: string, updates: { title?: string; subtitle?: string; badge?: string; variant?: string }) => {
    setSections(prev => {
      const updated = prev.map(sec =>
        sec.sectionKey === sectionKey ? { ...sec, ...updates } : sec
      );
      nurseryApi.saveSections(updated);
      return updated;
    });
  };

  const reorderSections = (newSections: PageSectionItem[]) => {
    setSections(newSections);
    nurseryApi.saveSections(newSections);
  };

  const updateRoom = (room: RoomInfo) => {
    setRooms(prev => {
      const updated = prev.map(r => (r.id === room.id || r.roomCode === room.roomCode) ? room : r);
      nurseryApi.saveRoom(room);
      return updated;
    });
  };

  const updateTestimonials = (items: TestimonialItem[]) => {
    setTestimonials(items);
  };

  const updateFAQs = (items: FAQItem[]) => {
    setFaqs(items);
  };

  const updateNews = (items: NewsItem[]) => {
    setNews(items);
  };

  const updatePolicies = (items: PolicyItem[]) => {
    setPolicies(items);
  };

  const updateGallery = (items: GalleryImageItem[]) => {
    setGallery(items);
    nurseryApi.saveGalleryItems(items);
  };

  const createGalleryItem = async (item: Partial<GalleryImageItem>) => {
    const created = await nurseryApi.createGalleryItem(item);
    setGallery(prev => [...prev, created]);
  };

  const deleteGalleryItem = async (id: string) => {
    await nurseryApi.deleteGalleryItem(id);
    setGallery(prev => prev.filter(item => item.id !== id));
  };

  const updateDailyRoutines = (steps: DailyRoutineStep[]) => {
    setRoutines(steps);
    nurseryApi.saveDailyRoutineSteps(steps);
  };

  // Media Library Operations
  const uploadMediaFile = async (file: File, meta?: { title?: string; category?: string; altText?: string }): Promise<MediaItem> => {
    const item = await nurseryApi.uploadMediaFile(file, meta);
    setMediaLibrary(prev => [item, ...prev]);
    return item;
  };

  const createMediaItem = async (itemData: Partial<MediaItem>): Promise<MediaItem> => {
    const item = await nurseryApi.createMediaItem(itemData);
    setMediaLibrary(prev => [item, ...prev]);
    return item;
  };

  const updateMediaItem = async (id: string, updates: Partial<MediaItem>): Promise<void> => {
    await nurseryApi.updateMediaItem(id, updates);
    setMediaLibrary(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };

  const deleteMediaItem = async (id: string): Promise<void> => {
    await nurseryApi.deleteMediaItem(id);
    setMediaLibrary(prev => prev.filter(m => m.id !== id));
  };

  // RBAC Updates
  const updateRolePermissions = (roleId: string, permissionNames: string[]) => {
    setRolesList(prev => {
      const updated = prev.map(r => {
        if (r.id === roleId) {
          const matchedPerms = defaultPermissions.filter(p => permissionNames.includes(p.name));
          return { ...r, permissions: matchedPerms };
        }
        return r;
      });
      nurseryApi.saveRoles(updated);
      return updated;
    });

    // Update currentUser permissions if affected
    if (currentUser && currentUser.role.id === roleId && currentUser.role.name !== 'platform_admin') {
      setCurrentUser(prev => prev ? { ...prev, permissions: permissionNames } : null);
    }
  };

  const createUser = (userData: Partial<AuthUser> & { password?: string }) => {
    const roleObj = rolesList.find(r => r.name === (userData.role?.name || 'guardian')) || defaultRoles[1];
    const newUser: AuthUser = {
      id: `user-${Date.now()}`,
      email: (userData.email || 'user@falgoon.co.uk').toLowerCase(),
      fullName: userData.fullName || 'New User',
      phone: userData.phone || '',
      avatarUrl: userData.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=300&auto=format&fit=crop',
      role: roleObj,
      permissions: roleObj.permissions?.map(p => p.name) || defaultPermissions.map(p => p.name),
      profileDetails: userData.profileDetails || {},
      isActive: true
    };
    const updated = [newUser, ...usersList];
    setUsersList(updated);
    nurseryApi.saveUsers(updated);
  };

  const updateUser = (userId: string, updates: Partial<AuthUser>) => {
    const updated = usersList.map(u => u.id === userId ? { ...u, ...updates } : u);
    setUsersList(updated);
    nurseryApi.saveUsers(updated);
    if (currentUser?.id === userId) {
      setCurrentUser(prev => prev ? { ...prev, ...updates } : null);
    }
  };

  const deleteUser = (userId: string) => {
    const updated = usersList.filter(u => u.id !== userId);
    setUsersList(updated);
    nurseryApi.saveUsers(updated);
  };

  // Enquiries
  const refreshInbox = () => {
    setEnquiriesInbox(nurseryApi.getEnquiriesInbox());
  };

  const updateEnquiryStatus = (id: string, status: 'new' | 'contacted' | 'confirmed' | 'closed') => {
    nurseryApi.updateEnquiryStatus(id, status);
    refreshInbox();
  };

  const resetToDefaults = () => {
    setSettings(defaultNurseryConfig);
    setTheme(defaultThemeSettings);
    setAnnouncement(defaultAnnouncement);
    setSections(defaultPageSections);
    setRooms(defaultRoomsData);
    setEyfs(defaultEyfsAreasData);
    setRoutines(defaultDailyRoutineData);
    setMeals(defaultMealsFeaturesData);
    setSafeguarding(defaultSafeguardingPillarsData);
    setTeamRoles(defaultTeamRolesData);
    setTestimonials(defaultTestimonialsData);
    setFaqs(defaultFaqItemsData);
    setNews(defaultNewsItemsData);
    setPolicies(defaultPolicyItemsData);
    setGallery(defaultGalleryImagesData);
    setUsersList(sampleUsers);
    setRolesList(defaultRoles);

    nurseryApi.saveSettings(defaultNurseryConfig);
    nurseryApi.saveTheme(defaultThemeSettings);
    nurseryApi.saveAnnouncement(defaultAnnouncement);
    nurseryApi.saveSections(defaultPageSections);
    nurseryApi.saveUsers(sampleUsers);
    nurseryApi.saveRoles(defaultRoles);
  };

  return (
    <CMSContext.Provider
      value={{
        settings,
        theme,
        announcement,
        sections,
        rooms,
        facilities,
        eyfs,
        routines,
        meals,
        safeguarding,
        teamRoles,
        testimonials,
        faqs,
        news,
        policies,
        gallery,
        mediaLibrary,
        enquiriesInbox,
        isInitialized,
        currentUser,
        currentRole,
        activeView,
        setActiveView,
        isLoginModalOpen,
        setIsLoginModalOpen,
        usersList,
        rolesList,
        permissionsList,
        hasPermission,
        hasRole,
        loginAsUser,
        switchUserRole,
        logout,
        updateSettings,
        updateTheme,
        updateAnnouncement,
        toggleSectionVisibility,
        updateSectionVariant,
        updateSectionStatus,
        updateSectionMeta,
        reorderSections,
        updateRoom,
        updateTestimonials,
        updateFAQs,
        updateNews,
        updatePolicies,
        updateGallery,
        createGalleryItem,
        deleteGalleryItem,
        updateDailyRoutines,
        uploadMediaFile,
        createMediaItem,
        updateMediaItem,
        deleteMediaItem,
        updateRolePermissions,
        createUser,
        updateUser,
        deleteUser,
        refreshInbox,
        updateEnquiryStatus,
        resetToDefaults
      }}
    >
      {children}
    </CMSContext.Provider>
  );
}

export function useCMS() {
  const context = useContext(CMSContext);
  if (!context) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
}
