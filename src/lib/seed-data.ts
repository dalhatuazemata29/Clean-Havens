// Demo catalog for Clean Havens — premium household sanitary services.
// Prices are stored in cents.

function img(id: number) {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200`;
}

export const CATEGORIES = [
  "Deep Cleaning",
  "Bathroom & Sanitation",
  "Kitchen Care",
  "Floors & Carpets",
  "Windows & Glass",
  "Eco & Specialty",
] as const;

export type SeedProduct = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  description: string;
  price: number;
  compareAtPrice: number | null;
  duration: string;
  badge: string | null;
  featured: boolean;
  popularity: number;
  rating: number;
  reviewCount: number;
  features: string[];
  images: string[];
};

export const PRODUCTS: SeedProduct[] = [
  {
    slug: "signature-whole-home-deep-clean",
    name: "Signature Whole-Home Deep Clean",
    tagline: "Our flagship top-to-bottom sanitization for the entire household.",
    category: "Deep Cleaning",
    description:
      "The Signature Deep Clean is the gold standard of household care. Our certified Havens crew sanitizes every room from baseboards to ceiling fans, hand-wiping surfaces, disinfecting high-touch points, and finishing with a hospital-grade fog that neutralizes 99.9% of germs. Walk back into a home that feels brand new — fresh air, gleaming surfaces, and the quiet confidence that every corner is truly clean.",
    price: 28900,
    compareAtPrice: 34900,
    duration: "4–5 hrs · team of 3",
    badge: "Bestseller",
    featured: true,
    popularity: 100,
    rating: 4.9,
    reviewCount: 0,
    features: [
      "Whole-home dusting & surface disinfection",
      "Hospital-grade electrostatic fogging",
      "High-touch point sanitization",
      "Eco-certified, family-safe products",
      "Satisfaction guarantee or we re-clean free",
    ],
    images: [img(14675103), img(6195275), img(6195118), img(4176610)],
  },
  {
    slug: "move-in-move-out-reset",
    name: "Move-In / Move-Out Reset",
    tagline: "A spotless fresh start for an empty home.",
    category: "Deep Cleaning",
    description:
      "Turning the page on a home? Our Move-In / Move-Out Reset returns any space to showroom condition. We clean inside cabinets, drawers, closets, and appliances, scrub every floor, and sanitize each room so the next chapter begins immaculately. Perfect for landlords, buyers, and anyone who wants a guaranteed clean slate.",
    price: 24900,
    compareAtPrice: null,
    duration: "3–4 hrs · team of 2",
    badge: null,
    featured: false,
    popularity: 72,
    rating: 4.8,
    reviewCount: 0,
    features: [
      "Inside cabinets, drawers & closets",
      "Appliance interior detailing",
      "Wall spot-cleaning & baseboards",
      "Full-floor scrub & sanitize",
    ],
    images: [img(8146213), img(7046002), img(6523297), img(9462162)],
  },
  {
    slug: "bathroom-sanctuary-sanitation",
    name: "Bathroom Sanctuary Sanitation",
    tagline: "Spa-grade disinfection for your most personal space.",
    category: "Bathroom & Sanitation",
    description:
      "Reclaim your bathroom as a true sanctuary. We descale fixtures, banish soap scum, dissolve hard-water stains, and disinfect every tile and grout line. Mirrors are polished streak-free and the entire room is finished with an anti-microbial seal that keeps germs at bay between visits. Step into a bathroom that sparkles and smells like calm.",
    price: 11900,
    compareAtPrice: 14900,
    duration: "1.5–2 hrs · solo specialist",
    badge: "Popular",
    featured: true,
    popularity: 88,
    rating: 4.9,
    reviewCount: 0,
    features: [
      "Descaling & hard-water removal",
      "Grout & tile deep disinfection",
      "Streak-free mirror & chrome polish",
      "Anti-microbial protective seal",
    ],
    images: [img(4098762), img(4098837), img(4239036), img(4239069)],
  },
  {
    slug: "toilet-tile-disinfection",
    name: "Toilet & Tile Disinfection",
    tagline: "Targeted germ elimination where it matters most.",
    category: "Bathroom & Sanitation",
    description:
      "A focused, fast, and affordable disinfection service for toilets, surrounding tile, and floors. Ideal as a maintenance add-on between deep cleans, our specialists use medical-grade disinfectants to eliminate bacteria, odors, and buildup so your bathroom stays fresh and hygienic week after week.",
    price: 7900,
    compareAtPrice: null,
    duration: "45–60 min · solo specialist",
    badge: null,
    featured: false,
    popularity: 64,
    rating: 4.7,
    reviewCount: 0,
    features: [
      "Medical-grade toilet disinfection",
      "Tile & floor germ elimination",
      "Odor neutralizing treatment",
      "Great as a recurring add-on",
    ],
    images: [img(4239086), img(4239087), img(4239007), img(4239130)],
  },
  {
    slug: "gourmet-kitchen-detox",
    name: "Gourmet Kitchen Detox",
    tagline: "Degrease, sanitize, and restore the heart of your home.",
    category: "Kitchen Care",
    description:
      "Kitchens work hard — let us make yours shine. The Gourmet Kitchen Detox cuts through grease on counters, backsplashes, and cabinet faces, sanitizes sinks and faucets, and detail-cleans your stovetop and range hood. Every food-contact surface is finished with a food-safe sanitizer so cooking always starts clean.",
    price: 13900,
    compareAtPrice: 16900,
    duration: "2–2.5 hrs · solo specialist",
    badge: "Popular",
    featured: true,
    popularity: 84,
    rating: 4.8,
    reviewCount: 0,
    features: [
      "Grease cutting on all surfaces",
      "Food-safe sanitizing finish",
      "Stovetop & range hood detail",
      "Sink & faucet descaling",
    ],
    images: [img(5591908), img(5591903), img(5591926), img(5591636)],
  },
  {
    slug: "refrigerator-appliance-refresh",
    name: "Refrigerator & Appliance Refresh",
    tagline: "Inside-and-out detailing for your hardest-working appliances.",
    category: "Kitchen Care",
    description:
      "From the fridge that feeds your family to the oven you rarely have time for, our Appliance Refresh deep-cleans interiors and exteriors, removes odors, and sanitizes every shelf and seal. Stainless steel is polished to a mirror finish and your appliances run fresher, cleaner, and more efficiently.",
    price: 9900,
    compareAtPrice: null,
    duration: "1.5 hrs · solo specialist",
    badge: null,
    featured: false,
    popularity: 58,
    rating: 4.7,
    reviewCount: 0,
    features: [
      "Refrigerator interior sanitize",
      "Oven & microwave degrease",
      "Stainless steel polish",
      "Odor removal treatment",
    ],
    images: [img(5591930), img(5591926), img(4239037), img(5591908)],
  },
  {
    slug: "plush-carpet-rug-revival",
    name: "Plush Carpet & Rug Revival",
    tagline: "Hot-water extraction that lifts years of dirt and allergens.",
    category: "Floors & Carpets",
    description:
      "Bring your carpets and rugs back to life with deep hot-water extraction. We pre-treat stains, agitate fibers, and extract embedded dirt, dust mites, and allergens — leaving carpets noticeably softer, brighter, and healthier. A protective finish helps repel future spills so the fresh feeling lasts.",
    price: 15900,
    compareAtPrice: 18900,
    duration: "2–3 hrs · team of 2",
    badge: "New",
    featured: true,
    popularity: 76,
    rating: 4.8,
    reviewCount: 0,
    features: [
      "Hot-water deep extraction",
      "Stain pre-treatment & removal",
      "Allergen & dust-mite reduction",
      "Stain-repellent protective finish",
    ],
    images: [img(4107284), img(9462139), img(9462141), img(7484840)],
  },
  {
    slug: "hardwood-tile-floor-polish",
    name: "Hardwood & Tile Floor Polish",
    tagline: "Streak-free shine for every hard surface in your home.",
    category: "Floors & Carpets",
    description:
      "Hard floors deserve gentle expertise. We use pH-balanced solutions matched to your flooring — hardwood, laminate, tile, or stone — to lift grime without damage, then buff to a lustrous, streak-free shine. Grout lines are detailed and the entire surface is sealed to protect its glow.",
    price: 12900,
    compareAtPrice: null,
    duration: "2 hrs · solo specialist",
    badge: null,
    featured: false,
    popularity: 61,
    rating: 4.7,
    reviewCount: 0,
    features: [
      "Flooring-matched pH solutions",
      "Grout line detailing",
      "Buff to streak-free shine",
      "Protective surface seal",
    ],
    images: [img(6195275), img(4107284), img(9462141), img(7587783)],
  },
  {
    slug: "crystal-window-glass-clarity",
    name: "Crystal Window & Glass Clarity",
    tagline: "Let the light pour in through flawless, streak-free glass.",
    category: "Windows & Glass",
    description:
      "Dirty windows dull every room. Our Crystal Clarity service hand-cleans interior and exterior glass, wipes down sills and tracks, and finishes with a streak-free polish that makes your views — and your light — spectacular again. Screens are dusted and reset for a complete, crystal-clear finish.",
    price: 10900,
    compareAtPrice: 13900,
    duration: "1.5–2 hrs · team of 2",
    badge: null,
    featured: true,
    popularity: 69,
    rating: 4.8,
    reviewCount: 0,
    features: [
      "Interior & exterior glass cleaning",
      "Sill & track detailing",
      "Screen dusting & reset",
      "Streak-free polish finish",
    ],
    images: [img(9462100), img(18885426), img(4563785), img(34023076)],
  },
  {
    slug: "skylight-high-glass-detail",
    name: "Skylight & High-Glass Detail",
    tagline: "Specialist care for skylights and hard-to-reach glass.",
    category: "Windows & Glass",
    description:
      "Some glass is out of reach — but never out of our scope. Using professional extension systems and safe access methods, our specialists clean skylights, atrium glass, and tall windows to a brilliant shine. Bring natural light back to its full glory, safely and spotlessly.",
    price: 14900,
    compareAtPrice: null,
    duration: "2 hrs · team of 2",
    badge: null,
    featured: false,
    popularity: 47,
    rating: 4.6,
    reviewCount: 0,
    features: [
      "Skylight & atrium specialist",
      "Safe high-access methods",
      "Brilliant streak-free shine",
      "Frame & seal wipe-down",
    ],
    images: [img(34023076), img(31983866), img(18885426), img(9462100)],
  },
  {
    slug: "green-earth-eco-sanitation",
    name: "Green Earth Eco Sanitation",
    tagline: "Plant-based, family-safe sanitizing for conscious homes.",
    category: "Eco & Specialty",
    description:
      "Powerful clean, gentle footprint. Green Earth uses certified plant-based, biodegradable products that are safe for children, pets, and sensitive skin — without sacrificing disinfecting power. Ideal for households who want a spotless, sanitized home and a clear environmental conscience.",
    price: 16900,
    compareAtPrice: 19900,
    duration: "3 hrs · team of 2",
    badge: "Eco",
    featured: true,
    popularity: 80,
    rating: 4.9,
    reviewCount: 0,
    features: [
      "Certified plant-based products",
      "Child & pet safe formulas",
      "Zero harsh chemical residue",
      "Biodegradable & low-waste process",
    ],
    images: [img(6612168), img(5217774), img(10481134), img(7513064)],
  },
  {
    slug: "allergy-free-air-surface-purify",
    name: "Allergy-Free Air & Surface Purify",
    tagline: "Breathe easier with deep allergen and air purification.",
    category: "Eco & Specialty",
    description:
      "Designed for allergy and asthma sufferers, this specialty service combines HEPA-grade dusting, mattress and upholstery sanitization, and air purification to dramatically reduce pollen, pet dander, dust mites, and airborne irritants. The result is a noticeably fresher home that's easier to breathe in.",
    price: 18900,
    compareAtPrice: null,
    duration: "3–3.5 hrs · team of 2",
    badge: null,
    featured: false,
    popularity: 55,
    rating: 4.8,
    reviewCount: 0,
    features: [
      "HEPA-grade dusting throughout",
      "Mattress & upholstery sanitize",
      "Air purification treatment",
      "Allergen & dander reduction",
    ],
    images: [img(4098000), img(11103387), img(9462162), img(4176610)],
  },
];

type SeedReview = {
  slug: string;
  author: string;
  location: string;
  rating: number;
  title: string;
  body: string;
};

export const REVIEWS: SeedReview[] = [
  {
    slug: "signature-whole-home-deep-clean",
    author: "Marielle Devereux",
    location: "Maplewood Heights",
    rating: 5,
    title: "My house has never felt this clean",
    body: "The team was punctual, professional, and unbelievably thorough. Every surface gleamed and the air smelled incredible. Worth every penny — booking monthly now.",
  },
  {
    slug: "signature-whole-home-deep-clean",
    author: "Theo Andersson",
    location: "Riverside",
    rating: 5,
    title: "Hospital-level clean",
    body: "The electrostatic fogging is no gimmick — you can genuinely feel the difference. Three people knocked out my entire home in an afternoon.",
  },
  {
    slug: "signature-whole-home-deep-clean",
    author: "Priya Nair",
    location: "Oak District",
    rating: 4,
    title: "Fantastic, with one tiny note",
    body: "Outstanding result overall. They missed a high shelf but came back same-day to fix it. That kind of service earns loyalty.",
  },
  {
    slug: "move-in-move-out-reset",
    author: "Daniel Whitcombe",
    location: "Cedar Park",
    rating: 5,
    title: "Got my full deposit back",
    body: "Used the move-out reset before handing back keys. Landlord said it was the cleanest unit he'd seen in years. Highly recommend.",
  },
  {
    slug: "move-in-move-out-reset",
    author: "Sofia Marchetti",
    location: "Lakeshore",
    rating: 5,
    title: "Moved into a spotless home",
    body: "Inside every cabinet and drawer was immaculate. Such a relief to start fresh without lifting a finger.",
  },
  {
    slug: "bathroom-sanctuary-sanitation",
    author: "Grace Okonkwo",
    location: "Harborview",
    rating: 5,
    title: "Looks brand new again",
    body: "Years of hard-water stains — gone. The mirrors are flawless and the anti-microbial seal kept it fresh for weeks.",
  },
  {
    slug: "bathroom-sanctuary-sanitation",
    author: "Liam Foster",
    location: "Birchwood",
    rating: 5,
    title: "Spa vibes at home",
    body: "Genuinely feels like a hotel bathroom now. The specialist was meticulous with the grout lines.",
  },
  {
    slug: "toilet-tile-disinfection",
    author: "Hannah Brooks",
    location: "Westfield",
    rating: 4,
    title: "Quick and effective",
    body: "Perfect maintenance service between deep cleans. Fast, affordable, and the odor neutralizer actually works.",
  },
  {
    slug: "gourmet-kitchen-detox",
    author: "Marcus Reyes",
    location: "Sunset Grove",
    rating: 5,
    title: "Grease? What grease?",
    body: "My range hood looked hopeless and now it's spotless. Love that the finish is food-safe so I can cook right away.",
  },
  {
    slug: "gourmet-kitchen-detox",
    author: "Elena Petrov",
    location: "Maplewood Heights",
    rating: 5,
    title: "The kitchen sparkles",
    body: "Counters, backsplash, sink — everything shines. They even polished the faucet to a mirror finish.",
  },
  {
    slug: "refrigerator-appliance-refresh",
    author: "Nathan Cole",
    location: "Riverside",
    rating: 5,
    title: "Fridge looks new inside",
    body: "Every shelf sanitized and the lingering odor is completely gone. Great value add-on.",
  },
  {
    slug: "plush-carpet-rug-revival",
    author: "Aisha Rahman",
    location: "Oak District",
    rating: 5,
    title: "Softer and brighter",
    body: "The extraction pulled out dirt I didn't know was there. My allergies have noticeably calmed down too.",
  },
  {
    slug: "plush-carpet-rug-revival",
    author: "Robert Klein",
    location: "Cedar Park",
    rating: 4,
    title: "Big improvement",
    body: "Old coffee stains finally gone. Took a little longer to dry than expected but the result was excellent.",
  },
  {
    slug: "hardwood-tile-floor-polish",
    author: "Yuki Tanaka",
    location: "Lakeshore",
    rating: 5,
    title: "Mirror-like shine",
    body: "My hardwood hasn't looked this good since it was installed. The grout detailing was a nice touch.",
  },
  {
    slug: "crystal-window-glass-clarity",
    author: "Camille Dubois",
    location: "Harborview",
    rating: 5,
    title: "So much more light",
    body: "Didn't realize how dim the rooms had become until they finished. Crystal clear, zero streaks.",
  },
  {
    slug: "crystal-window-glass-clarity",
    author: "Owen Bennett",
    location: "Birchwood",
    rating: 4,
    title: "Great job on the tracks",
    body: "The window tracks were disgusting and now they're spotless. Glass is perfect.",
  },
  {
    slug: "skylight-high-glass-detail",
    author: "Isabella Romano",
    location: "Westfield",
    rating: 5,
    title: "Finally clean skylights",
    body: "I could never reach these. The team handled it safely and the difference is night and day.",
  },
  {
    slug: "green-earth-eco-sanitation",
    author: "Jonah Feldman",
    location: "Sunset Grove",
    rating: 5,
    title: "Clean home, clear conscience",
    body: "Safe for my toddler and our dog, and still a deep, proper clean. This is now our standard service.",
  },
  {
    slug: "green-earth-eco-sanitation",
    author: "Mira Solberg",
    location: "Maplewood Heights",
    rating: 5,
    title: "No harsh smells",
    body: "Love that there's no chemical residue or sharp odor. The home feels genuinely fresh and healthy.",
  },
  {
    slug: "allergy-free-air-surface-purify",
    author: "David Okafor",
    location: "Riverside",
    rating: 5,
    title: "Breathing easier already",
    body: "As a lifelong asthma sufferer, the difference after the air purification was remarkable. Highly recommend.",
  },
];
