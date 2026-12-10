export type GalleryFilter =
  | 'ALL DESIGNS'
  | 'FRENCH'
  | 'NUDE'
  | 'CHROME'
  | 'GLAM'
  | 'NAIL ART'
  | 'BOLD COLOURS';

export type NailShapeOption = 'Almond' | 'Coffin' | 'Square' | 'Oval' | 'Stiletto';
export type NailLengthOption = 'Short' | 'Medium' | 'Long';

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  description: string;
  startingPriceZar: number;
  priceLabel: string;
  duration: string;
  image?: string;
  illustrationVariant?:
    | 'acrylic'
    | 'gel-overlay'
    | 'nail-infills'
    | 'nail-removal';
  tagline: string;
}

export interface AddOnOption {
  id: string;
  name: string;
  priceZar: number;
  priceLabel: string;
}

export interface GalleryDesign {
  id: string;
  plateNumber: string;
  title: string;
  collection:
    | 'FRENCH ELEGANCE'
    | 'SOFT GLAM'
    | 'BOLD & BEAUTIFUL'
    | 'CHROME & GLAZE'
    | 'CREATIVE NAIL ART'
    | 'CLASSIC LUXURY';
  filters: GalleryFilter[];
  shape: NailShapeOption;
  finish: string;
  recommendedServiceId: string;
  estimatedPriceZar: number;
  aspect: 'portrait' | 'landscape' | 'square';
  image?: string;
  illustration?: {
    backdrop: string;
    accentColor: string;
    nailBase: string;
    nailTip?: string;
    style:
      | 'classic-french'
      | 'micro-french'
      | 'pink-french'
      | 'reverse-french'
      | 'nude-almond'
      | 'milky-white'
      | 'pink-chrome'
      | 'pearl-glaze'
      | 'burgundy-deep'
      | 'crimson-red'
      | 'obsidian-gloss'
      | 'chocolate-espresso'
      | 'silver-chrome'
      | 'gold-chrome'
      | 'glazed-donut'
      | 'iridescent-opal'
      | 'floral-vine'
      | 'rose-relief'
      | 'sculpted-3d'
      | 'rhinestone-halo'
      | 'nude-square'
      | 'classic-oval'
      | 'minimalist-line';
  };
}

export interface PriceListGroup {
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
    duration: string;
    priceLabel: string;
    serviceId?: string;
  }[];
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  serviceName: string;
  quote: string;
  outcome: string;
}

/**
 * CENTRAL BUSINESS CONFIGURATION
 * Update brand contact details, currency formatting, and fictional demonstration
 * ZAR pricing from this single file.
 */
export const STUDIO_CONFIG = {
  brandName: 'ROSÉ SUGARCOAT STUDIO',
  shortTitle: 'ROSÉ SUGARCOAT STUDIO | Luxury Nail Art',
  currencyCode: 'ZAR',
  currencySymbol: 'R',
  priceDisclaimer:
    'Prices displayed are demonstration prices and must be confirmed with the studio.',
  portfolioNote: 'Crafted as a luxury beauty showcase for R.M Digital.',
  locationLabel: 'Atelier Showroom · Constantia & Camps Bay Concept, Cape Town',
  addressLine1: '18A Willowbrook Courtyard, Constantia',
  addressLine2: 'Cape Town, 7806, South Africa',
  phoneDisplay: '+27 21 000 0482',
  whatsappNumber: '+27 82 000 0482',
  email: 'concierge@rosesugarcoat.example',
  instagramHandle: '@rosesugarcoat.studio',
  hours: [
    { days: 'Tuesday – Friday', time: '09:00 – 18:30' },
    { days: 'Saturday', time: '08:30 – 17:00' },
    { days: 'Sunday & Monday', time: 'By Private Appointment' },
  ],
  slogans: {
    heroKicker: 'POLISHED TO PERFECTION.',
    heroCaption: 'YOUR NAILS, YOUR SIGNATURE.',
    aboutQuote: 'AN ART FORM AT YOUR FINGERTIPS.',
    servicesInterlude: 'WHERE EVERY SET TELLS A STORY.',
    gallerySubSlogan: 'PRETTY IS AN ATTITUDE.',
    pricingSlogan: 'A LITTLE LUXURY AT YOUR FINGERTIPS.',
    testimonialsSlogan: 'CONFIDENCE STARTS WITH THE DETAILS.',
    bookingSlogan: 'YOUR MOMENT. YOUR STYLE. YOUR ROSÉ.',
    footerSlogan: 'THE FINISHING TOUCH TO EVERY LOOK.',
    marquee: [
      'BEAUTY IN EVERY DETAIL.',
      'POLISHED TO PERFECTION.',
      'LET YOUR NAILS DO THE TALKING.',
      'MADE TO BE NOTICED.',
      'EVERY DETAIL DESERVES TO SHINE.',
      'AN ART FORM AT YOUR FINGERTIPS.',
    ],
  },
  nailShapes: ['Almond', 'Coffin', 'Square', 'Oval', 'Stiletto'] as NailShapeOption[],
  nailLengths: ['Short', 'Medium', 'Long'] as NailLengthOption[],
  timeWindows: [
    'Morning (09:00 – 11:30)',
    'Midday (12:00 – 14:30)',
    'Afternoon (15:00 – 17:30)',
  ],
  services: [
    {
      id: 'acrylic-nails',
      number: '01',
      name: 'Acrylic Nails',
      description:
        'Beautifully sculpted extensions designed to create your preferred length, shape and style.',
      startingPriceZar: 350,
      priceLabel: 'From R350',
      duration: '90 min',
      image: '/src/assets/images/hero_rose_manicure_1796926699763.jpg',
      tagline: 'Sculpted architecture',
    },
    {
      id: 'gel-nails',
      number: '02',
      name: 'Gel Nails',
      description:
        'A polished, glossy finish for a sophisticated and effortlessly beautiful look.',
      startingPriceZar: 250,
      priceLabel: 'From R250',
      duration: '60 min',
      image: '/src/assets/images/about_hands_rose_1796926700173.jpg',
      tagline: 'Glass-like lustre',
    },
    {
      id: 'gel-overlay',
      number: '03',
      name: 'Gel Overlay',
      description:
        'A sleek, natural-looking enhancement designed to add a beautiful finish to your natural nails.',
      startingPriceZar: 220,
      priceLabel: 'From R220',
      duration: '55 min',
      illustrationVariant: 'gel-overlay',
      tagline: 'Strengthened natural beauty',
    },
    {
      id: 'french-tips',
      number: '04',
      name: 'French Tips',
      description:
        'A timeless classic with elegant detailing and a beautifully refined finish.',
      startingPriceZar: 300,
      priceLabel: 'From R300',
      duration: '75 min',
      image: '/src/assets/images/nail_french_elegance_1796926703930.jpg',
      tagline: 'Parisian precision',
    },
    {
      id: 'nail-art',
      number: '05',
      name: 'Nail Art',
      description:
        'Express your creativity with artistic details, patterns, textures and personalised designs.',
      startingPriceZar: 50,
      priceLabel: 'From R50 additional',
      duration: '+15–40 min',
      image: '/src/assets/images/nail_floral_art_1796926701147.jpg',
      tagline: 'Bespoke miniature couture',
    },
    {
      id: 'chrome-nails',
      number: '06',
      name: 'Chrome Nails',
      description:
        'Make a statement with luminous metallic finishes and sophisticated reflective effects.',
      startingPriceZar: 350,
      priceLabel: 'From R350',
      duration: '75 min',
      image: '/src/assets/images/nail_chrome_glaze_1796926700624.jpg',
      tagline: 'Luminous mirror glaze',
    },
    {
      id: 'nail-infills',
      number: '07',
      name: 'Nail Infills',
      description:
        'Maintain your existing nail set with a fresh, polished appearance.',
      startingPriceZar: 250,
      priceLabel: 'From R250',
      duration: '65 min',
      illustrationVariant: 'nail-infills',
      tagline: 'Seamless studio upkeep',
    },
    {
      id: 'nail-removal',
      number: '08',
      name: 'Nail Removal',
      description:
        'Professional removal enquiries for customers looking to change or refresh their nail set.',
      startingPriceZar: 100,
      priceLabel: 'From R100',
      duration: '30 min',
      illustrationVariant: 'nail-removal',
      tagline: 'Gentle conditioning care',
    },
  ] as ServiceItem[],
  addOns: [
    {
      id: 'addon-nail-art',
      name: 'Custom Nail Art Accents',
      priceZar: 50,
      priceLabel: '+R50',
    },
    {
      id: 'addon-chrome',
      name: 'Pearl or Champagne Chrome Glaze',
      priceZar: 80,
      priceLabel: '+R80',
    },
    {
      id: 'addon-french',
      name: 'Micro French Tip Detailing',
      priceZar: 60,
      priceLabel: '+R60',
    },
    {
      id: 'addon-removal',
      name: 'Pre-Service Gentle Soak-Off',
      priceZar: 100,
      priceLabel: '+R100',
    },
  ] as AddOnOption[],
  priceListGroups: [
    {
      title: 'Sculpted Extensions & Gel Foundations',
      subtitle: 'Architectural shaping paired with high-shine Parisian builder gels',
      items: [
        {
          name: 'Acrylic Sculpted Full Set',
          detail: 'Custom tip or form extension in Almond, Coffin, Square, Oval, or Stiletto',
          duration: '90 min',
          priceLabel: 'From R350',
          serviceId: 'acrylic-nails',
        },
        {
          name: 'Signature Gel Nails',
          detail: 'High-gloss colour finish with cuticle refinement and nourishing rose oil',
          duration: '60 min',
          priceLabel: 'From R250',
          serviceId: 'gel-nails',
        },
        {
          name: 'Natural Gel Overlay',
          detail: 'Flexible builder base designed to reinforce natural nail length',
          duration: '55 min',
          priceLabel: 'From R220',
          serviceId: 'gel-overlay',
        },
      ],
    },
    {
      title: 'Signature Finishes & Bespoke Artistry',
      subtitle: 'Hand-painted micro details, mirror glazes, and luminous French work',
      items: [
        {
          name: 'Classic & Micro French Tips',
          detail: 'Sheer blush base with razor-fine smile lines in ivory, rose, or espresso',
          duration: '75 min',
          priceLabel: 'From R300',
          serviceId: 'french-tips',
        },
        {
          name: 'Luminous Chrome & Glazed Sets',
          detail: 'Champagne mirror, silver sheen, or pearl glazed finish over sculpted gel',
          duration: '75 min',
          priceLabel: 'From R350',
          serviceId: 'chrome-nails',
        },
        {
          name: 'Bespoke Nail Art Add-On',
          detail: 'Hand-drawn florals, 3D gel texture, gold leaf, or crystal placement',
          duration: '+15–40 min',
          priceLabel: 'From R50 additional',
          serviceId: 'nail-art',
        },
      ],
    },
    {
      title: 'Maintenance & Gentle Care',
      subtitle: 'Preserving nail plate health between signature appointments',
      items: [
        {
          name: 'Studio Nail Infill & Rebalance',
          detail: 'Apex refresh, seamless regrowth blending, and fresh topcoat seal',
          duration: '65 min',
          priceLabel: 'From R250',
          serviceId: 'nail-infills',
        },
        {
          name: 'Gentle Soak-Off & Conditioning',
          detail: 'Safe removal followed by keratin buffing and botanical cuticle balm',
          duration: '30 min',
          priceLabel: 'From R100',
          serviceId: 'nail-removal',
        },
      ],
    },
  ] as PriceListGroup[],
  galleryFilters: [
    'ALL DESIGNS',
    'FRENCH',
    'NUDE',
    'CHROME',
    'GLAM',
    'NAIL ART',
    'BOLD COLOURS',
  ] as GalleryFilter[],
  galleryDesigns: [
    // 1. FRENCH ELEGANCE (4 distinct designs)
    {
      id: 'gal-01',
      plateNumber: 'Plate 01',
      title: 'Parisian Micro French',
      collection: 'FRENCH ELEGANCE',
      filters: ['ALL DESIGNS', 'FRENCH', 'NUDE'],
      shape: 'Oval',
      finish: 'Sheer rose-water base with whisper-thin ivory tips',
      recommendedServiceId: 'french-tips',
      estimatedPriceZar: 300,
      aspect: 'landscape',
      image: '/src/assets/images/nail_french_elegance_1796926703930.jpg',
    },
    {
      id: 'gal-02',
      plateNumber: 'Plate 02',
      title: 'Dusty Rose French',
      collection: 'FRENCH ELEGANCE',
      filters: ['ALL DESIGNS', 'FRENCH', 'GLAM'],
      shape: 'Almond',
      finish: 'Milky nude builder base with #C98F9A dusty-rose tips',
      recommendedServiceId: 'french-tips',
      estimatedPriceZar: 320,
      aspect: 'portrait',
      illustration: {
        backdrop: '#F6E5E7',
        accentColor: '#D6B77B',
        nailBase: '#F7E9E7',
        nailTip: '#C98F9A',
        style: 'pink-french',
      },
    },
    {
      id: 'gal-03',
      plateNumber: 'Plate 03',
      title: 'Champagne Reverse French',
      collection: 'FRENCH ELEGANCE',
      filters: ['ALL DESIGNS', 'FRENCH', 'CHROME', 'GLAM'],
      shape: 'Coffin',
      finish: 'Warm cream veil framed by a molten champagne-gold cuticle cuff',
      recommendedServiceId: 'french-tips',
      estimatedPriceZar: 340,
      aspect: 'square',
      illustration: {
        backdrop: '#E9D9CC',
        accentColor: '#D6B77B',
        nailBase: '#F8EFEA',
        nailTip: '#D6B77B',
        style: 'reverse-french',
      },
    },
    {
      id: 'gal-04',
      plateNumber: 'Plate 04',
      title: 'Atelier Classic French',
      collection: 'FRENCH ELEGANCE',
      filters: ['ALL DESIGNS', 'FRENCH', 'NUDE'],
      shape: 'Square',
      finish: 'Sculpted soft-square silhouette with crisp porcelain tips',
      recommendedServiceId: 'french-tips',
      estimatedPriceZar: 300,
      aspect: 'portrait',
      illustration: {
        backdrop: '#FFF9F3',
        accentColor: '#C98F9A',
        nailBase: '#F3D8D8',
        nailTip: '#FFFFFF',
        style: 'classic-french',
      },
    },

    // 2. SOFT GLAM (4 distinct designs)
    {
      id: 'gal-05',
      plateNumber: 'Plate 05',
      title: 'Rosewater Satin Almond',
      collection: 'SOFT GLAM',
      filters: ['ALL DESIGNS', 'NUDE', 'GLAM'],
      shape: 'Almond',
      finish: 'Translucent petal-blush acrylics touched with 24k gold leaf',
      recommendedServiceId: 'acrylic-nails',
      estimatedPriceZar: 400,
      aspect: 'portrait',
      image: '/src/assets/images/hero_rose_manicure_1796926699763.jpg',
    },
    {
      id: 'gal-06',
      plateNumber: 'Plate 06',
      title: 'Milky Silk Veil',
      collection: 'SOFT GLAM',
      filters: ['ALL DESIGNS', 'NUDE', 'GLAM'],
      shape: 'Oval',
      finish: 'Cloudy alabaster builder gel with high-refraction topcoat',
      recommendedServiceId: 'gel-overlay',
      estimatedPriceZar: 240,
      aspect: 'square',
      illustration: {
        backdrop: '#F3E8E2',
        accentColor: '#D6B77B',
        nailBase: '#FAF5F0',
        style: 'milky-white',
      },
    },
    {
      id: 'gal-07',
      plateNumber: 'Plate 07',
      title: 'Soft Pink Chrome Silk',
      collection: 'SOFT GLAM',
      filters: ['ALL DESIGNS', 'CHROME', 'GLAM'],
      shape: 'Almond',
      finish: 'Blush-toned velvet base sealed in rose-quartz mirror dust',
      recommendedServiceId: 'chrome-nails',
      estimatedPriceZar: 350,
      aspect: 'portrait',
      illustration: {
        backdrop: '#572B3A',
        accentColor: '#D6B77B',
        nailBase: '#E3B6C0',
        style: 'pink-chrome',
      },
    },
    {
      id: 'gal-08',
      plateNumber: 'Plate 08',
      title: 'Nacre Pearl Drop',
      collection: 'SOFT GLAM',
      filters: ['ALL DESIGNS', 'GLAM', 'NUDE'],
      shape: 'Oval',
      finish: 'Iridescent freshwater-pearl sheen with micro pearl accents',
      recommendedServiceId: 'gel-nails',
      estimatedPriceZar: 290,
      aspect: 'landscape',
      illustration: {
        backdrop: '#E9D9CC',
        accentColor: '#FFF9F3',
        nailBase: '#F2E5E2',
        style: 'pearl-glaze',
      },
    },

    // 3. BOLD & BEAUTIFUL (4 distinct designs)
    {
      id: 'gal-09',
      plateNumber: 'Plate 09',
      title: 'Cabernet Velvet Glass',
      collection: 'BOLD & BEAUTIFUL',
      filters: ['ALL DESIGNS', 'BOLD COLOURS', 'GLAM'],
      shape: 'Almond',
      finish: 'Deep burgundy #572B3A gel manicure with mirror evening gloss',
      recommendedServiceId: 'gel-nails',
      estimatedPriceZar: 280,
      aspect: 'landscape',
      image: '/src/assets/images/nail_burgundy_glam_1796926700329.jpg',
    },
    {
      id: 'gal-10',
      plateNumber: 'Plate 10',
      title: 'Rouge Couture Stiletto',
      collection: 'BOLD & BEAUTIFUL',
      filters: ['ALL DESIGNS', 'BOLD COLOURS', 'GLAM'],
      shape: 'Stiletto',
      finish: 'Saturated crimson lacquer with sculpted high-apex profile',
      recommendedServiceId: 'acrylic-nails',
      estimatedPriceZar: 380,
      aspect: 'portrait',
      illustration: {
        backdrop: '#33252A',
        accentColor: '#D6B77B',
        nailBase: '#8C1D2E',
        style: 'crimson-red',
      },
    },
    {
      id: 'gal-11',
      plateNumber: 'Plate 11',
      title: 'Noir Onyx Lacquer',
      collection: 'BOLD & BEAUTIFUL',
      filters: ['ALL DESIGNS', 'BOLD COLOURS'],
      shape: 'Coffin',
      finish: 'Liquid-obsidian high-shine gel with subtle gold filament',
      recommendedServiceId: 'gel-nails',
      estimatedPriceZar: 270,
      aspect: 'square',
      illustration: {
        backdrop: '#E9D9CC',
        accentColor: '#D6B77B',
        nailBase: '#1F181B',
        style: 'obsidian-gloss',
      },
    },
    {
      id: 'gal-12',
      plateNumber: 'Plate 12',
      title: 'Ganache Espresso Glaze',
      collection: 'BOLD & BEAUTIFUL',
      filters: ['ALL DESIGNS', 'BOLD COLOURS', 'NUDE'],
      shape: 'Square',
      finish: 'Rich dark-chocolate neutral with warm tortoiseshell depth',
      recommendedServiceId: 'gel-nails',
      estimatedPriceZar: 260,
      aspect: 'portrait',
      illustration: {
        backdrop: '#F6E5E7',
        accentColor: '#D6B77B',
        nailBase: '#4B302E',
        style: 'chocolate-espresso',
      },
    },

    // 4. CHROME & GLAZE (4 distinct designs)
    {
      id: 'gal-13',
      plateNumber: 'Plate 13',
      title: 'Champagne Mirror Glaze',
      collection: 'CHROME & GLAZE',
      filters: ['ALL DESIGNS', 'CHROME', 'GLAM'],
      shape: 'Almond',
      finish: 'Molten champagne-gold chrome powder over sculpted almond gel',
      recommendedServiceId: 'chrome-nails',
      estimatedPriceZar: 350,
      aspect: 'landscape',
      image: '/src/assets/images/nail_chrome_glaze_1796926700624.jpg',
    },
    {
      id: 'gal-14',
      plateNumber: 'Plate 14',
      title: 'Sterling Liquid Chrome',
      collection: 'CHROME & GLAZE',
      filters: ['ALL DESIGNS', 'CHROME'],
      shape: 'Coffin',
      finish: 'Cool liquid-silver mirror coating with crisp beveled edges',
      recommendedServiceId: 'chrome-nails',
      estimatedPriceZar: 350,
      aspect: 'portrait',
      illustration: {
        backdrop: '#33252A',
        accentColor: '#E5E7EB',
        nailBase: '#C8CDD3',
        style: 'silver-chrome',
      },
    },
    {
      id: 'gal-15',
      plateNumber: 'Plate 15',
      title: 'Porcelain Glazed Donut',
      collection: 'CHROME & GLAZE',
      filters: ['ALL DESIGNS', 'CHROME', 'NUDE'],
      shape: 'Almond',
      finish: 'Sheer peach-ivory base rubbed with luminous pearl glaze',
      recommendedServiceId: 'chrome-nails',
      estimatedPriceZar: 350,
      aspect: 'square',
      illustration: {
        backdrop: '#FFF9F3',
        accentColor: '#D6B77B',
        nailBase: '#F7E7DF',
        style: 'glazed-donut',
      },
    },
    {
      id: 'gal-16',
      plateNumber: 'Plate 16',
      title: 'Rose Opal Iridescence',
      collection: 'CHROME & GLAZE',
      filters: ['ALL DESIGNS', 'CHROME', 'GLAM'],
      shape: 'Oval',
      finish: 'Duochrome rose-champagne shift catching candlelight',
      recommendedServiceId: 'chrome-nails',
      estimatedPriceZar: 360,
      aspect: 'portrait',
      illustration: {
        backdrop: '#572B3A',
        accentColor: '#D6B77B',
        nailBase: '#DFB6C4',
        style: 'iridescent-opal',
      },
    },

    // 5. CREATIVE NAIL ART (4 distinct designs)
    {
      id: 'gal-17',
      plateNumber: 'Plate 17',
      title: 'Jardin de Roses & Gold Leaf',
      collection: 'CREATIVE NAIL ART',
      filters: ['ALL DESIGNS', 'NAIL ART', 'GLAM'],
      shape: 'Almond',
      finish: 'Hand-painted miniature dusty roses with pressed 24k gold flake',
      recommendedServiceId: 'nail-art',
      estimatedPriceZar: 410,
      aspect: 'landscape',
      image: '/src/assets/images/nail_floral_art_1796926701147.jpg',
    },
    {
      id: 'gal-18',
      plateNumber: 'Plate 18',
      title: '3D Sculpted Dewdrop Rose',
      collection: 'CREATIVE NAIL ART',
      filters: ['ALL DESIGNS', 'NAIL ART', 'GLAM'],
      shape: 'Almond',
      finish: 'Raised clear builder-gel petal reliefs over muted mauve silk',
      recommendedServiceId: 'nail-art',
      estimatedPriceZar: 420,
      aspect: 'portrait',
      illustration: {
        backdrop: '#F6E5E7',
        accentColor: '#572B3A',
        nailBase: '#DFBFC7',
        style: 'sculpted-3d',
      },
    },
    {
      id: 'gal-19',
      plateNumber: 'Plate 19',
      title: 'Botanical Petal Sketch',
      collection: 'CREATIVE NAIL ART',
      filters: ['ALL DESIGNS', 'NAIL ART', 'NUDE'],
      shape: 'Oval',
      finish: 'Fine espresso and dusty-rose botanical linework on sheer ivory',
      recommendedServiceId: 'nail-art',
      estimatedPriceZar: 350,
      aspect: 'square',
      illustration: {
        backdrop: '#E9D9CC',
        accentColor: '#572B3A',
        nailBase: '#F7EDE6',
        style: 'floral-vine',
      },
    },
    {
      id: 'gal-20',
      plateNumber: 'Plate 20',
      title: 'Crystal Halo Atelier',
      collection: 'CREATIVE NAIL ART',
      filters: ['ALL DESIGNS', 'NAIL ART', 'GLAM'],
      shape: 'Coffin',
      finish: 'Micro-pavé crystal cuticle arches on blush-nude acrylic',
      recommendedServiceId: 'nail-art',
      estimatedPriceZar: 430,
      aspect: 'portrait',
      illustration: {
        backdrop: '#33252A',
        accentColor: '#D6B77B',
        nailBase: '#D9A7B2',
        style: 'rhinestone-halo',
      },
    },

    // 6. CLASSIC LUXURY (2 additional timeless staples -> 22 designs total!)
    {
      id: 'gal-21',
      plateNumber: 'Plate 21',
      title: 'Cashmere Nude Square',
      collection: 'CLASSIC LUXURY',
      filters: ['ALL DESIGNS', 'NUDE'],
      shape: 'Square',
      finish: 'Warm beige-blush soft square overlay for everyday refinement',
      recommendedServiceId: 'gel-overlay',
      estimatedPriceZar: 220,
      aspect: 'square',
      illustration: {
        backdrop: '#FFF9F3',
        accentColor: '#B58C9B',
        nailBase: '#E5CFC6',
        style: 'nude-square',
      },
    },
    {
      id: 'gal-22',
      plateNumber: 'Plate 22',
      title: 'Minimalist Gold Thread',
      collection: 'CLASSIC LUXURY',
      filters: ['ALL DESIGNS', 'NUDE', 'NAIL ART'],
      shape: 'Oval',
      finish: 'Single hair-thin champagne-gold vertical line on sheer blush',
      recommendedServiceId: 'gel-nails',
      estimatedPriceZar: 300,
      aspect: 'landscape',
      illustration: {
        backdrop: '#F6E5E7',
        accentColor: '#D6B77B',
        nailBase: '#F3DFDC',
        style: 'minimalist-line',
      },
    },
  ] as GalleryDesign[],
  testimonials: [
    {
      id: 'test-01',
      clientName: 'Amélie Van Der Merwe',
      clientRole: 'Bridal Editorial Stylist, Cape Town',
      serviceName: 'Parisian Micro French & 24k Gold Leaf',
      quote:
        'Before a three-day editorial bridal shoot, my hands needed to look luminous in close-up daylight frames without feeling heavy.',
      outcome:
        'The micro French overlay lasted seamlessly for four weeks with zero lifting, and every photographer asked who sculpted my set.',
    },
    {
      id: 'test-02',
      clientName: 'Thandiwe Mokoena',
      clientRole: 'Creative Director, Johannesburg & Constantia',
      serviceName: 'Cabernet Velvet Gel & Custom Almond Shaping',
      quote:
        'Most salons rush cuticle prep and leave uneven apexes. At ROSÉ SUGARCOAT STUDIO, every nail feels balanced like fine jewellery.',
      outcome:
        'My deep burgundy almond set kept its glass-like shine through back-to-back client launches and travel.',
    },
    {
      id: 'test-03',
      clientName: 'Claire Vermeulen',
      clientRole: 'Luxury Jewellery Buyer, Sea Point',
      serviceName: 'Champagne Mirror Chrome & Builder Overlay',
      quote:
        'I needed a radiant neutral chrome that complemented rose-gold pieces without overpowering delicate rings.',
      outcome:
        'The champagne glaze caught the light effortlessly—subtle, expensive, and genuinely restorative for my natural nails underneath.',
    },
  ] as TestimonialItem[],
};
