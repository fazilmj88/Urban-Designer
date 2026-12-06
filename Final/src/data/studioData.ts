export type RoutePath = '/' | '/work' | '/services' | '/studio' | '/contact';

export type ServiceCategory =
  | 'Web Development'
  | 'Mobile Apps'
  | 'UI/UX Design'
  | 'Interface Design';

export const BRAND = {
  name: 'URBAN DESIGNERS',
  shortMark: 'UD',
  tagline: 'Design. Define. Deliver.',
  location: 'Chennai, India',
  email: 'urbandesignersben@gmail.com',
  instagram: {
    url: 'https://www.instagram.com/urbandesigners07?avpt=ZDNlZDc0MzIxNw==',
    handle: '@urbandesigners07',
  },
  phones: [
    { display: '+91 63698 06223', raw: '6369806223', wa: '916369806223' },
    { display: '+91 93637 58673', raw: '9363758673', wa: '919363758673' },
  ],
  logos: {
    whiteBg: '/assets/aistudio/LOGO_d21b2286.png',
    yellowBg: '/assets/aistudio/656482065_17944283439149758_9141384246155460312_n_baaaa469.jpg',
    heroTransparent: '/assets/aistudio/ud-hero-logo.png',
  },
  heroImage: '/src/assets/images/hero_futuristic_studio_1795464256822.jpg',
};

export interface StudioMetric {
  value: string;
  label: string;
  context: string;
}

export const STUDIO_METRICS: StudioMetric[] = [
  {
    value: '4+',
    label: 'Projects Delivered',
    context: 'Business websites, mobile apps & custom tools',
  },
  {
    value: '3.4x',
    label: 'More Customer Inquiries',
    context: 'Average growth measured 90 days after launch',
  },
  {
    value: '< 0.8s',
    label: 'Page Load Speed',
    context: 'Fast opening times on phones and computers',
  },
  {
    value: '98%',
    label: 'Client Satisfaction',
    context: 'Long-term partnerships across 6 industries',
  },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: ServiceCategory;
  shortDesc: string;
  fullDesc: string;
  whatWeDo: string;
  howWeDoIt: string;
  uniqueness: string;
  outcomes: string[];
  deliverables: string[];
  timeline: string;
  stack: string[];
  accentVariant: 'cobalt' | 'yellow' | 'white';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    index: '01.',
    title: 'Web Development',
    shortDesc:
      'Enterprise-grade websites, customer portals, and full-stack web platforms built for speed and conversion.',
    fullDesc:
      'We engineer high-performance digital platforms designed to serve as the commercial backbone of your business—combining modern full-stack engineering with sub-second responsiveness.',
    whatWeDo:
      'We architect and build custom corporate websites, SaaS web applications, interactive brand flagships, and conversion-focused lead or commerce platforms tailored to your business model.',
    howWeDoIt:
      'Our engineering workflow pairs modular React, Next.js, and TypeScript front-ends with scalable APIs, edge caching, clean semantic markup, and rigorous Core Web Vitals tuning across every viewport.',
    uniqueness:
      'Zero bloated themes or generic templates. Every platform is custom-engineered from scratch to load under 0.8 seconds, command search-engine authority, and scale cleanly as your company grows.',
    outcomes: [
      'Sub-second page transitions and 98+ speed benchmarks',
      'Seamless responsiveness across desktop, tablet, and mobile',
      'Clean, maintainable codebase ready for rapid business expansion',
    ],
    deliverables: [
      'Custom React & Next.js Web Platforms',
      'Scalable Backend APIs & Content Systems',
      'Conversion-Tuned Lead & Checkout Flows',
      'Technical SEO & Performance Architecture',
    ],
    timeline: '4–8 Weeks',
    stack: ['React', 'TypeScript', 'Next.js', 'Node.js', 'Tailwind CSS'],
    accentVariant: 'cobalt',
  },
  {
    id: 'mobile-apps',
    index: '02.',
    title: 'Mobile Apps',
    shortDesc:
      'Flagship iOS and Android apps with refined front-end UI, tactile gestures, and fluid motion.',
    fullDesc:
      'We design and engineer mobile applications that pair refined front-end UI craft with responsive native-feel interactions—turning everyday mobile sessions into memorable brand experiences.',
    whatWeDo:
      'We create complete iOS and Android mobile experiences—from front-end UI architecture, interactive screens, and custom animations to production cross-platform builds synced with live cloud backends.',
    howWeDoIt:
      'We design thumb-ergonomic mobile screens first, craft fluid 60fps micro-interactions and gesture transitions, and build resilient React Native interfaces backed by offline caching and clean APIs.',
    uniqueness:
      'Most apps sacrifice visual polish for basic functionality. We unite luxury-grade front-end UI design, responsive gesture choreography, and real-device speed so users trust and enjoy every tap.',
    outcomes: [
      '4.8★+ App Store & Play Store user experience standard',
      'Ergonomic one-handed navigation and zero-clutter screens',
      'Fluid 60fps screen transitions and instant tap feedback',
    ],
    deliverables: [
      'Native-Feel Front-End UI & Screen Flows',
      'iOS & Android Cross-Platform Engineering',
      'Custom Gesture & Motion Choreography',
      'App Store & Google Play Launch Readiness',
    ],
    timeline: '6–10 Weeks',
    stack: ['React Native', 'iOS & Android UI', 'Motion Choreography', 'Cloud APIs'],
    accentVariant: 'yellow',
  },
  {
    id: 'ui-ux-design',
    index: '03.',
    title: 'UI/UX Design',
    shortDesc:
      'Research-driven user experience architecture, wireframes, and interactive design prototypes.',
    fullDesc:
      'Pure design strategy grounded in user psychology. Before a single line of code is written, we structure clear digital journeys that remove customer friction and elevate brand perception.',
    whatWeDo:
      'We conduct end-to-end UX discovery, map customer decision flows, restructure complex navigation, and design high-fidelity interactive screens across desktop, tablet, and mobile.',
    howWeDoIt:
      'Through stakeholder discovery sessions, heuristic UX audits, structured wireframing, and clickable Figma prototypes validated with real user journeys to refine every screen state before build.',
    uniqueness:
      'We approach UI/UX as commercial problem-solving rather than surface decoration—simplifying multi-step workflows so first-time visitors convert effortlessly and enterprise teams work faster.',
    outcomes: [
      '+140% higher task completion across core user journeys',
      'Interactive Figma prototypes tested prior to engineering',
      'WCAG AA accessible typography, spacing, and visual hierarchy',
    ],
    deliverables: [
      'UX Research & Customer Journey Mapping',
      'Information Architecture & Wireframing',
      'High-Fidelity Interactive UI Prototypes',
      'Usability Validation & Flow Refinement',
    ],
    timeline: '3–5 Weeks',
    stack: ['Figma', 'User Journey Flows', 'Interactive Prototyping', 'Usability Audits'],
    accentVariant: 'white',
  },
  {
    id: 'interface-design',
    index: '04.',
    title: 'Interface Design',
    shortDesc:
      'Enterprise brand interfaces, multi-surface design systems, and flagship product UI governance.',
    fullDesc:
      'Built for organizations operating at scale. We unify your brand identity across websites, executive dashboards, and customer applications into one authoritative, unmistakable visual language.',
    whatWeDo:
      'We craft complete digital brand interfaces—establishing layout architecture, enterprise dashboard structures, editorial typography systems, and unified product UI across every customer touchpoint.',
    howWeDoIt:
      'We audit all existing customer-facing surfaces across your organization, define strict multi-screen visual standards, and build scalable Figma & code-ready interface libraries for your product squads.',
    uniqueness:
      'Designed like a flagship global brand—eliminating inconsistent screens across departments so every web portal, analytics dashboard, and mobile view feels cohesive, authoritative, and unmistakable.',
    outcomes: [
      '3x faster rollout of new product pages and brand campaigns',
      '100% visual consistency across web portals, apps, and dashboards',
      'Enterprise-ready interface governance for multi-team scale',
    ],
    deliverables: [
      'Enterprise Brand Interface Language',
      'Multi-Platform UI Architecture & Layouts',
      'Executive Dashboard & Data UI Design',
      'Cross-Team Design System Documentation',
    ],
    timeline: '3–6 Weeks',
    stack: ['Enterprise UI Architecture', 'Figma Libraries', 'Layout Systems', 'Design Governance'],
    accentVariant: 'white',
  },
];

export interface CaseStudy {
  id: string;
  title: string;
  shortName: string;
  domain: string;
  tagLabel: string;
  client: string;
  category: ServiceCategory;
  disciplines: ServiceCategory[];
  year: string;
  metric: string;
  metricLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  results: { label: string; value: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'monolith-architecture',
    title: 'Arc Studio Portfolio Website',
    shortName: 'Arc Studio',
    domain: 'arcstudio.in',
    tagLabel: 'WEBSITE · ARCHITECTURE',
    client: 'Arc Architectural Practice',
    category: 'Web Development',
    disciplines: ['Web Development', 'Interface Design'],
    year: '2026',
    metric: '0.6s',
    metricLabel: 'Load Speed & 3x More Client Inquiries',
    summary:
      'A clean, fast-loading portfolio website built to showcase building projects clearly and turn visitors into new inquiries.',
    image: '/src/assets/images/work_architectural_web_1795418346219.jpg',
    imageAlt: 'Arc Studio architectural portfolio website displayed on a frameless minimalist desktop monitor',
    challenge:
      'Arc Studio’s old website took over 5 seconds to load large project photos, causing potential clients to leave before contacting them.',
    solution:
      'We rebuilt the site with fast photo loading, an easy-to-browse project gallery, and a simple contact form that works smoothly on phones and desktops.',
    deliverables: [
      'Custom Website Development',
      'Clean Gallery Layout',
      'Fast Image Compression',
      'Google Search Optimization',
    ],
    results: [
      { label: 'Page Load Speed', value: '0.6s' },
      { label: 'New Client Inquiries', value: '+210%' },
      { label: 'Google Speed Score', value: '99 / 100' },
    ],
  },
  {
    id: 'urban-flow-mobility',
    title: 'Urban Flow Transit App',
    shortName: 'Urban Flow',
    domain: 'urbanflow.app',
    tagLabel: 'MOBILE APP · UI/UX',
    client: 'VeloGrid Mobility',
    category: 'Mobile Apps',
    disciplines: ['Mobile Apps', 'UI/UX Design'],
    year: '2025',
    metric: '4.9 ★',
    metricLabel: 'User Rating Across 85K Commuters',
    summary:
      'An everyday city travel app with bright, clear maps and simple one-hand controls for metro, bike, and walking routes.',
    image: '/src/assets/images/work_mobility_app_1795418346494.jpg',
    imageAlt: 'Urban Flow mobile navigation app interface on smartphone resting on limestone',
    challenge:
      'Daily commuters needed to switch between train, bike, and walking directions outdoors in bright sunlight without squinting at cluttered maps.',
    solution:
      'We created a clean mobile interface with bold route lines, high-contrast station markers, and simple swipe-up panels for live arrival times.',
    deliverables: [
      'iPhone & Android App Design',
      'Clear Street & Route Maps',
      'Smooth Swipe Controls',
      'Saved Offline Routes',
    ],
    results: [
      { label: 'Time to Start a Trip', value: '4.2 sec' },
      { label: 'Weekly Repeat Riders', value: '84%' },
      { label: 'App Store Rating', value: '4.9 / 5.0' },
    ],
  },
  {
    id: 'finalytics-wealth',
    title: 'Finalytics Client Dashboard',
    shortName: 'Finalytics',
    domain: 'finalytics.co',
    tagLabel: 'UI/UX · FINTECH PLATFORM',
    client: 'Finalytics Capital',
    category: 'UI/UX Design',
    disciplines: ['UI/UX Design', 'Interface Design'],
    year: '2026',
    metric: '+142%',
    metricLabel: 'More Daily Active Users in 90 Days',
    summary:
      'An easy-to-read finance dashboard bringing tablet and phone portfolio tracking together in one calm workspace.',
    image: '/src/assets/images/work_fintech_ux_1795418345797.jpg',
    imageAlt: 'Finalytics financial analytics interface displayed on tablet and smartphone on travertine stone',
    challenge:
      'Advisors were slowed down by outdated software that hid important account numbers inside cramped tables and confusing menus.',
    solution:
      'We reorganized every screen so key numbers and clear performance charts stand out immediately on both tablets and smartphones.',
    deliverables: [
      'Customer Workflow Research',
      'Tablet & Mobile Dashboard Design',
      'Easy-to-Read Charts & Tables',
      'Clickable Design Previews',
    ],
    results: [
      { label: 'Task Completion Speed', value: '2.6x Faster' },
      { label: 'Daily Active Advisors', value: '+142%' },
      { label: 'Screen Response Time', value: '340ms' },
    ],
  },
  {
    id: 'kinetix-design-system',
    title: 'Kinetix Unified UI Kit',
    shortName: 'Kinetix',
    domain: 'kinetixui.dev',
    tagLabel: 'INTERFACE SYSTEM · WEB',
    client: 'Kinetix Cloud Systems',
    category: 'Interface Design',
    disciplines: ['Interface Design', 'Web Development'],
    year: '2025',
    metric: '3.2x',
    metricLabel: 'Faster Feature Launches',
    summary:
      'A shared library of 120+ matching buttons, forms, and layouts keeping web dashboards and mobile apps consistent.',
    image: '/src/assets/images/work_interface_system_1795464257734.jpg',
    imageAlt: 'Kinetix multi-device interface design system showcase',
    challenge:
      'Different teams were building mismatched buttons, forms, and layouts across products, causing confusion for users and slowing down releases.',
    solution:
      'We reviewed every product screen and built one unified design kit with ready-to-use components so teams can launch new features quickly.',
    deliverables: [
      'Shared Color & Type Rules',
      '120+ Ready UI Components',
      'Matching Figma & Code Library',
      'Team Usage Guide',
    ],
    results: [
      { label: 'Design & Layout Bugs', value: '-76%' },
      { label: 'Team Launch Speed', value: '3.2x' },
      { label: 'Accessibility Score', value: '100%' },
    ],
  },
];

export interface ClientStory {
  id: string;
  company: string;
  domain: string;
  tagLabel: string;
  client: string;
  summary: string;
  image: string;
  platform: string[];
}

export const CLIENT_STORIES: ClientStory[] = [
  {
    id: 'one-by-two-studio',
    company: '1 by 2 Studio',
    domain: '1by2studio.in',
    tagLabel: 'CLIENT PLATFORM · CHENNAI',
    client: 'Abdul',
    summary: 'A photography studio and event management company based in Chennai.',
    image: '/src/assets/images/work_brand_identity_1795418345706.jpg',
    platform: [
      'Photography and event booking management in one platform',
      'Booking details organized for the studio team',
      'Clear oversight of upcoming events and client requests',
    ],
  },
  {
    id: 'tn29-exports',
    company: 'TN 29 Exports & Imports',
    domain: 'tn29exports.com',
    tagLabel: 'OPERATIONS PORTAL · HR',
    client: 'Benjamin Nithin prakashu',
    summary: 'A manpower supply and HR export business coordinating teams and daily operations.',
    image: '/src/assets/images/hero_futuristic_studio_1795464256822.jpg',
    platform: [
      'Employee attendance tracking',
      'Working hours management',
      'Daily task assignment and progress management',
    ],
  },
];

export interface ProcessStage {
  index: string;
  word: string;
  title: string;
  description: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    index: '01.',
    word: 'Design',
    title: 'Understand your customers & plan the layout',
    description:
      'We remove unnecessary clutter, study how your customers browse and buy, and sketch clear page flows anyone can follow.',
  },
  {
    index: '02.',
    word: 'Define',
    title: 'Shape your brand look & screen standards',
    description:
      'We set your colors, readable fonts, buttons, and layout rules so every page on desktop and mobile feels polished and trustworthy.',
  },
  {
    index: '03.',
    word: 'Deliver',
    title: 'Build fast & launch with confidence',
    description:
      'We turn the approved designs into fast, reliable websites and apps—tested thoroughly for speed, mobile comfort, and real client inquiries.',
  },
];

export interface PackageTier {
  tierLabel: string;
  name: string;
  timeline: string;
  description: string;
  recommended?: boolean;
  bestFor: string[];
  features: string[];
  serviceCategory: ServiceCategory;
}

export const STUDIO_PACKAGES: PackageTier[] = [
  {
    tierLabel: 'TIER 01 · 3–5 WEEKS',
    name: 'Sprint',
    timeline: 'Starting ₹35,000',
    description:
      'A focused website & UI/UX sprint built to elevate brand trust, speed up loading under 0.8s, and turn visits into leads.',
    bestFor: ['Startups', 'Local brands', 'Portfolio sites'],
    features: [
      'Custom responsive website design',
      'Sub-0.8s performance optimization',
      'WhatsApp & direct inquiry wiring',
      'Technical SEO & search setup',
      'Full source code & design ownership',
    ],
    serviceCategory: 'Web Development',
  },
  {
    tierLabel: 'TIER 02 · 6–12 WEEKS',
    name: 'Business',
    timeline: 'Most Popular',
    recommended: true,
    description:
      'A complete website or mobile app build—from UX wireframes and interactive Figma previews to a production-hardened launch.',
    bestFor: ['Growing businesses', 'Service platforms', 'Mobile apps'],
    features: [
      'End-to-end UX discovery & Figma UI',
      'Custom React / Next.js or Mobile App',
      'Client portals & booking workflows',
      'Weekly live preview milestones',
      'Conversion tracking & analytics',
    ],
    serviceCategory: 'Mobile Apps',
  },
  {
    tierLabel: 'TIER 03 · 3–6 WEEKS',
    name: 'Interface',
    timeline: 'Enterprise UI',
    description:
      'Unified product UI & enterprise design governance uniting corporate web portals, dashboards, and mobile apps.',
    bestFor: ['Product teams', 'SaaS dashboards', 'Multi-surface brands'],
    features: [
      'Cross-product UI audit & standards',
      '120+ reusable Figma & code components',
      'Executive dashboard & data layouts',
      'WCAG AA typography & spacing system',
      'Design-to-dev handoff documentation',
    ],
    serviceCategory: 'Interface Design',
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Before working with Urban Designers, our website felt outdated and prospects dropped off early. Their clean redesign and fast new build more than doubled our demo bookings in two months.',
    author: 'Raghavendra Nair',
    role: 'Head of Product',
    company: 'Finalytics Capital',
    outcome: '+142% Daily Active Users',
  },
  {
    quote:
      'They make complex ideas simple for real customers. From our new design style to the fast website and mobile screens, everything looks sharp, loads quickly, and brings in better leads.',
    author: 'Meera Sundaram',
    role: 'Managing Partner',
    company: 'Arc Architectural Practice',
    outcome: '+210% New Client Leads',
  },
];

export interface StudioFaq {
  question: string;
  answer: string;
}

export const STUDIO_FAQS: StudioFaq[] = [
  {
    question: 'What makes URBAN DESIGNERS different from typical agencies?',
    answer:
      'We bring senior UI/UX design and custom engineering together under one roof. Instead of slow, generic templates, we follow our Design. Define. Deliver. workflow to ship bespoke websites and mobile apps that open under 0.8 seconds and convert visitors reliably.',
  },
  {
    question: 'What types of businesses does your company work with?',
    answer:
      'We partner with ambitious startups, local and regional businesses, and established product teams across finance, mobility, architecture, retail, events, and software—tailoring each build to the exact customers you serve.',
  },
  {
    question: 'Do we own 100% of our designs, code, and brand assets?',
    answer:
      'Yes. Once launched, your business receives complete ownership of all source code, Figma design files, brand layouts, and deployment setup—with zero vendor lock-in or hidden platform fees.',
  },
  {
    question: 'How do pricing, timelines, and post-launch support work?',
    answer:
      'Projects start at ₹35,000 for focused websites and design sprints (typically 3–5 weeks), while complete web platforms or mobile apps take 6–12 weeks. You receive weekly progress previews, full launch testing, and optional monthly support whenever you want to expand.',
  },
];

export const MARQUEE_ITEMS = [
  'Arc Studio',
  'Urban Flow',
  'Finalytics',
  'Kinetix',
  '1 by 2 Studio',
  'TN 29 Exports',
  'Web Development',
  'Mobile Apps',
  'UI/UX Design',
];

export const BENTO_SEARCH_QUERIES = [
  'web design studio chennai',
  'fast mobile app ui/ux',
  'custom business website',
  'urban designers portfolio',
];
