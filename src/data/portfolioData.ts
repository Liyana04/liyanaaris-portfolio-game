import type {
  AchievementDef,
  ExperienceItem,
  ExternalLinkItem,
  FaqItem,
  OrbDef,
  PlatformDef,
  ProjectItem,
  Season,
  ShopDef,
} from '../types/game';

/** Virtual world dimensions (pixels) for consistent physics & scaling */
export const WORLD_WIDTH = 1800;
export const WORLD_HEIGHT = 1040;
export const GROUND_Y = 936;

export const PROFILE = {
  name: 'Nur Liyana Aris',
  shortName: 'Nur Liyana',
  title: 'UI/UX Designer & Aspiring Software Tester / UAT',
  location: 'Johor, Malaysia',
  availability: 'Open to UI/UX Design, UAT, and Manual or Automation Testing roles',
  bio: 'Creative problem-solver bridging the gap between user-centered UI/UX design and rigorous software testing. I enjoy turning real-world problems into clear, expressive interfaces — then testing every flow to make sure it works the way people expect.',
  services: [
    {
      title: 'UI/UX Design & Illustration',
      detail:
        'User flows, wireframes, high-fidelity Figma prototypes, and expressive digital illustrations that communicate ideas clearly.',
    },
    {
      title: 'Video Editing & Graphic Design',
      detail:
        'Platform-ready short-form video edits, music lyric videos, closed captions, social carousels, and print-ready brand graphics.',
    },
    {
      title: 'Front-End Development',
      detail:
        'Responsive interfaces built with HTML5, Tailwind CSS, JavaScript, Framer, and Wix, deployed on GitHub Pages and Netlify.',
    },
    {
      title: 'Data Visualization & Python',
      detail:
        'Foundational Python scripting, data handling, and automation built through the 3-month Excelerate Program by Yayasan Teraju.',
    },
  ],
  skills: {
    design: ['Figma', 'Framer', 'Wix', 'Procreate', 'Canva', 'Adobe InDesign'],
    testing: ['User Acceptance Testing (UAT)', 'Manual Testing', 'Edge-Case Review', 'Usability Checks'],
    dev: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Laravel / PHP', 'phpMyAdmin', 'Python', 'GitHub Pages', 'Netlify'],
  },
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nur-liyana-aris/' },
    { label: 'GitHub', url: 'https://github.com/Liyana04' },
    { label: 'Behance', url: 'https://www.behance.net/liyana04' },
    { label: 'Dribbble', url: 'https://dribbble.com/liyana04' },
    { label: 'Illustration Portfolio', url: 'https://nurliyanas.wixsite.com/yanaillustrations' },
    { label: 'Original Framer Site', url: 'https://nurliyana-portfolio.framer.website/' },
  ] as ExternalLinkItem[],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'flipbizz',
    role: 'UI/UX Designer',
    organization: 'FlipBizz',
    category: 'Work',
    timeframe: 'Ongoing / NDA',
    summary:
      'Redesigned the FlipBizz business community management experience to simplify networking and organization tools. Also designed the original multi-page FlipBizz website with SEO in Framer prior to their newer site.',
    deliverables: [
      'User feedback synthesis & site mapping',
      'Product flows for auth, org profiles & AI features',
      'Developer alignment & SendGrid email campaigns',
    ],
  },
  {
    id: 'b2b-cyber',
    role: 'UX/UI Designer & Researcher',
    organization: 'B2B Cybersecurity Training Portal',
    category: 'Work',
    timeframe: 'Corporate Case Study',
    summary:
      'Designed a corporate B2B portal that helps employers train staff on phishing, spam emails, and cybersecurity awareness without overwhelming admins.',
    deliverables: [
      'User interviews & B2B personas',
      'Information architecture for quizzes & results',
      'Staff progress dashboards',
    ],
  },
  {
    id: 'b2b-ebizcard',
    role: 'UI/UX Designer',
    organization: 'B2B eBizCard Portal',
    category: 'Work',
    timeframe: 'In Development / NDA',
    summary:
      'Crafted the employer-facing portal for digital business card issuance and event recruitment workflows. Full screens available during interviews due to NDA.',
    deliverables: [
      'Discovery interviews & personas',
      'Sitemap & digital card-issuance flows',
      'Recruiter contact-exchange journey',
    ],
  },
  {
    id: 'preschooler-sg',
    role: 'Illustrator & Content Designer',
    organization: 'preschooler.sg',
    category: 'Client',
    timeframe: 'Singapore Early Childhood',
    summary:
      'Produced original educational illustrations and structured Instagram carousels tailored to parents, educators, and early childhood stakeholders in Singapore.',
    deliverables: [
      'Custom hand-drawn illustrations in Procreate',
      'Rapid carousel design system in Canva',
      'Visual hierarchy grounded in UI/UX clarity',
    ],
  },
  {
    id: 'kyouth',
    role: 'UI/UX Designer (Trainee)',
    organization: 'K-Youth Bootcamp',
    category: 'Training',
    timeframe: 'Bootcamp Project',
    summary:
      'Applied end-to-end UX principles in a real-world fashion mobile app challenge focused on inclusive plus-size outfit discovery.',
    deliverables: [
      'User research & problem definition',
      'Conversion funnel & size-selection flowcharts',
      'Wireframes & mobile UI screens',
    ],
  },
  {
    id: 'excelerate',
    role: 'Python Learner & Presenter',
    organization: 'Excelerate Program — Yayasan Teraju',
    category: 'Training',
    timeframe: '3-Month Certification',
    summary:
      'Completed foundational to intermediate Python training covering programming fundamentals, problem-solving, data handling, automation, and a final capstone presentation.',
    deliverables: [
      'Project-based Python assignments',
      'Final capstone project presentation',
      'Recognized completion certificate',
    ],
  },
  {
    id: 'tms-academic',
    role: 'Front-End Developer',
    organization: 'Tailor Management System (Laravel)',
    category: 'Academic',
    timeframe: 'University Project',
    summary:
      'Built a web-based management system helping independent Malaysian tailors move customer orders and measurements off paper notebooks while allowing customers to rate tailors.',
    deliverables: [
      'Responsive web front-end with Laravel & PHP',
      'phpMyAdmin database integration',
      'Short research paper & GitHub codebase',
    ],
  },
];

export const UIUX_PROJECTS: ProjectItem[] = [
  {
    id: 'flipbizz-ui',
    title: 'FlipBizz Community Management',
    role: 'UI/UX Designer',
    category: 'UI/UX',
    summary:
      'A full redesign aimed at simplifying business community management, networking, authentication, and organization profiles — alongside the original multi-page Framer site with SEO.',
    highlights: [
      'Gathered user feedback and mapped out a streamlined sitemap',
      'Aligned product flows closely with the engineering team',
      'Designed SendGrid email campaigns and organization dashboards',
    ],
    tools: ['Figma', 'Framer', 'SendGrid', 'SEO'],
    note: 'Active product under NDA — high-level overview shown publicly.',
    links: [
      { label: 'Case Study', url: 'https://nurliyana-portfolio.framer.website/flipbizz' },
      { label: 'FlipBizz Live', url: 'https://www.flipbizz.com/' },
    ],
  },
  {
    id: 'training-portal',
    title: 'B2B Cybersecurity Training Portal',
    role: 'UX/UI Designer & Researcher',
    category: 'UI/UX',
    summary:
      'A corporate training portal helping employers assess staff awareness of phishing, spam calls, and security risks while keeping dense quiz and progress data calm and readable.',
    highlights: [
      'Structured dashboards separating subjects, quizzes, and staff scores',
      'Turned technical security topics into approachable learning modules',
      'Backed by user interviews, personas, and information architecture',
    ],
    tools: ['Figma', 'User Interviews', 'Personas', 'IA'],
    links: [
      { label: 'Case Study', url: 'https://nurliyana-portfolio.framer.website/online-training-portal' },
    ],
  },
  {
    id: 'ebizcard',
    title: 'B2B eBizCard Portal',
    role: 'UI/UX Designer',
    category: 'UI/UX',
    summary:
      'Employer-side portal for issuing digital business cards to staff and simplifying event-based recruiting by replacing physical paper cards.',
    highlights: [
      'Mapped end-to-end card issuance flows for HR & employers',
      'Explored recruiter exchange journeys for faster candidate capture',
      'Validated workflows with discovery interviews and personas',
    ],
    tools: ['Figma', 'User Discovery', 'Sitemaps'],
    note: 'Under NDA — walkthrough available upon interview request.',
    links: [
      { label: 'Case Study', url: 'https://nurliyana-portfolio.framer.website/e-biz-card' },
    ],
  },
  {
    id: 'job-portal',
    title: 'Job Portal UI/UX',
    role: 'UI/UX Designer',
    category: 'UI/UX',
    summary:
      'Tackles "application fatigue" by giving candidates clear resume-match insights and transparent status tracking across saved, applied, and employer-viewed applications.',
    highlights: [
      'Split-view Activity dashboard toggling Applied vs. Saved jobs',
      'Resume matching percentage indicators (e.g. 90% match)',
      'Clear employer-viewed states so candidates are never left guessing',
    ],
    tools: ['Figma', 'UX Research', 'Prototyping'],
    links: [
      { label: 'Case Study', url: 'https://nurliyana-portfolio.framer.website/job-portal-uiux' },
    ],
  },
  {
    id: 'school-social',
    title: 'School Social Media UI/UX',
    role: 'Lead Product Designer',
    category: 'UI/UX',
    summary:
      'A distraction-free social hub designed for the Malaysian school ecosystem (SMK Taman Mutiara Rini), connecting admins, teachers, students, and parents.',
    highlights: [
      'Three-tier discovery feed preventing official notices from getting buried',
      'Dedicated cohort spaces for study notes (e.g. Add Math Linear Law)',
      'Custom Procreate illustrations giving the platform a friendly voice',
    ],
    tools: ['Figma', 'Procreate', 'Canva'],
    links: [
      { label: 'Case Study', url: 'https://nurliyana-portfolio.framer.website/school-social-media-uiux' },
    ],
  },
  {
    id: 'sewa-app',
    title: 'Sewa Mobile App',
    role: 'UI/UX Designer',
    category: 'Mobile',
    summary:
      'Personal mobile app concept in Bahasa Melayu built to protect both landlords and tenants in Malaysia by preventing rental scams and tracking home condition.',
    highlights: [
      'Addresses real community complaints around rental trust',
      'Protects both tenant deposits and landlord property upkeep',
      'Structured rental management workflow (English walkthrough available on request)',
    ],
    tools: ['Figma', 'Mobile UX', 'Prototyping'],
    links: [
      { label: 'Case Study', url: 'https://nurliyana-portfolio.framer.website/sewa' },
    ],
  },
  {
    id: 'fashion-app',
    title: 'Fashion Mobile App (Plus-Size)',
    role: 'UI/UX Designer',
    category: 'Mobile',
    summary:
      'Built during the K-Youth Bootcamp to help plus-size shoppers discover trendy, flattering outfits with confident size selection.',
    highlights: [
      'Inclusive discovery experience beyond standard sizing catalogs',
      'Conversion funnel flowchart from search to size decision gate',
      'Wireframed checkout journey ensuring confidence before payment',
    ],
    tools: ['Figma', 'User Journey', 'Wireframing'],
    links: [
      { label: 'Case Study', url: 'https://nurliyana-portfolio.framer.website/fashion-app' },
    ],
  },
];

export const BUILD_PROJECTS: ProjectItem[] = [
  {
    id: 'tms-laravel',
    title: 'Tailor Management System',
    role: 'Front-End Developer',
    category: 'Web Dev',
    summary:
      'A web-based system replacing handwritten measurement books for independent Malaysian tailors, complete with customer lookup and a tailor rating system.',
    highlights: [
      'Replaces manual paper tracking with organized customer records',
      'Customers can review and rate tailors after completed orders',
      'Published source repository and companion short academic paper',
    ],
    tools: ['Laravel', 'PHP', 'phpMyAdmin', 'HTML / CSS'],
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/Liyana04/tmsapp' },
      {
        label: 'Short Paper',
        url: 'https://drive.google.com/file/d/1MnXshUZXb5JdtaGMZDaJSPAHAKlrImYg/view?usp=drive_link',
      },
      { label: 'Case Study', url: 'https://nurliyana-portfolio.framer.website/tms-laravel-project' },
    ],
  },
  {
    id: 'web-showcase',
    title: 'Responsive Websites Showcase',
    role: 'Front-End Developer',
    category: 'Web Dev',
    summary:
      'Collection of live websites coded from scratch using HTML5, Tailwind CSS, and JavaScript — plus Wix landing pages including Jimatla and GetTakaful Education Module.',
    highlights: [
      'Coded Plant, Pisang, and Biskut Yaya responsive websites with Tailwind CSS',
      'Deployed across GitHub Pages and Netlify for real public access',
      'Built landing pages with Wix for real campaign workflows',
    ],
    tools: ['HTML5', 'Tailwind CSS', 'JavaScript', 'Wix', 'Netlify'],
    links: [
      { label: 'Work Collection', url: 'https://nurliyana-portfolio.framer.website/existing-website' },
      { label: 'GitHub Profile', url: 'https://github.com/Liyana04' },
    ],
  },
  {
    id: 'python-excelerate',
    title: 'Python Capstone (Excelerate)',
    role: 'Python Developer',
    category: 'Python',
    summary:
      '3-month certified Python programming program organized by Yayasan Teraju, spanning core syntax, data handling, automation exercises, and a final capstone presentation.',
    highlights: [
      'Applied Python to practical problem-solving and automation tasks',
      'Presented final team capstone project and passed all assessments',
      'Awarded completion certificate from Yayasan Teraju',
    ],
    tools: ['Python', 'Data Handling', 'Automation'],
    links: [
      { label: 'Project Details', url: 'https://nurliyana-portfolio.framer.website/python-project' },
    ],
  },
];

export const CREATIVE_PROJECTS: ProjectItem[] = [
  {
    id: 'ig-design',
    title: 'Content Instagram Design — preschooler.sg',
    role: 'Illustrator & Content Designer',
    category: 'Illustration',
    summary:
      'Educational Instagram visual strategy combining friendly Procreate illustrations with structured Canva carousels for parents and educators in Singapore.',
    highlights: [
      'Original custom digital character art drawn in Procreate',
      'Hybrid Procreate + Canva workflow for rapid, consistent posting',
      'UI/UX visual hierarchy making educational tips effortless to swipe',
    ],
    tools: ['Procreate', 'Canva', 'Visual Strategy'],
    links: [
      { label: 'Project Details', url: 'https://nurliyana-portfolio.framer.website/ig-design' },
      { label: 'Illustration Site', url: 'https://nurliyanas.wixsite.com/yanaillustrations' },
    ],
  },
  {
    id: 'packaging-design',
    title: 'Collectible Cereal Box Packaging',
    role: 'Packaging Designer',
    category: 'Print',
    summary:
      'Custom fan-made "athlete cereal" box (25cm × 35cm × 6cm) created for Jackson Wong as a surprise gift for Chuang Mini Tour at Pavilion Damansara Heights (7 Dec 2025).',
    highlights: [
      'Inspired by giant Mister Potato boxes reimagined as collectible art',
      'Accurate dieline, nutrition label layout, and print production specs',
      'Concept-to-physical production showcased in full detail',
    ],
    tools: ['Print Layout', 'Packaging Dieline', 'Illustration'],
    links: [
      { label: 'Project Details', url: 'https://nurliyana-portfolio.framer.website/packaging-design' },
    ],
  },
  {
    id: 'product-print',
    title: 'Product Design & Print Suite',
    role: 'Graphic & Product Designer',
    category: 'Print',
    summary:
      'Broad suite of physical and digital collateral for educational and recognition products — from data-merged QR student ID cards to award plaques and booths.',
    highlights: [
      'Data merging custom student ID cards with photos and QR codes in InDesign',
      'Designed award plaques, booths, brochures, posters, and packaging',
      'Delivered iPad covers, caps, stickers, thumbnails, and marketing letters',
    ],
    tools: ['Adobe InDesign', 'Canva', 'Data Merge', 'Print Production'],
    links: [
      { label: 'Project Details', url: 'https://nurliyana-portfolio.framer.website/product-design' },
    ],
  },
  {
    id: 'video-editing',
    title: 'Video Editing Projects',
    role: 'Video Editor',
    category: 'Video',
    summary:
      'Platform-ready edits across TikTok, Instagram Reels, and YouTube — including educational explainers, beat-synced music lyric videos, and accessible closed captions.',
    highlights: [
      'Clean, accurate closed captions boosting accessibility and retention',
      'Beat-synchronized music lyric videos and attention-grabbing thumbnails',
      'Tailored pacing for vertical Reels/TikTok and widescreen YouTube',
    ],
    tools: ['Video Editing', 'Closed Captions', 'Thumbnails'],
    links: [
      { label: 'Project Details', url: 'https://nurliyana-portfolio.framer.website/video-editing' },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What software do you use?',
    answer: 'Primarily Figma, Framer, and Wix — plus Procreate, Canva, and Adobe InDesign for illustration and print.',
  },
  {
    question: 'Are you open to full-time roles?',
    answer:
      'Yes! I am actively open to full-time opportunities in UI/UX Design, UAT, and Manual or Automation Testing — especially roles with work-from-home flexibility.',
  },
  {
    question: 'How long does a UI/UX or website project take?',
    answer:
      'Depending on complexity, a focused UI/UX or website design typically takes a few weeks, while a full end-to-end system can take a couple of months.',
  },
  {
    question: 'What are your rates?',
    answer:
      'Every project has a different scope, so I offer fair custom quotes tailored to your needs and budget.',
  },
];

export const SHOPS: ShopDef[] = [
  {
    id: 'uiux',
    code: '01',
    name: 'UI/UX Arcade',
    shortLabel: 'UI/UX',
    subtitle: '7 product & mobile case studies',
    promptQuestion: 'Open UI/UX Arcade?',
    level: 'street',
    x: 304,
    y: 708,
    width: 224,
    height: 228,
    accentHex: '#eab308',
    glowClass: 'shadow-yellow-400/40',
    xpReward: 50,
  },
  {
    id: 'about',
    code: '02',
    name: 'About Mart',
    shortLabel: 'About',
    subtitle: 'Personal profile, skills & FAQ',
    promptQuestion: 'Open About Mart to meet Nur Liyana?',
    level: 'street',
    x: 784,
    y: 676,
    width: 256,
    height: 260,
    accentHex: '#22c55e',
    glowClass: 'shadow-emerald-400/40',
    xpReward: 40,
  },
  {
    id: 'experience',
    code: '03',
    name: 'Experience Hub',
    shortLabel: 'Experience',
    subtitle: 'Work history, clients & bootcamps',
    promptQuestion: 'Open Experience Hub?',
    level: 'street',
    x: 1044,
    y: 676,
    width: 264,
    height: 260,
    accentHex: '#f97316',
    glowClass: 'shadow-orange-400/40',
    xpReward: 45,
  },
  {
    id: 'build',
    code: '04',
    name: 'Build Lab',
    shortLabel: 'Build Lab',
    subtitle: 'Laravel, Tailwind & Python code',
    promptQuestion: 'Open Build Lab?',
    level: 'street',
    x: 1492,
    y: 708,
    width: 240,
    height: 228,
    accentHex: '#38bdf8',
    glowClass: 'shadow-sky-400/40',
    xpReward: 50,
  },
  {
    id: 'creative',
    code: '05',
    name: 'Sky Art Studio',
    shortLabel: 'Creative',
    subtitle: 'Illustration, print & video edits',
    promptQuestion: 'Enter Sky Art Studio?',
    level: 'sky',
    x: 552,
    y: 284,
    width: 192,
    height: 148,
    accentHex: '#a78bfa',
    glowClass: 'shadow-violet-400/45',
    xpReward: 65,
  },
  {
    id: 'contact',
    code: '06',
    name: 'Hello Shrine',
    shortLabel: 'Contact',
    subtitle: 'Connect or send a message',
    promptQuestion: 'Visit Hello Shrine?',
    level: 'sky',
    x: 1268,
    y: 280,
    width: 176,
    height: 144,
    accentHex: '#fb7185',
    glowClass: 'shadow-rose-400/45',
    xpReward: 65,
  },
];

/**
 * Playable platforms:
 * - Main street floor (solid walkable sidewalk in front of all 4 street shops)
 * - Unmistakable bolted steel jump decks stepping smoothly upward
 * - Wide walkable terrace decks right in front of BOTH upper sky shops!
 */
export const PLATFORMS: PlatformDef[] = [
  { id: 'street', x: 0, y: GROUND_Y, width: WORLD_WIDTH, oneWay: false, kind: 'street' },
  // Tier 1: Lower stepping girders (Δ 120px from street — easy single jump!)
  { id: 'rail-left', x: 96, y: 816, width: 152, oneWay: true, kind: 'steel', label: 'Step up' },
  { id: 'rail-mid', x: 820, y: 816, width: 164, oneWay: true, kind: 'steel' },
  { id: 'rail-right', x: 1548, y: 816, width: 152, oneWay: true, kind: 'steel', label: 'Step up' },
  // Tier 2: Mid awning catwalks (Δ 120px above Tier 1)
  { id: 'catwalk-left', x: 224, y: 696, width: 176, oneWay: true, kind: 'steel' },
  { id: 'catwalk-mid-l', x: 540, y: 696, width: 156, oneWay: true, kind: 'steel' },
  { id: 'catwalk-mid-r', x: 1110, y: 696, width: 156, oneWay: true, kind: 'steel' },
  { id: 'catwalk-right', x: 1396, y: 696, width: 176, oneWay: true, kind: 'steel' },
  // Tier 3: Upper sky-approach decks sitting right along the rooftop edge (Δ 124px above Tier 2)
  { id: 'approach-left', x: 380, y: 572, width: 172, oneWay: true, kind: 'steel', label: 'To Sky' },
  { id: 'approach-center', x: 816, y: 572, width: 172, oneWay: true, kind: 'steel' },
  { id: 'approach-right', x: 1248, y: 572, width: 172, oneWay: true, kind: 'steel', label: 'To Sky' },
  // Sky bridge stone stepping slab between both floating islands
  { id: 'sky-step-center', x: 816, y: 392, width: 176, oneWay: true, kind: 'bridge' },
  // Wide walkable Upper Floating Sky Island LEFT (holds Sky Art Studio — generous walkway in front!)
  { id: 'island-left', x: 272, y: 432, width: 480, oneWay: true, kind: 'island', label: 'Sky Terrace' },
  // Wide walkable Upper Floating Sky Island RIGHT (holds Hello Shrine — generous walkway in front!)
  { id: 'island-right', x: 1056, y: 424, width: 488, oneWay: true, kind: 'island', label: 'Shrine Terrace' },
];

export const ORBS: OrbDef[] = [
  { id: 'orb-street-1', x: 175, y: 892, zone: 'street', xp: 15 },
  { id: 'orb-street-2', x: 902, y: 892, zone: 'street', xp: 15 },
  { id: 'orb-street-3', x: 1620, y: 892, zone: 'street', xp: 15 },
  { id: 'orb-mid-1', x: 466, y: 530, zone: 'mid', xp: 20 },
  { id: 'orb-mid-2', x: 1334, y: 530, zone: 'mid', xp: 20 },
  { id: 'orb-sky-center', x: 904, y: 348, zone: 'sky', xp: 30 },
  { id: 'orb-sky-left', x: 345, y: 388, zone: 'sky', xp: 30 },
  { id: 'orb-sky-right', x: 1470, y: 380, zone: 'sky', xp: 30 },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first-shop',
    title: 'Window Shopper',
    description: 'Open your first shop in Liyana’s Pixel City.',
    xpBonus: 25,
  },
  {
    id: 'sky-jumper',
    title: 'Cloud Hopper',
    description: 'Float up to one of the upper sky islands.',
    xpBonus: 40,
  },
  {
    id: 'ghost-buddy',
    title: 'Ghost Whisperer',
    description: 'Chat with the floating ghost 3 times.',
    xpBonus: 30,
  },
  {
    id: 'season-shifter',
    title: 'Four Seasons',
    description: 'Try all 4 seasonal atmospheres.',
    xpBonus: 35,
  },
  {
    id: 'orb-collector',
    title: 'Star Catcher',
    description: 'Collect 5 floating pixel orbs across the city.',
    xpBonus: 45,
  },
  {
    id: 'all-shops',
    title: 'District Master',
    description: 'Discover all 6 shops across street and sky.',
    xpBonus: 80,
  },
];

export const GHOST_LINES: string[] = [
  'Boo! Welcome to Liyana’s pixel street. Try hovering over any shop!',
  'Double-jump (Space twice) to reach the floating willow islands!',
  'Psst — I also drew part of this cyberpunk street myself!',
  'Try switching between Spring, Summer, Autumn, and Winter!',
  'Liyana loves both UI/UX design AND hunting down sneaky bugs in UAT.',
  'There are glowing orbs hidden up on the floating sky bridge.',
  'Looking for work or a collaborator? Visit the Hello Shrine upstairs!',
  'Fun fact: Click anywhere in the sky and I’ll glide right over.',
];

export interface SeasonPalette {
  label: string;
  emoji: string;
  foliageLight: string;
  foliageMid: string;
  foliageDark: string;
  willowDrape: string;
  willowShadow: string;
  grassTop: string;
  grassEdge: string;
  particleColor: string;
  skyTintDark: string;
  skyTintLight: string;
  accentDot: string;
}

export const SEASON_PALETTES: Record<Season, SeasonPalette> = {
  spring: {
    label: 'Spring',
    emoji: 'Cherry Blossom',
    foliageLight: '#f9a8d4',
    foliageMid: '#a5b4fc',
    foliageDark: '#4f46e5',
    willowDrape: '#fbcfe8',
    willowShadow: '#c084fc',
    grassTop: '#6ee7b7',
    grassEdge: '#059669',
    particleColor: '#fbcfe8',
    skyTintDark: 'from-[#181a3d] via-[#262458] to-[#3b2f63]',
    skyTintLight: 'from-[#60a5fa] via-[#93c5fd] to-[#fce7f3]',
    accentDot: '#f472b6',
  },
  summer: {
    label: 'Summer',
    emoji: 'Bright Sun',
    foliageLight: '#86efac',
    foliageMid: '#34d399',
    foliageDark: '#065f46',
    willowDrape: '#fef08a',
    willowShadow: '#86efac',
    grassTop: '#4ade80',
    grassEdge: '#15803d',
    particleColor: '#fef08a',
    skyTintDark: 'from-[#0f172a] via-[#172554] to-[#1e3a5f]',
    skyTintLight: 'from-[#38bdf8] via-[#7dd3fc] to-[#bae6fd]',
    accentDot: '#facc15',
  },
  autumn: {
    label: 'Autumn',
    emoji: 'Maple Leaf',
    foliageLight: '#fdba74',
    foliageMid: '#ea580c',
    foliageDark: '#7c2d12',
    willowDrape: '#fed7aa',
    willowShadow: '#d97706',
    grassTop: '#bef264',
    grassEdge: '#a16207',
    particleColor: '#fb923c',
    skyTintDark: 'from-[#1f1630] via-[#341c3c] to-[#4c2438]',
    skyTintLight: 'from-[#60a5fa] via-[#c4b5fd] to-[#fed7aa]',
    accentDot: '#fb923c',
  },
  winter: {
    label: 'Winter',
    emoji: 'Snow Frost',
    foliageLight: '#e0f2fe',
    foliageMid: '#93c5fd',
    foliageDark: '#334155',
    willowDrape: '#e2e8f0',
    willowShadow: '#94a3b8',
    grassTop: '#e0f2fe',
    grassEdge: '#64748b',
    particleColor: '#f8fafc',
    skyTintDark: 'from-[#0b1120] via-[#17203d] to-[#263259]',
    skyTintLight: 'from-[#7aa5d9] via-[#bfdbfe] to-[#eff6ff]',
    accentDot: '#bae6fd',
  },
};

export function getLevelInfo(xp: number): { level: number; currentXp: number; nextLevelXp: number; progress: number } {
  const thresholds = [0, 80, 190, 330, 500, 700];
  let level = 1;
  for (let i = 1; i < thresholds.length; i++) {
    if (xp >= thresholds[i]) level = i + 1;
  }
  const currentBase = thresholds[level - 1] ?? 0;
  const nextCap = thresholds[level] ?? currentBase + 250;
  const currentXp = xp - currentBase;
  const span = Math.max(1, nextCap - currentBase);
  return {
    level,
    currentXp,
    nextLevelXp: span,
    progress: Math.min(100, Math.round((currentXp / span) * 100)),
  };
}
