export const graniteTypes = {
  'black galaxy': {
    name: 'Black Galaxy Granite',
    colors: ['Black with golden speckles'],
    price: '$65-75 per sq ft',
    durability: 'Excellent - highly resistant to scratches and heat',
    bestFor: ['Kitchen countertops', 'Bathroom vanities', 'Indoor flooring'],
    maintenance: 'Low maintenance, seal annually',
    origin: 'India',
    features: ['Heat resistant', 'Scratch resistant', 'Elegant appearance']
  },
  'steel grey': {
    name: 'Steel Grey Granite',
    colors: ['Grey with black and white patterns'],
    price: '$55-65 per sq ft',
    durability: 'Excellent - weather resistant, ideal for outdoor use',
    bestFor: ['Outdoor patios', 'Garden pathways', 'Exterior cladding', 'Kitchen countertops'],
    maintenance: 'Very low maintenance, naturally weather resistant',
    origin: 'India',
    features: ['Weather resistant', 'Non-slip surface', 'Durable']
  },
  'kashmir white': {
    name: 'Kashmir White Granite',
    colors: ['White with burgundy and grey flecks'],
    price: '$70-80 per sq ft',
    durability: 'Excellent - very hard and durable',
    bestFor: ['Kitchen countertops', 'Bathroom counters', 'Backsplashes'],
    maintenance: 'Low maintenance, seal every 1-2 years',
    origin: 'India',
    features: ['Elegant appearance', 'Heat resistant', 'Easy to clean']
  },
  'absolute black': {
    name: 'Absolute Black Granite',
    colors: ['Pure black'],
    price: '$60-70 per sq ft',
    durability: 'Excellent - extremely hard and dense',
    bestFor: ['Modern kitchens', 'Bathroom vanities', 'Flooring', 'Wall cladding'],
    maintenance: 'Very low maintenance',
    origin: 'India',
    features: ['Uniform color', 'Highly polished finish', 'Scratch resistant']
  },
  'tan brown': {
    name: 'Tan Brown Granite',
    colors: ['Brown with black and grey flecks'],
    price: '$58-68 per sq ft',
    durability: 'Excellent - very durable',
    bestFor: ['Kitchen countertops', 'Bathroom vanities', 'Flooring'],
    maintenance: 'Low maintenance, seal annually',
    origin: 'India',
    features: ['Warm appearance', 'Hides stains well', 'Versatile']
  }
};

export const marbleTypes = {
  'carrara': {
    name: 'Carrara Marble',
    colors: ['White with grey veining'],
    price: '$85-100 per sq ft',
    durability: 'Good - softer than granite, requires care',
    bestFor: ['Bathroom vanities', 'Fireplace surrounds', 'Decorative walls', 'Low-traffic areas'],
    maintenance: 'Moderate - seal regularly, avoid acidic cleaners',
    origin: 'Italy',
    features: ['Classic elegance', 'Timeless beauty', 'Luxurious appearance']
  },
  'calacatta': {
    name: 'Calacatta Marble',
    colors: ['White with bold grey veining'],
    price: '$95-120 per sq ft',
    durability: 'Good - requires careful maintenance',
    bestFor: ['Luxury bathrooms', 'Feature walls', 'Decorative applications'],
    maintenance: 'High maintenance - seal regularly, use pH-neutral cleaners',
    origin: 'Italy',
    features: ['Dramatic veining', 'Premium luxury', 'Unique patterns']
  },
  'emperador': {
    name: 'Emperador Marble',
    colors: ['Rich brown with white veining'],
    price: '$80-95 per sq ft',
    durability: 'Good - moderate durability',
    bestFor: ['Bathroom counters', 'Decorative walls', 'Flooring in low-traffic areas'],
    maintenance: 'Moderate - seal regularly',
    origin: 'Spain',
    features: ['Warm tones', 'Elegant veining', 'Sophisticated look']
  }
};

export const stoneTypes = {
  'travertine': {
    name: 'Travertine Stone',
    colors: ['Beige, tan, cream'],
    price: '$45-60 per sq ft',
    durability: 'Good - porous, needs sealing',
    bestFor: ['Flooring', 'Outdoor patios', 'Pool decks', 'Wall cladding'],
    maintenance: 'Moderate - seal regularly, fill holes as needed',
    origin: 'Various',
    features: ['Natural texture', 'Non-slip', 'Rustic appearance']
  },
  'slate': {
    name: 'Slate Stone',
    colors: ['Grey, black, green, purple'],
    price: '$50-70 per sq ft',
    durability: 'Excellent - very durable and weather resistant',
    bestFor: ['Outdoor flooring', 'Roofing', 'Wall cladding', 'Pathways'],
    maintenance: 'Low maintenance',
    origin: 'Various',
    features: ['Natural cleft surface', 'Weather resistant', 'Unique texture']
  }
};

export const designSuggestions = {
  kitchen: {
    modern: ['Absolute Black Granite', 'Kashmir White Granite', 'Steel Grey Granite'],
    traditional: ['Tan Brown Granite', 'Kashmir White Granite', 'Emperador Marble'],
    luxury: ['Calacatta Marble', 'Black Galaxy Granite', 'Carrara Marble']
  },
  bathroom: {
    modern: ['Carrara Marble', 'Absolute Black Granite', 'Kashmir White Granite'],
    traditional: ['Emperador Marble', 'Tan Brown Granite', 'Carrara Marble'],
    luxury: ['Calacatta Marble', 'Carrara Marble', 'Black Galaxy Granite']
  },
  outdoor: {
    patio: ['Steel Grey Granite', 'Travertine Stone', 'Slate Stone'],
    pool: ['Travertine Stone', 'Steel Grey Granite', 'Slate Stone'],
    pathway: ['Slate Stone', 'Steel Grey Granite', 'Travertine Stone']
  },
  flooring: {
    highTraffic: ['Absolute Black Granite', 'Steel Grey Granite', 'Tan Brown Granite'],
    lowTraffic: ['Carrara Marble', 'Travertine Stone', 'Emperador Marble'],
    outdoor: ['Slate Stone', 'Steel Grey Granite', 'Travertine Stone']
  }
};

export const maintenanceTips = {
  granite: [
    'Clean daily with mild soap and water',
    'Seal annually to prevent staining',
    'Avoid harsh chemicals and abrasive cleaners',
    'Wipe spills immediately',
    'Use cutting boards to prevent scratches'
  ],
  marble: [
    'Clean with pH-neutral cleaners only',
    'Seal every 3-6 months',
    'Avoid acidic substances (lemon, vinegar, wine)',
    'Use coasters and trivets',
    'Blot spills immediately, do not wipe',
    'Professional polishing recommended annually'
  ],
  stone: [
    'Sweep or vacuum regularly',
    'Mop with mild detergent',
    'Seal according to stone type (varies)',
    'Avoid harsh chemicals',
    'Address stains promptly'
  ]
};

export const installationProcess = [
  {
    step: 1,
    title: 'Consultation & Measurement',
    description: 'Our team visits your site to take precise measurements and discuss your requirements',
    duration: '1-2 hours'
  },
  {
    step: 2,
    title: 'Material Selection',
    description: 'Visit our showroom to select your preferred granite, marble, or stone',
    duration: '1-2 hours'
  },
  {
    step: 3,
    title: 'Quotation & Approval',
    description: 'Receive detailed quotation including materials, installation, and finishing',
    duration: '1-2 days'
  },
  {
    step: 4,
    title: 'Fabrication',
    description: 'Your selected stone is cut, polished, and prepared to exact specifications',
    duration: '5-7 days'
  },
  {
    step: 5,
    title: 'Installation',
    description: 'Professional installation by our experienced team',
    duration: '1-3 days'
  },
  {
    step: 6,
    title: 'Final Inspection & Sealing',
    description: 'Quality check and application of protective sealant',
    duration: '2-4 hours'
  }
];

export const faqData = [
  {
    question: 'What is the difference between granite and marble?',
    answer: 'Granite is harder and more durable, making it ideal for high-traffic areas like kitchens. Marble is softer and more porous, better suited for bathrooms and decorative applications. Granite is more resistant to scratches and heat, while marble offers a more luxurious, classic appearance.'
  },
  {
    question: 'How often should I seal my granite countertops?',
    answer: 'Most granite countertops should be sealed once a year. However, this can vary based on the type of granite and usage. To test if resealing is needed, place a few drops of water on the surface - if it darkens within 4-5 minutes, it\'s time to reseal.'
  },
  {
    question: 'Can granite be used outdoors?',
    answer: 'Yes! Certain granite types like Steel Grey are excellent for outdoor use. They are weather-resistant, durable, and can withstand temperature fluctuations. We recommend dense, low-porosity granites for outdoor applications.'
  },
  {
    question: 'What is the typical installation timeline?',
    answer: 'From consultation to completion, the typical timeline is 2-3 weeks. This includes measurement (1-2 hours), material selection (1-2 hours), fabrication (5-7 days), and installation (1-3 days).'
  },
  {
    question: 'Do you offer warranties?',
    answer: 'Yes, we offer a 1-year warranty on installation workmanship and a lifetime warranty on the natural stone material against manufacturing defects. Proper maintenance is required to maintain warranty coverage.'
  }
];

export const priceRanges = {
  granite: {
    economy: '$45-60 per sq ft',
    midRange: '$60-80 per sq ft',
    premium: '$80-100+ per sq ft'
  },
  marble: {
    economy: '$70-85 per sq ft',
    midRange: '$85-110 per sq ft',
    premium: '$110-150+ per sq ft'
  },
  stone: {
    economy: '$40-55 per sq ft',
    midRange: '$55-75 per sq ft',
    premium: '$75-100+ per sq ft'
  }
};
