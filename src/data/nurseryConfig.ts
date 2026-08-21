import {
  NurseryConfig,
  RoomInfo,
  EYFSArea,
  DailyRoutineStep,
  MealFeatureItem,
  SafeguardingPillar,
  TeamMemberRole,
  TestimonialItem,
  FAQItem,
  PolicyItem,
  NewsItem,
  GalleryImageItem,
  FeeFundingItem
} from '../types';

import heroImg from '../assets/images/hero_nursery_children_1787119109178.jpg';
import babiesImg from '../assets/images/babies_nursery_room_1787119125675.jpg';
import toddlersImg from '../assets/images/toddlers_creative_play_1787119138752.jpg';
import preschoolImg from '../assets/images/preschool_collaborative_learning_1787119153619.jpg';
import outdoorImg from '../assets/images/nursery_outdoor_nature_1787119181913.jpg';
import mealsImg from '../assets/images/nursery_healthy_meals_1787119197066.jpg';
import educatorImg from '../assets/images/nursery_educator_interaction_1787119218031.jpg';

export const nurseryImages = {
  hero: heroImg,
  babies: babiesImg,
  toddlers: toddlersImg,
  preschool: preschoolImg,
  outdoor: outdoorImg,
  meals: mealsImg,
  educator: educatorImg,
};

export const nurseryConfig: NurseryConfig = {
  businessName: 'Falgoon Little Star Nursery',
  tagline: 'Little beginnings. Bright futures.',
  logoUrl: '',
  faviconUrl: '',
  locationArea: 'London',
  city: 'London',
  country: 'United Kingdom',
  ageRange: '3 months to 5 years',
  openingHoursDescription: 'Full-day care & flexible sessions Monday to Friday. Contact us for current nursery hours.',
  openingHoursDays: 'Monday to Friday (Excluding Bank Holidays)',
  contactEmail: 'enquiries@falgoonlittlestar.co.uk',
  contactPhone: '020 8000 0000',
  transportInfo: 'Conveniently accessible via London bus and underground links. Pram parking available on-site.',
  fundedHoursSummary: 'Eligible 9-month, 2-year, and 3-to-4-year-old 15 & 30 government-funded hours accepted.',
  taxFreeChildcareInfo: 'Registered for UK Tax-Free Childcare & Childcare Vouchers to support working families.',
  socialLinks: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com'
  },
  metaTitle: 'Falgoon Little Star Nursery | London Early Years Excellence',
  metaDescription: 'A nurturing, warm, and inspiring nursery in London providing high-quality EYFS childcare.',
  headerVariant: 'default',
  headerSticky: true,
  headerCtaLabel: 'Book a Tour',
  headerCtaUrl: '#book-a-tour',
  headerBg: '#FFFFFF',
  headerTextColor: '#263638',
  footerVariant: 'default',
  footerBg: '#1B2A2D',
  footerTextColor: '#E2ECEB',
  footerCopyright: '© 2026 Falgoon Little Star Nursery. All Rights Reserved.',
  footerColumns: [
    {
      title: 'Our Nursery',
      links: [
        { label: 'About Our Ethos', target: 'about' },
        { label: 'Our Rooms & Ages', target: 'rooms' },
        { label: 'Facilities & Security', target: 'facilities' },
        { label: 'Outdoor Learning', target: 'outdoor' }
      ]
    },
    {
      title: 'EYFS & Nutrition',
      links: [
        { label: 'EYFS Curriculum', target: 'eyfs' },
        { label: 'Daily Routine', target: 'routines' },
        { label: 'Fresh Cooked Meals', target: 'meals' },
        { label: 'Safeguarding First', target: 'safeguarding' }
      ]
    },
    {
      title: 'Admissions & Fees',
      links: [
        { label: '15 & 30h Funded Hours', target: 'fees', badge: 'Funded' },
        { label: 'Tax-Free Childcare', target: 'fees' },
        { label: 'Admissions Process', target: 'admissions' },
        { label: 'Book a Nursery Tour', target: 'tour_booking' }
      ]
    },
    {
      title: 'Community & Trust',
      links: [
        { label: 'Parent Testimonials', target: 'testimonials' },
        { label: 'Nursery Photo Gallery', target: 'gallery' },
        { label: 'Nursery Policies', target: 'policies' },
        { label: 'Careers with Us', target: 'careers' }
      ]
    }
  ]
};

export const roomsData: RoomInfo[] = [
  {
    id: 'babies',
    roomCode: 'babies',
    name: 'Little Stars Baby Room',
    shortTitle: 'Baby Room',
    subtitle: 'A gentle, peaceful sanctuary designed to mirror the warmth of home',
    ageGroup: '3 months – 18 months',
    accentColor: '#F27D88',
    badgeBg: 'bg-[#FBE4E7] text-[#C24151]',
    bgLight: 'bg-[#FFF8F9]',
    borderColor: 'border-[#FBE4E7]',
    image: nurseryImages.babies,
    additionalImages: [
      { url: nurseryImages.babies, alt: 'Baby sanctuary soft mats', title: 'Sensory zone' },
      { url: nurseryImages.hero, alt: 'Natural play objects', title: 'Montessori toys' }
    ],
    shortDescription: 'A gentle, peaceful sanctuary designed to mirror the warmth of home, focusing on sensory discovery, emotional security, and loving bonds.',
    fullDescription: 'Our baby room is a cosy, softly lit haven with dedicated sleeping pods, barefoot-friendly padded zones, and rich sensory exploration baskets. Our experienced practitioners provide responsive care following each baby’s individual home routine.',
    keyFeatures: [
      'Dedicated calm sleep sanctuary with individual cots',
      'Montessori-inspired natural wooden & sensory treasure baskets',
      'Gentle tummy time mats and low mirror bars for self-discovery',
      'Tailored individual feeding and sleep routines matching home',
      'Daily visual updates on bottles, naps, and milestone moments'
    ],
    features: [
      'Individual sleep pods with soothing lullabies',
      'Heated underfloor sensory carpet area',
      'Milk kitchen and personalised feeding stations',
      'Direct visual monitoring with gentle room lighting'
    ],
    activities: [
      'Treasure basket sensory exploration (textures, mirrors, natural wood)',
      'Tummy time reaching challenges & soft obstacle crawling',
      'Gentle lullabies, rhymes, and interactive finger-puppet songs',
      'Outdoor pram walks and garden sensory breezes'
    ],
    dailyRhythm: [
      { time: '08:00', activity: 'Gentle Welcome & Morning Cuddle', icon: 'Sun' },
      { time: '09:30', activity: 'Sensory Treasure Baskets & Tummy Play', icon: 'Sparkles' },
      { time: '11:30', activity: 'Nourishing Purees / Finger Food Lunch', icon: 'Utensils' },
      { time: '12:30', activity: 'Peaceful Cot Sleep & Soft Lullabies', icon: 'Moon' },
      { time: '15:00', activity: 'Outdoor Pram Stroll & Garden Sounds', icon: 'TreePine' }
    ],
    staffRatio: '1:3 (High practitioner-to-baby ratio)',
    capacity: '12 babies',
    settlingApproach: 'Gentle, parent-paced settling period with tailored comfort routines',
    routineHighlight: 'Flexible, baby-led feeding, gentle song sessions, sensory play, and tranquil naps',
    learningFocus: 'Sensory integration, physical coordination, language sounds, and secure emotional attachments',
    environmentInfo: 'Soft acoustic panels, soothing pastel aesthetics, natural beechwood furniture, and air purification.',
    routineInfo: 'Fluid routine structured around individual baby wake/sleep cycles and parental preferences.',
    sortOrder: 0,
    isActive: true,
    isPublished: true,
    cta: { label: 'Book a Baby Room Tour', url: '#book-a-tour' }
  },
  {
    id: 'toddlers',
    roomCode: 'toddlers',
    name: 'Shining Toddlers Room',
    shortTitle: 'Toddlers Room',
    subtitle: 'Active discovery and joyful exploration for developing minds',
    ageGroup: '18 months – 3 years',
    accentColor: '#159EAA',
    badgeBg: 'bg-[#DDF4F2] text-[#087681]',
    bgLight: 'bg-[#F4FBFA]',
    borderColor: 'border-[#DDF4F2]',
    image: nurseryImages.toddlers,
    additionalImages: [
      { url: nurseryImages.toddlers, alt: 'Messy play zone', title: 'Creative art table' },
      { url: nurseryImages.outdoor, alt: 'Outdoor discovery', title: 'Garden mud kitchen' }
    ],
    shortDescription: 'A dynamic, curious environment where energetic little minds explore mark-making, building, movement, and burgeoning self-confidence.',
    fullDescription: 'Our toddler space fosters active discovery with child-height resources, tactile sand and water trays, cozy book corners, and creative construction stations. We nurture independence, emotional expression, and joyful peer connections.',
    keyFeatures: [
      'Tactile messy play stations: water, dough, natural clay, and sand',
      'Low-level open shelving for self-directed toy choices',
      'Cosy reading teepee and emotional regulation quiet zone',
      'Toilet training support area with gentle routine encouragement',
      'Direct secure access to our free-flow garden for physical play'
    ],
    features: [
      'Messy art studio with washable easel walls',
      'Gross-motor indoor climbing bridge & soft tunnel',
      'Child-sized dining tables fostering family-style meal manners',
      'Dedicated potty-training bathroom with friendly step aids'
    ],
    activities: [
      'Water pouring, colour mixing, and playdough sculpting',
      'Building wooden block towers and balancing structures',
      'Interactive animal sounds circle time and nursery story role-play',
      'Garden trike riding and mud-kitchen culinary experiments'
    ],
    dailyRhythm: [
      { time: '08:30', activity: 'Healthy Breakfast & Free Exploration', icon: 'Sun' },
      { time: '09:45', activity: 'Messy Art, Water Play & Building Zones', icon: 'Palette' },
      { time: '11:00', activity: 'Outdoor Physical Garden Adventures', icon: 'TreePine' },
      { time: '12:00', activity: 'Fresh Two-Course Chef Lunch', icon: 'Utensils' },
      { time: '13:00', activity: 'Quiet Time, Story Audio & Nap Rest', icon: 'Moon' },
      { time: '15:30', activity: 'Music & Movement Circle Time', icon: 'Sparkles' }
    ],
    staffRatio: '1:4 (Dedicated key-person structure)',
    capacity: '16 toddlers',
    settlingApproach: 'Gradual separation with comforting transitional objects and assigned Key Person support',
    routineHighlight: 'Circle-time songs, physical gross motor games, creative messy art, and social lunchtime',
    learningFocus: 'Vocabulary explosion, gross & fine motor skills, sharing, and imaginative role-play',
    environmentInfo: 'Zoned learning bays, wipe-clean natural linoleum, tactile wall installations, and natural daylight.',
    routineInfo: 'Balanced rhythm of active hands-on discovery followed by restorative quiet periods and healthy meals.',
    sortOrder: 1,
    isActive: true,
    isPublished: true,
    cta: { label: 'Book a Toddlers Tour', url: '#book-a-tour' }
  },
  {
    id: 'preschool',
    roomCode: 'preschool',
    name: 'Bright Futures Pre-School',
    shortTitle: 'Pre-School Room',
    subtitle: 'Foundational literacy, numeracy, and confident school readiness',
    ageGroup: '3 years – 5 years',
    accentColor: '#F5CB59',
    badgeBg: 'bg-[#FFF4CF] text-[#8C6B00]',
    bgLight: 'bg-[#FFFCF0]',
    borderColor: 'border-[#FFF4CF]',
    image: nurseryImages.preschool,
    additionalImages: [
      { url: nurseryImages.preschool, alt: 'Pre-school classroom', title: 'Literacy corner' },
      { url: nurseryImages.educator, alt: 'Teacher guidance', title: 'STEM workbench' }
    ],
    shortDescription: 'Inspiring curious minds with early phonics, foundational mathematics, STEM discovery, expressive art, and confident school readiness.',
    fullDescription: 'Our pre-school room empowers children with the skills, resilience, and curiosity needed for school and lifelong learning. Through project-based play, storytelling, and collaborative problem-solving, children blossom into self-assured thinkers.',
    keyFeatures: [
      'Interactive early literacy, phonics, and storytelling stage',
      'Mathematics investigation tables with weighing scales and counting loose parts',
      'Imaginative role-play world: doctor surgery, market shop, and home corner',
      'Science & nature observation station with magnifying glasses and plant seeds',
      'Independence milestones: self-serving at snack time and coat fastening'
    ],
    features: [
      'Fully equipped STEM science & nature laboratory corner',
      'Cosy reading nook with over 300 diverse children’s books',
      'Drama role-play stage with multicultural dress-up costumes',
      'Self-serve hydration and fruit snack station'
    ],
    activities: [
      'Letter-sound phonics hunts and tactile mark-making journals',
      'Weighing ingredients, pattern sequences, and block geometry',
      'Growing vegetables from seed to harvest in our raised garden beds',
      'Team collaborative art murals and scientific buoyancy trials'
    ],
    dailyRhythm: [
      { time: '08:30', activity: 'Breakfast & Collaborative Table Inventions', icon: 'Sun' },
      { time: '09:30', activity: 'Phonics & Literacy Circle Time', icon: 'BookOpen' },
      { time: '10:30', activity: 'STEM Discovery & Garden Nature Lab', icon: 'Compass' },
      { time: '12:00', activity: 'Family Style Dining & Social Etiquette', icon: 'Utensils' },
      { time: '13:30', activity: 'Expressive Arts, Music & Drama Workshop', icon: 'Palette' },
      { time: '15:30', activity: 'Reflective Circle & Storytime Mastery', icon: 'Heart' }
    ],
    staffRatio: '1:8 (Qualified Early Years Teachers & Educators)',
    capacity: '20 pre-schoolers',
    settlingApproach: 'Confidence-building visits with focus on social peer grouping and classroom independence',
    routineHighlight: 'Morning planning circle, small-group phonics discovery, creative project time, and afternoon STEM challenges',
    learningFocus: 'Early phonics, numeracy, social problem-solving, emotional resilience, and primary school transition readiness',
    environmentInfo: 'Modern open-plan learning environment with interactive whiteboards, library reading pods, and dedicated project tables.',
    routineInfo: 'Structured daily timetable preparing children seamlessly for the routine of Reception and primary school.',
    sortOrder: 2,
    isActive: true,
    isPublished: true,
    cta: { label: 'Book a Pre-School Tour', url: '#book-a-tour' }
  }
];

export const feesFundingData: FeeFundingItem[] = [
  {
    id: 'funding-15',
    title: '15 Hours Free Childcare',
    subtitle: 'Universal and working parent entitlement',
    description: 'Available for eligible working families with 9-month to 2-year-olds, and universally for all 3 & 4-year-olds in England.',
    itemType: 'funding',
    badgeText: 'Government Funded',
    iconName: 'Sparkles',
    pricingDetails: '100% Free Entitlement',
    ctaLabel: 'Check Your Eligibility',
    ctaUrl: 'https://www.childcarechoices.gov.uk',
    featuresList: [
      'Up to 15 hours free per week during term time (38 weeks)',
      'Option to stretch hours across 51 weeks of the year',
      'Available from the term following your child reaching eligible age',
      'Seamless application through our admissions team'
    ],
    sortOrder: 0,
    isVisible: true,
    isPublished: true
  },
  {
    id: 'funding-30',
    title: '30 Hours Extended Entitlement',
    subtitle: 'For eligible working parents of 3 & 4-year-olds',
    description: 'Double your funded hours to support your family work balance with up to 30 hours funded Early Years education each week.',
    itemType: 'funding',
    badgeText: 'Working Parents',
    iconName: 'Clock',
    pricingDetails: 'Up to 30 Hours Free',
    ctaLabel: 'Apply for 30h Code',
    ctaUrl: 'https://www.childcarechoices.gov.uk',
    featuresList: [
      '30 funded hours per week term-time or 22+ stretched hours',
      'Applicable towards full-day nursery attendance',
      'Combines with employer Tax-Free Childcare savings',
      'Nutritious freshly cooked meals and snacks included'
    ],
    sortOrder: 1,
    isVisible: true,
    isPublished: true
  },
  {
    id: 'support-taxfree',
    title: 'Tax-Free Childcare & Universal Credit',
    subtitle: 'Save up to £2,000 per child every year',
    description: 'For every £8 you pay into your online Tax-Free Childcare account, the government pays an extra £2 directly towards fees.',
    itemType: 'support',
    badgeText: 'Government Support',
    iconName: 'ShieldCheck',
    pricingDetails: '20% Government Top-Up',
    ctaLabel: 'Learn More on Gov.uk',
    ctaUrl: 'https://www.gov.uk/tax-free-childcare',
    featuresList: [
      'Up to £500 every 3 months (£2,000/year) per child',
      'Up to £4,000/year for children with disabilities',
      'Compatible with Childcare Vouchers & Universal Credit',
      'Quick electronic settlement to our nursery'
    ],
    sortOrder: 2,
    isVisible: true,
    isPublished: true
  },
  {
    id: 'fee-standard',
    title: 'Standard Nursery Session Fees',
    subtitle: 'Transparent, all-inclusive pricing structure',
    description: 'Flexible options for full-time and part-time nursery care tailored to your family working schedules.',
    itemType: 'fee',
    badgeText: 'All-Inclusive',
    iconName: 'Calendar',
    pricingDetails: 'Competitive London Rates',
    ctaLabel: 'Request Detailed Fee Sheet',
    ctaUrl: '#book-a-tour',
    featuresList: [
      'Full Day: 07:30 – 18:00 (Includes breakfast, lunch & tea)',
      'Morning Session: 07:30 – 12:30 (Includes breakfast & lunch)',
      'Afternoon Session: 13:00 – 18:00 (Includes afternoon tea & snack)',
      'Sibling discounts for second and subsequent children'
    ],
    sortOrder: 3,
    isVisible: true,
    isPublished: true
  },
  {
    id: 'included-all',
    title: "What's Always Included with Every Place",
    subtitle: 'Zero hidden extras for complete peace of mind',
    description: 'We believe in straightforward, supportive care without unexpected supply charges or hidden fees.',
    itemType: 'included',
    badgeText: 'Full Package',
    iconName: 'HeartHandshake',
    pricingDetails: 'No Hidden Costs',
    ctaLabel: 'Enquire for Place',
    ctaUrl: '#admissions',
    featuresList: [
      'All organic & fresh meals cooked on-site by our dedicated chef',
      'Nappies, hypoallergenic wipes, and diaper creams supplied',
      'Parent app with real-time photo & developmental tracking',
      'All EYFS workshops, visiting music specialists, and garden trips'
    ],
    sortOrder: 4,
    isVisible: true,
    isPublished: true
  }
];

export const eyfsAreasData: EYFSArea[] = [
  {
    id: 'comm-lang',
    name: 'Communication & Language',
    category: 'Prime',
    icon: 'MessageCircleHeart',
    description: 'Developing rich conversational vocabulary, active listening skills, expressive storytelling, and confidence in sharing ideas.',
    activities: ['Daily interactive storytime', 'Rhyme and rhythm circles', 'Puppet role-play dialogues', 'Descriptive sound explorations']
  },
  {
    id: 'psed',
    name: 'Personal, Social & Emotional Development',
    category: 'Prime',
    icon: 'HeartHandshake',
    description: 'Building secure self-identity, positive friendships, empathy, emotional resilience, and healthy self-regulation.',
    activities: ['Feelings cards & emotion discussions', 'Collaborative turn-taking games', 'Celebration of kindness', 'Guided conflict resolution']
  },
  {
    id: 'physical-dev',
    name: 'Physical Development',
    category: 'Prime',
    icon: 'Activity',
    description: 'Enhancing gross motor agility, balance, and spatial awareness alongside precise fine motor dexterity for mark-making.',
    activities: ['Outdoor obstacle courses', 'Wooden balance beams', 'Tweezers & threading fine-motor trays', 'Healthy body & hygiene routines']
  },
  {
    id: 'literacy',
    name: 'Literacy',
    category: 'Specific',
    icon: 'BookOpenCheck',
    description: 'Fostering a lifelong love of reading, phonological awareness, mark-making, and early pre-writing confidence.',
    activities: ['Cosy library book browsing', 'Multi-sensory letter formation (sand/foam)', 'Nursery rhymes & sound blending', 'Picture book dramatisation']
  },
  {
    id: 'maths',
    name: 'Mathematics',
    category: 'Specific',
    icon: 'Shapes',
    description: 'Investigating numbers, counting, patterns, shapes, spatial relationships, and practical measurement in real-life contexts.',
    activities: ['Counting natural loose parts', 'Baking & measurement activities', 'Shape hunts in the garden', 'Building spatial structures with blocks']
  },
  {
    id: 'understanding-world',
    name: 'Understanding the World',
    category: 'Specific',
    icon: 'Globe2',
    description: 'Exploring the natural environment, diverse London communities, life cycles, scientific wonders, and everyday technology.',
    activities: ['Planting sunflower & herb gardens', 'Bug hunting with magnifying pots', 'Cultural celebrations & family heritage', 'Simple light & shadow experiments']
  },
  {
    id: 'arts-design',
    name: 'Expressive Arts & Design',
    category: 'Specific',
    icon: 'Palette',
    description: 'Unlocking imagination through messy painting, sensory textures, musical rhythm, dance, and imaginative dramatic play.',
    activities: ['Easel painting & collage stations', 'Percussion instruments & dance', 'Dress-up dramatic scenarios', 'Clay modelling & natural crafts']
  }
];

export const dailyRoutineData: DailyRoutineStep[] = [
  {
    timeSlot: '07:30 – 08:30',
    title: 'Warm Welcome & Morning Settling',
    description: 'Gentle greeting by familiar key practitioners, quiet sensory activities, and a calm transition from home.',
    icon: 'Sun',
    category: 'care'
  },
  {
    timeSlot: '08:30 – 09:00',
    title: 'Wholesome Breakfast & Hydration',
    description: 'Nourishing porridge, fresh fruit, wholemeal toast, and milk/water enjoyed together around family-style tables.',
    icon: 'Apple',
    category: 'meal'
  },
  {
    timeSlot: '09:00 – 10:15',
    title: 'Child-Led Play & Discovery Zones',
    description: 'Children freely explore indoor stations: construction, mark-making, sensory trays, and role-play corners.',
    icon: 'Sparkles',
    category: 'learning'
  },
  {
    timeSlot: '10:15 – 10:30',
    title: 'Morning Snack & Fresh Fruit',
    description: 'Crunchy seasonal vegetable sticks, fruit slices, and fresh water with self-serving practice for independence.',
    icon: 'Utensils',
    category: 'meal'
  },
  {
    timeSlot: '10:30 – 11:45',
    title: 'Outdoor Garden Adventures & Physical Play',
    description: 'Mud kitchen exploration, balance courses, nature gardening, trikes, and fresh London air in our secure garden.',
    icon: 'TreePine',
    category: 'outdoor'
  },
  {
    timeSlot: '11:45 – 12:45',
    title: 'Freshly Prepared Hot Lunch',
    description: 'A balanced two-course hot lunch cooked daily by our dedicated nursery chef, catering to all dietary requirements.',
    icon: 'Soup',
    category: 'meal'
  },
  {
    timeSlot: '12:45 – 14:00',
    title: 'Rest, Sleep & Quiet Reflection',
    description: 'Cosy cots with soothing lullabies for sleeping children, and tranquil audiobooks or mindfulness for older learners.',
    icon: 'Moon',
    category: 'rest'
  },
  {
    timeSlot: '14:00 – 15:30',
    title: 'Focused Group Projects & EYFS Exploration',
    description: 'Practitioner-guided investigations: early phonics, maths games, STEM science wonders, and expressive art.',
    icon: 'Compass',
    category: 'learning'
  },
  {
    timeSlot: '15:30 – 16:15',
    title: 'Afternoon Tea & Nourishment',
    description: 'Warm savoury tea, vegetable crudités, pitta slices, dips, and fruit to recharge little bodies.',
    icon: 'Coffee',
    category: 'meal'
  },
  {
    timeSlot: '16:15 – 18:00',
    title: 'Stories, Wind-Down & Happy Home Time',
    description: 'Shared singing, interactive group storytime, reflective recap of the day’s adventures, and parent handovers.',
    icon: 'HeartHandshake',
    category: 'care'
  }
];

export const mealsFeatureData: MealFeatureItem[] = [
  {
    mealTime: 'Breakfast',
    sampleDish: 'Warm organic oat porridge with cinnamon, berry coulis, or wholemeal toast with fresh fruit',
    nutritionNotes: 'Slow-release complex carbohydrates for steady morning energy and cognitive focus.',
    icon: 'Sunrise'
  },
  {
    mealTime: 'Lunch',
    sampleDish: 'Mild vegetable & lentil tagine with fluffy couscous, followed by baked apple & oat crumble',
    nutritionNotes: 'Rich in iron, plant protein, vitamins, and natural fibre with zero refined sugars.',
    icon: 'SunMedium'
  },
  {
    mealTime: 'Afternoon Tea',
    sampleDish: 'Homemade roasted sweet potato & carrot soup with warm wholemeal flatbread & hummus',
    nutritionNotes: 'Gentle, easy-to-digest savoury nourishment before evening collection.',
    icon: 'Sunset'
  },
  {
    mealTime: 'Snacks & Drinks',
    sampleDish: 'Fresh cucumber sticks, bell pepper slices, banana wheels, and filtered water/milk throughout the day',
    nutritionNotes: 'Continuous hydration and essential micronutrients supporting active growth.',
    icon: 'GlassWater'
  }
];

export const safeguardingPillarsData: SafeguardingPillar[] = [
  {
    title: 'Rigorous Staff Vetting & Enhanced DBS',
    description: 'Every team member undergoes exhaustive enhanced Disclosure & Barring Service (DBS) checks, full employment referencing, and identity verification.',
    icon: 'ShieldCheck',
    highlights: ['100% enhanced DBS cleared staff', 'Paediatric First Aid certified educators', 'Designated Safeguarding Lead (DSL) always on duty']
  },
  {
    title: 'Secure Access & Controlled Collection',
    description: 'Our nursery premises feature multi-door intercom access, strict visitor logging, and password-protected collection protocols for every child.',
    icon: 'Lock',
    highlights: ['Unique family collection passwords', 'Video intercom entry security', 'Strict emergency contact verification']
  },
  {
    title: 'Healthy, Safe & Hygienic Environments',
    description: 'Daily safety checklists, non-toxic furniture, rounded edges, child-proof finger guards on doors, and meticulous sanitisation routines.',
    icon: 'Sparkles',
    highlights: ['Daily multi-point risk assessments', 'Child-safe ergonomic indoor layouts', 'Strict food allergen segregation procedures']
  },
  {
    title: 'Child Wellbeing & Emotional Security',
    description: 'We foster an open, listening culture where every child feels heard, respected, and emotionally protected by trusted key persons.',
    icon: 'HeartHandshake',
    highlights: ['Dedicated key person system', 'Regular safeguarding refresher training', 'Clear reporting and whistleblowing protocols']
  }
];

export const teamRolesData: TeamMemberRole[] = [
  {
    roleTitle: 'Nursery Leadership & Management',
    category: 'Leadership',
    qualificationFocus: 'Degree / Early Years Professional Status (EYPS)',
    philosophy: 'Guiding our nursery community with warmth, clinical safety standards, and passionate Early Years vision.',
    icon: 'Award',
    responsibilities: [
      'Overseeing educational curriculum and pedagogical standards',
      'Maintaining gold-standard safeguarding and operational policies',
      'Supporting parents through personalised admissions and advice'
    ]
  },
  {
    roleTitle: 'Room Leaders & Senior Practitioners',
    category: 'Room Team',
    qualificationFocus: 'Level 3+ Early Years Educator Qualifications',
    philosophy: 'Creating joyful, responsive learning environments tailored to children’s individual developmental milestones.',
    icon: 'Users',
    responsibilities: [
      'Planning engaging indoor and outdoor developmental experiences',
      'Mentoring room educators and maintaining nurturing routines',
      'Coordinating focused key-person observations and updates'
    ]
  },
  {
    roleTitle: 'Early Years Key Practitioners',
    category: 'Care & Learning',
    qualificationFocus: 'Level 2/3 Early Years & Paediatric First Aid Certified',
    philosophy: 'Building secure emotional bonds, celebrating small everyday victories, and fostering curious minds.',
    icon: 'Heart',
    responsibilities: [
      'Providing warm, attuned personal care and attentive supervision',
      'Tracking milestone progress across all 7 EYFS learning areas',
      'Conducting daily detailed handovers with parents at collection'
    ]
  },
  {
    roleTitle: 'Dedicated Nursery Chef & Nutritionist',
    category: 'Nutrition & Catering',
    qualificationFocus: 'Level 2 Food Hygiene & Allergy Management Certified',
    philosophy: 'Cooking freshly prepared, wholesome meals that introduce children to vibrant, balanced world flavours.',
    icon: 'UtensilsCrossed',
    responsibilities: [
      'Preparing fresh daily breakfasts, hot lunches, and afternoon teas',
      'Strictly managing individual food allergies and cultural diets',
      'Engaging children in gentle sensory food discovery and tasting'
    ]
  }
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: '1',
    parentQuote: 'From our very first visit, Falgoon felt like an extension of our family. The gentle settling-in process made our daughter feel so safe, and her confidence and vocabulary have blossomed extraordinarily.',
    childStage: 'Parent of a Pre-Schooler (Age 4)',
    location: 'London Parent',
    familyNote: 'Joined at 14 months'
  },
  {
    id: '2',
    parentQuote: 'The team in the baby room are truly exceptional. Leaving our 9-month-old for the first time was daunting, but the loving care, prompt photo updates, and detailed daily notes gave us complete peace of mind.',
    childStage: 'Parent of a Baby (Age 11 months)',
    location: 'London Family',
    familyNote: 'Full-time childcare'
  },
  {
    id: '3',
    parentQuote: 'The outdoor garden and sensory learning spaces are phenomenal. Our son comes home every day excited to tell us about the bugs he discovered, the baking they did, and the new songs he learned.',
    childStage: 'Parent of a Toddler (Age 2.5)',
    location: 'Local Working Parent',
    familyNote: 'Funded hours place'
  }
];

export const faqsData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What age groups does Falgoon Little Star Nursery welcome?',
    answer: 'We warmly care for children from 3 months up to 5 years of age across three age-tailored rooms: Little Stars Baby Room (3–18 months), Shining Toddlers (18 months–3 years), and Bright Futures Pre-School (3–5 years).',
    category: 'general'
  },
  {
    id: 'faq-2',
    question: 'How do I arrange a nursery tour before applying?',
    answer: 'You can easily book a personalised nursery tour using our online booking form on this website or by contacting our admissions team directly. We host guided visits where you can explore our rooms, meet practitioners, and ask any questions.',
    category: 'settling'
  },
  {
    id: 'faq-3',
    question: 'How does the settling-in transition work for new children?',
    answer: 'We operate a compassionate, phased settling-in policy tailored to each child and family. This typically begins with short 1-hour parent-accompanied visits, gradually extending to independent morning sessions before full-day attendance to ensure emotional comfort.',
    category: 'settling'
  },
  {
    id: 'faq-4',
    question: 'Are government-funded childcare hours accepted at the nursery?',
    answer: 'Yes! We support eligible UK government-funded childcare schemes including 15-hour funding for eligible working parents of 9-month-olds and 2-year-olds, and 15 or 30 hours for 3- and 4-year-olds. We also accept UK Tax-Free Childcare payments.',
    category: 'fees'
  },
  {
    id: 'faq-5',
    question: 'How are dietary requirements, food allergies, and weanings managed?',
    answer: 'Our on-site nursery chef prepares freshly balanced meals with strict allergen controls. During registration, we record all dietary preferences, allergies, and medical needs. For babies, we closely coordinate purees and finger food textures with your home weaning stage.',
    category: 'health'
  },
  {
    id: 'faq-6',
    question: 'How will I receive updates about my child’s daily progress?',
    answer: 'We provide daily face-to-face handovers at collection and use a secure parent communication app where you receive real-time updates regarding meal intake, nap durations, nappy changes, and joyful learning milestones with photos.',
    category: 'learning'
  },
  {
    id: 'faq-7',
    question: 'What is the role of the Key Person in Early Years?',
    answer: 'Every child is paired with a dedicated Key Person—a qualified practitioner who takes special responsibility for your child’s emotional security, daily wellbeing observations, developmental tracking against the EYFS framework, and close partnership with you.',
    category: 'learning'
  },
  {
    id: 'faq-8',
    question: 'What should my child bring with them each day?',
    answer: 'We ask parents to provide weather-appropriate spare clothing sets, suitable outdoor shoes or wellies, a sunhat or warm winter coat depending on the season, and any specialised formula or comfort item for sleep.',
    category: 'general'
  }
];

export const policiesData: PolicyItem[] = [
  {
    id: 'pol-1',
    title: 'Safeguarding & Child Protection Policy',
    category: 'Safeguarding & Welfare',
    lastReviewed: 'Annual Review (Current)',
    description: 'Comprehensive protocols detailing our statutory duties, DBS vetting standards, multi-agency cooperation, and emotional wellbeing procedures.',
    status: 'Standard Nursery Policy'
  },
  {
    id: 'pol-2',
    title: 'Health, Safety & Emergency Procedures',
    category: 'Health & Safety',
    lastReviewed: 'Annual Review (Current)',
    description: 'Guidelines on hygiene, daily risk assessments, paediatric first-aid availability, fire drills, and secure building access.',
    status: 'Standard Nursery Policy'
  },
  {
    id: 'pol-3',
    title: 'Food Safety, Allergens & Nutrition Policy',
    category: 'Health & Nutrition',
    lastReviewed: 'Annual Review (Current)',
    description: 'Standards for fresh meal preparation, 14 major allergen management, safe weaning, hydration, and positive dining routines.',
    status: 'Standard Nursery Policy'
  },
  {
    id: 'pol-4',
    title: 'Special Educational Needs & Disabilities (SEND) / Inclusion',
    category: 'Inclusion & Equality',
    lastReviewed: 'Annual Review (Current)',
    description: 'Our inclusive Early Years framework ensuring tailored adaptations, SEND support, and targeted developmental intervention.',
    status: 'Standard Nursery Policy'
  },
  {
    id: 'pol-5',
    title: 'Admissions, Fees & Funding Terms',
    category: 'Admissions & Administration',
    lastReviewed: 'Annual Review (Current)',
    description: 'Clear information regarding booking fees, registration processes, notice periods, funded hours administration, and payments.',
    status: 'Standard Nursery Policy'
  },
  {
    id: 'pol-6',
    title: 'Data Protection, Privacy & GDPR Notice',
    category: 'Privacy & Governance',
    lastReviewed: 'Annual Review (Current)',
    description: 'How we securely collect, store, and protect family information in strict accordance with UK Data Protection and GDPR laws.',
    status: 'Standard Nursery Policy'
  }
];

export const newsData: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Spring Garden Discovery: Planting Our Sunflower & Herb Patch',
    date: 'April 2026',
    category: 'Learning & Outdoors',
    excerpt: 'Our toddler and pre-school rooms have been busy rolling up their sleeves in our nursery garden, learning about seeds, watering, and nature cycles.',
    readTime: '3 min read',
    tag: 'Outdoor Learning'
  },
  {
    id: 'news-2',
    title: 'Supporting Your Child’s Early Mark-Making & Pre-Writing Skills',
    date: 'March 2026',
    category: 'Parent Guidance',
    excerpt: 'Discover simple, joyful activities you can enjoy at home to develop fine-motor strength, hand-eye coordination, and a love for mark-making.',
    readTime: '4 min read',
    tag: 'EYFS Guide'
  },
  {
    id: 'news-3',
    title: 'Understanding UK Funded Childcare: A Helpful Parent Guide',
    date: 'February 2026',
    category: 'Nursery Updates',
    excerpt: 'An easy breakdown of the latest government funding options for working parents in London, including eligible 15 and 30 hour childcare codes.',
    readTime: '5 min read',
    tag: 'Fees & Funding'
  }
];

export const galleryItemsData: GalleryImageItem[] = [
  {
    id: 'gal-1',
    src: nurseryImages.hero,
    alt: 'Happy children engaged with wooden educational toys in a sunlit nursery',
    category: 'creative',
    caption: 'Hands-on discovery with natural wooden construction toys'
  },
  {
    id: 'gal-2',
    src: nurseryImages.babies,
    alt: 'Baby room sensory exploration and peaceful soft play area',
    category: 'spaces',
    caption: 'Gentle sensory play in our dedicated baby sanctuary'
  },
  {
    id: 'gal-3',
    src: nurseryImages.toddlers,
    alt: 'Toddler engaged in creative sensory play in a bright London room',
    category: 'learning',
    caption: 'Fostering confidence and fine-motor skills through play'
  },
  {
    id: 'gal-4',
    src: nurseryImages.preschool,
    alt: 'Pre-school children collaborating with books and art materials',
    category: 'learning',
    caption: 'Collaborative literacy and creative project discovery'
  },
  {
    id: 'gal-5',
    src: nurseryImages.outdoor,
    alt: 'Children safely exploring the outdoor garden and nature path',
    category: 'outdoors',
    caption: 'Active outdoor adventures and sensory garden exploration'
  },
  {
    id: 'gal-6',
    src: nurseryImages.meals,
    alt: 'Freshly prepared colourful and nutritious nursery lunch bowl',
    category: 'meals',
    caption: 'Freshly cooked balanced meals prepared daily by our chef'
  },
  {
    id: 'gal-7',
    src: nurseryImages.educator,
    alt: 'Warm educator supporting a young child with a wooden puzzle toy',
    category: 'creative',
    caption: 'Attentive, nurturing key-person guidance at every stage'
  }
];
