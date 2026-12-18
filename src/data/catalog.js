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
  'Rex Lights',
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
    slug: 'champagne-crystal-ring-chandelier',
    name: 'Champagne Crystal Ring Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Champagne Gold & K9 Crystal · Warm 3000K LED',
    popularity: 105,
    isNew: true,
    description:
      'Circular champagne-gold ring chandelier studded with faceted outer crystal teardrops, warm LED crystal-beaded loops, and a cascading multi-tier prism center.',
    image: '/images/luxury-crystal-ring-chandelier.jpg',
    imageSmall: '/images/luxury-crystal-ring-chandelier.jpg'
  },
  {
    slug: 'luxury-cascading-crystal-chandelier',
    name: 'Luxury Cascading Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Amber & Clear Crystal Drops · Recessed Warm LED',
    popularity: 104,
    isNew: true,
    description:
      'Sculptural cascading chandelier featuring hundreds of amber and clear crystal raindrops suspended from a brushed champagne canopy with recessed warm LEDs.',
    image: '/images/luxury-cascading-crystal-chandelier.jpg',
    imageSmall: '/images/luxury-cascading-crystal-chandelier.jpg'
  },
  {
    slug: 'royal-black-gold-crystal-chandelier',
    name: 'Royal Black & Gold Cascading Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Matte Black & Gold · Tiered K9 Crystal',
    popularity: 103,
    isNew: true,
    description:
      'Architectural matte-black and brushed-gold crown chandelier with multi-tiered faceted crystal prisms casting a warm, dramatic glow.',
    image: '/images/royal-black-gold-crystal-chandelier.jpg',
    imageSmall: '/images/royal-black-gold-crystal-chandelier.jpg'
  },
  {
    slug: 'spiral-crescent-crystal-chandelier',
    name: 'Spiral Crescent Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Interlocking Crystal Rings · Warm 3000K LED',
    popularity: 102,
    isNew: true,
    description:
      'Grand interlocking spiral and crescent crystal-ring chandelier with cascading teardrop strands, crafted for double-height foyers and banquet halls.',
    image: '/images/spiral-crescent-crystal-chandelier.jpg',
    imageSmall: '/images/spiral-crescent-crystal-chandelier.jpg'
  },
  {
    slug: 'spherical-crystal-flush-mount-chandelier',
    name: 'Spherical Crystal Flush Mount Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Polished Gold Canopy · Suspended Crystal Orb',
    popularity: 101,
    isNew: true,
    description:
      'Flush-mount polished gold LED canopy suspending hundreds of faceted crystal spheres in a luminous 3D orb, ideal for modern living and dining spaces.',
    image: '/images/spherical-crystal-flush-mount-chandelier.jpg',
    imageSmall: '/images/spherical-crystal-flush-mount-chandelier.jpg'
  },
  {
    slug: 'modern-geometric-black-globe-chandelier',
    name: 'Modern Geometric Black Globe Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Matte Black Frame · 13 Amber Glass Globes',
    popularity: 100,
    isNew: true,
    description:
      'Architectural 13-light geometric matte-black rod chandelier with warm amber-tinted glass globes for contemporary dining rooms and living spaces.',
    image: '/images/modern-geometric-black-globe-chandelier.jpg',
    imageSmall: '/images/modern-geometric-black-globe-chandelier.jpg'
  },
  {
    slug: 'jodha-palace-grand-chandelier',
    name: 'Jodha Palace Grand Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Royal Gold & Crystal · Multi-Tier Candle',
    popularity: 99,
    isNew: true,
    description:
      'Regal multi-tier royal gold and crystal palace chandelier with ornate candle-style arms and cascading crystal drops for grand foyers and banquet halls.',
    image: '/images/jodha-palace-grand-chandelier.jpg',
    imageSmall: '/images/jodha-palace-grand-chandelier.jpg'
  },
  {
    slug: 'devils-advocate-fan',
    name: "Devil's Advocate Designer Fan",
    category: 'premium-fans',
    categoryLabel: 'Premium Fans',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: 'Sculpted Walnut Blades · Whisper-Quiet BLDC',
    popularity: 98,
    isNew: true,
    description:
      'Aerodynamic 3-blade sculpted walnut wood ceiling fan with a matte-black flush-mount motor housing for luxury villas and contemporary living spaces.',
    image: '/images/devils-advocate-fan.jpg',
    imageSmall: '/images/devils-advocate-fan.jpg'
  },
  {
    slug: 'rosy-glow-chandelier',
    name: 'Rosy Glow Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Blush Pleated Shades · Rose-Gold & Crystal',
    popularity: 97,
    isNew: true,
    description:
      'Romantic multi-arm chandelier featuring blush-pink pleated fabric shades, rose-pink glass bobeches, rose-gold curved arms, and faceted crystal drops.',
    image: '/images/rosy-glow-chandelier.jpg',
    imageSmall: '/images/rosy-glow-chandelier.jpg'
  },
  {
    slug: 'azure-blue-crystal-tiered-chandelier',
    name: 'Azure Blue Crystal Tiered Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Artisan Azure Glass · Brushed Brass',
    popularity: 96,
    isNew: true,
    description:
      'Tiered Murano-style azure blue textured glass chandelier suspended on a brushed brass chain, casting a serene oceanic glow.',
    image: '/images/azure-blue-crystal-tiered-chandelier.jpg',
    imageSmall: '/images/azure-blue-crystal-tiered-chandelier.jpg'
  },
  {
    slug: 'banquet-grand-crystal-chandelier',
    name: 'Banquet Grand Tiered Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['hospitality-lighting', 'commercial-lighting'],
    spec: 'Custom Banquet Scale · Stepped K9 Crystal',
    popularity: 95,
    isNew: true,
    description:
      'Monumental stepped rectangular crystal chandelier engineered for grand banquet halls, convention foyers, and luxury hospitality ceilings.',
    image: '/images/banquet-grand-crystal-chandelier.jpg',
    imageSmall: '/images/banquet-grand-crystal-chandelier.jpg'
  },
  {
    slug: 'ice-crystal-brass-wall-sconce',
    name: 'Ice-Glass & Bubble Crystal Brass Wall Sconce',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Wall Lights · Brushed Brass & Bubble Crystal',
    popularity: 93,
    isNew: true,
    description:
      'Brushed-brass wall sconce pairing a textured ice-glass tapered shade with an illuminated bubble-crystal cylinder drop.',
    image: '/images/ice-crystal-brass-wall-sconce.jpg',
    imageSmall: '/images/ice-crystal-brass-wall-sconce.jpg'
  },
  {
    slug: 'panda-rope-edison-pendant',
    name: 'Panda Hanging Rope Edison Pendant Light',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Pendant Lights · Jute Rope & 2700K Edison',
    popularity: 99,
    isNew: true,
    description:
      'Playful sculpted panda figurine hanging on a natural jute rope with vine leaves and a warm 2700K Edison filament bulb for cafés, lounges, and kids’ rooms.',
    image: '/images/panda-rope-edison-pendant.jpg',
    imageSmall: '/images/panda-rope-edison-pendant.jpg'
  },
  {
    slug: 'black-shade-beaded-brass-wall-sconce',
    name: 'Matte Black Shade & Beaded Brass Wall Sconce',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Wall Lights · Brushed Brass & Matte Black',
    popularity: 92,
    isNew: true,
    description:
      'Brushed-brass beaded-stem wall sconce topped with a tall matte-black tapered shade casting a warm 2700K up-and-down glow.',
    image: '/images/black-shade-beaded-brass-wall-sconce.jpg',
    imageSmall: '/images/black-shade-beaded-brass-wall-sconce.jpg'
  },
  {
    slug: 'curved-gold-ribbed-crystal-wall-sconce',
    name: 'Curved Gold Ribbed Crystal Globe Wall Sconce',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Wall Lights · Polished Gold & Ribbed Crystal',
    popularity: 93,
    isNew: true,
    description:
      'Curved polished-gold arm wall sconce suspending a ribbed crystal-glass globe shade with a gold center band and warm 3000K glow.',
    image: '/images/curved-gold-ribbed-crystal-wall-sconce.jpg',
    imageSmall: '/images/curved-gold-ribbed-crystal-wall-sconce.jpg'
  },
  {
    slug: 'twin-diamond-led-wall-sconce',
    name: 'Twin-Diamond Gold LED Wall Sconce',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Wall Lights · Polished Gold & Acrylic LED',
    popularity: 92,
    isNew: true,
    description:
      'Modern twin-diamond LED wall and vanity sconce with polished gold backplate and warm 3000K diffused acrylic frames.',
    image: '/images/twin-diamond-led-wall-sconce.jpg',
    imageSmall: '/images/twin-diamond-led-wall-sconce.jpg'
  },
  {
    slug: 'golden-feather-wing-wall-sconce',
    name: 'Golden Feather-Wing LED Wall Sconce',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Wall Lights · Brushed Gold & Edge-Lit Acrylic',
    popularity: 93,
    isNew: true,
    description:
      'Sculptural brushed-gold feather-wing LED wall sconce with warm 3000K edge-lit acrylic vanes for feature walls and bedside lighting.',
    image: '/images/golden-feather-wing-wall-sconce.jpg',
    imageSmall: '/images/golden-feather-wing-wall-sconce.jpg'
  },
  {
    slug: 'brass-wire-cage-globe-pendant',
    name: 'Brushed Brass Wire-Cage Globe Pendant Light',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'kitchen-lighting'],
    spec: 'Pendant Lights · Brushed Brass & Opal Globe',
    popularity: 92,
    isNew: true,
    description:
      'Minimalist brushed-brass flared wire-cage pendant light housing a glowing frosted opal glass globe for dining tables and kitchen islands.',
    image: '/images/brass-wire-cage-globe-pendant.jpg',
    imageSmall: '/images/brass-wire-cage-globe-pendant.jpg'
  },
  {
    slug: 'sculptural-brass-disc-wall-sconce',
    name: 'Sculptural Brass & Textured Glass Disc Wall Sconce',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Wall Lights · Brushed Brass & Textured Glass',
    popularity: 93,
    isNew: true,
    description:
      'Architectural brushed-brass wall sconce featuring a textured clear-glass backlit disc and an angled frosted cylinder shade.',
    image: '/images/sculptural-brass-disc-wall-sconce.jpg',
    imageSmall: '/images/sculptural-brass-disc-wall-sconce.jpg'
  },
  {
    slug: 'premium-die-cast-led-street-light',
    name: 'Premium Die-Cast Aluminium LED Street Light',
    category: 'outdoor-commercial',
    categoryLabel: 'Outdoor & Commercial',
    brand: 'Rex Lights',
    spaces: ['outdoor-lighting', 'commercial-lighting'],
    spec: 'Pole-Mount Street Light · IP66 Die-Cast',
    popularity: 91,
    isNew: true,
    description:
      'Heavy-duty IP66 die-cast aluminium pole-mount LED street light with finned heat-sink housing and high-efficiency optical lens array.',
    image: '/images/premium-die-cast-led-street-light.jpg',
    imageSmall: '/images/premium-die-cast-led-street-light.jpg'
  },
  {
    slug: 'modern-cylindrical-cob-spotlight',
    name: 'Modern Cylindrical COB LED Spotlight',
    category: 'architectural-led',
    categoryLabel: 'Architectural & LED',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'commercial-lighting'],
    spec: 'Surface Cylinder COB · Matte Black · 3000K',
    popularity: 92,
    isNew: true,
    description:
      'Sleek matte-black cylindrical surface-mounted COB LED spotlight with anti-glare reflector and warm 3000K architectural beam.',
    image: '/images/modern-cylindrical-cob-spotlight.jpg',
    imageSmall: '/images/modern-cylindrical-cob-spotlight.jpg'
  },
  {
    slug: 'deep-recessed-cob-downlight',
    name: 'Deep Recessed Anti-Glare COB LED Downlight',
    category: 'architectural-led',
    categoryLabel: 'Architectural & LED',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'commercial-lighting'],
    spec: 'Deep Baffle COB · Warm 3000K · CRI 90+',
    popularity: 93,
    isNew: true,
    description:
      'Architectural deep-recessed anti-glare COB LED downlight with matte-white trim, black baffle reflector, and focused 3000K beam.',
    image: '/images/deep-recessed-cob-downlight.jpg',
    imageSmall: '/images/deep-recessed-cob-downlight.jpg'
  },
  {
    slug: 'slim-linear-led-profile-light',
    name: 'Slim Linear LED Profile Light',
    category: 'architectural-led',
    categoryLabel: 'Architectural & LED',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'commercial-lighting'],
    spec: 'Aluminum LED Profile · Warm 3000K Diffused',
    popularity: 92,
    isNew: true,
    description:
      'Slim architectural aluminum linear LED profile light with seamless warm 3000K diffused illumination for ceilings, walls, and coves.',
    image: '/images/slim-linear-led-profile-light.jpg',
    imageSmall: '/images/slim-linear-led-profile-light.jpg'
  },
  {
    slug: 'orient-compact-room-heater',
    name: 'Orient Electric Compact Room Heater',
    category: 'premium-fans',
    categoryLabel: 'Premium Fans',
    brand: 'Orient',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Dual-Knob Thermostat · Compact Portable',
    popularity: 90,
    isNew: true,
    description:
      'Compact matte-white Orient Electric fan room heater with dual thermostat control knobs and rapid warm-air circulation.',
    image: '/images/orient-compact-room-heater.jpg',
    imageSmall: '/images/orient-compact-room-heater.jpg'
  },
  {
    slug: 'royal-venetian-murano-chandelier',
    name: 'Royal Venetian Murano Floral Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'hospitality-lighting'],
    spec: 'Venetian Murano Glass · Double-Height Crystal',
    popularity: 98,
    isNew: true,
    description:
      'Monumental Venetian Murano-style floral chandelier with cobalt-blue, white, and black glass blossoms and a faceted crystal bowl.',
    image: '/images/royal-venetian-murano-chandelier.jpg',
    imageSmall: '/images/royal-venetian-murano-chandelier.jpg'
  },
  {
    slug: 'teddy-bear-wall-shelf-light',
    name: 'Circular LED Teddy Bear Display Wall Shelf Light',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting'],
    spec: 'Kids Wall Lights · Warm LED Ring & Wood Shelf',
    popularity: 93,
    isNew: true,
    description:
      'Playful circular matte-black LED ring wall sconce with a warm wooden shelf and two teddy bear figurines for kids’ bedrooms and nurseries.',
    image: '/images/teddy-bear-wall-shelf-light.jpg',
    imageSmall: '/images/teddy-bear-wall-shelf-light.jpg'
  },
  {
    slug: 'royal-ruby-red-crystal-chandelier',
    name: 'Royal Ruby Red Multi-Tier Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Ruby Red Shades · Clear & Red K9 Crystal',
    popularity: 98,
    isNew: true,
    description:
      'Grand multi-tier ruby-red shaded crystal chandelier with clear & red glass scroll arms and cascading faceted crystal drops.',
    image: '/images/royal-ruby-red-crystal-chandelier.jpg',
    imageSmall: '/images/royal-ruby-red-crystal-chandelier.jpg'
  },
  {
    slug: 'royal-cobalt-blue-murano-chandelier',
    name: 'Royal Cobalt Blue Murano Glass Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Cobalt Murano Glass · Clear K9 Crystal',
    popularity: 97,
    isNew: true,
    description:
      'Ornate cobalt-blue Murano-style glass chandelier with ribbed curved arms, warm gold candle sleeves, and faceted crystal drops.',
    image: '/images/royal-cobalt-blue-murano-chandelier.jpg',
    imageSmall: '/images/royal-cobalt-blue-murano-chandelier.jpg'
  },
  {
    slug: 'imperial-palace-crystal-chandelier',
    name: 'Imperial Palace Multi-Tier Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'hospitality-lighting'],
    spec: 'Multi-Tier Palace Scale · K9 Crystal & Gold',
    popularity: 99,
    isNew: true,
    description:
      'Monumental multi-tier crystal palace chandelier with crystal palm-crown finial, cascading crystal bells, and warm candle-bulb arms.',
    image: '/images/imperial-palace-crystal-chandelier.jpg',
    imageSmall: '/images/imperial-palace-crystal-chandelier.jpg'
  },
  {
    slug: 'imperial-palace-crystal-chandelier',
    name: 'Imperial Palace Multi-Tier Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'hospitality-lighting'],
    spec: 'Multi-Tier Palace Scale · K9 Crystal & Gold',
    popularity: 99,
    isNew: true,
    description:
      'Monumental multi-tier crystal palace chandelier with crystal palm-crown finial, cascading crystal bells, and warm candle-bulb arms.',
    image: '/images/imperial-palace-crystal-chandelier.jpg',
    imageSmall: '/images/imperial-palace-crystal-chandelier.jpg'
  },
  {
    slug: 'florenza-floral-crystal-chandelier',
    name: 'Florenza Heart-Shaped Floral Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: 'K9 Crystal Blossoms · Polished Gold',
    popularity: 96,
    isNew: true,
    description:
      'Heart-shaped floral crystal chandelier crafted with dense clear and warm-gold crystal blossoms and a polished gold canopy.',
    image: '/images/florenza-floral-crystal-chandelier.jpg',
    imageSmall: '/images/florenza-floral-crystal-chandelier.jpg'
  },
  {
    slug: 'florenza-floral-crystal-chandelier',
    name: 'Florenza Heart-Shaped Floral Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: 'K9 Crystal Blossoms · Polished Gold',
    popularity: 96,
    isNew: true,
    description:
      'Heart-shaped floral crystal chandelier crafted with dense clear and warm-gold crystal blossoms and a polished gold canopy.',
    image: '/images/florenza-floral-crystal-chandelier.jpg',
    imageSmall: '/images/florenza-floral-crystal-chandelier.jpg'
  },
  {
    slug: 'victoria-black-gold-chandelier',
    name: 'Victoria Black & Gold 6-Arm Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Black & Brushed Gold · 6-Arm Crystal',
    popularity: 95,
    isNew: true,
    description:
      'Classic 6-arm Victoria chandelier featuring a glossy black turned column, sweeping brushed-gold scroll arms, and faceted teardrop crystals.',
    image: '/images/victoria-black-gold-chandelier.jpg',
    imageSmall: '/images/victoria-black-gold-chandelier.jpg'
  },
  {
    slug: 'amber-glass-dome-pendant',
    name: 'Luxury Amber-Tinted Glass Dome Pendant Light',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Pendant Lights · Amber Glass & Opal Diffuser',
    popularity: 95,
    isNew: true,
    description:
      'Modern amber-tinted blown-glass dome pendant with brushed-brass stem, inner glowing disc rings, and frosted opal white bottom diffuser.',
    image: '/images/amber-glass-dome-pendant.jpg',
    imageSmall: '/images/amber-glass-dome-pendant.jpg'
  },
  {
    slug: 'luxury-ivory-pleated-shade-chandelier',
    name: 'Luxury Ivory Pleated Shade Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Ivory Pleated Shades · Crystal Arms & Brass',
    popularity: 96,
    isNew: true,
    description:
      'Grand two-tier ivory pleated-fabric lampshade chandelier with clear curved glass arms, polished brass accents, and faceted crystal drops.',
    image: '/images/luxury-ivory-pleated-shade-chandelier.jpg',
    imageSmall: '/images/luxury-ivory-pleated-shade-chandelier.jpg'
  },
  {
    slug: 'triple-amber-teardrop-pendant',
    name: 'Triple Amber Teardrop Glass & Brass Pendant Cluster',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Pendant Lights · Amber Glass & Brushed Brass',
    popularity: 94,
    isNew: true,
    description:
      'Staggered 3-light brushed-brass pendant cluster with glowing ring accents and hand-blown amber-tinted teardrop glass shades.',
    image: '/images/triple-amber-teardrop-pendant.jpg',
    imageSmall: '/images/triple-amber-teardrop-pendant.jpg'
  },
  {
    slug: 'alabaster-dual-cylinder-wall-sconce',
    name: 'Alabaster Dual-Cylinder Brass Wall Sconce',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Wall Lights · Natural Amber Alabaster & Brass',
    popularity: 93,
    isNew: true,
    description:
      'Glowing amber-veined alabaster dual-cylinder wall sconce with brushed-brass backplate for bedrooms, corridors, and luxury lounges.',
    image: '/images/alabaster-dual-cylinder-wall-sconce.jpg',
    imageSmall: '/images/alabaster-dual-cylinder-wall-sconce.jpg'
  },
  {
    slug: 'triple-brass-dual-glass-pendant',
    name: 'Triple Brass & Dual-Glass Cylinder Pendant Cluster',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Pendant Lights · Brushed Brass & Dual Glass',
    popularity: 94,
    isNew: true,
    description:
      'Three-light staggered brushed-brass pendant cluster with glowing ring accents, clear outer glass shades, and frosted inner diffusers.',
    image: '/images/triple-brass-dual-glass-pendant.jpg',
    imageSmall: '/images/triple-brass-dual-glass-pendant.jpg'
  },
  {
    slug: 'luxury-amber-ribbed-glass-pendant',
    name: 'Luxury Amber Ribbed Glass Globe Pendant Light',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Pendant Lights · Amber Ribbed Glass & Brass',
    popularity: 95,
    isNew: true,
    description:
      'Artisanal amber ribbed glass globe pendant topped with a turned polished-brass finial neck and warm 2700K glow.',
    image: '/images/luxury-amber-ribbed-glass-pendant.jpg',
    imageSmall: '/images/luxury-amber-ribbed-glass-pendant.jpg'
  },
  {
    slug: 'floral-crystal-ceiling-light',
    name: '8-Petal Crystal & Rose-Gold Floral Ceiling Light',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: 'Flush Mount · Crystal & Rose-Gold LED',
    popularity: 94,
    isNew: true,
    description:
      'Sculptural 8-petal oval crystal-beaded, matte-black, and rose-gold flush-mount floral ceiling light with warm 3000K glow.',
    image: '/images/floral-crystal-ceiling-light.jpg',
    imageSmall: '/images/floral-crystal-ceiling-light.jpg'
  },
  {
    slug: 'golden-feather-led-pendant',
    name: 'Golden Feather LED Linear Pendant Light',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Pendant Lights · Brushed Gold & Edge-Lit Acrylic',
    popularity: 95,
    isNew: true,
    description:
      'Sculptural brushed-gold feather LED linear pendant with warm 3000K edge-lit acrylic vanes, crafted for modern dining tables and lounges.',
    image: '/images/golden-feather-led-pendant.jpg',
    imageSmall: '/images/golden-feather-led-pendant.jpg'
  },
  {
    slug: 'helix-ribbon-crystal-chandelier',
    name: 'Helix Ribbon Crystal & Gold Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'hospitality-lighting'],
    spec: 'Double-Height Helix · K9 Crystal & Gold',
    popularity: 96,
    isNew: true,
    description:
      'Sculptural intertwining helix ribbon crystal-encrusted gold chandelier finished with cascading crystal fringe for double-height foyers and stairwells.',
    image: '/images/helix-ribbon-crystal-chandelier.jpg',
    imageSmall: '/images/helix-ribbon-crystal-chandelier.jpg'
  },
  {
    slug: 'helix-ribbon-crystal-chandelier',
    name: 'Helix Ribbon Crystal & Gold Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'hospitality-lighting'],
    spec: 'Double-Height Helix · K9 Crystal & Gold',
    popularity: 96,
    isNew: true,
    description:
      'Sculptural intertwining helix ribbon crystal-encrusted gold chandelier finished with cascading crystal fringe for double-height foyers and stairwells.',
    image: '/images/helix-ribbon-crystal-chandelier.jpg',
    imageSmall: '/images/helix-ribbon-crystal-chandelier.jpg'
  },
  {
    slug: 'double-height-spiral-crystal-chandelier',
    name: 'Double-Height Spiral Crystal Cascade Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'hospitality-lighting'],
    spec: 'Double-Height Stairwell · K9 Crystal Orbs',
    popularity: 97,
    isNew: true,
    description:
      'Monumental double-height spiral crystal-orb cascade chandelier with sweeping S-curve strands and a clustered golden crystal base for stairwells and grand foyers.',
    image: '/images/double-height-spiral-crystal-chandelier.jpg',
    imageSmall: '/images/double-height-spiral-crystal-chandelier.jpg'
  },
  {
    slug: 'orient-walnut-cylinder-fan',
    name: 'Orient Walnut Cylinder LED Ceiling Fan',
    category: 'premium-fans',
    categoryLabel: 'Premium Fans',
    brand: 'Orient',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: 'Cylindrical Walnut BLDC · Integrated LED',
    popularity: 94,
    isNew: true,
    description:
      'Architectural cylindrical walnut wood-grain ceiling fan with 3 aerodynamic blades, silent BLDC motor, and integrated warm LED under-light.',
    image: '/images/orient-walnut-cylinder-fan.jpg',
    imageSmall: '/images/orient-walnut-cylinder-fan.jpg'
  },
  {
    slug: 'rosea-rosa-floral-chandelier',
    name: 'Rosea Rosa Floral Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Brushed Gold Branches · Porcelain Roses & Crystal',
    popularity: 95,
    isNew: true,
    description:
      'Sculptural brushed-gold branch chandelier adorned with handcrafted blush-pink porcelain roses and clear crystal blossoms.',
    image: '/images/rosea-rosa-floral-chandelier.jpg',
    imageSmall: '/images/rosea-rosa-floral-chandelier.jpg'
  },
  {
    slug: 'artisan-stacked-glass-pendant',
    name: 'Artisan Murano Stacked Glass Pendant Light',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Pendant Lights · Hand-Blown Colored Glass',
    popularity: 93,
    isNew: true,
    description:
      'Sculptural stacked hand-blown glass pendant in smoky plum, ruby red, amber gold, and frosted opal white for dining islands and lounges.',
    image: '/images/artisan-stacked-glass-pendant.jpg',
    imageSmall: '/images/artisan-stacked-glass-pendant.jpg'
  },
  {
    slug: 'smart-walnut-led-ceiling-fan',
    name: 'Smart Walnut Wood LED Ceiling Fan',
    category: 'premium-fans',
    categoryLabel: 'Premium Fans',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: 'IoT Smart BLDC · Integrated Warm LED',
    popularity: 95,
    isNew: true,
    description:
      'Smart IoT-enabled 3-blade sculpted walnut wood-grain ceiling fan with integrated warm LED under-light and brushed brass trim.',
    image: '/images/smart-walnut-led-ceiling-fan.jpg',
    imageSmall: '/images/smart-walnut-led-ceiling-fan.jpg'
  },
  {
    slug: 'falling-star-emerald-crystal-chandelier',
    name: 'Falling Star Emerald & Crystal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'hospitality-lighting'],
    spec: 'Emerald Glass Petals · Crystal Icicle Drops',
    popularity: 96,
    isNew: true,
    description:
      'Monumental cascading emerald-green and clear glass petal chandelier finished with tiered crystal icicle drops for double-height foyers.',
    image: '/images/falling-star-emerald-crystal-chandelier.jpg',
    imageSmall: '/images/falling-star-emerald-crystal-chandelier.jpg'
  },
  {
    slug: 'gold-wave-led-linear-pendant',
    name: 'Sculptural Gold Wave LED Linear Pendant',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Pendant Lights · Brushed Gold Wave LED',
    popularity: 94,
    isNew: true,
    description:
      'Intertwined brushed-gold wave LED linear pendant with warm 3000K architectural glow, crafted for modern dining tables and islands.',
    image: '/images/gold-wave-led-linear-pendant.jpg',
    imageSmall: '/images/gold-wave-led-linear-pendant.jpg'
  },
  {
    slug: 'black-die-cast-led-flood-light',
    name: 'Premium LED Flood Light – Black Die-Cast Housing',
    category: 'outdoor-commercial',
    categoryLabel: 'Outdoor & Commercial',
    brand: 'Rex Lights',
    spaces: ['outdoor-lighting', 'commercial-lighting'],
    spec: 'LED Flood Lights · IP66 Black Die-Cast',
    popularity: 90,
    isNew: true,
    description:
      'High-output IP66 black die-cast aluminium LED flood light with tempered glass lens for facades, courtyards, and commercial exteriors.',
    image: '/images/black-die-cast-led-flood-light.jpg',
    imageSmall: '/images/black-die-cast-led-flood-light.jpg'
  },
  {
    slug: 'die-cast-aluminium-led-street-light',
    name: 'Premium LED Street Light – Die-Cast Aluminium',
    category: 'outdoor-commercial',
    categoryLabel: 'Outdoor & Commercial',
    brand: 'Rex Lights',
    spaces: ['outdoor-lighting', 'commercial-lighting'],
    spec: 'LED Street Lights · IP66 Die-Cast Aluminium',
    popularity: 91,
    isNew: true,
    description:
      'Heavy-duty IP66 die-cast aluminium LED street light with high-lumen optical array for roads, campuses, and commercial perimeters.',
    image: '/images/die-cast-aluminium-led-street-light.jpg',
    imageSmall: '/images/die-cast-aluminium-led-street-light.jpg'
  },
  {
    slug: 'heritage-filigree-hanging-lantern',
    name: 'Heritage Filigree Hanging Lantern',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['outdoor-lighting', 'living-room-lighting'],
    spec: 'Hanging Lights · Antique Bronze Filigree',
    popularity: 92,
    isNew: true,
    description:
      'Ornate antique-bronze filigree hanging lantern with clear glass panels and warm Edison filament glow for verandas, foyers, and porches.',
    image: '/images/heritage-filigree-hanging-lantern.jpg',
    imageSmall: '/images/heritage-filigree-hanging-lantern.jpg'
  },
  {
    slug: 'modern-garden-bollard-light',
    name: 'Modern Square Garden Bollard Light',
    category: 'outdoor-commercial',
    categoryLabel: 'Outdoor & Commercial',
    brand: 'Rex Lights',
    spaces: ['outdoor-lighting'],
    spec: 'IP65 Weatherproof · Warm 3000K Bollard',
    popularity: 92,
    isNew: true,
    description:
      'Minimalist matte-black square garden bollard light with soft frosted diffuser panels for pathways, lawns, and landscape architecture.',
    image: '/images/modern-garden-bollard-light.jpg',
    imageSmall: '/images/modern-garden-bollard-light.jpg'
  },
  {
    slug: 'architectural-gate-pillar-light',
    name: 'Architectural Matte-Black Gate Pillar Light',
    category: 'outdoor-commercial',
    categoryLabel: 'Outdoor & Commercial',
    brand: 'Rex Lights',
    spaces: ['outdoor-lighting'],
    spec: 'IP65 Weatherproof · Frosted Diffuser',
    popularity: 93,
    isNew: true,
    description:
      'Weatherproof IP65 matte-black architectural gate pillar lantern with warm frosted glass panels for villa entrances and boundary walls.',
    image: '/images/architectural-gate-pillar-light.jpg',
    imageSmall: '/images/architectural-gate-pillar-light.jpg'
  },
  {
    slug: 'classic-bronze-lantern-wall-sconce',
    name: 'Classic Bronze Lantern Wall Sconce',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['outdoor-lighting', 'living-room-lighting'],
    spec: 'Wall Lights · Oil-Rubbed Bronze & Edison',
    popularity: 92,
    isNew: true,
    description:
      'Architectural oil-rubbed bronze hexagonal lantern wall sconce with clear beveled glass panels and warm 2700K Edison filament glow.',
    image: '/images/classic-bronze-lantern-wall-sconce.jpg',
    imageSmall: '/images/classic-bronze-lantern-wall-sconce.jpg'
  },
  {
    slug: 'magnetic-cob-track-spotlight',
    name: 'Magnetic COB Track Spotlight',
    category: 'architectural-led',
    categoryLabel: 'Architectural & LED',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'commercial-lighting'],
    spec: 'Matte Black Track · Warm 3000K COB',
    popularity: 95,
    isNew: true,
    description:
      'Sleek matte-black architectural magnetic track system with adjustable cylindrical COB spotlight for galleries, lounges, and modern ceilings.',
    image: '/images/magnetic-cob-track-light.jpg',
    imageSmall: '/images/magnetic-cob-track-light.jpg'
  },
  {
    slug: 'luxury-gold-crystal-fandelier',
    name: 'Luxury Gold Crystal Fandelier',
    category: 'premium-fans',
    categoryLabel: 'Premium Fans',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Chandelier Ceiling Fans · Retractable Blades',
    popularity: 96,
    isNew: true,
    description:
      'Retractable-blade luxury crystal fandelier with polished gold downrod, matte-black drum trim, and cascading crystal prisms.',
    image: '/images/luxury-gold-crystal-fandelier.jpg',
    imageSmall: '/images/luxury-gold-crystal-fandelier.jpg'
  },
  {
    slug: 'ruby-red-murano-crystal-chandelier',
    name: 'Ruby Red Murano-Style Crystal Candle Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Ruby Murano Glass · Clear K9 Crystal',
    popularity: 95,
    isNew: true,
    description:
      'Regal ruby-red Murano-style glass and clear crystal candle chandelier with curved arms and cascading teardrop prisms for grand foyers.',
    image: '/images/ruby-red-murano-crystal-chandelier.jpg',
    imageSmall: '/images/ruby-red-murano-crystal-chandelier.jpg'
  },
  {
    slug: 'antique-gold-deer-head-wall-sconce',
    name: 'Antique Gold Floral Deer Head Crystal Wall Sconce',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: 'Designer Wall Lights · Antique Gold & Crystal',
    popularity: 94,
    isNew: true,
    description:
      'Sculpted antique-gold deer head wall sconce with floral-branch antlers and a hanging faceted crystal orb shade for luxury feature walls.',
    image: '/images/antique-gold-deer-head-wall-sconce.jpg',
    imageSmall: '/images/antique-gold-deer-head-wall-sconce.jpg'
  },
  {
    slug: 'premium-walnut-wood-ceiling-fan',
    name: 'Premium 3-Blade Walnut Wood Finish Ceiling Fan',
    category: 'premium-fans',
    categoryLabel: 'Premium Fans',
    brand: 'Orient',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: 'Decorative Ceiling Fans · Walnut Wood Finish',
    popularity: 95,
    isNew: true,
    description:
      'Aerodynamic 3-blade sculpted walnut wood-finish ceiling fan with matching wood-grain downrod and canopy for modern living rooms and suites.',
    image: '/images/walnut-wood-ceiling-fan.jpg',
    imageSmall: '/images/walnut-wood-ceiling-fan.jpg'
  },
  {
    slug: 'rose-gold-floral-glass-petal-chandelier',
    name: 'Rose Gold Floral Glass Petal Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Rose-Pink Murano Glass · Brushed Rose Gold',
    popularity: 96,
    isNew: true,
    description:
      'Sculptural rose-pink textured glass petal chandelier with a brushed rose-gold ring and hammered canopy, casting a warm floral glow.',
    image: '/images/rose-gold-floral-glass-petal-chandelier.jpg',
    imageSmall: '/images/rose-gold-floral-glass-petal-chandelier.jpg'
  },
  {
    slug: 'triple-woven-rattan-globe-pendant',
    name: 'Triple Woven Rattan Globe Pendant Light',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Pendant Lights · 3-Light Woven Rattan',
    popularity: 92,
    isNew: true,
    description:
      'Luxury 3-light woven basket pendant cluster with matte-black ceiling canopy and warm 2700K Edison glow for dining tables and lounges.',
    image: '/images/triple-woven-rattan-globe-pendant.jpg',
    imageSmall: '/images/triple-woven-rattan-globe-pendant.jpg'
  },
  {
    slug: 'crystal-butterfly-gold-wall-sconce',
    name: 'Crystal Butterfly Gold LED Wall Sconce',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['bedroom-lighting', 'living-room-lighting'],
    spec: 'Wall Lights · Polished Gold & K9 Crystal',
    popularity: 93,
    isNew: true,
    description:
      'Sculptural gold-and-crystal LED wall sconce featuring an oval crystal-encrusted frame, faceted crystal butterfly accent, and ribbed teardrop diffuser.',
    image: '/images/crystal-butterfly-gold-wall-sconce.jpg',
    imageSmall: '/images/crystal-butterfly-gold-wall-sconce.jpg'
  },
  {
    slug: 'floral-blossom-brass-pendant',
    name: 'Linear Floral Blossom Brass Pendant',
    category: 'decorative-lights',
    categoryLabel: 'Decorative Lights',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Brushed Brass Branch · Ceramic & Crystal Blossoms',
    popularity: 94,
    isNew: true,
    description:
      'Sculptural linear brushed-brass branch pendant adorned with handcrafted white ceramic and crystal blossoms for dining tables and feature lounges.',
    image: '/images/floral-blossom-brass-pendant.jpg',
    imageSmall: '/images/floral-blossom-brass-pendant.jpg'
  },
  {
    slug: 'bellus-catulli-modern-dining-chandelier',
    name: 'Bellus Catulli Modern Dining Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['dining-room-lighting', 'living-room-lighting'],
    spec: 'Brushed Brass Linear · Frosted Opal Globes',
    popularity: 91,
    isNew: true,
    description:
      'Contemporary linear brushed-brass dining chandelier featuring clustered frosted opal glass globes for warm, even table illumination.',
    image: '/images/bellus-catulli-modern-dining-chandelier.png',
    imageSmall: '/images/bellus-catulli-modern-dining-chandelier.png'
  },

  {
    slug: 'modern-rose-gold-orb-pendant-chandelier',
    name: 'Modern Rose Gold Orb Pendant Chandelier',
    category: 'luxury-chandeliers',
    categoryLabel: 'Luxury Chandeliers',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'dining-room-lighting'],
    spec: 'Rose Gold Oval Loops · Frosted Opal Orbs',
    popularity: 90,
    isNew: true,
    description:
      'Cascading double-height rose-gold oval loop chandelier with warm frosted opal glass orbs, designed for stairwells and modern foyers.',
    image: '/images/modern-rose-gold-orb-pendant-chandelier.png',
    imageSmall: '/images/modern-rose-gold-orb-pendant-chandelier.png'
  },

  // 02. Decorative Lights
  {
    slug: 'graphite-modular-switch-socket',
    name: 'Graphite Modular Switch & Socket',
    category: 'switches-modular',
    categoryLabel: 'Switches & Modular',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'commercial-lighting'],
    spec: '3-Module Plate · Matte Graphite & White',
    popularity: 92,
    isNew: true,
    description:
      'Sleek matte-graphite 3-module switch and 3-pin socket combination with crisp white rocker inserts for modern residential and commercial walls.',
    image: '/images/graphite-modular-switch-socket.png',
    imageSmall: '/images/graphite-modular-switch-socket.png'
  },
  {
    slug: 'champagne-gold-glass-touch-switch',
    name: 'Champagne Gold Glass Touch Switch',
    category: 'switches-modular',
    categoryLabel: 'Switches & Modular',
    brand: 'GM Modular',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: '4-Module Capacitive Touch · Tempered Glass',
    popularity: 94,
    isNew: true,
    description:
      'Ultra-slim champagne gold tempered-glass 4-gang touch switch with subtle LED backlit indicators and feather-light capacitive response.',
    image: '/images/champagne-gold-glass-touch-switch.jpg',
    imageSmall: '/images/champagne-gold-glass-touch-switch.jpg'
  },
  {
    slug: 'matte-black-dimmer-usb-switch-plate',
    name: 'Matte Black Dimmer & USB-C Switch Plate',
    category: 'switches-modular',
    categoryLabel: 'Switches & Modular',
    brand: 'Goldmedal',
    spaces: ['bedroom-lighting', 'commercial-lighting'],
    spec: '6-Module Plate · Rotary Dimmer + Fast USB-C',
    popularity: 91,
    isNew: true,
    description:
      'Architectural matte-black 6-module bedside & desk plate combining a smooth rotary LED dimmer, 20W USB-C charger, and 16A power socket.',
    image: '/images/matte-black-dimmer-usb-switch-plate.jpg',
    imageSmall: '/images/matte-black-dimmer-usb-switch-plate.jpg'
  },
  {
    slug: 'ivory-pearl-modular-switch-6m',
    name: 'Ivory Pearl 6-Module Switch & Socket',
    category: 'switches-modular',
    categoryLabel: 'Switches & Modular',
    brand: 'Anchor',
    spaces: ['living-room-lighting', 'bedroom-lighting'],
    spec: '6-Module Polycarbonate · Soft-Click Rockers',
    popularity: 89,
    isNew: false,
    description:
      'Flame-retardant ivory pearl 6-module plate engineered with silent soft-click rockers, child-safe shuttered sockets, and concealed metal-box fit.',
    image: '/images/ivory-pearl-modular-switch-6m.jpg',
    imageSmall: '/images/ivory-pearl-modular-switch-6m.jpg'
  },
  {
    slug: 'smart-wifi-scene-controller-switch',
    name: 'Smart Wi-Fi 4-Gang Scene Controller',
    category: 'switches-modular',
    categoryLabel: 'Switches & Modular',
    brand: 'Havells',
    spaces: ['living-room-lighting', 'commercial-lighting'],
    spec: 'App & Voice Control · Alexa & Google Ready',
    popularity: 95,
    isNew: true,
    description:
      'Wi-Fi enabled 4-gang smart switch with instant scene presets, scheduling, and voice assistant integration—fits standard Indian modular boxes.',
    image: '/images/smart-wifi-scene-controller-switch.jpg',
    imageSmall: '/images/smart-wifi-scene-controller-switch.jpg'
  },
  {
    slug: 'hexastyle-led-downlight',
    name: 'Hexastyle LED Downlight',
    category: 'architectural-led',
    categoryLabel: 'Architectural & LED',
    brand: 'Rex Lights',
    spaces: ['living-room-lighting', 'commercial-lighting'],
    spec: 'Modular Hexagonal LED · Anti-Glare Diffuser',
    popularity: 93,
    isNew: true,
    description:
      'Modular 7-cell hexagonal honeycomb LED downlight cluster engineered for seamless false ceilings, showrooms, and contemporary residences.',
    image: '/images/hexastyle-led-downlight.png',
    imageSmall: '/images/hexastyle-led-downlight.png'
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
