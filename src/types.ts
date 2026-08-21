export type RoleType = 'platform_admin' | 'guardian' | 'tutor';

export interface PermissionInfo {
  id: string;
  name: string;
  displayName: string;
  category: string;
  description: string;
}

export interface RoleInfo {
  id: string;
  name: RoleType;
  displayName: string;
  description: string;
  isSystem: boolean;
  permissions?: PermissionInfo[];
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  avatarUrl: string;
  role: RoleInfo;
  permissions: string[];
  profileDetails: Record<string, any>;
  isActive: boolean;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  message: string;
  badgeText: string;
  linkUrl: string;
  linkLabel: string;
  isExternal: boolean;
  bgColor: string;
  textColor: string;
  iconName: string;
  isDismissible: boolean;
  isActive: boolean;
  priority: number;
  version: number;
  startDate?: string;
  endDate?: string;
}

export interface HeaderConfig {
  headerVariant: 'default' | 'centered_logo' | 'minimal' | 'split_navigation';
  headerSticky: boolean;
  headerCtaLabel: string;
  headerCtaUrl: string;
  headerBg: string;
  headerTextColor: string;
}

export interface FooterColumnLink {
  label: string;
  target: string;
  badge?: string;
}

export interface FooterColumn {
  title: string;
  links: FooterColumnLink[];
}

export interface FooterConfig {
  footerVariant: 'default' | 'centered' | 'columns_4' | 'minimal';
  footerBg: string;
  footerTextColor: string;
  footerCopyright: string;
  footerColumns: FooterColumn[];
}

export interface NurseryConfig extends HeaderConfig, FooterConfig {
  businessName: string;
  tagline: string;
  logoUrl: string;
  faviconUrl: string;
  locationArea: string;
  city: string;
  country: string;
  ageRange: string;
  openingHoursDescription: string;
  openingHoursDays: string;
  contactEmail: string;
  contactPhone: string;
  transportInfo: string;
  fundedHoursSummary: string;
  taxFreeChildcareInfo: string;
  socialLinks: Record<string, string>;
  metaTitle: string;
  metaDescription: string;
}

export interface PageSectionItem {
  id: string;
  sectionKey: string;
  sectionType: string;
  variant: string;
  title: string;
  subtitle: string;
  badge: string;
  sortOrder: number;
  isVisible: boolean;
  status: 'published' | 'draft';
  content?: Record<string, any>;
  items?: any[];
  cta?: Record<string, any>;
  settings?: Record<string, any>;
}

export interface RoomInfo {
  id: string;
  roomCode?: string;
  name: string;
  shortTitle?: string;
  subtitle?: string;
  ageGroup: string;
  accentColor: string;
  badgeBg: string;
  bgLight: string;
  borderColor: string;
  image: string;
  featuredMediaId?: string;
  additionalImages?: Array<{ url: string; alt?: string; title?: string }>;
  shortDescription: string;
  fullDescription: string;
  keyFeatures: string[];
  features?: string[];
  activities?: string[];
  dailyRhythm?: Array<{ time?: string; activity: string; description?: string; icon?: string }>;
  learningFocus: string;
  environmentInfo?: string;
  routineInfo?: string;
  staffRatio: string;
  capacity?: string;
  settlingApproach?: string;
  routineHighlight: string;
  sortOrder?: number;
  isActive?: boolean;
  isPublished?: boolean;
  cta?: { label: string; url: string };
}

export interface EYFSArea {
  id: string;
  name: string;
  category: 'Prime' | 'Specific';
  icon: string;
  description: string;
  activities: string[];
}

export interface DailyRoutineStep {
  id?: string;
  timeSlot: string;
  title: string;
  description: string;
  icon: string;
  category?: 'care' | 'learning' | 'meal' | 'outdoor' | 'rest' | string;
  roomStage?: string;
  mediaId?: string;
  imageUrl?: string;
  sortOrder?: number;
  isActive?: boolean;
}

export interface FeeFundingItem {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  itemType: 'fee' | 'funding' | 'included' | 'support' | 'general' | string;
  badgeText?: string;
  iconName?: string;
  mediaId?: string;
  imageUrl?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  featuresList?: string[];
  pricingDetails?: string;
  sortOrder?: number;
  isVisible?: boolean;
  isPublished?: boolean;
}

export interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  fileSizeBytes: number;
  altText: string;
  title: string;
  category: string;
  createdAt?: string;
}

export interface MealFeatureItem {
  mealTime: string;
  sampleDish: string;
  nutritionNotes: string;
  icon: string;
}

export interface SafeguardingPillar {
  title: string;
  description: string;
  icon: string;
  highlights: string[];
}

export interface TeamMemberRole {
  roleTitle: string;
  category: string;
  qualificationFocus: string;
  philosophy: string;
  icon: string;
  responsibilities: string[];
}

export interface TestimonialItem {
  id: string;
  parentQuote: string;
  childStage: string;
  location: string;
  familyNote: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'fees' | 'settling' | 'learning' | 'health';
}

export interface PolicyItem {
  id: string;
  title: string;
  category: string;
  lastReviewed: string;
  description: string;
  status: 'Available on Request' | 'Standard Nursery Policy';
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  readTime: string;
  tag: string;
}

export interface TourBookingData {
  parentName: string;
  email: string;
  phone: string;
  childAge: string;
  preferredDate: string;
  preferredTime: string;
  childStage: string;
  notes: string;
  consent: boolean;
}

export interface MultiStepEnquiryData {
  parentName: string;
  email: string;
  phone: string;
  postcode: string;
  childFirstName: string;
  childDobOrAge: string;
  desiredStartDate: string;
  daysNeeded: string[];
  carePattern: string;
  fundingInterest: boolean;
  specialDietOrNeeds: string;
  hearAboutUs: string;
  message: string;
  consent: boolean;
}

export interface GalleryImageItem {
  id: string;
  mediaId?: string;
  src: string;
  alt: string;
  title?: string;
  category: 'learning' | 'creative' | 'outdoors' | 'spaces' | 'meals' | string;
  caption: string;
  sortOrder?: number;
  isVisible?: boolean;
  isPublished?: boolean;
}
