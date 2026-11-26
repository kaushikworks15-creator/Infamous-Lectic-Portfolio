export type ProjectCategory =
  | 'All'
  | 'Brand Identity'
  | 'Digital Experience'
  | 'Art Direction';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  startingPrice: number;
  timeline: string;
  deliverables: string[];
  idealFor: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  clientLabel: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  gridClass: string;
  summary: string;
  scope: string[];
  isSample: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  markLabel: string;
  isSample: boolean;
}

export interface PricingPackage {
  id: string;
  name: 'Starter' | 'Professional' | 'Premium';
  price: number;
  priceSuffix?: string;
  description: string;
  timeline: string;
  recommended?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  duration: string;
}

export interface AboutStat {
  value: string;
  label: string;
}

export const STUDIO_CONFIG = {
  brand: {
    name: 'Atelier Vesper',
    shortMark: 'AV',
    descriptor: 'Independent Creative Studio',
    locationNote: 'Copenhagen & Zurich — Editable Sample Studio Profile',
    email: 'studio@ateliervesper.example',
    phone: '+45 00 00 00 00',
    copyrightYear: '2026',
    footerSummary:
      'An independent creative studio shaping deliberate brand systems, editorial websites, and quiet visual direction for culture-led businesses.',
    socials: [
      { label: 'Instagram', href: 'https://instagram.com' },
      { label: 'Behance', href: 'https://behance.net' },
      { label: 'LinkedIn', href: 'https://linkedin.com' },
    ],
  },
  navigation: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
  ],
  hero: {
    kicker: 'Independent Creative Studio',
    headline: 'Atelier Vesper',
    description:
      'We partner with founders, architects, and luxury houses to craft restrained brand identities and editorial digital flagships built to endure.',
    primaryCta: "Let's Work Together",
    secondaryCta: 'Explore My Work',
    image: '/src/assets/images/hero_studio_architecture_1795615598511.jpg',
    imageAlt:
      'Sunlit minimalist creative studio interior with warm ivory plaster wall, travertine stone plinth, ceramic vessel, and architectural monograph',
    imageCaption: 'Studio Space · Tactile Systems & Spatial Editorial Direction',
  },
  servicesSection: {
    label: 'Capabilities',
    heading: 'Disciplines shaped with editorial precision.',
    intro:
      'Every commission begins with restraint—stripping away visual noise so typography, proportion, and narrative carry lasting authority.',
    items: [
      {
        id: 'brand-architecture',
        number: '01',
        title: 'Brand Identity & Visual Systems',
        shortDescription:
          'Cohesive wordmarks, typographic hierarchies, color architecture, and tactile print guidelines.',
        startingPrice: 6500,
        timeline: '4 – 6 Weeks',
        deliverables: [
          'Brand positioning & visual direction workshop',
          'Primary wordmark, monogram & typographic pairing',
          'Editorial print, packaging & stationery templates',
          'Comprehensive 40-page Brand Monograph PDF',
        ],
        idealFor:
          'Emerging luxury labels, architecture practices, and hospitality ventures.',
      },
      {
        id: 'digital-flagship',
        number: '02',
        title: 'Editorial Web Design & Development',
        shortDescription:
          'Bespoke, responsive marketing flagships engineered for clarity, speed, and quiet luxury.',
        startingPrice: 8500,
        timeline: '5 – 8 Weeks',
        deliverables: [
          'Content architecture & editorial wireframing',
          'Custom responsive UI across desktop, tablet & mobile',
          'Accessible front-end build with subtle motion choreography',
          'CMS handoff & editorial style documentation',
        ],
        idealFor:
          'Design-led studios, boutique hotels, and founders replacing generic templates.',
      },
      {
        id: 'art-direction',
        number: '03',
        title: 'Art Direction & Campaign Imagery',
        shortDescription:
          'Conceptual direction for still-life photography, spatial sets, and seasonal lookbooks.',
        startingPrice: 4800,
        timeline: '2 – 4 Weeks',
        deliverables: [
          'Visual treatment, lighting studies & set moodboards',
          'Prop, surface & casting curation',
          'On-set creative supervision & shot list orchestration',
          'Color-graded digital & print retouching direction',
        ],
        idealFor:
          'Product launches, monograph publications, and tactile object makers.',
      },
      {
        id: 'creative-retainer',
        number: '04',
        title: 'Ongoing Creative Direction',
        shortDescription:
          'Dedicated monthly stewardship for evolving brand touchpoints, exhibitions, and digital releases.',
        startingPrice: 3800,
        timeline: 'Monthly Engagement',
        deliverables: [
          'Bi-weekly executive design reviews & critiques',
          'Quarterly campaign art direction & launch collateral',
          'Priority web updates & editorial layout expansion',
          'Vendor & print production quality oversight',
        ],
        idealFor:
          'Established houses seeking consistent senior creative leadership.',
      },
    ] as ServiceItem[],
  },
  portfolioSection: {
    label: 'Selected Work',
    heading: 'Curated commissions.',
    note: 'Sample showcase projects illustrating editorial layout and art direction.',
    viewAllLabel: 'View All Projects',
    projects: [
      {
        id: 'ora-ceramics',
        title: 'ORA Botanical Ceramics',
        clientLabel: 'Sample Commission · London',
        category: 'Brand Identity',
        year: '2026',
        image: '/src/assets/images/work_minimal_ceramics_1795615600981.jpg',
        imageAlt:
          'Minimalist textured ivory packaging boxes and unglazed stoneware vessels on warm limestone',
        aspectClass: 'aspect-[4/3]',
        gridClass: 'md:col-span-7',
        summary:
          'Tactile identity, debossed cotton packaging, and digital storefront direction for an artisanal stoneware and botanical object atelier.',
        scope: ['Visual Identity', 'Tactile Packaging', 'Art Direction'],
        isSample: true,
      },
      {
        id: 'aeterna-apothecary',
        title: 'Aeterna Amber & Oak',
        clientLabel: 'Sample Commission · Grasse',
        category: 'Art Direction',
        year: '2025',
        image: '/src/assets/images/work_botanical_fragrance_1795615599857.jpg',
        imageAlt:
          'Amber glass apothecary bottle on raw travertine stone beside dried botanicals in dramatic sunlight',
        aspectClass: 'aspect-[3/4]',
        gridClass: 'md:col-span-5',
        summary:
          'Still-life photography direction, custom apothecary labeling, and seasonal campaign film stills anchored in raw mineral textures.',
        scope: ['Campaign Direction', 'Label Typography', 'Set Styling'],
        isSample: true,
      },
      {
        id: 'nordic-pavilion',
        title: 'Kanso Architectural Pavilion',
        clientLabel: 'Sample Commission · Zurich',
        category: 'Digital Experience',
        year: '2025',
        image: '/src/assets/images/work_architectural_monograph_1795615600101.jpg',
        imageAlt:
          'Wide view of a serene architectural gallery and oak timber design studio bathed in natural daylight',
        aspectClass: 'aspect-[16/9]',
        gridClass: 'md:col-span-7',
        summary:
          'Spatial exhibition archive and bespoke digital monograph enabling visitors to browse architectural drawings and exhibition essays.',
        scope: ['Digital Flagship', 'Editorial UX', 'Spatial Photography'],
        isSample: true,
      },
      {
        id: 'form-and-grid',
        title: 'Form & Grid Monograph',
        clientLabel: 'Sample Commission · Basel',
        category: 'Brand Identity',
        year: '2024',
        image: '/src/assets/images/work_gallery_catalog_1795615600954.jpg',
        imageAlt:
          'Linen-bound hardcover monograph open on a dark walnut desk showing Swiss grid typography',
        aspectClass: 'aspect-[4/3]',
        gridClass: 'md:col-span-5',
        summary:
          'A 280-page linen-bound architectural catalog and companion web index structured around classical Swiss proportional grids.',
        scope: ['Editorial Print', 'Grid System', 'Web Archive'],
        isSample: true,
      },
    ] as PortfolioProject[],
  },
  testimonialsSection: {
    label: 'What Clients Say',
    disclaimer:
      'Editable sample client quotes below — replace with verified client endorsements before publishing.',
    items: [
      {
        id: 'testimonial-1',
        quote:
          'Atelier Vesper brought rare architectural calm to our rebrand. Every typographic choice and page transition feels considered, elevating how collectors perceive our practice.',
        authorName: 'Claire Moreau',
        authorRole: 'Managing Partner (Sample Client)',
        company: 'Maison Ligne Architecture',
        markLabel: 'MAISON LIGNE',
        isSample: true,
      },
      {
        id: 'testimonial-2',
        quote:
          'Rather than chasing fleeting web trends, the studio distilled fifteen years of craft into an understated digital flagship that doubled qualified private inquiries.',
        authorName: 'Henrik Lindqvist',
        authorRole: 'Founder & Creative Lead (Sample Client)',
        company: 'Kanso Objects',
        markLabel: 'KANSO OBJECTS',
        isSample: true,
      },
      {
        id: 'testimonial-3',
        quote:
          'Working with Atelier Vesper felt like collaborating with an editorial monograph editor. Their discipline in whitespace and pacing transformed our launch.',
        authorName: 'Nadia Alverez',
        authorRole: 'Brand Director (Sample Client)',
        company: 'Aeterna Botanicals',
        markLabel: 'AETERNA',
        isSample: true,
      },
    ] as TestimonialItem[],
  },
  pricingSection: {
    label: 'Investment',
    heading: 'Transparent studio engagements.',
    subheading:
      'Structured scopes with fixed milestones. All pricing and deliverables are centrally configurable.',
    currency: 'USD',
    packages: [
      {
        id: 'starter',
        name: 'Starter',
        price: 4800,
        description:
          'Focused identity foundation or single-page editorial flagship for emerging studios and independent founders.',
        timeline: '3 – 4 Weeks Delivery',
        features: [
          'Creative direction & typographic system',
          'Bespoke single-page editorial website',
          'Responsive desktop, tablet & mobile build',
          'Core brand guideline sheet (PDF)',
          'Two structured revision rounds',
        ],
        ctaLabel: 'Inquire for Starter',
      },
      {
        id: 'professional',
        name: 'Professional',
        price: 9500,
        description:
          'Complete brand identity architecture paired with a multi-section digital flagship and art direction.',
        timeline: '6 – 8 Weeks Delivery',
        recommended: true,
        features: [
          'Full brand identity & visual monograph',
          'Custom multi-page editorial web flagship',
          'Art direction & imagery curation',
          'Interactive portfolio & inquiry workflows',
          'Performance, accessibility & SEO setup',
          'Three structured revision rounds',
        ],
        ctaLabel: 'Select Professional',
      },
      {
        id: 'premium',
        name: 'Premium',
        price: 16500,
        description:
          'End-to-end brand transformation, bespoke photography direction, print collateral, and launch stewardship.',
        timeline: '10 – 12 Weeks Delivery',
        features: [
          'Everything in Professional scope',
          'On-location or studio shoot art direction',
          'Bespoke packaging & editorial print suite',
          'Custom motion choreography & prototyping',
          '30 days post-launch creative support',
        ],
        ctaLabel: 'Inquire for Premium',
      },
    ] as PricingPackage[],
  },
  aboutSection: {
    label: 'About the Studio',
    heading: 'A little about us.',
    leadParagraph:
      'Founded on the conviction that enduring brands whisper rather than shout, Atelier Vesper bridges classical editorial typography with modern digital craft.',
    bodyParagraphs: [
      'We work intentionally with a small number of clients each quarter. By keeping our practice senior-led and multidisciplinary, every brand identity, spatial website, and art direction commission receives direct creative stewardship from first sketch to final launch.',
      'Our process draws equally from Swiss print monographs, architectural proportion, and tactile material studies—resulting in digital spaces that feel calm, deliberate, and unmistakably yours.',
    ],
    ctaLabel: 'Start a Conversation',
    image: '/src/assets/images/about_studio_portrait_1795615601123.jpg',
    imageAlt:
      'Creative director standing beside sunlit industrial studio windows with architectural sketches and material swatches',
    statsDisclaimer: 'Sample studio benchmarks — replace with verified practice figures.',
    stats: [
      { value: '08+', label: 'Years in Practice (Sample)' },
      { value: '45+', label: 'Brand Systems Shipped (Sample)' },
      { value: '04', label: 'Quarterly Commissions Max' },
    ] as AboutStat[],
  },
  processSection: {
    label: 'How It Works',
    heading: 'A measured four-stage methodology.',
    steps: [
      {
        number: '01',
        title: 'Discovery',
        duration: 'Week 1',
        description:
          'We audit your current presence, interview key stakeholders, and establish clear commercial and aesthetic ambitions.',
      },
      {
        number: '02',
        title: 'Strategy',
        duration: 'Weeks 2 – 3',
        description:
          'We define positioning, content hierarchy, typographic moodboards, and the architectural blueprint for the engagement.',
      },
      {
        number: '03',
        title: 'Creation',
        duration: 'Weeks 4 – 6',
        description:
          'Design and engineering unfold in tight iteration—refining proportions, photography, motion, and responsive layouts.',
      },
      {
        number: '04',
        title: 'Delivery',
        duration: 'Final Week',
        description:
          'Rigorous cross-device QA, accessibility verification, asset handoff, and launch stewardship for your team.',
      },
    ] as ProcessStep[],
  },
  contactSection: {
    label: 'New Inquiries',
    heading: 'Have a project in mind?',
    supportingText:
      'Share a brief outline of your timeline, ambitions, and scope. We respond personally to every inquiry within two business days.',
  },
};
