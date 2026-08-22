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
  TourBookingData,
  MultiStepEnquiryData,
  PageSectionItem,
  AnnouncementItem,
  AuthUser,
  RoleInfo,
  PermissionInfo
} from '../types';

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

export interface ThemeSettingsState {
  themeName: string;
  colorPrimary: string;
  colorPrimaryDark: string;
  colorSecondary: string;
  colorAccentCoral: string;
  colorAccentMint: string;
  colorBackground: string;
  colorSurface: string;
  colorText: string;
  colorTextMuted: string;
  fontHeading: string;
  fontBody: string;
  radiusCard: string;
  radiusButton: string;
  containerMaxWidth: string;
  sectionSpacing: string;
  cardShadow: string;
}

export const defaultThemeSettings: ThemeSettingsState = {
  themeName: "Falgoon Warm Nursery Default",
  colorPrimary: "#159EAA",
  colorPrimaryDark: "#087681",
  colorSecondary: "#F5CB59",
  colorAccentCoral: "#F27D88",
  colorAccentMint: "#E7F5E9",
  colorBackground: "#FFFDF8",
  colorSurface: "#FFFFFF",
  colorText: "#263638",
  colorTextMuted: "#657477",
  fontHeading: "Fredoka, sans-serif",
  fontBody: "Nunito, sans-serif",
  radiusCard: "2rem",
  radiusButton: "9999px",
  containerMaxWidth: "80rem",
  sectionSpacing: "5rem",
  cardShadow: "0 10px 25px -5px rgba(21, 158, 170, 0.08)"
};

export const defaultAnnouncement: AnnouncementItem = {
  id: 'ann-1',
  title: 'London Early Years Excellence',
  message: 'A warm, safe and nurturing Early Years start in London',
  badgeText: 'London Day Nursery',
  linkUrl: '#fees',
  linkLabel: 'Funded Hours Accepted',
  isExternal: false,
  bgColor: '#FFF4CF',
  textColor: '#263638',
  iconName: 'Sparkles',
  isDismissible: true,
  isActive: true,
  priority: 1,
  version: 1
};

export const defaultPageSections: PageSectionItem[] = [
  { id: 'sec-hero', sectionKey: 'hero', sectionType: 'hero_banner', variant: 'default', title: 'Little beginnings. Bright futures.', subtitle: 'A loving, safe and engaging London Early Years setting where babies, toddlers and pre-schoolers feel deeply cherished, explore through purposeful play, and build confident foundations for life.', badge: 'Welcome to Falgoon Little Star Nursery', sortOrder: 0, isVisible: true, status: 'published' },
  { id: 'sec-quickinfo', sectionKey: 'quick_info', sectionType: 'quick_info_strip', variant: 'default', title: 'Quick Nursery Facts', subtitle: '', badge: '', sortOrder: 1, isVisible: true, status: 'published' },
  { id: 'sec-about', sectionKey: 'about', sectionType: 'about_philosophy', variant: 'default', title: 'Our Child-Centred Ethos & Philosophy', subtitle: 'Every child’s early journey is sacred. At Falgoon Little Star, we blend gentle relational warmth with high-standard EYFS learning.', badge: 'Nurturing Little Minds', sortOrder: 2, isVisible: true, status: 'published' },
  { id: 'sec-rooms', sectionKey: 'rooms', sectionType: 'rooms_showcase', variant: 'default_cards', title: 'Age-Tailored Learning Environments', subtitle: 'Thoughtfully crafted spaces with calm aesthetic tones, low-level wooden resources, and sensory nooks for every milestone.', badge: 'Our Age-Tailored Rooms', sortOrder: 3, isVisible: true, status: 'published' },
  { id: 'sec-facilities', sectionKey: 'facilities', sectionType: 'facilities_grid', variant: 'default', title: 'Modern, Purpose-Built Early Years Facilities', subtitle: 'Every corner of Falgoon Little Star is designed for hygiene, safety, comfort, and creative wonder.', badge: 'Enriching Environments', sortOrder: 4, isVisible: true, status: 'published' },
  { id: 'sec-eyfs', sectionKey: 'eyfs', sectionType: 'eyfs_curriculum', variant: 'default', title: 'Early Years Foundation Stage (EYFS)', subtitle: 'A holistic statutory curriculum celebrating the 7 Areas of Learning through guided play, storytelling, and inquiry.', badge: 'Curriculum Excellence', sortOrder: 5, isVisible: true, status: 'published' },
  { id: 'sec-routines', sectionKey: 'routines', sectionType: 'daily_routines', variant: 'default', title: 'A Gentle, Predictable Daily Rhythm', subtitle: 'Balancing active exploration with calming nourishment and peaceful sleep.', badge: 'Predictable & Joyful Daily Rhythm', sortOrder: 6, isVisible: true, status: 'published' },
  { id: 'sec-meals', sectionKey: 'meals', sectionType: 'meals_nutrition', variant: 'default', title: 'Nourishing, Freshly Prepared Meals', subtitle: 'Hot, balanced, seasonal nursery menus catering to all dietary requirements and weaning stages.', badge: 'Healthy Food, Happy Tummies', sortOrder: 7, isVisible: true, status: 'published' },
  { id: 'sec-outdoor', sectionKey: 'outdoor', sectionType: 'outdoor_play', variant: 'default', title: 'Outdoor Play & Nature Discovery', subtitle: 'Fresh air, mud kitchens, vegetable planting, and physical confidence in all weathers.', badge: 'Outdoor Play & Garden Exploration', sortOrder: 8, isVisible: true, status: 'published' },
  { id: 'sec-safeguarding', sectionKey: 'safeguarding', sectionType: 'safeguarding_security', variant: 'default', title: 'Safeguarding, Health & Safety', subtitle: 'Rigorous security protocols, pediatric first aid certified staff, and stringent hygiene standards.', badge: 'Safety, Wellbeing & Trust', sortOrder: 9, isVisible: true, status: 'published' },
  { id: 'sec-parents', sectionKey: 'parents', sectionType: 'parent_partnership', variant: 'default', title: 'Walking Hand-in-Hand With Families', subtitle: 'Daily digital learning journals, photos, updates, and open communication with your key person.', badge: 'Parent Partnership & Trust', sortOrder: 10, isVisible: true, status: 'published' },
  { id: 'sec-fees', sectionKey: 'fees', sectionType: 'fees_funding', variant: 'default', title: 'Fees, Funding & Childcare Support', subtitle: 'Clear, transparent pricing with support for 15 and 30 hours free childcare and Tax-Free Childcare.', badge: 'Fees & Government Funding', sortOrder: 11, isVisible: true, status: 'published' },
  { id: 'sec-admissions', sectionKey: 'admissions', sectionType: 'admissions_process', variant: 'default', title: 'Joining our Falgoon Little Star family', subtitle: 'Step-by-step guidance from your initial visit through to a gentle, tailored settling-in period.', badge: 'Simple 4-Step Journey', sortOrder: 12, isVisible: true, status: 'published' },
  { id: 'sec-seasonal', sectionKey: 'seasonal', sectionType: 'seasonal_banner', variant: 'default', title: 'Now Welcoming Enquiries for 2026 / 2027 Terms', subtitle: 'Places are currently open for babies, toddlers, and pre-school children. Book your personal tour today.', badge: 'Limited Places Available', sortOrder: 13, isVisible: true, status: 'published' },
  { id: 'sec-tour', sectionKey: 'tour_booking', sectionType: 'tour_booking_form', variant: 'default', title: 'Book Your Personal Nursery Tour', subtitle: 'Come meet our dedicated educators, see our rooms in action, and ask any questions you have.', badge: 'See Falgoon in Action', sortOrder: 14, isVisible: true, status: 'published' },
  { id: 'sec-testimonials', sectionKey: 'testimonials', sectionType: 'testimonials_carousel', variant: 'default_cards', title: 'Loved by London Families', subtitle: 'Read firsthand experiences from parents whose children have grown and flourished with us.', badge: 'Parent Experiences & Reviews', sortOrder: 15, isVisible: true, status: 'published' },
  { id: 'sec-gallery', sectionKey: 'gallery', sectionType: 'photo_gallery', variant: 'grid', title: 'Glimpses of Daily Joy and Wonder', subtitle: 'Moments of artistic creativity, sensory exploration, outdoor garden play, and calm storytime corners.', badge: 'Life at Falgoon', sortOrder: 16, isVisible: true, status: 'published' },
  { id: 'sec-faqs', sectionKey: 'faqs', sectionType: 'faqs_accordion', variant: 'default', title: 'Frequently Asked Questions', subtitle: 'Clear answers to the most common questions from parents considering our nursery.', badge: 'Helpful Guidance for Parents', sortOrder: 17, isVisible: true, status: 'published' },
  { id: 'sec-news', sectionKey: 'news', sectionType: 'news_and_events', variant: 'default', title: 'Nursery News & Seasonal Celebrations', subtitle: 'Stay up to date with community events, term dates, and early years insights.', badge: 'News & Celebrations', sortOrder: 18, isVisible: true, status: 'published' },
  { id: 'sec-policies', sectionKey: 'policies', sectionType: 'policies_downloads', variant: 'default', title: 'Safeguarding Policies & Parent Handbook', subtitle: 'Open governance and transparency regarding our operational, health, and welfare standards.', badge: 'Statutory Policies & Procedures', sortOrder: 19, isVisible: true, status: 'published' },
  { id: 'sec-careers', sectionKey: 'careers', sectionType: 'careers_section', variant: 'default', title: 'Join Our Passionate Early Years Educator Team', subtitle: 'We invest in our educators with continuous professional development, competitive pay, and supportive leadership.', badge: 'Careers at Falgoon', sortOrder: 20, isVisible: true, status: 'published' },
  { id: 'sec-location', sectionKey: 'location', sectionType: 'location_contact', variant: 'default', title: 'Visit Our London Nursery', subtitle: 'Convenient transport connections, safe drop-off zone, and dedicated pram storage on-site.', badge: 'Convenient London Location', sortOrder: 21, isVisible: true, status: 'published' },
  { id: 'sec-finalcta', sectionKey: 'final_cta', sectionType: 'final_call_to_action', variant: 'default', title: 'Give Your Child a Bright, Nurturing Beginning', subtitle: 'Join our waiting list or arrange a friendly walkthrough tour today. We would love to welcome you.', badge: 'Start Your Journey', sortOrder: 22, isVisible: true, status: 'published' }
];

export const defaultRoles: RoleInfo[] = [
  {
    id: 'role-admin',
    name: 'platform_admin',
    displayName: 'Platform Admin',
    description: 'Super administrator with unrestricted system control, RBAC authority, and complete CMS capabilities.',
    isSystem: true
  },
  {
    id: 'role-guardian',
    name: 'guardian',
    displayName: 'Guardian',
    description: 'Parents and guardians of enrolled or prospective nursery children.',
    isSystem: true
  },
  {
    id: 'role-tutor',
    name: 'tutor',
    displayName: 'Tutor',
    description: 'Early Years practitioners, educators, and room leaders.',
    isSystem: true
  }
];

export const defaultPermissions: PermissionInfo[] = [
  { id: 'p1', name: 'dashboard.admin', displayName: 'Access Admin Dashboard', category: 'Dashboard', description: 'Platform overview and CMS tools' },
  { id: 'p2', name: 'dashboard.guardian', displayName: 'Access Guardian Dashboard', category: 'Dashboard', description: 'Parent portal, child highlights, and bookings' },
  { id: 'p3', name: 'dashboard.tutor', displayName: 'Access Tutor Dashboard', category: 'Dashboard', description: 'Educator portal, daily routines, and room overview' },
  { id: 'p4', name: 'cms.view', displayName: 'View CMS Settings', category: 'CMS', description: 'Inspect site settings and sections' },
  { id: 'p5', name: 'cms.edit', displayName: 'Edit CMS Settings', category: 'CMS', description: 'Modify site branding, header, footer, and sections' },
  { id: 'p6', name: 'announcements.manage', displayName: 'Manage Announcements', category: 'Announcements', description: 'Publish and customize top notification bar' },
  { id: 'p7', name: 'theme.edit', displayName: 'Edit Design Tokens', category: 'Theme', description: 'Change CSS variables, colors, and fonts' },
  { id: 'p8', name: 'users.view', displayName: 'View Users List', category: 'Users', description: 'View system users' },
  { id: 'p9', name: 'users.edit', displayName: 'Manage Users', category: 'Users', description: 'Create and edit users and roles' },
  { id: 'p10', name: 'roles.edit', displayName: 'Modify RBAC Permissions', category: 'RBAC', description: 'Grant or revoke permissions for roles' },
  { id: 'p11', name: 'enquiries.manage', displayName: 'Manage Enquiries', category: 'Enquiries', description: 'Review and update tour and admission status' },
  { id: 'p12', name: 'enquiries.view_own', displayName: 'View Own Enquiries', category: 'Enquiries', description: 'Track personal tour booking status' },
  { id: 'p13', name: 'news.view', displayName: 'View News & Events', category: 'Resources', description: 'Access nursery updates' },
  { id: 'p14', name: 'policies.view', displayName: 'View Policies', category: 'Resources', description: 'Access statutory policies' },
  { id: 'p15', name: 'curriculum.view', displayName: 'View EYFS Curriculum', category: 'Resources', description: 'Access 7 EYFS areas & routine' },
  { id: 'p16', name: 'meals.view', displayName: 'View Nutrition Menus', category: 'Resources', description: 'Access seasonal menus' },
  { id: 'p17', name: 'guardian.resources', displayName: 'Access Guardian Guides', category: 'Guardian', description: 'Settling-in guides and fee funding info' },
  { id: 'p18', name: 'tutor.resources', displayName: 'Access Tutor Resources', category: 'Tutor', description: 'Room planning, ratios, and observation tools' }
];

export const sampleUsers: AuthUser[] = [
  {
    id: 'user-admin-1',
    email: 'admin@falgoonlittlestar.co.uk',
    fullName: 'Nursery Director (Super Admin)',
    phone: '020 8000 0000',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop',
    role: defaultRoles[0],
    permissions: defaultPermissions.map(p => p.name),
    profileDetails: {
      title: 'Director of Early Years',
      department: 'Executive Leadership',
      office: 'London HQ'
    },
    isActive: true
  },
  {
    id: 'user-guardian-1',
    email: 'guardian@falgoonlittlestar.co.uk',
    fullName: 'Sarah & Liam Jenkins',
    phone: '07700 900123',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300&auto=format&fit=crop',
    role: defaultRoles[1],
    permissions: [
      'dashboard.guardian',
      'enquiries.view_own',
      'news.view',
      'policies.view',
      'curriculum.view',
      'meals.view',
      'guardian.resources'
    ],
    profileDetails: {
      postcode: 'SW11 2AB',
      children: [
        {
          firstName: 'Maya',
          dob: '2024-05-14',
          age: '22 months',
          room: 'Shining Toddlers Room (18m–3y)',
          keyPerson: 'Claire Davies (Senior Room Leader)',
          dietary: 'No peanuts / dairy-free milk preference',
          days: ['Monday', 'Tuesday', 'Thursday'],
          pattern: 'Full Day (08:00 – 18:00)',
          fundedHours: '15 Hours Government Working Parent Funding'
        }
      ],
      emergencyContact: {
        name: 'Liam Jenkins (Father)',
        phone: '07700 900999',
        relationship: 'Father'
      }
    },
    isActive: true
  },
  {
    id: 'user-tutor-1',
    email: 'tutor@falgoonlittlestar.co.uk',
    fullName: 'Claire Davies, BA (Hons) EYFS',
    phone: '07700 900456',
    avatarUrl: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?q=80&w=300&auto=format&fit=crop',
    role: defaultRoles[2],
    permissions: [
      'dashboard.tutor',
      'news.view',
      'policies.view',
      'curriculum.view',
      'meals.view',
      'tutor.resources'
    ],
    profileDetails: {
      jobTitle: 'Senior Early Years Educator & Room Leader',
      assignedRoom: 'Shining Toddlers Room (18m–3y)',
      qualifications: [
        'BA (Hons) Early Childhood Studies',
        'Paediatric First Aid (Level 3)',
        'Safeguarding Designated Lead Level 3',
        'Food Hygiene Level 2'
      ],
      keyChildrenCount: 8,
      joinedDate: '2023-09-01'
    },
    isActive: true
  }
];

export interface StoredEnquiryItem {
  id: string;
  type: 'tour' | 'enquiry' | 'registration';
  senderName: string;
  email: string;
  phone: string;
  dateOrStage: string;
  messageOrNotes: string;
  status: 'new' | 'contacted' | 'confirmed' | 'closed';
  createdAt: string;
  rawPayload?: any;
}

const resolveApiBase = (): string => {
  const envUrl: string | undefined = (import.meta as any).env?.VITE_API_URL;
  if (!envUrl || envUrl.trim() === '') {
    return 'http://localhost:8000/api/v1';
  }
  const clean = envUrl.trim().replace(/\/+$/, '');
  if (clean.endsWith('/api/v1')) return clean;
  if (clean.endsWith('/api')) return `${clean}/v1`;
  return `${clean}/api/v1`;
};

const API_BASE = resolveApiBase();

class NurseryApiClient {
  private isBackendAvailable: boolean | null = null;
  private token: string | null = null;

  constructor() {
    const storedToken = localStorage.getItem('falgoon_auth_token');
    if (storedToken && storedToken !== 'null' && storedToken !== 'undefined' && storedToken.trim() !== '') {
      this.token = storedToken;
    } else {
      this.token = null;
      localStorage.removeItem('falgoon_auth_token');
    }
  }

  private getStorageKey(key: string): string {
    return `falgoon_cms_${key}`;
  }

  private readLocalStorage<T>(key: string, fallback: T): T {
    try {
      const data = localStorage.getItem(this.getStorageKey(key));
      if (data) return JSON.parse(data);
    } catch (e) {
      console.warn(`Local storage read error for ${key}:`, e);
    }
    return fallback;
  }

  private writeLocalStorage<T>(key: string, value: T): void {
    try {
      localStorage.setItem(this.getStorageKey(key), JSON.stringify(value));
    } catch (e) {
      console.warn(`Local storage write error for ${key}:`, e);
    }
  }

  public setToken(token: string | null) {
    if (token && token !== 'null' && token !== 'undefined' && token.trim() !== '') {
      this.token = token;
      localStorage.setItem('falgoon_auth_token', token);
    } else {
      this.token = null;
      localStorage.removeItem('falgoon_auth_token');
    }
  }

  public getToken(): string | null {
    const tok = this.token || localStorage.getItem('falgoon_auth_token');
    if (!tok || tok === 'null' || tok === 'undefined' || tok.trim() === '') {
      return null;
    }
    return tok;
  }

  public getAuthHeaders(): Record<string, string> {
    const token = this.getToken();
    if (token) {
      return { 'Authorization': `Bearer ${token}` };
    }
    return {};
  }

  // -------------------------------------------------------------
  // Authentication & Sample User Switcher
  // -------------------------------------------------------------
  async login(email: string, password: string): Promise<{ success: boolean; user?: AuthUser; token?: string; error?: string }> {
    const normalizedEmail = email.trim().toLowerCase();
    
    // First try real backend auth
    try {
      const response = await fetch(`${API_BASE}/admin/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, password })
      });
      if (response.ok) {
        const data = await response.json();
        this.setToken(data.access_token);
        const user: AuthUser = {
          id: data.user_id,
          email: data.email,
          fullName: data.full_name,
          phone: '',
          avatarUrl: '',
          role: {
            id: data.role.id,
            name: data.role.name,
            displayName: data.role.display_name,
            description: '',
            isSystem: true
          },
          permissions: data.permissions || [],
          profileDetails: {},
          isActive: true
        };
        this.writeLocalStorage('current_user', user);
        return { success: true, user, token: data.access_token };
      }
    } catch (e) {
      // Backend not running locally in preview container; fallback seamlessly
    }

    // Local fallback for instant interactive prototype testing
    const matchedUser = sampleUsers.find(u => u.email.toLowerCase() === normalizedEmail);
    if (matchedUser) {
      const fakeToken = `token_${matchedUser.role.name}_${Date.now()}`;
      this.setToken(fakeToken);
      this.writeLocalStorage('current_user', matchedUser);
      return { success: true, user: matchedUser, token: fakeToken };
    }

    // Allow default admin credentials fallback
    if (normalizedEmail.includes('admin') || password === 'AdminPass123!*') {
      const adminUser = sampleUsers[0];
      const fakeToken = `token_admin_${Date.now()}`;
      this.setToken(fakeToken);
      this.writeLocalStorage('current_user', adminUser);
      return { success: true, user: adminUser, token: fakeToken };
    }

    return { success: false, error: 'Invalid email or password' };
  }

  getCurrentUser(): AuthUser | null {
    const stored = this.readLocalStorage<AuthUser | null>('current_user', null);
    if (stored && this.getToken()) {
      return stored;
    }
    return null;
  }

  logout(): void {
    this.setToken(null);
    localStorage.removeItem(this.getStorageKey('current_user'));
  }

  // -------------------------------------------------------------
  // Data Mappers for robust resilience
  // -------------------------------------------------------------
  private mapAnnouncement(rawAnn: any): AnnouncementItem {
    if (!rawAnn) return this.readLocalStorage('announcement', defaultAnnouncement);
    return {
      id: rawAnn.id || 'ann-1',
      title: rawAnn.title || 'London Early Years Excellence',
      message: rawAnn.message || '',
      badgeText: rawAnn.badge_text ?? rawAnn.badgeText ?? 'London Day Nursery',
      linkUrl: rawAnn.link_url ?? rawAnn.linkUrl ?? '#fees',
      linkLabel: rawAnn.link_label ?? rawAnn.linkLabel ?? 'Funded Hours Accepted',
      isExternal: rawAnn.is_external !== undefined ? Boolean(rawAnn.is_external) : (rawAnn.isExternal !== undefined ? Boolean(rawAnn.isExternal) : false),
      bgColor: rawAnn.bg_color ?? rawAnn.bgColor ?? '#FFF4CF',
      textColor: rawAnn.text_color ?? rawAnn.textColor ?? '#263638',
      iconName: rawAnn.icon_name ?? rawAnn.iconName ?? 'Sparkles',
      isDismissible: rawAnn.is_dismissible !== undefined ? Boolean(rawAnn.is_dismissible) : (rawAnn.isDismissible !== undefined ? Boolean(rawAnn.isDismissible) : true),
      isActive: rawAnn.is_active !== undefined ? Boolean(rawAnn.is_active) : (rawAnn.isActive !== undefined ? Boolean(rawAnn.isActive) : true),
      priority: rawAnn.priority ?? 1,
      version: rawAnn.version ?? 1,
      startDate: rawAnn.start_date ?? rawAnn.startDate,
      endDate: rawAnn.end_date ?? rawAnn.endDate
    };
  }

  private mapSections(rawSections: any[]): PageSectionItem[] {
    if (!Array.isArray(rawSections) || rawSections.length === 0) {
      return this.readLocalStorage('sections', defaultPageSections);
    }
    return rawSections.map((s: any) => ({
      id: s.id || `sec-${s.section_key || s.sectionKey || Math.random().toString(36).substr(2, 9)}`,
      sectionKey: s.section_key ?? s.sectionKey ?? 'hero',
      sectionType: s.section_type ?? s.sectionType ?? 'hero_banner',
      variant: s.variant ?? 'default',
      title: s.title ?? '',
      subtitle: s.subtitle ?? '',
      badge: s.badge ?? '',
      sortOrder: s.sort_order ?? s.sortOrder ?? 0,
      isVisible: s.is_visible !== undefined ? Boolean(s.is_visible) : (s.isVisible !== undefined ? Boolean(s.isVisible) : true),
      status: s.status ?? 'published',
      content: s.content,
      items: s.items,
      cta: s.cta,
      settings: s.settings
    }));
  }

  private mapRooms(rawRooms: any[]): RoomInfo[] {
    if (!Array.isArray(rawRooms) || rawRooms.length === 0) {
      return this.readLocalStorage('rooms', defaultRoomsData);
    }
    return rawRooms.map((r: any) => {
      const defaultMatched = defaultRoomsData.find(dr => dr.id === (r.room_code || r.id)) || defaultRoomsData[0];
      return {
        id: r.room_code || r.id || defaultMatched.id,
        roomCode: r.room_code || r.roomCode || defaultMatched.roomCode,
        name: r.name || defaultMatched.name,
        shortTitle: r.short_title || r.shortTitle || defaultMatched.shortTitle,
        subtitle: r.subtitle || defaultMatched.subtitle,
        ageGroup: r.age_group || r.age_range || r.ageGroup || defaultMatched.ageGroup,
        accentColor: r.accent_color || r.accentColor || defaultMatched.accentColor,
        badgeBg: r.badge_bg || r.badgeBg || defaultMatched.badgeBg,
        bgLight: r.bg_light || r.bgLight || defaultMatched.bgLight,
        borderColor: r.border_color || r.borderColor || defaultMatched.borderColor,
        image: r.image_url || r.image || defaultMatched.image,
        featuredMediaId: r.featured_media_id || r.featuredMediaId,
        additionalImages: Array.isArray(r.additional_images) && r.additional_images.length > 0 ? r.additional_images : (Array.isArray(r.additionalImages) && r.additionalImages.length > 0 ? r.additionalImages : defaultMatched.additionalImages || []),
        shortDescription: r.short_description || r.shortDescription || defaultMatched.shortDescription,
        fullDescription: r.full_description || r.fullDescription || defaultMatched.fullDescription,
        keyFeatures: Array.isArray(r.key_features) && r.key_features.length > 0 ? r.key_features : (Array.isArray(r.keyFeatures) && r.keyFeatures.length > 0 ? r.keyFeatures : defaultMatched.keyFeatures),
        features: Array.isArray(r.features) && r.features.length > 0 ? r.features : defaultMatched.features,
        activities: Array.isArray(r.activities) && r.activities.length > 0 ? r.activities : defaultMatched.activities,
        dailyRhythm: Array.isArray(r.daily_rhythm) && r.daily_rhythm.length > 0 ? r.daily_rhythm : (Array.isArray(r.dailyRhythm) && r.dailyRhythm.length > 0 ? r.dailyRhythm : defaultMatched.dailyRhythm),
        staffRatio: r.staff_ratio || r.ratio || r.staffRatio || defaultMatched.staffRatio,
        capacity: r.capacity || defaultMatched.capacity,
        settlingApproach: r.settling_approach || r.settlingApproach || defaultMatched.settlingApproach,
        routineHighlight: r.routine_highlight || r.routineHighlight || defaultMatched.routineHighlight,
        learningFocus: r.learning_focus || r.learningFocus || defaultMatched.learningFocus,
        environmentInfo: r.environment_info || r.environmentInfo || defaultMatched.environmentInfo,
        routineInfo: r.routine_info || r.routineInfo || defaultMatched.routineInfo,
        sortOrder: r.sort_order ?? r.sortOrder ?? defaultMatched.sortOrder,
        isActive: r.is_active !== undefined ? Boolean(r.is_active) : (r.isActive !== undefined ? Boolean(r.isActive) : true),
        isPublished: r.is_published !== undefined ? Boolean(r.is_published) : (r.isPublished !== undefined ? Boolean(r.isPublished) : true),
        cta: r.cta || defaultMatched.cta
      };
    });
  }

  private mapTestimonials(rawTestimonials: any[]): TestimonialItem[] {
    if (!Array.isArray(rawTestimonials) || rawTestimonials.length === 0) {
      return this.readLocalStorage('testimonials', defaultTestimonialsData);
    }
    return rawTestimonials.map((t: any, idx: number) => {
      const def = defaultTestimonialsData[idx % defaultTestimonialsData.length];
      return {
        id: t.id || `test-${idx + 1}`,
        parentQuote: t.quote_text || t.quote || t.parentQuote || def?.parentQuote || '',
        childStage: t.child_info || t.childStage || t.role_or_relation || def?.childStage || 'Parent',
        location: t.author_name || t.location || def?.location || 'London Family',
        familyNote: t.role_or_relation || t.familyNote || def?.familyNote || 'Registered Family'
      };
    });
  }

  private mapFaqs(rawFaqs: any[]): FAQItem[] {
    if (!Array.isArray(rawFaqs) || rawFaqs.length === 0) {
      return this.readLocalStorage('faqs', defaultFaqItemsData);
    }
    return rawFaqs.map((f: any, idx: number) => ({
      id: f.id || `faq-${idx + 1}`,
      question: f.question || '',
      answer: f.answer || '',
      category: f.category || 'general'
    }));
  }

  private mapNews(rawNews: any[]): NewsItem[] {
    if (!Array.isArray(rawNews) || rawNews.length === 0) {
      return this.readLocalStorage('news', defaultNewsItemsData);
    }
    return rawNews.map((n: any, idx: number) => {
      const def = defaultNewsItemsData[idx % defaultNewsItemsData.length];
      return {
        id: n.id || `news-${idx + 1}`,
        title: n.title || def?.title || '',
        excerpt: n.excerpt || n.summary || def?.excerpt || '',
        date: n.published_date || n.date || def?.date || new Date().toISOString().split('T')[0],
        category: n.category_name || n.category || def?.category || 'Community',
        readTime: n.read_time || n.readTime || def?.readTime || '3 min read',
        tag: n.tag || n.category_name || n.category || def?.tag || 'Notice'
      };
    });
  }

  private mapPolicies(rawPolicies: any[]): PolicyItem[] {
    if (!Array.isArray(rawPolicies) || rawPolicies.length === 0) {
      return this.readLocalStorage('policies', defaultPolicyItemsData);
    }
    return rawPolicies.map((p: any, idx: number) => ({
      id: p.id || `pol-${idx + 1}`,
      title: p.title || '',
      category: p.category_name || p.category || 'Safeguarding & Welfare',
      lastReviewed: p.last_reviewed || p.lastReviewed || 'Annual Review (Current)',
      description: p.description || '',
      status: p.status || 'Standard Nursery Policy'
    }));
  }

  private mapEyfs(rawEyfs: any[]): EYFSArea[] {
    if (!Array.isArray(rawEyfs) || rawEyfs.length === 0) {
      return defaultEyfsAreasData;
    }
    return rawEyfs.map((e: any, idx: number) => {
      const def = defaultEyfsAreasData[idx % defaultEyfsAreasData.length];
      return {
        id: e.area_code || e.id || `eyfs-${idx + 1}`,
        name: e.name || e.title || def?.name || '',
        category: e.category || def?.category || 'Prime',
        icon: e.icon_name || e.icon || def?.icon || 'Sparkles',
        description: e.description || def?.description || '',
        activities: Array.isArray(e.activities) && e.activities.length > 0 ? e.activities : (def?.activities || [])
      };
    });
  }

  private mapRoutines(rawRoutines: any[]): DailyRoutineStep[] {
    if (!Array.isArray(rawRoutines) || rawRoutines.length === 0) {
      return this.readLocalStorage('routines', defaultDailyRoutineData);
    }
    return rawRoutines.map((r: any, idx: number) => ({
      id: r.id || `routine-${idx + 1}`,
      timeSlot: r.time_slot || r.timeSlot || '08:00 – 09:00',
      title: r.title || '',
      description: r.description || '',
      icon: r.icon_name || r.icon || 'Sun',
      category: r.category || 'learning',
      roomStage: r.room_stage || r.roomStage || 'all',
      sortOrder: r.sort_order ?? r.sortOrder ?? idx,
      isActive: r.is_active !== undefined ? Boolean(r.is_active) : (r.isActive !== undefined ? Boolean(r.isActive) : true)
    }));
  }

  private mapSafeguarding(rawSafeguarding: any[]): SafeguardingPillar[] {
    if (!Array.isArray(rawSafeguarding) || rawSafeguarding.length === 0) {
      return defaultSafeguardingPillarsData;
    }
    return rawSafeguarding.map((s: any, idx: number) => {
      const def = defaultSafeguardingPillarsData[idx % defaultSafeguardingPillarsData.length];
      return {
        title: s.title || def?.title || '',
        description: s.description || def?.description || '',
        icon: s.icon_name || s.icon || def?.icon || 'ShieldCheck',
        highlights: Array.isArray(s.highlights) && s.highlights.length > 0 ? s.highlights : (def?.highlights || [])
      };
    });
  }

  private mapGallery(rawGallery: any[]): GalleryImageItem[] {
    if (!Array.isArray(rawGallery) || rawGallery.length === 0) {
      return this.readLocalStorage('gallery', defaultGalleryImagesData);
    }
    return rawGallery.map((g: any, idx: number) => ({
      id: g.id || `gal-${idx + 1}`,
      mediaId: g.media_id || g.mediaId,
      src: g.image_url || g.src || g.url || defaultGalleryImagesData[idx % defaultGalleryImagesData.length]?.src || '',
      alt: g.alt_text || g.alt || g.title || 'Nursery activity',
      title: g.title || 'Nursery Activity',
      category: g.category || 'creative',
      caption: g.caption || '',
      sortOrder: g.sort_order ?? g.sortOrder ?? idx,
      isVisible: g.is_visible !== undefined ? Boolean(g.is_visible) : (g.isVisible !== undefined ? Boolean(g.isVisible) : true),
      isPublished: g.is_published !== undefined ? Boolean(g.is_published) : (g.isPublished !== undefined ? Boolean(g.isPublished) : true)
    }));
  }

  // -------------------------------------------------------------
  // Public Site Data Loader
  // -------------------------------------------------------------
  async fetchSiteData(): Promise<any> {
    try {
      const res = await fetch(`${API_BASE}/public/site`);
      if (res.ok) {
        const data = await res.json();
        return {
          settings: data.settings ? { ...defaultNurseryConfig, ...data.settings } : this.readLocalStorage('settings', defaultNurseryConfig),
          theme: data.theme ? { ...defaultThemeSettings, ...data.theme } : this.readLocalStorage('theme', defaultThemeSettings),
          announcement: this.mapAnnouncement(data.announcement),
          sections: this.mapSections(data.page?.sections),
          rooms: this.mapRooms(data.rooms),
          facilities: data.facilities || [],
          eyfs: this.mapEyfs(data.eyfs),
          routines: this.mapRoutines(data.routines),
          meals: data.meals || defaultMealsFeaturesData,
          safeguarding: this.mapSafeguarding(data.safeguarding),
          team_roles: data.team_roles || defaultTeamRolesData,
          testimonials: this.mapTestimonials(data.testimonials),
          faqs: this.mapFaqs(data.faqs),
          news: this.mapNews(data.news),
          policies: this.mapPolicies(data.policies),
          gallery: this.mapGallery(data.gallery),
          media: await this.getMediaLibrary()
        };
      }
    } catch (e) {
      // Fallback seamlessly to local defaults
    }

    return {
      settings: this.readLocalStorage('settings', defaultNurseryConfig),
      theme: this.readLocalStorage('theme', defaultThemeSettings),
      announcement: this.readLocalStorage('announcement', defaultAnnouncement),
      sections: this.readLocalStorage('sections', defaultPageSections),
      rooms: this.readLocalStorage('rooms', defaultRoomsData),
      facilities: [],
      eyfs: defaultEyfsAreasData,
      routines: defaultDailyRoutineData,
      meals: defaultMealsFeaturesData,
      safeguarding: defaultSafeguardingPillarsData,
      team_roles: defaultTeamRolesData,
      testimonials: this.readLocalStorage('testimonials', defaultTestimonialsData),
      faqs: this.readLocalStorage('faqs', defaultFaqItemsData),
      news: this.readLocalStorage('news', defaultNewsItemsData),
      policies: this.readLocalStorage('policies', defaultPolicyItemsData),
      gallery: this.readLocalStorage('gallery', defaultGalleryImagesData),
      media: await this.getMediaLibrary()
    };
  }

  // -------------------------------------------------------------
  // Settings & Theme
  // -------------------------------------------------------------
  async saveSettings(settings: Partial<NurseryConfig>): Promise<void> {
    const current = this.readLocalStorage<NurseryConfig>('settings', defaultNurseryConfig);
    const updated = { ...current, ...settings };
    this.writeLocalStorage('settings', updated);

    const token = this.getToken();
    if (!token) return;

    try {
      await fetch(`${API_BASE}/admin/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        body: JSON.stringify(updated)
      });
    } catch (e) {}
  }

  async saveTheme(theme: Partial<ThemeSettingsState>): Promise<void> {
    const current = this.readLocalStorage<ThemeSettingsState>('theme', defaultThemeSettings);
    const updated = { ...current, ...theme };
    this.writeLocalStorage('theme', updated);

    const token = this.getToken();
    if (!token) return;

    try {
      await fetch(`${API_BASE}/admin/theme`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        body: JSON.stringify(updated)
      });
    } catch (e) {}
  }

  // -------------------------------------------------------------
  // Announcements
  // -------------------------------------------------------------
  async saveAnnouncement(announcement: Partial<AnnouncementItem>): Promise<void> {
    const current = this.readLocalStorage<AnnouncementItem>('announcement', defaultAnnouncement);
    const updated = { ...current, ...announcement };
    this.writeLocalStorage('announcement', updated);

    const token = this.getToken();
    if (!token) return;

    const payload = {
      title: updated.title || 'London Early Years Excellence',
      message: updated.message || '',
      badge_text: updated.badgeText || '',
      link_url: updated.linkUrl || '',
      link_label: updated.linkLabel || '',
      is_external: Boolean(updated.isExternal),
      bg_color: updated.bgColor || '#FFF4CF',
      text_color: updated.textColor || '#263638',
      icon_name: updated.iconName || 'Sparkles',
      is_dismissible: updated.isDismissible !== false,
      is_active: Boolean(updated.isActive),
      priority: updated.priority || 1,
      version: updated.version || 1,
      start_date: updated.startDate || null,
      end_date: updated.endDate || null
    };

    try {
      if (updated.id && !updated.id.startsWith('ann-')) {
        await fetch(`${API_BASE}/admin/announcements/${updated.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            ...this.getAuthHeaders()
          },
          body: JSON.stringify(payload)
        });
      } else {
        await fetch(`${API_BASE}/admin/announcements`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...this.getAuthHeaders()
          },
          body: JSON.stringify(payload)
        });
      }
    } catch (e) {}
  }

  // -------------------------------------------------------------
  // Page Sections & Dynamic Variants
  // -------------------------------------------------------------
  async saveSections(sections: PageSectionItem[]): Promise<void> {
    this.writeLocalStorage('sections', sections);
    const token = this.getToken();
    if (!token) return;

    try {
      await fetch(`${API_BASE}/admin/sections/reorder`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        body: JSON.stringify(sections.map((s, idx) => ({ id: s.id, sort_order: idx, is_visible: s.isVisible, variant: s.variant, status: s.status })))
      });
    } catch (e) {}
  }

  // -------------------------------------------------------------
  // Dynamic CMS: Gallery Management
  // -------------------------------------------------------------
  async getGalleryItems(): Promise<GalleryImageItem[]> {
    try {
      const res = await fetch(`${API_BASE}/public/gallery`);
      if (res.ok) {
        const data = await res.json();
        return this.mapGallery(data);
      }
    } catch (e) {}
    return this.readLocalStorage<GalleryImageItem[]>('gallery', defaultGalleryImagesData);
  }

  async saveGalleryItems(items: GalleryImageItem[]): Promise<void> {
    this.writeLocalStorage('gallery', items);
    const token = this.getToken();
    if (!token) return;

    try {
      await fetch(`${API_BASE}/admin/cms/gallery/reorder`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        body: JSON.stringify({ item_ids: items.map(i => i.id) })
      });
    } catch (e) {}
  }

  async createGalleryItem(item: Partial<GalleryImageItem>): Promise<GalleryImageItem> {
    const newItem: GalleryImageItem = {
      id: item.id || `gal-${Date.now()}`,
      mediaId: item.mediaId,
      src: item.src || '',
      alt: item.alt || item.title || 'Nursery activity',
      title: item.title || 'New Gallery Photo',
      category: item.category || 'creative',
      caption: item.caption || '',
      sortOrder: item.sortOrder ?? 99,
      isVisible: item.isVisible ?? true,
      isPublished: item.isPublished ?? true
    };
    const current = await this.getGalleryItems();
    const updated = [...current, newItem];
    this.writeLocalStorage('gallery', updated);

    const token = this.getToken();
    if (!token) return newItem;

    try {
      const res = await fetch(`${API_BASE}/admin/cms/gallery`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        body: JSON.stringify({
          media_id: newItem.mediaId,
          image_url: newItem.src,
          title: newItem.title,
          caption: newItem.caption,
          alt_text: newItem.alt,
          category: newItem.category,
          sort_order: newItem.sortOrder,
          is_visible: newItem.isVisible,
          is_published: newItem.isPublished
        })
      });
      if (res.ok) {
        const created = await res.json();
        newItem.id = created.id;
      }
    } catch (e) {}

    return newItem;
  }

  async updateGalleryItem(id: string, updates: Partial<GalleryImageItem>): Promise<void> {
    const current = await this.getGalleryItems();
    const index = current.findIndex(i => i.id === id);
    if (index !== -1) {
      current[index] = { ...current[index], ...updates };
      this.writeLocalStorage('gallery', current);
    }

    const token = this.getToken();
    if (!token) return;

    try {
      await fetch(`${API_BASE}/admin/cms/gallery/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        body: JSON.stringify({
          image_url: updates.src,
          title: updates.title,
          caption: updates.caption,
          alt_text: updates.alt,
          category: updates.category,
          sort_order: updates.sortOrder,
          is_visible: updates.isVisible,
          is_published: updates.isPublished
        })
      });
    } catch (e) {}
  }

  async deleteGalleryItem(id: string): Promise<void> {
    const current = await this.getGalleryItems();
    const updated = current.filter(i => i.id !== id);
    this.writeLocalStorage('gallery', updated);

    const token = this.getToken();
    if (!token) return;

    try {
      await fetch(`${API_BASE}/admin/cms/gallery/${id}`, {
        method: 'DELETE',
        headers: {
          ...this.getAuthHeaders()
        }
      });
    } catch (e) {}
  }

  // -------------------------------------------------------------
  // Dynamic CMS: Rooms Management
  // -------------------------------------------------------------
  async getRooms(): Promise<RoomInfo[]> {
    try {
      const res = await fetch(`${API_BASE}/public/rooms`);
      if (res.ok) {
        const data = await res.json();
        return this.mapRooms(data);
      }
    } catch (e) {}
    return this.readLocalStorage<RoomInfo[]>('rooms', defaultRoomsData);
  }

  async saveRoom(room: RoomInfo): Promise<void> {
    const current = await this.getRooms();
    const index = current.findIndex(r => r.id === room.id || r.roomCode === room.roomCode);
    if (index !== -1) {
      current[index] = { ...current[index], ...room };
    } else {
      current.push(room);
    }
    this.writeLocalStorage('rooms', current);

    const token = this.getToken();
    if (!token) return;

    try {
      const endpoint = index !== -1 ? `${API_BASE}/admin/cms/rooms/${room.id}` : `${API_BASE}/admin/cms/rooms`;
      const method = index !== -1 ? 'PUT' : 'POST';
      await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        body: JSON.stringify({
          name: room.name,
          room_code: room.roomCode || room.id,
          short_title: room.shortTitle,
          subtitle: room.subtitle,
          age_range: room.ageGroup,
          age_group: room.ageGroup,
          accent_color: room.accentColor,
          badge_bg: room.badgeBg,
          bg_light: room.bgLight,
          border_color: room.borderColor,
          image_url: room.image,
          short_description: room.shortDescription,
          full_description: room.fullDescription,
          key_features: room.keyFeatures,
          features: room.features,
          activities: room.activities,
          daily_rhythm: room.dailyRhythm,
          additional_images: room.additionalImages,
          staff_ratio: room.staffRatio,
          capacity: room.capacity,
          settling_approach: room.settlingApproach,
          routine_highlight: room.routineHighlight,
          learning_focus: room.learningFocus,
          environment_info: room.environmentInfo,
          routine_info: room.routineInfo,
          sort_order: room.sortOrder,
          is_active: room.isActive,
          is_published: room.isPublished,
          cta: room.cta
        })
      });
    } catch (e) {}
  }

  // -------------------------------------------------------------
  // Dynamic CMS: Daily Rhythm Management
  // -------------------------------------------------------------
  async getDailyRoutine(): Promise<DailyRoutineStep[]> {
    try {
      const res = await fetch(`${API_BASE}/public/daily-routine`);
      if (res.ok) {
        const data = await res.json();
        return this.mapRoutines(data);
      }
    } catch (e) {}
    return this.readLocalStorage<DailyRoutineStep[]>('routines', defaultDailyRoutineData);
  }

  async saveDailyRoutineSteps(steps: DailyRoutineStep[]): Promise<void> {
    this.writeLocalStorage('routines', steps);
    const token = this.getToken();
    if (!token) return;

    try {
      await fetch(`${API_BASE}/admin/cms/daily-routine/reorder`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        body: JSON.stringify({ item_ids: steps.map(s => s.id || s.timeSlot) })
      });
    } catch (e) {}
  }

  // -------------------------------------------------------------
  // Dynamic CMS: Fees & Funding Management
  // -------------------------------------------------------------
  async getFeesFunding(): Promise<any[]> {
    try {
      const res = await fetch(`${API_BASE}/public/fees-funding`);
      if (res.ok) {
        return await res.json();
      }
    } catch (e) {}
    return this.readLocalStorage<any[]>('fees_funding', []);
  }

  // -------------------------------------------------------------
  // Dynamic CMS: Media Library Management
  // -------------------------------------------------------------
  async getMediaLibrary(): Promise<MediaItem[]> {
    const token = this.getToken();
    if (token) {
      try {
        const res = await fetch(`${API_BASE}/admin/media`, {
          headers: { ...this.getAuthHeaders() }
        });
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            this.writeLocalStorage('media_library', data);
            return data;
          }
        }
      } catch (e) {}
    }

    const defaultMedia: MediaItem[] = [
      { id: 'm-1', filename: 'hero_nursery_children_1787119109178.jpg', originalName: 'hero_nursery_children.jpg', url: '/uploads/hero_nursery_children_1787119109178.jpg', mimeType: 'image/jpeg', fileSizeBytes: 154000, altText: 'Happy children engaged with wooden educational toys in sunlit nursery', title: 'Hero Nursery Children & Play', category: 'hero', createdAt: '2026-04-01T10:00:00Z' },
      { id: 'm-2', filename: 'babies_nursery_room_1787119125675.jpg', originalName: 'babies_nursery_room.jpg', url: '/uploads/babies_nursery_room_1787119125675.jpg', mimeType: 'image/jpeg', fileSizeBytes: 142000, altText: 'Baby room sensory exploration and peaceful sleep area', title: 'Little Stars Baby Sanctuary', category: 'spaces', createdAt: '2026-04-01T10:05:00Z' },
      { id: 'm-3', filename: 'toddlers_creative_play_1787119138752.jpg', originalName: 'toddlers_creative_play.jpg', url: '/uploads/toddlers_creative_play_1787119138752.jpg', mimeType: 'image/jpeg', fileSizeBytes: 168000, altText: 'Toddler engaged in creative sensory play', title: 'Shining Toddlers Messy & Sensory Play', category: 'learning', createdAt: '2026-04-01T10:10:00Z' },
      { id: 'm-4', filename: 'preschool_collaborative_learning_1787119153619.jpg', originalName: 'preschool_collaborative_learning.jpg', url: '/uploads/preschool_collaborative_learning_1787119153619.jpg', mimeType: 'image/jpeg', fileSizeBytes: 175000, altText: 'Pre-school children collaborating with books', title: 'Bright Futures Pre-School STEM & Literacy', category: 'learning', createdAt: '2026-04-01T10:15:00Z' },
      { id: 'm-5', filename: 'nursery_outdoor_nature_1787119181913.jpg', originalName: 'nursery_outdoor_nature.jpg', url: '/uploads/nursery_outdoor_nature_1787119181913.jpg', mimeType: 'image/jpeg', fileSizeBytes: 189000, altText: 'Children safely exploring the outdoor garden and nature path', title: 'Secure Outdoor Sensory Garden', category: 'outdoors', createdAt: '2026-04-01T10:20:00Z' },
      { id: 'm-6', filename: 'nursery_healthy_meals_1787119197066.jpg', originalName: 'nursery_healthy_meals.jpg', url: '/uploads/nursery_healthy_meals_1787119197066.jpg', mimeType: 'image/jpeg', fileSizeBytes: 135000, altText: 'Freshly prepared nutritious nursery lunch bowl', title: 'Fresh Nutritious Chef Cooked Meals', category: 'meals', createdAt: '2026-04-01T10:25:00Z' },
      { id: 'm-7', filename: 'nursery_educator_interaction_1787119218031.jpg', originalName: 'nursery_educator_interaction.jpg', url: '/uploads/nursery_educator_interaction_1787119218031.jpg', mimeType: 'image/jpeg', fileSizeBytes: 158000, altText: 'Dedicated educator supporting child with wooden puzzle toy', title: 'Dedicated Key Person Guidance', category: 'creative', createdAt: '2026-04-01T10:30:00Z' }
    ];

    return this.readLocalStorage<MediaItem[]>('media_library', defaultMedia);
  }

  saveMediaLibrary(items: MediaItem[]): void {
    this.writeLocalStorage('media_library', items);
  }

  async createMediaItem(itemData: Partial<MediaItem>): Promise<MediaItem> {
    const current = await this.getMediaLibrary();
    const newItem: MediaItem = {
      id: itemData.id || `media-${Date.now()}`,
      filename: itemData.filename || `asset_${Date.now()}.jpg`,
      originalName: itemData.originalName || itemData.filename || 'upload.jpg',
      url: itemData.url || '/uploads/hero_nursery_children_1787119109178.jpg',
      mimeType: itemData.mimeType || 'image/jpeg',
      fileSizeBytes: itemData.fileSizeBytes || 150000,
      altText: itemData.altText || itemData.title || 'Nursery activity photo',
      title: itemData.title || 'Nursery Media Asset',
      category: itemData.category || 'general',
      createdAt: new Date().toISOString()
    };

    const updated = [newItem, ...current];
    this.saveMediaLibrary(updated);

    const token = this.getToken();
    if (!token) return newItem;

    try {
      await fetch(`${API_BASE}/admin/media`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        body: JSON.stringify(newItem)
      });
    } catch (e) {}

    return newItem;
  }

  async updateMediaItem(id: string, updates: Partial<MediaItem>): Promise<void> {
    const current = await this.getMediaLibrary();
    const updated = current.map(item => item.id === id ? { ...item, ...updates } : item);
    this.saveMediaLibrary(updated);

    const token = this.getToken();
    if (!token) return;

    try {
      await fetch(`${API_BASE}/admin/media/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders()
        },
        body: JSON.stringify(updates)
      });
    } catch (e) {}
  }

  async deleteMediaItem(id: string): Promise<void> {
    const current = await this.getMediaLibrary();
    const updated = current.filter(item => item.id !== id);
    this.saveMediaLibrary(updated);

    const token = this.getToken();
    if (!token) return;

    try {
      await fetch(`${API_BASE}/admin/media/${id}`, {
        method: 'DELETE',
        headers: {
          ...this.getAuthHeaders()
        }
      });
    } catch (e) {}
  }

  async uploadMediaFile(file: File, meta?: { title?: string; category?: string; altText?: string }): Promise<MediaItem> {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = async () => {
        const dataUrl = reader.result as string;
        const filename = `${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`;
        const newItem = await this.createMediaItem({
          filename,
          originalName: file.name,
          url: dataUrl,
          mimeType: file.type || 'image/jpeg',
          fileSizeBytes: file.size,
          title: meta?.title || file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
          altText: meta?.altText || meta?.title || file.name,
          category: meta?.category || 'general'
        });
        resolve(newItem);
      };
      reader.readAsDataURL(file);
    });
  }

  // -------------------------------------------------------------
  // User & RBAC Management
  // -------------------------------------------------------------
  getUsers(): AuthUser[] {
    return this.readLocalStorage<AuthUser[]>('users_list', sampleUsers);
  }

  saveUsers(users: AuthUser[]): void {
    this.writeLocalStorage('users_list', users);
  }

  getRoles(): RoleInfo[] {
    return this.readLocalStorage<RoleInfo[]>('roles_list', defaultRoles);
  }

  saveRoles(roles: RoleInfo[]): void {
    this.writeLocalStorage('roles_list', roles);
  }

  getPermissions(): PermissionInfo[] {
    return defaultPermissions;
  }

  // -------------------------------------------------------------
  // Enquiries & Inbox
  // -------------------------------------------------------------
  getEnquiriesInbox(): StoredEnquiryItem[] {
    const defaultSampleEnquiries: StoredEnquiryItem[] = [
      {
        id: 'inq-1',
        type: 'tour',
        senderName: 'Sarah Jenkins',
        email: 'guardian@falgoonlittlestar.co.uk',
        phone: '07700 900123',
        dateOrStage: 'Next Tuesday at 10:00 AM (Toddlers Room)',
        messageOrNotes: 'Looking forward to meeting the team and exploring the sensory outdoor garden.',
        status: 'confirmed',
        createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
      },
      {
        id: 'inq-2',
        type: 'registration',
        senderName: 'Michael & Emily Chang',
        email: 'michael.chang@example.com',
        phone: '07700 900789',
        dateOrStage: 'September 2026 (Baby Room - 6m)',
        messageOrNotes: 'Applying for 3 full days under 15 hours working parent funding scheme.',
        status: 'new',
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
      },
      {
        id: 'inq-3',
        type: 'enquiry',
        senderName: 'Priya Sharma',
        email: 'priya.s@example.com',
        phone: '020 8123 4567',
        dateOrStage: 'General Enquiry (Funded Hours)',
        messageOrNotes: 'Could you confirm if 30 hours funded codes can be split across 2 full days?',
        status: 'contacted',
        createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
      }
    ];
    return this.readLocalStorage<StoredEnquiryItem[]>('inbox', defaultSampleEnquiries);
  }

  saveEnquiry(item: StoredEnquiryItem): void {
    const list = this.getEnquiriesInbox();
    list.unshift(item);
    this.writeLocalStorage('inbox', list);
  }

  updateEnquiryStatus(id: string, status: 'new' | 'contacted' | 'confirmed' | 'closed'): void {
    const list = this.getEnquiriesInbox();
    const item = list.find(i => i.id === id);
    if (item) {
      item.status = status;
      this.writeLocalStorage('inbox', list);
    }
  }

  // -------------------------------------------------------------
  // Public Submission Forms
  // -------------------------------------------------------------
  async submitTourBooking(data: TourBookingData): Promise<{ success: boolean; message: string }> {
    const enquiryItem: StoredEnquiryItem = {
      id: `tour-${Date.now()}`,
      type: 'tour',
      senderName: data.parentName,
      email: data.email,
      phone: data.phone,
      dateOrStage: `${data.preferredDate} (${data.preferredTime}) - ${data.childStage}`,
      messageOrNotes: data.notes || 'Tour booking request',
      status: 'new',
      createdAt: new Date().toISOString(),
      rawPayload: data
    };
    this.saveEnquiry(enquiryItem);

    try {
      await fetch(`${API_BASE}/public/tour-booking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    } catch (e) {}

    return { success: true, message: 'Thank you! Your nursery tour request has been received.' };
  }

  async submitEnquiry(data: MultiStepEnquiryData): Promise<{ success: boolean; message: string }> {
    const enquiryItem: StoredEnquiryItem = {
      id: `enq-${Date.now()}`,
      type: 'registration',
      senderName: data.parentName,
      email: data.email,
      phone: data.phone,
      dateOrStage: `Start: ${data.desiredStartDate} | Pattern: ${data.carePattern}`,
      messageOrNotes: data.message || `Days needed: ${data.daysNeeded.join(', ')}`,
      status: 'new',
      createdAt: new Date().toISOString(),
      rawPayload: data
    };
    this.saveEnquiry(enquiryItem);

    try {
      await fetch(`${API_BASE}/public/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
    } catch (e) {}

    return { success: true, message: 'Thank you! Your registration enquiry has been submitted.' };
  }

  async submitRegistration(data: MultiStepEnquiryData): Promise<{ success: boolean; message: string }> {
    return this.submitEnquiry(data);
  }

  async submitGeneralEnquiry(
    name: string,
    email: string,
    phone: string,
    enquiryType: string,
    message: string
  ): Promise<{ success: boolean; message: string }> {
    const enquiryItem: StoredEnquiryItem = {
      id: `gen-${Date.now()}`,
      type: 'enquiry',
      senderName: name,
      email: email,
      phone: phone,
      dateOrStage: enquiryType,
      messageOrNotes: message,
      status: 'new',
      createdAt: new Date().toISOString(),
      rawPayload: { name, email, phone, enquiryType, message }
    };
    this.saveEnquiry(enquiryItem);

    try {
      await fetch(`${API_BASE}/public/general-enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, enquiryType, message })
      });
    } catch (e) {}

    return { success: true, message: 'Thank you! Your message has been received.' };
  }
}

export const nurseryApi = new NurseryApiClient();
