export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  tags: string[];
  image: string;
  shortDescription: string;
  overview: string;
  objectives: string;
  concept: string;
  process: string;
  presentation: string;
  badgeLabel?: string;
  modalSubtitle?: string;
  footerLabel?: string;
  imageFit?: 'cover' | 'contain';
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAWIbXU5uFdZWqySBS5CSo236QG96ezV_EZKAVnbBZoEeGNryMgSJvTDi1M9cGH6jeK0wCtBE03nJOZKhPM_X-gK8_-D9dCUoE4GRklv1TPwAXTqVrDvLSeELSeH0RluF_at-_zR2j5rO-QC2eZeeaMseXkioy7vi44Hk30m4B9nM1JyDw28M9sCxpbUePyKkLjUvgJcKrFSbgwnh9p1Ie-BEoMROYOb51I9Q7scejGFg4Q4fTsMzkBpg';

export const ABOUT_PORTRAIT_IMAGE =
  '/assets/aistudio/IMG_20250208_205628_0047_d2f1aaae.jpg';

export const NAV_ITEMS = [
  { id: 'top', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PORTFOLIO_FILTERS = [
  { id: 'all', label: 'All work' },
  { id: 'Social Media Graphics', label: 'Social media' },
  { id: 'Poster & Flyer Design', label: 'Posters and flyers' },
  { id: 'Business Card Design', label: 'Business cards' },
  { id: 'Promotional Graphics', label: 'Promotional' },
] as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'lux-body-wash-social-post',
    title: 'Lux Body Wash Social Media Post',
    category: 'Social Media Graphics',
    tags: ['Graphic Design', 'Social Media Graphics', 'Promotional Graphics'],
    image: '/assets/aistudio/lux_presentstion-01_11e5d7b2.jpg',
    badgeLabel: 'Social Media Post Design',
    modalSubtitle: 'Original social media post design by Naznin Hasan Tithy.',
    footerLabel: 'Original Portfolio Design · Naznin Hasan Tithy',
    imageFit: 'contain',
    shortDescription:
      'Promotional Instagram post and product presentation for Lux Silk Sensation Body Wash featuring Bangla offer typography and floral accents.',
    overview:
      'A promotional social media advertisement created for Lux Silk Sensation Body Wash, highlighting a discounted price offer and a complimentary loofah bundle.',
    objectives:
      'Capture immediate feed attention with bold localized Bangla offer pricing, clean product isolation, and clear value callouts.',
    concept:
      'Soft pastel lavender-blue radial backdrop paired with pink cherry blossom accents and a bright magenta starburst badge to highlight the free loofah offer.',
    process:
      'Retouched and composited product imagery in Adobe Photoshop, styled bilingual typography, and staged the final square post alongside an Instagram mobile feed mockup.',
    presentation:
      'Delivered as both a standalone 1:1 social media post and an in-context Instagram feed presentation.',
  },
  {
    id: 'nail-polish-social-ad',
    title: 'Nail Polish Promotional Social Ad',
    category: 'Social Media Graphics',
    tags: ['Graphic Design', 'Social Media Graphics', 'Promotional Graphics'],
    image: '/assets/aistudio/Nailpolishe_Advertisement-01_41206693.jpg',
    badgeLabel: 'Social Media Post Design',
    modalSubtitle: 'Original social media post design by Naznin Hasan Tithy.',
    footerLabel: 'Original Portfolio Design · Naznin Hasan Tithy',
    imageFit: 'contain',
    shortDescription:
      'High-contrast square social media advertisement for a beauty brand launch with vibrant nail polish splash effects and 20% discount callout.',
    overview:
      'A dynamic promotional social post designed for a new beauty and nail care brand campaign, showcasing shade variety and an introductory discount.',
    objectives:
      'Combine energetic color contrast with crisp promotional hierarchy so the brand launch, discount badge, and shade swatches read effortlessly on mobile.',
    concept:
      'Stacked glossy nail polish bottles bursting with violet and azure powder splashes, framed by deep plum diagonal geometric corner bands and color swatch dots.',
    process:
      'Composited liquid drip and powder splash textures in Adobe Photoshop, built geometric framing in Adobe Illustrator, and balanced white space around the focal headline.',
    presentation:
      'Prepared as a 1:1 square social media advertisement ready for Instagram and Facebook promotional campaigns.',
  },
  {
    id: 'botanical-business-card',
    title: 'Botanical Brand Business Card',
    category: 'Business Card Design',
    tags: ['Graphic Design', 'Business Card Design'],
    image: '/assets/aistudio/Business_card_gig_02_410ef284.jpg',
    badgeLabel: 'Business Card Design',
    modalSubtitle: 'Original business card design by Naznin Hasan Tithy.',
    footerLabel: 'Original Portfolio Design · Naznin Hasan Tithy',
    imageFit: 'cover',
    shortDescription:
      'Double-sided lilac business card featuring delicate botanical corner illustrations, a minimalist brand emblem, and scannable QR contact layout.',
    overview:
      'A print-ready double-sided business card identity combining soft lavender stationery tones with crisp ink botanical linework and modern contact organization.',
    objectives:
      'Create an approachable yet refined personal brand card that balances decorative floral framing with clean, scannable contact details and a QR code.',
    concept:
      'Pairs a centered geometric brand mark on the front with symmetrical botanical corner flourishes and a structured contact + QR layout on the reverse.',
    process:
      'Designed vector floral corner motifs and print layout in Adobe Illustrator with print bleed guides, then staged in a tactile presentation box mockup.',
    presentation:
      'Presented as a double-sided print stack inside a textured keepsake box under soft studio lighting.',
  },
  {
    id: 'explore-the-world-flyer',
    title: 'Explore The World Travel Flyer',
    category: 'Poster & Flyer Design',
    tags: ['Graphic Design', 'Poster & Flyer Design', 'Promotional Graphics'],
    image: '/assets/aistudio/Flyer_5-01_1a53073f.jpg',
    badgeLabel: 'Poster & Flyer Design',
    modalSubtitle: 'Original flyer design by Naznin Hasan Tithy.',
    footerLabel: 'Original Portfolio Design · Naznin Hasan Tithy',
    imageFit: 'contain',
    shortDescription:
      'Seafoam-teal travel agency promotional flyer featuring curved coastal hero framing, circular destination vignettes, and 3-column tour highlights.',
    overview:
      'A print and digital promotional flyer created for a travel and tour campaign, combining aspirational coastal photography with structured itinerary callouts.',
    objectives:
      'Draw immediate visual interest through layered circular destination previews while keeping headline hierarchy and social links effortless to scan.',
    concept:
      'Pairs a sweeping top-right island panorama with overlapping circular vignettes and numbered 01–03 highlight columns over a calm teal canvas.',
    process:
      'Created clipping masks, drop shadows, and custom curved badge typography in Adobe Illustrator and Adobe Photoshop with print-ready margins.',
    presentation:
      'Formatted as a vertical A4 promotional flyer ready for print distribution and digital sharing.',
  },
  {
    id: 'delicious-food-flyer',
    title: 'Delicious Food Promotional Flyer',
    category: 'Poster & Flyer Design',
    tags: ['Graphic Design', 'Poster & Flyer Design', 'Promotional Graphics'],
    image: '/assets/aistudio/Flyer-01_18b25b71.jpg',
    badgeLabel: 'Poster & Flyer Design',
    modalSubtitle: 'Original flyer design by Naznin Hasan Tithy.',
    footerLabel: 'Original Portfolio Design · Naznin Hasan Tithy',
    imageFit: 'contain',
    shortDescription:
      'Vibrant restaurant promotional flyer featuring a rotated diamond dish collage, price callout badges, 50% discount highlight, and QR ordering footer.',
    overview:
      'A commercial restaurant flyer built to showcase signature dishes alongside promotional offers, pricing badges, and instant ordering details.',
    objectives:
      'Highlight multiple menu items and pricing at a glance while guiding readers straight to the discount badge and QR order call-to-action.',
    concept:
      'Energetic orange and fresh green accents anchor a central diamond photo grid on a crisp white layout with pill-shaped offer callouts.',
    process:
      'Masked food photography into rounded diamond containers, styled pricing badges and QR block in Adobe Illustrator, and balanced contrast across the footer bar.',
    presentation:
      'Prepared as a print-ready restaurant flyer with integrated QR ordering and social handles.',
  },
  {
    id: 'tasty-burger-flyer',
    title: 'Tasty Burger Menu & Promo Flyer',
    category: 'Poster & Flyer Design',
    tags: ['Graphic Design', 'Poster & Flyer Design', 'Promotional Graphics'],
    image: '/assets/aistudio/Flyer_4-01_260c6d49.jpg',
    badgeLabel: 'Poster & Flyer Design',
    modalSubtitle: 'Original flyer design by Naznin Hasan Tithy.',
    footerLabel: 'Original Portfolio Design · Naznin Hasan Tithy',
    imageFit: 'contain',
    shortDescription:
      'Bold curved-banner fast-food flyer combining studio burger photography, script header typography, QR scan badge, and split-tone order footer.',
    overview:
      'A promotional restaurant and burger house flyer designed around rich dark-background food photography and warm olive, plum, and terracotta framing.',
    objectives:
      'Make the signature burger the unmistakable hero while organizing brand story columns, secondary menu visuals, and order contact details below.',
    concept:
      'Sweeping curved top and bottom dividers frame the central burger cutout, paired with a circular QR code medallion and high-contrast order hotline.',
    process:
      'Retouched food imagery in Adobe Photoshop, built curved vector shapes and script-sans typographic pairings in Adobe Illustrator.',
    presentation:
      'Delivered as a vertical A4 promotional flyer suited for dine-in handouts, storefront windows, and digital campaigns.',
  },
  {
    id: 'social-carousel-kit',
    title: 'Editorial Social Carousel Series',
    category: 'Social Media Graphics',
    tags: ['Graphic Design', 'Social Media Graphics'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAFNa8YKqiFFtDNo4HpWbD2dyJfCHY0RpByxV-rBJzu7hlZYxnJooY7rTCL8oE-N6N3buJ2zVhy7DrvKhkMoob_TwmBxDPgpAyUOy3uXbBqwZEAdi9wXt61SYSkFGFBrhm9wy-d32qGY_7UA4azTMvVJeQ9-sYpr_jfWXbUsUP2cc7xgXY2Hlag7nOAC6btqG-ElwM2OQJe5zhfH32b9vvMGT0LWukeXBYECoJ2R-Uf2nxvhnPM8xbFKS7MwQ',
    shortDescription:
      'A cohesive multi-slide Instagram & Facebook visual kit designed for scroll-stopping clarity.',
    overview:
      'Demo concept exploring how structured grid typography and bold indigo focal points improve readability on mobile social feeds.',
    objectives:
      'Create a modular social media layout system that balances clean whitespace with high-contrast headlines.',
    concept:
      'Inspired by print editorial magazines adapted into swipeable 4:5 social cards.',
    process:
      'Sketched grid proportions, selected a geometric sans pairing, and built reusable templates in Adobe Photoshop and Figma.',
    presentation:
      'Presented as a synchronized 4-card social feed preview demonstrating consistent visual rhythm.',
  },
  {
    id: 'cultural-exhibition-posters',
    title: 'Heritage & Art Exhibition Posters',
    category: 'Poster & Flyer Design',
    tags: ['Graphic Design', 'Poster & Flyer Design'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCuLsaqp6CP9jt1JFLP7lFzrniLSMAHYSE04HTrzqZjCKoafnDFoJs1zBB-Qn60TIwiFGKFWY8F2kVx80xX1e1IQ8orpn9H9chVugXkVPhMt4I8M7jzOCA_qTK9jcVZP7aC-KGWnVA0X919tPEWBrrNYr8eX-9Vb9iDFPFb460gpKrWx4DVb7b0vaNPCLweGqqXq7XJ9yhzxto0ulMk_3DPQUjlRtDRyN7oWEPqfP-PlY8bjvrCdM1lb1n2iKo',
    shortDescription:
      'Print-ready cultural event posters and flyers pairing Swiss grid discipline with expressive color.',
    overview:
      'Demo concept for an annual cultural exhibition poster and flyer set designed to stand out in both print and digital announcements.',
    objectives:
      'Communicate event date, venue, and theme at a glance using clear typographic scale.',
    concept:
      'Asymmetrical blocks of warm neutral paper contrasted with electric indigo geometric accents.',
    process:
      'Developed multiple thumbnail compositions, refined vector geometry in Adobe Illustrator, and tested print hierarchy.',
    presentation:
      'Staged as physical print sheets and handout flyers under natural studio lighting.',
  },
  {
    id: 'web-digital-banners',
    title: 'Responsive Web & Campaign Banners',
    category: 'Banner Design',
    tags: ['Graphic Design', 'Banner Design'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCG3U-QRyEGRfwK999E-BWGO5z2toRCIVoI0uVYCBTvAwzsNcRuRy88piGSDmGnUTrexdOXze3AiKHLYfkhDm9srCv31hAIG4fmp4CHZSemje4bo9rnAWegycb8R8mRtGb-nqQN8hIKEBa1cHG_-kBMMbyLR5O_G0S9f1nLpKvmgLXBtQ5UfqVEwtsupJ1wsWXbYqa41Tdt9M6y-_5GoZwPOrk20LFhQYG1cqp7Tod3GcXXDc2k-LuD0PzPruti',
    shortDescription:
      'Clean digital display banners crafted for desktop headers, social covers, and landing pages.',
    overview:
      'Demo concept showcasing adaptable digital banner layouts across widescreen desktop and tablet viewports.',
    objectives:
      'Maintain crisp legibility and balanced focal framing across multiple banner aspect ratios.',
    concept:
      'Minimalist typographic framing with generous negative space so call-to-action elements remain effortless to scan.',
    process:
      'Built responsive artboards in Figma, aligned safe zones, and exported optimized high-DPI visual assets.',
    presentation:
      'Displayed on frameless desktop and tablet mockups in a clean studio setting.',
  },
  {
    id: 'seasonal-promo-graphics',
    title: 'Product Launch Promotional Graphics',
    category: 'Promotional Graphics',
    tags: ['Graphic Design', 'Promotional Graphics'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCkN4HXhgEKWOIK6ND3mbypodXJImDuk8KdVmmHcEszCN0tI5LEtUHXyYppnoxYJVF0MHJ9cpJS9t4LQr3vS4BKNCiZ6VJoUXPpUXLqcRaoOQjS5V0LN53cUvkz59DOvKaRwOVog4HQpafzuFZJHAEphhUTnO8I-PDtbwCioNDoaEs6C7QA0U2p7_cv4SXJGCz8AShRlvsGHi-LwSVxkDzuih-1_e57jABymqmkZF35WK2jo5T7KrqnZO9B',
    shortDescription:
      'Eye-catching promotional cards and product highlight visuals built for digital storefronts.',
    overview:
      'Demo concept focused on creating engaging promotional graphics for product highlights and seasonal announcements.',
    objectives:
      'Draw immediate attention to key product benefits without visual clutter or overused gradients.',
    concept:
      'Tactile layered paper geometry paired with crisp product framing and bold price/offer callouts.',
    process:
      'Composited studio lighting elements in Adobe Photoshop and balanced color contrast for mobile screens.',
    presentation:
      'Showcased as a coordinated set of promotional print and digital announcement cards.',
  },
  {
    id: 'facebook-content-system',
    title: 'Facebook Page Visual & Content Kit',
    category: 'Digital Marketing',
    tags: ['Digital Marketing', 'Social Media Graphics'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA89HE8gxG9lPuMF3dDJi5FplAGYDqbaDC0gTxge1KdZyDDdfrpuRKeKMK1FWn-YTsec2blwLCKGAZe7GRMpeUwyer30XRwt2fiM8iXTJgqemSPuPXaBiMsFD_bX3QORtpA4HuJwTnO9VSFQ3G69D1qEr8mRrtdQn1D3466rFOedwSAGaZdc11c_5vy2nOo9mnonGSFqvngf18cIWJwKV7ZTFrRj8d72JQc05AJ5wegWLob9NbzeVOSe2G5Bd36jt1P_A',
    shortDescription:
      'Structured visual content calendar and Facebook page cover/post system for consistent engagement.',
    overview:
      'Demo concept illustrating how thoughtful visual design supports Facebook page management and digital content creation.',
    objectives:
      'Organize weekly visual themes, educational posts, and promotional updates into a recognizable page identity.',
    concept:
      'Clean editorial content cards paired with clear topic tags and approachable captions.',
    process:
      'Mapped content pillars, designed reusable post layouts in Figma, and applied basic SEO-friendly alt/caption structure.',
    presentation:
      'Presented as a flatlay of planned content boards and social post previews.',
  },
  {
    id: 'editorial-type-study',
    title: 'Asymmetrical Typography Study',
    category: 'Graphic Design',
    tags: ['Graphic Design', 'Poster & Flyer Design'],
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCqNNDFdcogP2gkoOfA7ENurnkOe-c_RcUHU4cHd5rrhQDK8ZWkvhsZY_A2gBNv6UU6hgFEexYYlENC0pcEIcEEd8OgBS3kfy9FiaIrkeDMW-9ji8LxHQJENOKvV63Yal4GTdzJQIekCjy2ybh_Xm4XFg90AyPJjK9NlGO-NbjZWMtNqvOQ0r9BOXm9SVyiRNbeKZLuXee-aUyRvT6nZ5Nrt3_lbiE-Y9lBzifpQj6Lw04Y7XEOupxFrlafrCq7WuU6',
    shortDescription:
      'Experimental poster composition exploring scale contrast, negative space, and geometric balance.',
    overview:
      'Personal demo study investigating how bold display typography can carry an entire visual composition without photography.',
    objectives:
      'Practice visual composition, kerning rhythm, and color contrast using minimal elements.',
    concept:
      'Treats letterforms as architectural shapes anchored by a strict underlying grid.',
    process:
      'Iterated typographic proportions in Adobe Illustrator and refined optical spacing.',
    presentation:
      'Framed as a minimalist gallery print study on warm alabaster paper.',
  },
];

/* icon values are lucide-react component keys, mapped in ServicesSection */
export const GRAPHIC_DESIGN_SERVICES: ServiceItem[] = [
  {
    title: 'Social media graphics',
    description: 'Creative and engaging visual designs for social media platforms.',
    icon: 'layout-grid',
  },
  {
    title: 'Poster and flyer design',
    description: 'Attractive promotional posters and flyers, print-ready.',
    icon: 'file-text',
  },
  {
    title: 'Banner design',
    description: 'Professional digital banners for different platforms.',
    icon: 'panel-top',
  },
  {
    title: 'Promotional graphics',
    description: 'Eye-catching promotional visuals for products and services.',
    icon: 'badge-percent',
  },
];

export const DIGITAL_MARKETING_SERVICES: ServiceItem[] = [
  {
    title: 'Social media marketing',
    description: 'Helping businesses improve their social media presence.',
    icon: 'share-2',
  },
  {
    title: 'Facebook page management',
    description: 'Managing and maintaining professional Facebook pages.',
    icon: 'thumbs-up',
  },
  {
    title: 'Digital content creation',
    description: 'Creating engaging content for digital platforms.',
    icon: 'pen-line',
  },
  {
    title: 'Basic SEO',
    description: 'Applying basic search engine optimization techniques.',
    icon: 'search',
  },
];

export const GRAPHIC_DESIGN_SKILLS = [
  'Visual composition',
  'Typography',
  'Color theory',
  'Layout design',
  'Creative design',
  'Social media design',
];

export const DIGITAL_MARKETING_SKILLS = [
  'Social media marketing',
  'Facebook page management',
  'Digital content creation',
  'Basic SEO',
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Understand',
    description: 'Understand the project goals and requirements.',
  },
  {
    number: '02',
    title: 'Research',
    description: 'Explore ideas, references, and creative inspiration.',
  },
  {
    number: '03',
    title: 'Plan',
    description: 'Organize the visual direction and content.',
  },
  {
    number: '04',
    title: 'Create',
    description: 'Develop creative designs and digital content.',
  },
  {
    number: '05',
    title: 'Refine',
    description: 'Improve the final output and deliver polished work.',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: 'Behance', href: 'https://www.behance.net/' },
  { label: 'Dribbble', href: 'https://dribbble.com/' },
  { label: 'Instagram', href: 'https://www.instagram.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Facebook', href: 'https://www.facebook.com/' },
];

export const CONTACT_EMAIL = 'nazninhasan2004@gmail.com';

/* Generated by RenderCV from cv/Naznin_Hasan_Tithy_CV.yaml — re-render, don't hand-edit the PDF */
export const RESUME_URL = '/resume.pdf';

export const TOOLS = ['Adobe Photoshop', 'Adobe Illustrator', 'Figma'];

/* Real values from Naznin_Hasan_Tithy_Master_CV.docx (Dec 2026) */
export const STATS = [
  { value: '1 mo', label: 'Data annotation experience' },
  { value: '4.75', label: 'HSC GPA' },
  { value: '3', label: 'Design tools — Photoshop, Illustrator, Figma' },
  { value: '12', label: 'Portfolio pieces' },
] as const;

export interface JourneyEntry {
  when: string;
  title: string;
  org?: string;
  description: string;
  isCurrent?: boolean;
}

export const JOURNEY_ENTRIES: JourneyEntry[] = [
  {
    when: 'Now, open to opportunities',
    title: 'Graphic designer and digital marketer',
    description:
      'Seeking entry-level roles and freelance projects in graphic design and digital marketing — Dhaka or remote, alongside my Honours studies.',
    isCurrent: true,
  },
  {
    when: 'Experience, 1 month',
    title: 'Data Annotator — Nimbus Project',
    description:
      'Project-based data annotation work: accuracy, consistency, and following structured task requirements in a digital project workflow.',
  },
  {
    when: 'Education, honours — third year',
    title: 'Islamic History and Culture',
    org: 'Chuadanga Government College',
    description:
      'Bachelor of Honours, ongoing. Studying history and culture deepens my appreciation for visual heritage, narrative context, and meaningful human communication.',
  },
  {
    when: 'Education',
    title: 'HSC and SSC',
    org: 'Chuadanga Government College · Jhinuk Secondary Girls High School',
    description: 'Higher Secondary Certificate — GPA 4.75. Secondary School Certificate — GPA 4.39.',
  },
];
