import { SPACES } from './discovery.js';
import { getAllBrandRoutes } from './brands.js';

export const CATEGORIES = [
  { id: 'all', slug: 'all', label: 'All' },
  {
    id: 'luxury-chandeliers',
    slug: 'luxury-chandeliers',
    label: 'Luxury Chandeliers'
  },
  {
    id: 'decorative-lights',
    slug: 'decorative-lights',
    label: 'Decorative Lights'
  },
  {
    id: 'architectural-led',
    slug: 'architectural-led',
    label: 'Architectural & LED'
  },
  {
    id: 'outdoor-commercial',
    slug: 'outdoor-commercial',
    label: 'Outdoor & Commercial'
  },
  {
    id: 'premium-fans',
    slug: 'premium-fans',
    label: 'Premium Fans'
  },
  {
    id: 'switches-modular',
    slug: 'switches-modular',
    label: 'Switches & Modular'
  }
];

export const BRAND_FILTERS = [
  'All Brands',
  'Rex Signature',
  'Havells',
  'Legrand',
  'Crompton',
  'Wipro',
  'Anchor',
  'Orient',
  'Goldmedal',
  'GM Modular'
];

export const PRODUCTS = [
  // 01. Luxury Chandeliers
  {
    slug: 'royal-crystal-chandelier',
    name: 'Royal Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Signature',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Crystal Chandeliers · Warm 3000K',
    popularity: 100,
    isNew: true,
    description:
      'Grand multi-arm crystal chandelier with warm candle-glow accents for double-height foyers and luxury living rooms.',
    image: '/images/hero-chandelier.jpg',
    imageSmall: '/images/hero-chandelier.jpg'
  },
  {
    slug: 'grand-statement-crystal-chandelier',
    name: 'Grand Statement Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Signature',
    spaces: ['living-room-lighting'],
    spec: 'Grand Statement · Custom Sizes',
    popularity: 98,
    isNew: true,
    description:
      'Architectural tiered crystal statement chandelier engineered for banquet halls, villas, and grand entrances.',
    image: '/images/hero-grand-chandelier.jpg',
    imageSmall: '/images/hero-grand-chandelier.jpg'
  },
  {
    slug: 'murano-blue-glass-chandelier',
    name: 'Artisan Blue Glass Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Signature',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Modern Chandeliers · Hand-Crafted Glass',
    popularity: 95,
    isNew: true,
    description:
      'Sculptural cobalt-blue textured glass chandelier with warm brass frame for contemporary luxury interiors.',
    image: '/images/hero-blue-glass-chandelier.jpg',
    imageSmall: '/images/hero-blue-glass-chandelier.jpg'
  },

  // 02. Decorative Lights
  {
    slug: 'brass-globe-orb-pendant',
    name: 'Brass Globe Orb Suspension',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Signature',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Pendant Lights · Frosted Milk Glass',
    popularity: 94,
    isNew: true,
    description:
      'Linear brushed-brass suspension with frosted milk-glass globes for dining tables, islands, and lounges.',
    image: '/images/hero-orb-chandelier.jpg',
    imageSmall: '/images/hero-orb-chandelier.jpg'
  },
  {
    slug: 'linear-branch-pendant-light',
    name: 'Linear Branch Pendant Light',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Signature',
    spaces: ['dining-room-lighting', 'bedroom-lighting'],
    spec: 'Pendant Lights · Warm Filament',
    popularity: 92,
    isNew: true,
    description:
      'Matte-black architectural branch suspension with ribbed warm glass bulbs for modern dining and living spaces.',
    image: '/images/hero-branch-pendant.jpg',
    imageSmall: '/images/hero-branch-pendant.jpg'
  },
  {
    slug: 'pleated-shade-wall-ceiling-series',
    name: 'Pleated Shade Designer Series',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Signature',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Decorative Ceiling & Wall Lights',
    popularity: 89,
    isNew: false,
    description:
      'Classic pleated fabric-shade luminaires with polished brass detailing for bedrooms, suites, and boutique lounges.',
    image: '/images/hero-shaded-chandelier.jpg',
    imageSmall: '/images/hero-shaded-chandelier.jpg'
  },

  // 03. Architectural & LED Lighting
  {
    slug: 'recessed-cob-spotlight-series',
    name: 'Deep-Glare Recessed COB Downlight',
    category: 'architectural-led',
    categoryLabel: 'Architectural & LED',
    brand: 'Crompton',
    spaces: ['living-room-lighting', 'kitchen-lighting', 'office-lighting'],
    spec: 'COB Lights · 7W–24W · CRI 90+',
    popularity: 90,
    isNew: false,
    description:
      'Precision deep-recessed COB spotlights and anti-glare LED panels for crisp architectural beam control.',
    image:
      'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=900&q=80',
    imageSmall:
      'https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=500&q=75'
  },
  {
    slug: 'linear-led-profile-surface-series',
    name: 'Linear LED Profile & Surface Lights',
    category: 'architectural-led',
    categoryLabel: 'Architectural & LED',
    brand: 'Havells',
    spaces: ['kitchen-lighting', 'office-lighting', 'living-room-lighting'],
    spec: 'LED Profiles · Recessed & Surface',
    popularity: 88,
    isNew: true,
    description:
      'Slim aluminum LED profiles, under-cabinet strips, and architectural surface lights for seamless ceiling lines.',
    image:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
    imageSmall:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=500&q=75'
  },

  // 04. Outdoor & Commercial Lighting
  {
    slug: 'ip66-commercial-flood-street-lights',
    name: 'IP66 Flood, Gate & Street Lights',
    category: 'outdoor-commercial',
    categoryLabel: 'Outdoor & Commercial',
    brand: 'Orient',
    spaces: ['outdoor-lighting'],
    spec: 'IP66 Weatherproof · 50W–400W',
    popularity: 86,
    isNew: false,
    description:
      'Heavy-duty IP66 LED floodlights, garden bollards, gate pillar lanterns, and street luminaires.',
    image: '/images/cat-outdoor-commercial.jpg',
    imageSmall: '/images/cat-outdoor-commercial.jpg'
  },

  // 05. Premium Fans
  {
    slug: 'designer-bldc-ceiling-fans',
    name: 'Designer BLDC & Decorative Fans',
    category: 'premium-fans',
    categoryLabel: 'Premium Fans',
    brand: 'Crompton',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: 'BLDC Silent Motor · Remote Control',
    popularity: 85,
    isNew: true,
    description:
      'Energy-saving BLDC ceiling fans and decorative fandelier-style fans with silent motors and modern finishes.',
    image: '/images/cat-premium-fans.jpg',
    imageSmall: '/images/cat-premium-fans.jpg'
  },

  // 06. Premium Switches & Modular Accessories
  {
    slug: 'modular-smart-switches-plates',
    name: 'Designer Modular & Smart Switches',
    category: 'switches-modular',
    categoryLabel: 'Switches & Modular',
    brand: 'Legrand',
    spaces: ['living-room-lighting', 'bedroom-lighting', 'office-lighting'],
    spec: 'Modular Plates · Smart & Touch',
    popularity: 84,
    isNew: true,
    description:
      'Glass & metallic modular switch plates, smart scene switches, and electrical accessories from Legrand, GM Modular, Goldmedal & Anchor.',
    image: '/images/cat-switches-modular.jpg',
    imageSmall: '/images/cat-switches-modular.jpg'
  }
];

export const STATIC_ROUTES = [
  '/',
  '/products',
  '/catalog',
  '/inspiration',
  '/about',
  '/contact',
  '/solutions/residential-lighting',
  '/solutions/architectural-lighting',
  '/solutions/wholesale-lighting'
];

export function getAllPrerenderRoutes() {
  const categoryRoutes = CATEGORIES.filter((c) => c.slug !== 'all').map(
    (c) => `/catalog/${c.slug}`
  );
  const roomRoutes = SPACES.map((s) => `/rooms/${s.slug}`);
  const productRoutes = PRODUCTS.map((p) => `/products/${p.slug}`);
  const brandRoutes = getAllBrandRoutes();
  return [...STATIC_ROUTES, ...categoryRoutes, ...roomRoutes, ...productRoutes, ...brandRoutes];
}
