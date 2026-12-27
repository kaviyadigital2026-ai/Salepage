/**
 * Editable Course Configuration & Content
 * Update contact numbers, links, pricing, images, and verified testimonials here.
 */

export const SITE_CONFIG = {
  courseTitle: 'Master Meta Ads Course',
  courseFullTitle: 'Master Meta Ads Course – Beginner to Advanced (Tamil)',
  language: 'Tamil',
  originalPrice: 999,
  offerPrice: 499,
  currency: '₹',
  discountPercent: 50,
  accessDuration: 'Lifetime Access',
  certificateIncluded: true,

  // Editable Contact Placeholders — replace with your real contact details
  whatsappNumber: '919876543210', // Country code + number, digits only
  whatsappDisplay: '+91 98765 43210',
  whatsappPrefill:
    'Hi! I would like to enroll in the Master Meta Ads Course (Tamil) priced at ₹499. Please share the payment and access details.',
  instagramHandle: '@yourhandle',
  instagramUrl: 'https://instagram.com/',
  email: 'contact@example.com',
  location: 'Tamil Nadu, India',
  copyrightYear: 2026,

  // Editable UPI Payment Details — update the bank handle if needed (e.g., @ybl, @okaxis, @paytm)
  upiPhone: '9751959816',
  upiId: '9751959816@upi',
  upiPayeeName: 'Master Meta Ads Course',
};

export const COURSE_IMAGES = {
  heroIllustration: '/src/assets/images/hero_meta_ads_course_1798365520588.jpg',
  introStrategy: '/src/assets/images/course_intro_strategy_1798365520822.jpg',
  certificatePreview: '/src/assets/images/certificate_preview_1798365520358.jpg',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || SITE_CONFIG.whatsappPrefill);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}

export function getUpiPaymentUri(): string {
  const params = new URLSearchParams({
    pa: SITE_CONFIG.upiId,
    pn: SITE_CONFIG.upiPayeeName,
    am: String(SITE_CONFIG.offerPrice),
    cu: 'INR',
    tn: SITE_CONFIG.courseTitle,
  });
  return `upi://pay?${params.toString()}`;
}

export interface CourseModule {
  id: number;
  number: string;
  title: string;
  summary: string;
  duration: string;
  lessons: string[];
  practicalOutcome: string;
}

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 1,
    number: '01',
    title: 'Introduction to Meta Ads',
    summary:
      'Build a strong foundation on how Facebook and Instagram advertising works, why organic reach alone limits growth, and how the Meta auction picks winning ads.',
    duration: '45 min',
    lessons: [
      'Organic posts vs. paid advertising across Facebook & Instagram',
      'How the Meta ad auction, ad quality, and delivery system operate',
      'Understanding CPM, CPC, CTR, CPL, and ROAS in plain Tamil',
      'Planning your first advertising funnel from awareness to sale',
    ],
    practicalOutcome: 'Map a simple ad funnel tailored to any local shop, service, or product.',
  },
  {
    id: 2,
    number: '02',
    title: 'Meta Business Setup',
    summary:
      'Configure your entire Meta Business Suite and Business Manager cleanly so your ad accounts stay secure, verified, and ready to scale without sudden restrictions.',
    duration: '55 min',
    lessons: [
      'Creating and organizing a Meta Business Portfolio (Business Manager)',
      'Connecting Facebook Pages, Instagram Business accounts, and WhatsApp',
      'Setting up billing methods, GST details, and spending limits in India',
      'Assigning partner permissions and safeguarding account security',
    ],
    practicalOutcome: 'Complete a clean, compliant Business Manager setup from scratch.',
  },
  {
    id: 3,
    number: '03',
    title: 'Meta Ads Manager',
    summary:
      'Navigate the three-tier Ads Manager hierarchy with total confidence so you stop wasting budget on Boost Post and launch structured campaigns instead.',
    duration: '60 min',
    lessons: [
      'Why Boost Post underperforms compared to full Ads Manager campaigns',
      'Mastering Campaign, Ad Set, and Ad level architecture',
      'Customizing reporting columns to track metrics that actually matter',
      'Naming conventions, previews, and publishing checklists',
    ],
    practicalOutcome: 'Build a complete multi-ad-set campaign draft inside Ads Manager.',
  },
  {
    id: 4,
    number: '04',
    title: 'Campaign Objectives',
    summary:
      'Choose the right campaign objective every time—whether you want Instagram profile visits, WhatsApp inquiries, website leads, or direct e-commerce purchases.',
    duration: '50 min',
    lessons: [
      'Full walkthrough of all 6 ODAX campaign objectives',
      'When to run Awareness, Traffic, and Engagement campaigns',
      'Generating high-intent Leads with Instant Forms and WhatsApp clicks',
      'Setting up Sales campaigns for online stores and digital products',
    ],
    practicalOutcome: 'Select the optimal objective and CTA pairing for three real business scenarios.',
  },
  {
    id: 5,
    number: '05',
    title: 'Audience Targeting',
    summary:
      'Reach buyers instead of casual scrollers using detailed interest research, custom retargeting segments, lookalike audiences, and modern broad targeting.',
    duration: '75 min',
    lessons: [
      'Location, age, gender, and language targeting for Tamil Nadu & pan-India markets',
      'Layered interest and behavior research without shrinking reach',
      'Creating Custom Audiences from website visitors, video viewers, and IG engagers',
      'Building Lookalike Audiences and testing Advantage+ audience signals',
    ],
    practicalOutcome: 'Construct cold, warm, and hot audience segments for a full retargeting setup.',
  },
  {
    id: 6,
    number: '06',
    title: 'Budget & Bidding Strategies',
    summary:
      'Manage daily and lifetime budgets smartly, understand Advantage+ Campaign Budget (CBO) vs. Ad Set Budget (ABO), and protect spend during the learning phase.',
    duration: '55 min',
    lessons: [
      'Starting effectively with ₹200 to ₹500/day test budgets',
      'ABO vs. CBO: deciding which budget structure fits your test stage',
      'Highest Volume, Cost Per Result Goal, and Bid Cap strategies explained',
      'Avoiding learning limited warnings and premature campaign edits',
    ],
    practicalOutcome: 'Draft a 14-day testing budget plan with clear stop-loss rules.',
  },
  {
    id: 7,
    number: '07',
    title: 'Pixel & Conversion Tracking',
    summary:
      'Measure every view, lead, add-to-cart, and sale accurately so Meta algorithms learn who your ideal customers are and optimize delivery automatically.',
    duration: '65 min',
    lessons: [
      'Installing the Meta Pixel on WordPress, Shopify, and landing pages',
      'Configuring standard events (Lead, ViewContent, InitiateCheckout, Purchase)',
      'Using the Event Setup Tool and Meta Pixel Helper to verify firing',
      'Understanding Conversions API (CAPI) and clean attribution windows',
    ],
    practicalOutcome: 'Install and verify live conversion events across a sample landing page.',
  },
  {
    id: 8,
    number: '08',
    title: 'Scaling & Ad Optimization',
    summary:
      'Read campaign performance like an agency media buyer—pause losing creatives early, refresh ad fatigue, and scale profitable campaigns steadily.',
    duration: '70 min',
    lessons: [
      'Diagnosing high CPC, low CTR, and poor conversion rates step by step',
      'Structuring creative A/B tests for hooks, headlines, and video formats',
      'Vertical vs. horizontal scaling methods without resetting ROAS',
      'Weekly reporting template for freelance clients and business owners',
    ],
    practicalOutcome: 'Audit a live sample campaign dashboard and build a 30-day scaling roadmap.',
  },
];

export interface FeatureItem {
  id: string;
  iconName: 'trending' | 'languages' | 'play' | 'briefcase' | 'clock' | 'list';
  title: string;
  description: string;
}

export const COURSE_FEATURES: FeatureItem[] = [
  {
    id: 'beginner-to-advanced',
    iconName: 'trending',
    title: 'Beginner to Advanced',
    description:
      'Structured progression that starts from account setup basics and advances into Pixel tracking, retargeting, and profitable scaling.',
  },
  {
    id: 'tamil-explanation',
    iconName: 'languages',
    title: 'Tamil Explanation',
    description:
      'Every advertising term, metric, and Ads Manager screen is explained in clear, everyday Tamil so concepts click effortlessly.',
  },
  {
    id: 'recorded-lessons',
    iconName: 'play',
    title: 'Recorded Video Lessons',
    description:
      'Crisp, high-definition screen-recorded walkthroughs where you can pause, rewind, and implement each setting alongside the lesson.',
  },
  {
    id: 'practical-examples',
    iconName: 'briefcase',
    title: 'Practical Examples',
    description:
      'Learn through realistic campaign structures built for local businesses, coaching programs, service providers, and online stores.',
  },
  {
    id: 'learn-anytime',
    iconName: 'clock',
    title: 'Learn Anytime',
    description:
      'No fixed batch timing or live pressure. Watch comfortably from your laptop or smartphone at your own schedule with lifetime access.',
  },
  {
    id: 'step-by-step',
    iconName: 'list',
    title: 'Step-by-Step Training',
    description:
      'Follow a guided click-by-click roadmap designed to eliminate guesswork and prevent costly beginner ad budget mistakes.',
  },
];

export interface AudienceItem {
  id: string;
  iconName: 'graduation' | 'laptop' | 'store' | 'compass' | 'rocket';
  title: string;
  subtitle: string;
  description: string;
  outcome: string;
}

export const AUDIENCE_ITEMS: AudienceItem[] = [
  {
    id: 'students',
    iconName: 'graduation',
    title: 'Students',
    subtitle: 'Build a job-ready digital skill',
    description:
      'Stand out from generic resumes by mastering paid social advertising—one of the most in-demand skills across agencies and startups.',
    outcome: 'Create portfolio campaign blueprints during college.',
  },
  {
    id: 'freelancers',
    iconName: 'laptop',
    title: 'Freelancers',
    subtitle: 'Offer high-retainer ad management',
    description:
      'Move beyond low-margin design or posting gigs by offering lead generation and Instagram ad management to local and national clients.',
    outcome: 'Deliver structured monthly reports clients trust.',
  },
  {
    id: 'business-owners',
    iconName: 'store',
    title: 'Business Owners',
    subtitle: 'Generate consistent inquiries directly',
    description:
      'Run profitable WhatsApp, lead form, and store traffic campaigns yourself or supervise an external agency with full transparency.',
    outcome: 'Control ad spend and measure true cost per lead.',
  },
  {
    id: 'beginners',
    iconName: 'compass',
    title: 'Digital Marketing Beginners',
    subtitle: 'Replace scattered tutorials with clarity',
    description:
      'Stop piecing together outdated clips. Follow one cohesive Tamil curriculum covering every modern Meta Ads Manager workflow.',
    outcome: 'Launch your first structured campaign confidently.',
  },
  {
    id: 'entrepreneurs',
    iconName: 'rocket',
    title: 'Entrepreneurs',
    subtitle: 'Validate offers and scale revenue',
    description:
      'Test product demand rapidly, gather customer feedback through paid creative testing, and turn winning ads into a predictable growth channel.',
    outcome: 'Scale winning offers using data instead of guesswork.',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'beginners',
    question: 'Is this course suitable for beginners?',
    answer:
      'Yes. You do not need prior marketing experience or an existing ad account to start. Module 01 begins with how Meta Ads work from scratch, and Module 02 walks you through setting up Business Manager step by step before moving into advanced targeting, Pixel tracking, and scaling.',
  },
  {
    id: 'tamil',
    question: 'Is the course available in Tamil?',
    answer:
      'Yes, all recorded lessons are explained clearly in Tamil while showing the actual English Meta Ads Manager interface on screen. This helps you understand concepts naturally in Tamil while becoming comfortable navigating the global platform.',
  },
  {
    id: 'recorded',
    question: 'Are classes recorded?',
    answer:
      'Yes, this is a 100% self-paced recorded video course. You can pause while setting up your own campaigns, rewatch technical lessons like Pixel setup as many times as needed, and learn without worrying about missing a live class.',
  },
  {
    id: 'mobile',
    question: 'Can I watch on mobile?',
    answer:
      'Yes, all course videos are optimized for smooth playback on smartphones, tablets, and laptops. You can learn comfortably on mobile anytime, though we recommend practicing Ads Manager setups on a laptop or desktop when building live campaigns.',
  },
  {
    id: 'access',
    question: 'How long is the course access?',
    answer:
      'You receive lifetime access to all 8 modules with your one-time enrollment fee of ₹499. There are no recurring monthly fees or renewal charges, so you can return to the lessons whenever you launch a new campaign.',
  },
  {
    id: 'certificate',
    question: 'Will I receive a certificate?',
    answer:
      'Yes. Upon completing all 8 modules of the Master Meta Ads Course, you will receive a verified Course Completion Certificate that you can showcase on LinkedIn, resumes, and client proposals.',
  },
];

export interface StudentTestimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  imageUrl?: string;
  dateAdded: string;
}

/**
 * Intentionally empty by default so no fabricated reviews are shown.
 * Add verified student testimonials directly to this array OR use the
 * built-in "Add Verified Review" panel on the page to draft & copy JSON.
 */
export const INITIAL_TESTIMONIALS: StudentTestimonial[] = [];
