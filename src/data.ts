import type { IconName } from "./components/ui";

export type CategorySlug = "telescopes" | "binoculars" | "rifle-scopes" | "accessories";

export type NavChild = {
  label: string;
  path: string;
  icon: IconName;
  text: string;
};

export type NavItem = {
  label: string;
  path: string;
  children?: NavChild[];
};

export const nav: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "Telescopes", path: "/telescopes" },
  { label: "Binoculars", path: "/binoculars" },
  { label: "Rifle Scopes", path: "/rifle-scopes" },
  { label: "Accessories", path: "/accessories" },
  {
    label: "Sectors",
    path: "/sectors",
    children: [
      {
        label: "Military & Defense",
        path: "/sectors/military-defense",
        icon: "box",
        text: "Field-ready optics, documentation & deployment support.",
      },
      {
        label: "Law Enforcement",
        path: "/sectors/law-enforcement",
        icon: "shield",
        text: "Duty optics with priority fulfillment and training.",
      },
      {
        label: "Wholesale",
        path: "/sectors/wholesale",
        icon: "store",
        text: "Volume pricing, private label & regional distribution.",
      },
    ],
  },
  { label: "Custom Solutions", path: "/custom-solutions" },
  { label: "About Us", path: "/about" },
];

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  spec: string;
  price: string;
  badge?: string;
  image: string;
  pos?: string;
  featured?: boolean;
  rating: number;
  reviewCount: number;
  summary: string;
  description: string;
  features: string[];
  specs: { label: string; value: string }[];
};

const productData: Product[] = [
  {
    slug: "professional-astronomical-telescope",
    name: "Professional Astronomical Telescope",
    category: "telescopes",
    spec: "90mm Aperture · 600mm Focal",
    price: "$689.00",
    badge: "BEST SELLER",
    image: "/images/xinvyu-hero.png",
    pos: "75% 50%",
    featured: true,
    rating: 4.9,
    reviewCount: 184,
    summary: "A balanced 90mm refractor for lunar, planetary, and deep-sky observation.",
    description:
      "The AX-90 pairs a fully multi-coated 90mm objective with a precision two-speed focuser and a stable alt-az mount. It is engineered to deliver sharp, high-contrast views from a backyard terrace or a remote dark-sky site without a complicated setup.",
    features: [
      "Fully multi-coated 90mm achromatic objective",
      "Two-speed Crayford-style focuser",
      "Stable aluminum tripod with accessory tray",
      "Includes 25mm and 10mm eyepieces",
      "Backpack-compatible travel configuration",
    ],
    specs: [
      { label: "Aperture", value: "90 mm" },
      { label: "Focal length", value: "600 mm" },
      { label: "Focal ratio", value: "f/6.7" },
      { label: "Mount", value: "Alt-azimuth" },
      { label: "Weight", value: "5.8 kg" },
      { label: "Warranty", value: "2 years" },
    ],
  },
  {
    slug: "hd-pro-spotting-scope",
    name: "HD Pro Spotting Scope",
    category: "telescopes",
    spec: "20–60× Zoom · ED Glass",
    price: "$429.00",
    badge: "NEW",
    image: "/images/xinvyu-lens.png",
    pos: "28% 50%",
    featured: true,
    rating: 4.8,
    reviewCount: 126,
    summary: "A weather-sealed ED spotting scope built for long-range observation.",
    description:
      "The HD Pro brings extra-low dispersion glass and a 20–60× zoom eyepiece into a compact, nitrogen-purged body. The result is crisp edge-to-edge definition in low light, with the durability to handle dust, rain, and long days in the field.",
    features: [
      "ED objective for reduced chromatic aberration",
      "20–60× smooth zoom eyepiece",
      "Nitrogen-purged, waterproof construction",
      "Dual-focus system for fast and fine adjustment",
      "Rotating tripod collar",
    ],
    specs: [
      { label: "Objective", value: "80 mm ED" },
      { label: "Magnification", value: "20–60×" },
      { label: "Field of view", value: "2.1–1.0°" },
      { label: "Waterproof", value: "IPX7" },
      { label: "Length", value: "352 mm" },
      { label: "Weight", value: "1.46 kg" },
    ],
  },
  {
    slug: "compact-travel-telescope",
    name: "Compact Travel Telescope",
    category: "telescopes",
    spec: "70mm · Tabletop Mount",
    price: "$329.00",
    image: "/images/xinvyu-hero.png",
    pos: "34% 50%",
    rating: 4.6,
    reviewCount: 73,
    summary: "A packable 70mm scope for travel, camping, and spontaneous skywatching.",
    description:
      "Designed for life away from home, the Travel 70 breaks down into a padded carry case and sets up in under two minutes. Its tabletop mount works on picnic tables, car hoods, and rocky ledges alike.",
    features: [
      "70mm multi-coated objective",
      "Two-minute tool-free setup",
      "Compact tabletop mount",
      "Padded carry case included",
      "Smartphone photography adapter compatible",
    ],
    specs: [
      { label: "Aperture", value: "70 mm" },
      { label: "Focal length", value: "400 mm" },
      { label: "Focal ratio", value: "f/5.7" },
      { label: "Mount", value: "Tabletop alt-az" },
      { label: "Weight", value: "2.9 kg" },
      { label: "Warranty", value: "2 years" },
    ],
  },
  {
    slug: "apochromatic-refractor-102",
    name: "Apochromatic Refractor 102",
    category: "telescopes",
    spec: "102mm · Triplet APO",
    price: "$1,249.00",
    badge: "PRO",
    image: "/images/xinvyu-lens.png",
    pos: "55% 50%",
    rating: 4.9,
    reviewCount: 48,
    summary: "A triplet apochromatic refractor for demanding visual and imaging work.",
    description:
      "With a 102mm triplet APO objective and a precision 3-inch focuser, this refractor delivers the color correction and mechanical stability required for serious astrophotography. The optical tube is machined from aluminum and finished with a durable matte coating.",
    features: [
      "102mm triplet apochromatic objective",
      "FPL-53 equivalent ED glass",
      "3-inch dual-speed rotatable focuser",
      "CNC-machined aluminum tube",
      "Imaging-ready with optional field flattener",
    ],
    specs: [
      { label: "Aperture", value: "102 mm" },
      { label: "Focal length", value: "714 mm" },
      { label: "Focal ratio", value: "f/7" },
      { label: "Focuser", value: "3-inch dual speed" },
      { label: "Tube weight", value: "4.4 kg" },
      { label: "Warranty", value: "3 years" },
    ],
  },
  {
    slug: "high-power-ed-binoculars",
    name: "High-Power ED Binoculars",
    category: "binoculars",
    spec: "10×42 · Phase Corrected",
    price: "$249.00",
    image: "/images/xinvyu-oem.png",
    pos: "70% 50%",
    featured: true,
    rating: 4.8,
    reviewCount: 213,
    summary: "Lightweight 10×42 binoculars with phase-corrected prisms for field work.",
    description:
      "A daily-carry binocular that balances magnification, light transmission, and weight. Phase-corrected roof prisms and ED glass produce natural color and sharp detail, while the magnesium chassis keeps the package comfortable on long hikes.",
    features: [
      "ED glass with phase-corrected roof prisms",
      "10× magnification with 42mm objective",
      "Nitrogen-purged, fog-proof housing",
      "Twist-up eyecups and long eye relief",
      "Magnesium alloy body",
    ],
    specs: [
      { label: "Magnification", value: "10×" },
      { label: "Objective", value: "42 mm" },
      { label: "Field of view", value: "6.5°" },
      { label: "Eye relief", value: "17 mm" },
      { label: "Weight", value: "680 g" },
      { label: "Warranty", value: "2 years" },
    ],
  },
  {
    slug: "compact-8x32-field-binoculars",
    name: "Compact 8×32 Field Binoculars",
    category: "binoculars",
    spec: "8×32 · 380g",
    price: "$179.00",
    image: "/images/xinvyu-oem.png",
    pos: "25% 50%",
    rating: 4.7,
    reviewCount: 156,
    summary: "A compact, wide-field binocular for hiking and everyday observation.",
    description:
      "The 8×32 Field is built for travelers who want a capable binocular without the bulk. Its wide field of view makes it easy to pick up fast-moving birds, while the compact body fits into a jacket pocket.",
    features: [
      "Wide 7.8° field of view",
      "Compact 380g body",
      "Fully multi-coated optics",
      "Waterproof and fog-proof",
      "Included harness and carry pouch",
    ],
    specs: [
      { label: "Magnification", value: "8×" },
      { label: "Objective", value: "32 mm" },
      { label: "Field of view", value: "7.8°" },
      { label: "Eye relief", value: "15 mm" },
      { label: "Weight", value: "380 g" },
      { label: "Warranty", value: "2 years" },
    ],
  },
  {
    slug: "marine-7x50-binoculars",
    name: "Marine 7×50 Binoculars",
    category: "binoculars",
    spec: "7×50 · Compass Reticle",
    price: "$219.00",
    image: "/images/xinvyu-lens.png",
    pos: "35% 50%",
    rating: 4.6,
    reviewCount: 91,
    summary: "Bright 7×50 optics with an integrated compass for coastal and marine use.",
    description:
      "Built for low-light coastal conditions, the Marine 7×50 uses large 50mm objectives and a rugged, rubber-armored housing. The illuminated compass reticle and rangefinding scale support safe navigation on the water.",
    features: [
      "7×50 configuration for low-light brightness",
      "Illuminated compass reticle",
      "Rangefinding scale",
      "Rubber-armored, waterproof body",
      "Floating neck strap included",
    ],
    specs: [
      { label: "Magnification", value: "7×" },
      { label: "Objective", value: "50 mm" },
      { label: "Field of view", value: "6.4°" },
      { label: "Waterproof", value: "IPX7" },
      { label: "Weight", value: "1.1 kg" },
      { label: "Warranty", value: "2 years" },
    ],
  },
  {
    slug: "wide-field-10x50-binoculars",
    name: "Wide-Field 10×50 Binoculars",
    category: "binoculars",
    spec: "10×50 · 6.5° Field",
    price: "$199.00",
    image: "/images/xinvyu-hero.png",
    pos: "20% 60%",
    rating: 4.5,
    reviewCount: 64,
    summary: "A wide-field astronomy binocular that is easy to hold and easy to aim.",
    description:
      "The 10×50 Wide-Field is a straightforward astronomy binocular with enough aperture for star fields and bright nebulae. Its wide 6.5° field makes it easy to navigate the night sky without a finder.",
    features: [
      "10×50 optics for night-sky use",
      "Wide 6.5° apparent field",
      "BAK-4 prisms with multi-coating",
      "Tripod adapter compatible",
      "Ergonomic center-focus wheel",
    ],
    specs: [
      { label: "Magnification", value: "10×" },
      { label: "Objective", value: "50 mm" },
      { label: "Field of view", value: "6.5°" },
      { label: "Prism", value: "BAK-4" },
      { label: "Weight", value: "890 g" },
      { label: "Warranty", value: "2 years" },
    ],
  },
  {
    slug: "tactical-precision-rifle-scope",
    name: "Tactical Precision Rifle Scope",
    category: "rifle-scopes",
    spec: "4–16×44 · FFP Reticle",
    price: "$359.00",
    badge: "NEW",
    image: "/images/xinvyu-lens.png",
    pos: "62% 50%",
    featured: true,
    rating: 4.9,
    reviewCount: 137,
    summary: "A first-focal-plane tactical scope with repeatable turrets and bright glass.",
    description:
      "The Tactical Precision 4–16×44 is built around a first-focal-plane reticle and a robust 30mm tube. Exposed locking turrets track repeatably, while the illuminated reticle stays visible in low light.",
    features: [
      "First-focal-plane illuminated reticle",
      "Locking, zero-reset exposed turrets",
      "30mm one-piece aluminum tube",
      "Fully multi-coated ED glass",
      "Shock and fog proof",
    ],
    specs: [
      { label: "Magnification", value: "4–16×" },
      { label: "Objective", value: "44 mm" },
      { label: "Reticle", value: "FFP MIL" },
      { label: "Tube", value: "30 mm" },
      { label: "Click value", value: "0.1 MIL" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    slug: "long-range-ffp-scope-5-25x56",
    name: "Long-Range FFP Scope 5–25×56",
    category: "rifle-scopes",
    spec: "5–25×56 · 34mm Tube",
    price: "$799.00",
    badge: "PRO",
    image: "/images/xinvyu-lens.png",
    pos: "45% 50%",
    rating: 4.8,
    reviewCount: 58,
    summary: "A 34mm long-range optic with a high-resolution ED objective.",
    description:
      "Designed for extended distances, the 5–25×56 combines a large ED objective with a 34mm main tube for generous elevation travel. The precision parallax turret and zero-stop elevation make repeatable long-range work straightforward.",
    features: [
      "5–25× magnification range",
      "56mm ED objective",
      "34mm tube with 90 MOA elevation travel",
      "Illuminated first-focal-plane reticle",
      "Precision side-focus parallax",
    ],
    specs: [
      { label: "Magnification", value: "5–25×" },
      { label: "Objective", value: "56 mm ED" },
      { label: "Tube", value: "34 mm" },
      { label: "Elevation travel", value: "90 MOA" },
      { label: "Weight", value: "1.02 kg" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    slug: "lightweight-hunting-scope-3-12x42",
    name: "Lightweight Hunting Scope 3–12×42",
    category: "rifle-scopes",
    spec: "3–12×42 · 520g",
    price: "$289.00",
    image: "/images/xinvyu-oem.png",
    pos: "40% 50%",
    rating: 4.6,
    reviewCount: 84,
    summary: "A lightweight hunting optic with a simple, dependable reticle.",
    description:
      "At just 520g, the 3–12×42 keeps a hunting rifle balanced and easy to carry. Its illuminated duplex reticle and capped turrets are designed for practical field use, not unnecessary complexity.",
    features: [
      "Lightweight 520g aluminum body",
      "3–12× magnification range",
      "Illuminated duplex reticle",
      "Capped, zero-reset turrets",
      "Waterproof and fog-proof",
    ],
    specs: [
      { label: "Magnification", value: "3–12×" },
      { label: "Objective", value: "42 mm" },
      { label: "Reticle", value: "Illuminated duplex" },
      { label: "Tube", value: "1 inch" },
      { label: "Weight", value: "520 g" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    slug: "mil-spec-prism-scope-1-8x24",
    name: "Mil-Spec Prism Scope 1–8×24",
    category: "rifle-scopes",
    spec: "1–8×24 · LPVO",
    price: "$459.00",
    image: "/images/xinvyu-lens.png",
    pos: "70% 50%",
    rating: 4.7,
    reviewCount: 39,
    summary: "A compact low-power variable optic for close-to-mid-range duty use.",
    description:
      "The 1–8×24 LPVO offers true 1× performance for close-range engagement and a bright 8× top end for intermediate distances. The etched reticle remains visible with or without illumination.",
    features: [
      "True 1× to 8× magnification",
      "Etched, illuminated BDC reticle",
      "Compact 30mm tube",
      "Capped windage and elevation turrets",
      "Hard-anodized aircraft aluminum",
    ],
    specs: [
      { label: "Magnification", value: "1–8×" },
      { label: "Objective", value: "24 mm" },
      { label: "Reticle", value: "Etched BDC" },
      { label: "Tube", value: "30 mm" },
      { label: "Weight", value: "540 g" },
      { label: "Warranty", value: "5 years" },
    ],
  },
  {
    slug: "carbon-fiber-tripod",
    name: "Carbon Fiber Tripod",
    category: "accessories",
    spec: "4-Section · 12kg Load",
    price: "$149.00",
    image: "/images/xinvyu-hero.png",
    pos: "86% 62%",
    rating: 4.8,
    reviewCount: 102,
    summary: "A stable, lightweight tripod for spotting scopes and travel telescopes.",
    description:
      "Four-section carbon fiber legs keep pack weight low without sacrificing stability. A fluid pan head and adjustable center column make it easy to track birds, aircraft, or the night sky.",
    features: [
      "Carbon fiber four-section legs",
      "12kg maximum load capacity",
      "Fluid pan-and-tilt head",
      "Adjustable center column",
      "Padded carry bag included",
    ],
    specs: [
      { label: "Material", value: "Carbon fiber" },
      { label: "Max height", value: "168 cm" },
      { label: "Folded length", value: "48 cm" },
      { label: "Load capacity", value: "12 kg" },
      { label: "Weight", value: "1.35 kg" },
      { label: "Warranty", value: "2 years" },
    ],
  },
  {
    slug: "universal-scope-mount",
    name: "Universal Scope Mount",
    category: "accessories",
    spec: "30mm · Quick Release",
    price: "$89.00",
    image: "/images/xinvyu-oem.png",
    pos: "72% 58%",
    rating: 4.5,
    reviewCount: 67,
    summary: "A precision quick-release mount for 30mm and 34mm optics.",
    description:
      "Machined from aircraft-grade aluminum, this quick-release mount returns to zero reliably and fits Picatinny rails. Interchangeable rings support both 30mm and 34mm tubes.",
    features: [
      "Aircraft-grade aluminum construction",
      "Quick-release Picatinny interface",
      "Interchangeable 30mm / 34mm rings",
      "Recoil lug for repeatable return to zero",
      "Includes mounting hardware",
    ],
    specs: [
      { label: "Fits", value: "30 / 34 mm tubes" },
      { label: "Rail", value: "Picatinny" },
      { label: "Material", value: "7075 aluminum" },
      { label: "Weight", value: "186 g" },
      { label: "Finish", value: "Hard anodized" },
      { label: "Warranty", value: "2 years" },
    ],
  },
  {
    slug: "optical-cleaning-kit",
    name: "Optical Cleaning Kit",
    category: "accessories",
    spec: "Lens Pen · Microfiber",
    price: "$39.00",
    image: "/images/xinvyu-lens.png",
    pos: "18% 40%",
    rating: 4.7,
    reviewCount: 145,
    summary: "A field-safe cleaning kit for lenses, eyepieces, and prisms.",
    description:
      "Everything needed to keep optical surfaces clean without damaging coatings. The kit includes a carbon lens pen, microfiber cloths, a blower brush, and a sealed cleaning solution.",
    features: [
      "Carbon lens pen for field cleaning",
      "Two lint-free microfiber cloths",
      "Rubber air blower and soft brush",
      "Alcohol-free lens cleaning solution",
      "Compact weather-resistant case",
    ],
    specs: [
      { label: "Kit contents", value: "6 pieces" },
      { label: "Solution", value: "30 ml alcohol-free" },
      { label: "Case", value: "Water-resistant EVA" },
      { label: "Weight", value: "210 g" },
      { label: "Safe for", value: "All optical coatings" },
      { label: "Warranty", value: "1 year" },
    ],
  },
  {
    slug: "carry-case-harness",
    name: "Carry Case & Harness",
    category: "accessories",
    spec: "Padded · Weatherproof",
    price: "$69.00",
    image: "/images/xinvyu-oem.png",
    pos: "28% 45%",
    rating: 4.4,
    reviewCount: 52,
    summary: "A padded, weatherproof case with a quick-access harness.",
    description:
      "A protective carry system for spotting scopes, binoculars, and small telescopes. The padded interior is configurable, while the quick-access harness keeps optics close on the move.",
    features: [
      "Weatherproof 600D outer shell",
      "Configurable padded dividers",
      "Quick-access shoulder harness",
      "External accessory pockets",
      "Fits most 80mm spotting scopes",
    ],
    specs: [
      { label: "Interior", value: "42 × 26 × 17 cm" },
      { label: "Material", value: "600D polyester" },
      { label: "Padding", value: "20 mm foam" },
      { label: "Weight", value: "720 g" },
      { label: "Water resistance", value: "Weatherproof" },
      { label: "Warranty", value: "1 year" },
    ],
  },
];

export const products = productData;

export type Category = {
  slug: CategorySlug;
  name: string;
  eyebrow: string;
  title: string;
  text: string;
  intro: string;
  image: string;
  pos?: string;
  stats: { value: string; label: string }[];
  filters: string[];
};

export const categories: Record<CategorySlug, Category> = {
  telescopes: {
    slug: "telescopes",
    name: "Telescopes",
    eyebrow: "ASTRONOMY & LONG-RANGE",
    title: "OPTICS FOR THE NIGHT SKY.",
    text: "Refractors, spotting scopes, and travel instruments engineered for sharp, high-contrast views in any environment.",
    intro:
      "From a first lunar observation to deep-sky imaging, every XINVYU telescope is built around optical clarity, stable mechanics, and a setup that stays out of the way of the experience.",
    image: "/images/xinvyu-hero.png",
    pos: "62% 50%",
    stats: [
      { value: "04", label: "Models" },
      { value: "90mm", label: "Max aperture" },
      { value: "2 yr", label: "Warranty" },
    ],
    filters: ["All Telescopes", "Astronomical", "Spotting", "Travel"],
  },
  binoculars: {
    slug: "binoculars",
    name: "Binoculars",
    eyebrow: "FIELD & WILDLIFE",
    title: "CLARITY FOR EVERY JOURNEY.",
    text: "Lightweight, weather-sealed binoculars with ED glass and phase-corrected prisms for long days in the field.",
    intro:
      "Whether you are tracking birds at dawn, scanning a coastline, or navigating at night, our binocular range is tuned for brightness, balance, and dependable handling.",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1600&q=85",
    stats: [
      { value: "04", label: "Models" },
      { value: "10×", label: "Max power" },
      { value: "680g", label: "From weight" },
    ],
    filters: ["All Binoculars", "Birding", "Marine", "Astronomy"],
  },
  "rifle-scopes": {
    slug: "rifle-scopes",
    name: "Rifle Scopes",
    eyebrow: "PRECISION OPTICS",
    title: "HOLD ZERO. SEE EVERY DETAIL.",
    text: "First-focal-plane and low-power variable optics with repeatable turrets and durable, field-tested mechanics.",
    intro:
      "Our rifle scopes are designed around repeatability: precise tracking, positive clicks, and glass that stays bright when conditions deteriorate.",
    image: "/images/xinvyu-lens.png",
    pos: "55% 50%",
    stats: [
      { value: "04", label: "Models" },
      { value: "25×", label: "Max power" },
      { value: "5 yr", label: "Warranty" },
    ],
    filters: ["All Rifle Scopes", "Tactical", "Hunting", "Long Range"],
  },
  accessories: {
    slug: "accessories",
    name: "Accessories",
    eyebrow: "SUPPORT SYSTEMS",
    title: "BUILT TO GO THE DISTANCE.",
    text: "Tripods, mounts, cases, and cleaning tools that keep professional optics protected and ready.",
    intro:
      "The right accessory is the difference between an optic that stays in the case and one that goes everywhere with you.",
    image: "/images/xinvyu-oem.png",
    pos: "45% 50%",
    stats: [
      { value: "04", label: "Essentials" },
      { value: "12kg", label: "Max load" },
      { value: "IPX", label: "Weather ready" },
    ],
    filters: ["All Accessories", "Support", "Protection", "Care"],
  },
};

export const scenarios = [
  {
    tag: "DISCOVER",
    title: "ASTRONOMY OBSERVATION",
    text: "Explore distant planets, stars, and celestial objects with precision optical equipment.",
    image:
      "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=1400&q=85",
    path: "/telescopes",
  },
  {
    tag: "OBSERVE",
    title: "WILDLIFE & BIRD WATCHING",
    text: "Observe wildlife and discover the smallest details of nature.",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1400&q=85",
    path: "/binoculars",
  },
  {
    tag: "EXPLORE",
    title: "OUTDOOR ADVENTURE",
    text: "Reliable optical performance for outdoor exploration and adventure.",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
    path: "/accessories",
  },
];

export const collections = [
  {
    title: "ASTRONOMICAL TELESCOPES",
    text: "Reach beyond the visible horizon.",
    image:
      "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=1000&q=85",
    path: "/telescopes",
  },
  {
    title: "SPOTTING SCOPES",
    text: "Long-range definition without compromise.",
    image: "/images/xinvyu-hero.png",
    path: "/telescopes",
  },
  {
    title: "BINOCULARS",
    text: "Lightweight clarity for every journey.",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85",
    path: "/binoculars",
  },
  {
    title: "SCOPES & ACCESSORIES",
    text: "Built to perform under pressure.",
    image: "/images/xinvyu-oem.png",
    path: "/accessories",
  },
];

export const purchasePlans = [
  {
    id: "institutional",
    icon: "building" as IconName,
    audience: "DEPARTMENT / AGENCY PROCUREMENT",
    title: "Institutional Plan",
    text: "For departments, agencies, and institutions purchasing through formal channels. Quotations, documentation, and delivery are handled end to end.",
    features: [
      "Dedicated institutional account manager",
      "Volume-based quotation & framework pricing",
      "PO, invoice & compliance documentation",
      "Priority production and delivery slots",
      "Optional field training & servicing",
    ],
    cta: "Institutional Plan",
    path: "/contact",
  },
  {
    id: "individual",
    icon: "user" as IconName,
    audience: "INDIVIDUAL PURCHASE",
    title: "Individual Plan",
    text: "For individual buyers who want genuine XINVYU optics with straightforward retail terms, full warranty support, and no minimum order.",
    features: [
      "No minimum order — buy a single unit",
      "Secure checkout & tracked global shipping",
      "30-day returns and 2-year warranty",
      "Free shipping on orders over $200",
    ],
    cta: "Individual Plan",
    path: "/shop",
    featured: true,
  },
  {
    id: "wholesale",
    icon: "store" as IconName,
    audience: "STOCK & RESALE",
    title: "Wholesale Plan",
    text: "For distributors, dealers, and retail stockists ordering for resale. Volume pricing and regional support built around your market.",
    features: [
      "Tiered wholesale pricing from 20 units",
      "Private label & custom packaging options",
      "Regional exclusivity by agreement",
      "Marketing assets & product training",
      "Dedicated replenishment support",
    ],
    cta: "Dealer Plan",
    path: "/sectors/wholesale",
  },
];

export type ReviewPhoto = {
  src: string;
  pos?: string;
  alt: string;
};

export type Review = {
  name: string;
  role: string;
  location: string;
  title: string;
  text: string;
  product: string;
  productImage: string;
  date: string;
  photos: ReviewPhoto[];
};

export const reviews: Review[] = [
  {
    name: "Michael R.",
    role: "Outdoor Explorer",
    location: "Colorado, USA",
    title: "Excellent Optical Clarity",
    text: "The image quality is impressive, with sharp details and excellent clarity at long range. I took it above the treeline and it never let me down.",
    product: "HD Pro Spotting Scope",
    productImage: "/images/xinvyu-hero.png",
    date: "MARCH 2026",
    photos: [
      {
        src: "/images/xinvyu-hero.png",
        pos: "62% 50%",
        alt: "Customer photo of a spotting scope set up over a mountain valley",
      },
      {
        src: "https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=900&q=80",
        alt: "Kingfisher photographed through XINVYU optics",
      },
      {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",
        alt: "Mountain range observed from a customer field trip",
      },
    ],
  },
  {
    name: "Sarah K.",
    role: "Astronomy Enthusiast",
    location: "Portland, USA",
    title: "Reliable and Well Built",
    text: "The product feels solid and professionally manufactured. The focusing system is incredibly smooth, and my first night-sky session was unforgettable.",
    product: "AX-90 Astronomical Telescope",
    productImage: "/images/xinvyu-hero.png",
    date: "FEBRUARY 2026",
    photos: [
      {
        src: "/images/xinvyu-hero.png",
        pos: "52% 58%",
        alt: "Telescope silhouette at dusk from the customer's backyard",
      },
      {
        src: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=900&q=80",
        alt: "Nebula captured by a customer with the AX-90 telescope",
      },
      {
        src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
        alt: "Milky Way over snow-covered mountains",
      },
    ],
  },
  {
    name: "Thomas Weber",
    role: "Optics Distributor",
    location: "Munich, Germany",
    title: "Great Customization Support",
    text: "The team communicated clearly and helped us develop a customized optical line that fits our market perfectly. A genuine manufacturing partner.",
    product: "OEM Optical Program",
    productImage: "/images/xinvyu-oem.png",
    date: "JANUARY 2026",
    photos: [
      {
        src: "/images/xinvyu-oem.png",
        pos: "55% 50%",
        alt: "Customer-shared photo of OEM optical lens components",
      },
      {
        src: "/images/xinvyu-lens.png",
        pos: "48% 52%",
        alt: "Close-up of a finished optical assembly from the OEM program",
      },
      {
        src: "/images/xinvyu-hero.png",
        pos: "70% 50%",
        alt: "Finished spotting scope supplied through the OEM program",
      },
    ],
  },
  {
    name: "Elena P.",
    role: "Wildlife Photographer",
    location: "Barcelona, Spain",
    title: "Lightweight, Sharp, Dependable",
    text: "I carry these binoculars every day. They are light enough for long hikes and sharp enough to identify birds in low morning light.",
    product: "High-Power ED Binoculars",
    productImage: "/images/xinvyu-lens.png",
    date: "DECEMBER 2025",
    photos: [
      {
        src: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=900&q=80",
        alt: "Macaw observed through a customer's ED binoculars",
      },
      {
        src: "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=80",
        alt: "Forest trail where the customer tested the binoculars",
      },
      {
        src: "/images/xinvyu-lens.png",
        pos: "40% 50%",
        alt: "Customer photo of the ED optical coating",
      },
    ],
  },
  {
    name: "James O.",
    role: "Range Instructor",
    location: "Texas, USA",
    title: "Holds Zero in Any Condition",
    text: "The turrets are repeatable, the glass is bright, and it has held zero through dust, rain, and long days at the range. Exactly what I needed.",
    product: "Tactical Precision Rifle Scope",
    productImage: "/images/xinvyu-lens.png",
    date: "NOVEMBER 2025",
    photos: [
      {
        src: "/images/xinvyu-lens.png",
        pos: "60% 50%",
        alt: "Customer close-up of the tactical scope glass",
      },
      {
        src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
        alt: "Desert range road where the scope was field tested",
      },
      {
        src: "/images/xinvyu-hero.png",
        pos: "76% 50%",
        alt: "Spotting setup on a rocky ridge",
      },
    ],
  },
  {
    name: "Priya N.",
    role: "Night Sky Observer",
    location: "Pune, India",
    title: "My First Real Telescope",
    text: "Setup took minutes and the included guide made my first session easy. Seeing Saturn's rings from my terrace was worth every rupee.",
    product: "Beginner Astronomy Kit",
    productImage: "/images/xinvyu-hero.png",
    date: "OCTOBER 2025",
    photos: [
      {
        src: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&w=900&q=80",
        alt: "Customer's first astrophotography attempt of the Milky Way",
      },
      {
        src: "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=900&q=80",
        alt: "Star field captured with the beginner astronomy kit",
      },
      {
        src: "/images/xinvyu-hero.png",
        pos: "45% 55%",
        alt: "Customer's beginner astronomy telescope set up for the night",
      },
    ],
  },
];

export const ratingBars = [
  { label: "5", value: 92 },
  { label: "4", value: 6 },
  { label: "3", value: 1 },
  { label: "2", value: 0.6 },
  { label: "1", value: 0.4 },
];

export type Sector = {
  slug: "military-defense" | "law-enforcement" | "wholesale";
  name: string;
  icon: IconName;
  eyebrow: string;
  title: string;
  text: string;
  description: string;
  image: string;
  pos?: string;
  stats: { value: string; label: string }[];
  capabilities: { icon: IconName; title: string; text: string }[];
  compliance: string[];
  recommended: string[];
  process: { step: string; title: string; text: string }[];
  wholesaleTiers?: { tier: string; units: string; benefit: string }[];
};

export const sectors: Sector[] = [
  {
    slug: "military-defense",
    name: "Military & Defense",
    icon: "box",
    eyebrow: "SECTOR / DEFENSE PROCUREMENT",
    title: "FIELD-READY OPTICS FOR DEMANDING OPERATIONS.",
    text: "Optical systems, documentation, and delivery support for defense procurement teams, depots, and field units.",
    description:
      "XINVYU works with defense procurement offices and approved suppliers to deliver durable optical equipment with the documentation, traceability, and delivery reliability that formal programs require.",
    image: "/images/xinvyu-oem.png",
    pos: "55% 50%",
    stats: [
      { value: "48h", label: "Quote response" },
      { value: "100%", label: "Documented QC" },
      { value: "5 yr", label: "Optics warranty" },
    ],
    capabilities: [
      {
        icon: "shield",
        title: "Ruggedized Optical Systems",
        text: "Shock, fog, and dust-resistant optics tested for field deployment.",
      },
      {
        icon: "file",
        title: "Procurement Documentation",
        text: "Formal quotations, invoices, compliance statements, and traceability records.",
      },
      {
        icon: "clock",
        title: "Priority Delivery",
        text: "Reserved production slots and coordinated logistics for scheduled programs.",
      },
      {
        icon: "tool",
        title: "Field Support",
        text: "Operator familiarization, maintenance guidance, and replacement planning.",
      },
    ],
    compliance: [
      "Formal PO and invoicing support",
      "Documented multi-stage quality control",
      "Country-of-origin and material declarations",
      "Serialized asset and warranty records",
      "Secure packaging and shipment coordination",
    ],
    recommended: [
      "tactical-precision-rifle-scope",
      "hd-pro-spotting-scope",
      "high-power-ed-binoculars",
      "long-range-ffp-scope-5-25x56",
    ],
    process: [
      {
        step: "01",
        title: "Requirement Review",
        text: "Share your optical requirements, quantities, and delivery schedule with our program team.",
      },
      {
        step: "02",
        title: "Formal Quotation",
        text: "Receive a documented quote with specifications, lead times, and compliance information.",
      },
      {
        step: "03",
        title: "Production & QC",
        text: "Your order enters a reserved production slot with staged quality inspection.",
      },
      {
        step: "04",
        title: "Delivery & Support",
        text: "Coordinated shipment, serialized records, and post-delivery support.",
      },
    ],
  },
  {
    slug: "law-enforcement",
    name: "Law Enforcement",
    icon: "shield",
    eyebrow: "SECTOR / LAW ENFORCEMENT",
    title: "DUTY OPTICS. READY WHEN YOU ARE.",
    text: "Dependable observation and targeting optics for patrol, tactical, and investigative teams, with fast fulfillment and training support.",
    description:
      "Law enforcement teams need equipment that works the first time, every time. Our duty optics are configured for rapid deployment, repeatable performance, and straightforward maintenance.",
    image: "/images/xinvyu-hero.png",
    pos: "70% 50%",
    stats: [
      { value: "24h", label: "Priority quotes" },
      { value: "IPX7", label: "Weather sealed" },
      { value: "2 yr", label: "Duty warranty" },
    ],
    capabilities: [
      {
        icon: "focus",
        title: "Duty-Ready Optics",
        text: "Bright, fast-acquisition optics for patrol and tactical observation.",
      },
      {
        icon: "clock",
        title: "Rapid Fulfillment",
        text: "Priority allocation for active duty teams and replacement requirements.",
      },
      {
        icon: "users",
        title: "Team Training",
        text: "Optics familiarization and maintenance sessions for your unit.",
      },
      {
        icon: "file",
        title: "Department Purchasing",
        text: "Purchase orders, quotes, and streamlined department invoicing.",
      },
    ],
    compliance: [
      "Department purchase order support",
      "Priority allocation for active teams",
      "Serialized equipment records",
      "Replacement and servicing pathway",
      "Optional on-site training sessions",
    ],
    recommended: [
      "mil-spec-prism-scope-1-8x24",
      "tactical-precision-rifle-scope",
      "compact-8x32-field-binoculars",
      "marine-7x50-binoculars",
    ],
    process: [
      {
        step: "01",
        title: "Team Consultation",
        text: "Tell us how your unit operates and which observation roles need coverage.",
      },
      {
        step: "02",
        title: "Configured Quote",
        text: "We recommend a configuration and provide a department-ready quotation.",
      },
      {
        step: "03",
        title: "Priority Build",
        text: "Approved orders move through a priority production and QC queue.",
      },
      {
        step: "04",
        title: "Issue & Training",
        text: "Receive equipment with serialized records and optional team familiarization.",
      },
    ],
  },
  {
    slug: "wholesale",
    name: "Wholesale & Distribution",
    icon: "store",
    eyebrow: "SECTOR / WHOLESALE",
    title: "BUILD YOUR OPTICS CATALOGUE.",
    text: "Tiered wholesale pricing, private label options, and regional support for distributors, dealers, and retail stockists.",
    description:
      "From a single store to a regional distribution network, XINVYU provides predictable supply, protected pricing, and marketing support to help your optics category grow.",
    image: "/images/xinvyu-oem.png",
    pos: "40% 50%",
    stats: [
      { value: "20", label: "Min. units" },
      { value: "3", label: "Pricing tiers" },
      { value: "12", label: "Markets served" },
    ],
    capabilities: [
      {
        icon: "store",
        title: "Tiered Pricing",
        text: "Volume-based wholesale pricing that rewards growing order sizes.",
      },
      {
        icon: "layers",
        title: "Private Label",
        text: "Custom branding, packaging, and product configuration for your market.",
      },
      {
        icon: "globe",
        title: "Regional Support",
        text: "Territory discussions, replenishment planning, and market protection.",
      },
      {
        icon: "headset",
        title: "Partner Enablement",
        text: "Product training, marketing assets, and dedicated account support.",
      },
    ],
    compliance: [
      "Minimum order from 20 units",
      "Tiered pricing at 20 / 100 / 500 units",
      "Private label from 100 units",
      "Regional exclusivity by agreement",
      "Dedicated replenishment planning",
    ],
    recommended: [
      "high-power-ed-binoculars",
      "professional-astronomical-telescope",
      "tactical-precision-rifle-scope",
      "carbon-fiber-tripod",
    ],
    process: [
      {
        step: "01",
        title: "Partner Application",
        text: "Tell us about your market, store network, and target product mix.",
      },
      {
        step: "02",
        title: "Tier & Territory",
        text: "We confirm pricing tier, minimums, and available regional terms.",
      },
      {
        step: "03",
        title: "Sample & Range",
        text: "Review samples and finalize your opening product range and branding.",
      },
      {
        step: "04",
        title: "Replenishment",
        text: "Set a replenishment cadence with dedicated account support.",
      },
    ],
    wholesaleTiers: [
      {
        tier: "Stockist",
        units: "20–99 units",
        benefit: "Entry wholesale pricing and marketing assets.",
      },
      {
        tier: "Dealer",
        units: "100–499 units",
        benefit: "Better pricing, private label option, and priority stock.",
      },
      {
        tier: "Distributor",
        units: "500+ units",
        benefit: "Best pricing, regional terms, and dedicated planning.",
      },
    ],
  },
];

export const getCategory = (slug: string): Category | undefined =>
  categories[slug as CategorySlug];

export const getProduct = (slug: string): Product | undefined =>
  productData.find((product) => product.slug === slug);

export const getSector = (slug: string): Sector | undefined =>
  sectors.find((sector) => sector.slug === slug);

export const productsByCategory = (slug: CategorySlug): Product[] =>
  productData.filter((product) => product.category === slug);

export const relatedProducts = (product: Product): Product[] =>
  productData.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 4);

export const featuredProducts = productData.filter((product) =>
  [
    "professional-astronomical-telescope",
    "hd-pro-spotting-scope",
    "high-power-ed-binoculars",
    "tactical-precision-rifle-scope",
  ].includes(product.slug)
);
