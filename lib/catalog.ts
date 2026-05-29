/* ============================================================
   CATALOG — the A / B / C / D / M house typology and every model.
   Specs come from the manufacturer's catalogue. Indicative export
   prices are derived from total area in lib/pricing.ts (USD only).
   ============================================================ */

export type TypeSlug =
  | "micro-mansion"
  | "heritage-mansion"
  | "studio-cottage"
  | "micro-studio"
  | "farm-mansion";

export interface Model {
  id: string;
  name: string;
  typeSlug: TypeSlug;
  typeLetter: string;
  bhk: string;
  coveredSqft: number;
  deckSqft: number;
  totalSqft: number;
  buildDays: number;
  /** true when the model is made-to-order (no list price) */
  onRequest?: boolean;
  isConcept?: boolean;
  footprint: string;
  plan: string | null;
  renders: string[];
  blurb: string;
  highlights: string[];
}

export interface HouseType {
  letter: string;
  slug: TypeSlug;
  name: string;
  tagline: string;
  style: string;
  bhkLabel: string;
  sizeRange: string;
  buildRange: string;
  bestFor: string[];
  hero: string;
  gallery: string[];
  story: string;
}

/* ---------------------------------- types ---------------------------------- */

export const houseTypes: HouseType[] = [
  {
    letter: "A",
    slug: "micro-mansion",
    name: "The Micro Mansion",
    tagline: "The icon. Steep-roofed, light-flooded, unmistakable.",
    style: "Iconic triangular silhouette",
    bhkLabel: "Studio – 2 BHK",
    sizeRange: "411 – 1,640 sq ft",
    buildRange: "60 – 75 days",
    bestFor: ["Mountain cabins", "Forest retreats", "Airbnb stays"],
    hero: "/img/aframe-forest-cluster.jpg",
    gallery: [
      "/img/aframe-forest-closeup.jpg",
      "/img/aframe-wood-dark.jpg",
      "/img/aframe-modern-balcony.jpg",
      "/img/aframe-pool.jpg",
      "/img/aframe-forest-night.jpg",
    ],
    story:
      "Nothing reads as a getaway quite like the Micro Mansion. Its steep " +
      "pitched roof sheds snow and rain, frames a wall of glass at the gable, " +
      "and lifts a sleeping loft into the rafters. Honey pinewood inside, " +
      "dark shingles outside — a silhouette guests photograph before they " +
      "unpack.",
  },
  {
    letter: "B",
    slug: "heritage-mansion",
    name: "The Heritage Mansion",
    tagline: "Modern gable lines and double-height drama.",
    style: "Modern gable with mezzanine",
    bhkLabel: "2 BHK",
    sizeRange: "1,008 – 1,284 sq ft",
    buildRange: "60 – 75 days",
    bestFor: ["Family homes", "Rural estates", "Boutique lodges"],
    hero: "/img/barn-gable-windows.jpg",
    gallery: [
      "/img/barn-angular-glass.jpg",
      "/img/treehouse-stilts.jpg",
      "/img/aframe-angular-dark.jpg",
    ],
    story:
      "The Heritage Mansion trades the Micro Mansion's steep slope for a " +
      "generous gable — straight walls, full-height rooms, and a double-" +
      "height living core with a mezzanine looking over it. It is the most " +
      "house per square foot in the range, and the easiest to live in " +
      "year-round.",
  },
  {
    letter: "C",
    slug: "studio-cottage",
    name: "The Studio Cottage",
    tagline: "Cosy long-roofed forms, close to the ground.",
    style: "Long-roof & front-deck pavilion, single / low-rise",
    bhkLabel: "1 BHK",
    sizeRange: "669 – 948 sq ft",
    buildRange: "45 – 60 days",
    bestFor: ["Farm stays", "Weekend homes", "Resort clusters"],
    hero: "/img/gen-cottage-saltbox.jpg",
    gallery: [
      "/img/gen-cottage-cabana.jpg",
      "/img/cottage-small-aframe.jpg",
      "/img/interior-living.jpg",
    ],
    story:
      "Low, warm and grounded. The Studio Cottage takes the long sloping " +
      "roof and the front-deck pavilion form — one comfortable bedroom, a " +
      "deep covered porch, no stairs — and makes it the fastest route to a " +
      "finished, furnished home on your land. Cluster a few and you have a " +
      "resort.",
  },
  {
    letter: "D",
    slug: "micro-studio",
    name: "The Micro Studio",
    tagline: "Compact, modern, and ready in thirty days.",
    style: "Flat / shed-roof studios and arched pods",
    bhkLabel: "Studio",
    sizeRange: "220 – 775 sq ft",
    buildRange: "30 – 60 days",
    bestFor: ["Boutique resort keys", "Home offices", "Rental income units"],
    hero: "/img/studio-shed-glass.jpg",
    gallery: [
      "/img/studio-forest-cube-a.jpg",
      "/img/pod-glamping-cluster.jpg",
      "/img/pod-arched-cluster.jpg",
      "/img/studio-forest-cube-b.jpg",
    ],
    story:
      "The smallest footprint, the quickest turnaround. The Micro Studio " +
      "lands fully furnished in as little as 30 days — modern lofted volumes " +
      "and arched pods. The single best unit economics for an operator " +
      "adding keys to a property.",
  },
  {
    letter: "M",
    slug: "farm-mansion",
    name: "The Farm Mansion",
    tagline: "The large tier — multi-module, made to order.",
    style: "Multi-module estates",
    bhkLabel: "3 – 5 BHK",
    sizeRange: "2,247 – 5,600+ sq ft",
    buildRange: "75 – 110 days",
    bestFor: ["Primary residences", "Luxury retreats", "5-star resorts"],
    hero: "/img/mansion-firepit-luxury.jpg",
    gallery: [
      "/img/mansion-aerial.jpg",
      "/img/gen-mansion-4bhk.jpg",
      "/img/gen-mansion-5bhk.jpg",
    ],
    story:
      "When the brief outgrows a single module, modules join. The Farm " +
      "Mansion is the large tier — three real 3 BHK estates plus made-to-" +
      "order 4 and 5 BHK designs. For homes at this scale, the line lives " +
      "within our parent brand, Farm Mansions™.",
  },
];

/* --------------------------------- models --------------------------------- */

export const models: Model[] = [
  /* ---- A : Micro Mansion ---- */
  {
    id: "aframe-411",
    name: "Micro Mansion 411",
    typeSlug: "micro-mansion",
    typeLetter: "A",
    bhk: "Studio",
    coveredSqft: 411,
    deckSqft: 0,
    totalSqft: 411,
    buildDays: 60,
    footprint: "17 ft wide × 26 ft tall",
    plan: "/plans/plan-aframe-411.jpg",
    renders: [
      "/img/aframe-forest-cluster.jpg",
      "/img/aframe-forest-closeup.jpg",
      "/img/interior-aframe-grid.jpg",
    ],
    blurb:
      "The purest Micro Mansion in the range and our most-booked Airbnb " +
      "unit — a lofted bedroom over an open living core, wrapped in glass " +
      "at the gable.",
    highlights: [
      "Lofted bedroom in the rafters",
      "Full-glass gable façade",
      "Solar panels + rainwater harvesting ready",
      "Sleeps 2 – 3 guests",
    ],
  },
  {
    id: "aframe-918",
    name: "Micro Mansion 918",
    typeSlug: "micro-mansion",
    typeLetter: "A",
    bhk: "1 BHK",
    coveredSqft: 918,
    deckSqft: 0,
    totalSqft: 918,
    buildDays: 60,
    footprint: "24 ft × 24 ft",
    plan: "/plans/plan-aframe-918.jpg",
    renders: [
      "/img/aframe-wood-dark.jpg",
      "/img/aframe-modern-balcony.jpg",
      "/img/aframe-pool.jpg",
    ],
    blurb:
      "A true one-bedroom Micro Mansion: a private bedroom upstairs over a " +
      "common living, dining and kitchen on the ground floor, decks on both " +
      "levels.",
    highlights: [
      "Bedroom on the first floor",
      "Open living / dining / kitchen below",
      "Covered decks on both levels",
      "Delivered fully furnished",
    ],
  },
  {
    id: "aframe-1640",
    name: "Micro Mansion Twin 1640",
    typeSlug: "micro-mansion",
    typeLetter: "A",
    bhk: "2 BHK",
    coveredSqft: 1453,
    deckSqft: 187,
    totalSqft: 1640,
    buildDays: 75,
    footprint: "24 ft × 28 ft",
    plan: "/plans/plan-aframe-1640.jpg",
    renders: [
      "/img/aframe-pool.jpg",
      "/img/aframe-forest-night.jpg",
      "/img/aframe-frame-build.jpg",
    ],
    blurb:
      "Two en-suite bedrooms on the upper floor over a double-height living " +
      "core — the Micro Mansion scaled up for a family that wants room to " +
      "breathe.",
    highlights: [
      "2 bedrooms with attached bathrooms",
      "Double-height living core",
      "Covered decks on both levels",
      "1,453 sq ft covered + 187 sq ft deck",
    ],
  },

  /* ---- B : Heritage Mansion ---- */
  {
    id: "alpine-1008",
    name: "Heritage Mansion 1008",
    typeSlug: "heritage-mansion",
    typeLetter: "B",
    bhk: "2 BHK",
    coveredSqft: 888,
    deckSqft: 120,
    totalSqft: 1008,
    buildDays: 60,
    footprint: "44 ft × 24 ft",
    plan: "/plans/plan-alpine-1008.jpg",
    renders: ["/img/barn-angular-glass.jpg", "/img/interior-bedroom.jpg"],
    blurb:
      "A single-level gable villa: two en-suite bedrooms bracketing an open " +
      "living, dining and kitchen — practical, bright and quick to live in.",
    highlights: [
      "2 bedrooms with attached toilets",
      "Open-plan living / dining / kitchen",
      "10 ft wide deck",
      "888 sq ft covered + 120 sq ft deck",
    ],
  },
  {
    id: "barn-1284",
    name: "Heritage Mansion 1284",
    typeSlug: "heritage-mansion",
    typeLetter: "B",
    bhk: "2 BHK",
    coveredSqft: 1271,
    deckSqft: 13,
    totalSqft: 1284,
    buildDays: 75,
    footprint: "26.5 ft × 29.5 ft",
    plan: "/plans/plan-barn-1284.jpg",
    renders: ["/img/barn-gable-windows.jpg", "/img/aframe-angular-dark.jpg"],
    blurb:
      "Our flagship Heritage Mansion — a double-height living, dining and " +
      "kitchen with a bedroom on each floor and a mezzanine overlooking the " +
      "core.",
    highlights: [
      "2 bedrooms, 2 bathrooms",
      "Double-height common living core",
      "Mezzanine over the living room",
      "Ground-floor deck",
    ],
  },

  /* ---- C : Studio Cottage ---- */
  {
    id: "saltbox-669",
    name: "Studio Cottage 669",
    typeSlug: "studio-cottage",
    typeLetter: "C",
    bhk: "1 BHK",
    coveredSqft: 507,
    deckSqft: 162,
    totalSqft: 669,
    buildDays: 45,
    footprint: "27 ft × 24 ft",
    plan: "/plans/plan-saltbox-669.jpg",
    renders: ["/img/gen-cottage-saltbox.jpg", "/img/cottage-small-aframe.jpg"],
    blurb:
      "Our fastest finished home — a Studio Cottage with a generous open-to-" +
      "sky deck, one bedroom with an attached bath, ready in 45 days.",
    highlights: [
      "Ready in just 45 days",
      "1 bedroom with attached bathroom",
      "162 sq ft open-to-sky deck",
      "Common living / dining / kitchen",
    ],
  },
  {
    id: "cabana-948",
    name: "Studio Cottage 948",
    typeSlug: "studio-cottage",
    typeLetter: "C",
    bhk: "1 BHK",
    coveredSqft: 948,
    deckSqft: 0,
    totalSqft: 948,
    buildDays: 60,
    footprint: "24 ft × 24 ft",
    plan: "/plans/plan-cabana-948.jpg",
    renders: ["/img/gen-cottage-cabana.jpg", "/img/interior-living.jpg"],
    blurb:
      "A two-level Studio Cottage: the bedroom claims the upper floor while " +
      "living, dining, kitchen, a powder room and store fill the ground " +
      "level.",
    highlights: [
      "Bedroom on the first floor",
      "Powder room + store on the ground floor",
      "Covered decks on both levels",
      "Delivered fully furnished",
    ],
  },

  /* ---- D : Micro Studio ---- */
  {
    id: "studio-775",
    name: "Micro Studio Grand 775",
    typeSlug: "micro-studio",
    typeLetter: "D",
    bhk: "Studio",
    coveredSqft: 775,
    deckSqft: 0,
    totalSqft: 775,
    buildDays: 60,
    footprint: "48 ft × 13.5 ft",
    plan: "/plans/plan-studio-775.jpg",
    renders: [
      "/img/studio-forest-cube-a.jpg",
      "/img/studio-forest-cube-b.jpg",
      "/img/interior-studio-grid.jpg",
    ],
    blurb:
      "The premium Micro Studio — a long, low modern volume with a " +
      "mezzanine bedroom, designed for serene, minimalist living close to " +
      "nature.",
    highlights: [
      "Mezzanine bedroom over the living core",
      "Floor-to-ceiling glazing",
      "Full-sized kitchen + bathroom",
      "16 ft interior ceiling height",
    ],
  },
  {
    id: "modroomxl-710",
    name: "Micro Studio XL 710",
    typeSlug: "micro-studio",
    typeLetter: "D",
    bhk: "Studio",
    coveredSqft: 620,
    deckSqft: 90,
    totalSqft: 710,
    buildDays: 30,
    footprint: "15 ft × 30 ft",
    plan: "/plans/plan-modroomxl-710.jpg",
    renders: ["/img/studio-shed-glass.jpg"],
    blurb:
      "The largest of the 30-day Micro Studios — a lofted living room and " +
      "kitchen below, a full sleeping mezzanine above, a deck out front.",
    highlights: [
      "Ready in 30 days",
      "Sleeping mezzanine over the living room",
      "6 ft wide deck",
      "620 sq ft covered + 90 sq ft deck",
    ],
  },
  {
    id: "smarthouse-528",
    name: "Micro Studio 528",
    typeSlug: "micro-studio",
    typeLetter: "D",
    bhk: "Studio",
    coveredSqft: 456,
    deckSqft: 72,
    totalSqft: 528,
    buildDays: 30,
    footprint: "24 ft × 12 ft",
    plan: "/plans/plan-smarthouse-528.jpg",
    renders: ["/img/studio-forest-cube-b.jpg"],
    blurb:
      "A compact double-height Micro Studio — open living, dining and " +
      "kitchen on the ground floor with a sleeping loft tucked above.",
    highlights: [
      "Ready in 30 days",
      "Sleeping loft above the living core",
      "8 ft wide deck",
      "Delivered fully furnished",
    ],
  },
  {
    id: "modroom-487",
    name: "Micro Studio Loft 487",
    typeSlug: "micro-studio",
    typeLetter: "D",
    bhk: "Studio",
    coveredSqft: 415,
    deckSqft: 72,
    totalSqft: 487,
    buildDays: 30,
    footprint: "20 ft × 14 ft",
    plan: "/plans/plan-modroom-487.jpg",
    renders: ["/img/studio-forest-cube-a.jpg"],
    blurb:
      "An efficient lofted Micro Studio — living, dining, kitchen and " +
      "bathroom on the ground floor, a sleeping area lifted into the loft.",
    highlights: [
      "Ready in 30 days",
      "Sleeping area in the loft",
      "12 ft × 6 ft front deck",
      "Common living / dining / kitchen",
    ],
  },
  {
    id: "pod-288",
    name: "Micro Pod 288",
    typeSlug: "micro-studio",
    typeLetter: "D",
    bhk: "Studio",
    coveredSqft: 200,
    deckSqft: 88,
    totalSqft: 288,
    buildDays: 30,
    footprint: "15 ft × 13 ft",
    plan: "/plans/plan-pod-288.jpg",
    renders: ["/img/pod-glamping-cluster.jpg"],
    blurb:
      "A boutique Micro Pod — a single elegant room with an attached " +
      "bathroom and a deep deck for the view. Resort-ready out of the box.",
    highlights: [
      "Ready in 30 days",
      "Single room + attached bathroom",
      "88 sq ft deck",
      "Built for resort clusters",
    ],
  },
  {
    id: "pod-220",
    name: "Micro Pod Arc 220",
    typeSlug: "micro-studio",
    typeLetter: "D",
    bhk: "Studio",
    coveredSqft: 180,
    deckSqft: 40,
    totalSqft: 220,
    buildDays: 30,
    footprint: "22 ft × 10 ft",
    plan: "/plans/plan-pod-220.jpg",
    renders: ["/img/pod-arched-cluster.jpg"],
    blurb:
      "Our arched Micro Pod — a curved silhouette guests fall for, with a " +
      "plush room, a mini bar and an attached bathroom.",
    highlights: [
      "Ready in 30 days",
      "Iconic curved-arch shell",
      "Mini bar + attached bathroom",
      "Lowest entry price in the range",
    ],
  },
  {
    id: "modroom-220",
    name: "Micro Pod Cabin 220",
    typeSlug: "micro-studio",
    typeLetter: "D",
    bhk: "Studio",
    coveredSqft: 180,
    deckSqft: 40,
    totalSqft: 220,
    buildDays: 30,
    footprint: "22 ft × 10 ft",
    plan: "/plans/plan-modroom-220.jpg",
    renders: ["/img/cottage-small-aframe.jpg"],
    blurb:
      "A pocket-sized Micro Pod with the iconic Mansion silhouette — one " +
      "room, an attached bathroom, a small deck. The simplest way to add a " +
      "key to a property.",
    highlights: [
      "Ready in 30 days",
      "Single room + attached bathroom",
      "Compact pitched silhouette",
      "Ships and installs fast",
    ],
  },

  /* ---- M : Farm Mansion ---- */
  {
    id: "aframedouble-3360",
    name: "Farm Mansion 3360",
    typeSlug: "farm-mansion",
    typeLetter: "M",
    bhk: "3 BHK",
    coveredSqft: 2640,
    deckSqft: 720,
    totalSqft: 3360,
    buildDays: 75,
    footprint: "Twin-gable, 56 ft span",
    plan: "/plans/plan-aframedouble-3360.jpg",
    renders: ["/img/mansion-firepit-luxury.jpg", "/img/mansion-aerial.jpg"],
    blurb:
      "Our flagship Farm Mansion — twin volumes joined into a three-bedroom " +
      "estate with vast covered decks. The largest home we build as stock.",
    highlights: [
      "3 bedrooms with attached baths",
      "Twin double-height volumes",
      "720 sq ft of covered deck",
      "Cement-fibre siding + shingle roof",
    ],
  },
  {
    id: "villa-2629",
    name: "Farm Mansion 2629",
    typeSlug: "farm-mansion",
    typeLetter: "M",
    bhk: "3 BHK",
    coveredSqft: 2427,
    deckSqft: 202,
    totalSqft: 2629,
    buildDays: 75,
    footprint: "Two-storey gable",
    plan: "/plans/plan-villa-2629.jpg",
    renders: ["/img/mansion-aerial.jpg"],
    blurb:
      "A two-storey Farm Mansion for a growing family — three bedrooms, a " +
      "wide living room, a full kitchen and decks on both levels.",
    highlights: [
      "3 bedrooms across two floors",
      "Generous living room + dining",
      "Store and powder room",
      "Decks on both levels",
    ],
  },
  {
    id: "aframe-2247",
    name: "Farm Mansion 2247",
    typeSlug: "farm-mansion",
    typeLetter: "M",
    bhk: "3 BHK",
    coveredSqft: 2023,
    deckSqft: 224,
    totalSqft: 2247,
    buildDays: 75,
    footprint: "26 ft × 34 ft",
    plan: "/plans/plan-aframe-2247.jpg",
    renders: ["/img/aframe-pool.jpg", "/img/aframe-modern-balcony.jpg"],
    blurb:
      "A three-bedroom Farm Mansion estate — all bedrooms en-suite, wrapped " +
      "in covered decks, over a double-height living and dining core.",
    highlights: [
      "3 en-suite bedrooms",
      "Double-height living + dining",
      "Wraparound covered decks",
      "2,023 sq ft covered + 224 sq ft deck",
    ],
  },
  {
    id: "mansion-4bhk",
    name: "Farm Mansion 4 BHK",
    typeSlug: "farm-mansion",
    typeLetter: "M",
    bhk: "4 BHK",
    coveredSqft: 0,
    deckSqft: 0,
    totalSqft: 4200,
    buildDays: 90,
    onRequest: true,
    isConcept: true,
    footprint: "Multi-module, made to order",
    plan: null,
    renders: ["/img/gen-mansion-4bhk.jpg"],
    blurb:
      "A made-to-order Farm Mansion concept — two gabled volumes joined by " +
      "a glass link, around 4,200 sq ft, four bedrooms, an infinity pool.",
    highlights: [
      "4 bedrooms, made to order",
      "Two volumes joined by a glass link",
      "≈ 4,200 sq ft across two levels",
      "Designed with Farm Mansions™",
    ],
  },
  {
    id: "mansion-5bhk",
    name: "Farm Mansion 5 BHK",
    typeSlug: "farm-mansion",
    typeLetter: "M",
    bhk: "5 BHK",
    coveredSqft: 0,
    deckSqft: 0,
    totalSqft: 5600,
    buildDays: 110,
    onRequest: true,
    isConcept: true,
    footprint: "Multi-module, made to order",
    plan: null,
    renders: ["/img/gen-mansion-5bhk.jpg"],
    blurb:
      "Our grandest Farm Mansion concept — three stepped volumes following " +
      "a slope, around 5,600 sq ft, five bedrooms, multi-level decks and a " +
      "pool.",
    highlights: [
      "5 bedrooms, made to order",
      "Three volumes stepping down a slope",
      "≈ 5,600 sq ft, multi-level decks",
      "Designed with Farm Mansions™",
    ],
  },
];

/* --------------------------------- helpers --------------------------------- */

export function getType(slug: string): HouseType | undefined {
  return houseTypes.find((t) => t.slug === slug);
}

export function getModel(id: string): Model | undefined {
  return models.find((m) => m.id === id);
}

export function modelsForType(slug: TypeSlug): Model[] {
  return models.filter((m) => m.typeSlug === slug);
}

/** A handful of hero models for the home page. */
export const featuredModelIds = [
  "aframe-411",
  "saltbox-669",
  "barn-1284",
  "aframedouble-3360",
];
