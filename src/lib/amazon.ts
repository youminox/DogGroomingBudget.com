import type { ClusterSlug } from "./site";

export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  brand: string;
  model: string;
  badge: string;
  title: string;
  subtitle: string;
  priceRange: string;
  features: string[];
  cluster: ClusterSlug;
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas / Global (US): amazon.com with tag=charlielingan-20
 * - Spain & Europe (ES): amazon.es with tag=charlielingan-21
 */
export function buildAmazonSearchUrl(
  queryUS: string,
  queryES: string,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonModelUrl(
  brandAndModel: string,
  region: AmazonStoreRegion
): string {
  const clean = brandAndModel.trim();
  return buildAmazonSearchUrl(clean, `${clean} perro`, region);
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const AMAZON_CATALOG: Record<string, AmazonProductRecommendation> = {
  ANDIS_AGC2: {
    id: "andis-agc2",
    brand: "Andis",
    model: "ProClip AGC2 UltraEdge Super 2-Speed",
    badge: "Best Overall A5 Clipper",
    title: "Andis ProClip AGC2 UltraEdge Super 2-Speed Clipper",
    subtitle: "3,400–4,400 SPM sealed rotary motor that glides through dense Doodle, Poodle, and matted coats without bogging down.",
    priceRange: "$155–$185",
    features: [
      "Accepts all universal A5 detachable blades and stainless steel guide combs",
      "Sealed maintenance-free rotary motor runs cool with zero intake vent hair clogs",
      "14-foot heavy-duty salon cord reaches comfortably around any grooming table",
    ],
    cluster: "clippers-and-blades",
    queryUS: "Andis ProClip AGC2 UltraEdge Super 2-Speed dog clipper",
    queryES: "Andis AGC2 Super 2 Speed cortapelos perro",
    ctaLabel: "Check Andis AGC2 on Amazon",
  },
  WAHL_KM10: {
    id: "wahl-km10-plus",
    brand: "Wahl",
    model: "KM10+ Brushless 2-Speed",
    badge: "Coolest Brushless Motor",
    title: "Wahl KM10+ Brushless 2-Speed Professional Dog Clipper",
    subtitle: "10,000-hour brushless motor with constant speed control that automatically boosts torque when hitting thick patches.",
    priceRange: "$215–$245",
    features: [
      "Featherweight 12.3 oz ergonomic body reduces wrist strain on full 60-minute grooms",
      "Constant-speed brushless drive prevents pulling on dense curly or wool coats",
      "Compatible with Wahl Competition Series, Andis UltraEdge, and CeramicEdge A5 blades",
    ],
    cluster: "clippers-and-blades",
    queryUS: "Wahl KM10 Brushless 2-Speed dog clipper",
    queryES: "Wahl KM10 cortapelos perros profesional",
    ctaLabel: "Check Wahl KM10+ on Amazon",
  },
  WAHL_BRAVURA: {
    id: "wahl-bravura",
    brand: "Wahl",
    model: "Bravura Lithium 5-in-1",
    badge: "Best Cordless Detail Trimmer",
    title: "Wahl Bravura Lithium-Ion 5-in-1 Cordless Clipper",
    subtitle: "Ultra-quiet 5,500 SPM cordless trimmer with an integrated #9, #10, #15, #30, and #40 adjustable blade for paws, faces, and small breeds.",
    priceRange: "$160–$185",
    features: [
      "90-minute lithium-ion runtime with cord/cordless dual operation",
      "Low vibration keeps anxious dogs calm during paw pad and sanitary trims",
      "Pairs seamlessly with Wahl Stainless Steel 5-in-1 attachment guide combs",
    ],
    cluster: "clippers-and-blades",
    queryUS: "Wahl Bravura Lithium dog clipper 5 in 1",
    queryES: "Wahl Bravura cortapelos perro inalambrico",
    ctaLabel: "Check Wahl Bravura on Amazon",
  },
  ONEISALL_RFC676: {
    id: "oneisall-rfc676",
    brand: "Oneisall",
    model: "Low-Noise Cordless RFC-676",
    badge: "Best Budget Home Kit",
    title: "Oneisall Low-Noise Cordless Dog Clipper Kit",
    subtitle: "Under-50 dB entry cordless kit with ceramic-titanium blade and 6 guide combs—ideal for touch-ups and non-matted home trims.",
    priceRange: "$30–$42",
    features: [
      "Whisper-quiet motor eases clipper-shy dogs into DIY grooming sessions",
      "Detachable ceramic blade stays cooler than bare metal on quick sanitary trims",
      "Pays for itself on the very first skipped salon appointment",
    ],
    cluster: "clippers-and-blades",
    queryUS: "Oneisall low noise cordless dog clippers kit",
    queryES: "Oneisall cortapelos perros silencioso",
    ctaLabel: "Check Oneisall Kit on Amazon",
  },
  FLYING_PIG_DRYER: {
    id: "flying-pig-flying-one",
    brand: "Flying Pig",
    model: "Flying One 4.0 HP High-Velocity Dryer",
    badge: "Best Home Force Dryer",
    title: "Flying Pig Flying One 4.0 HP High-Velocity Dog Dryer",
    subtitle: "Powder-coated steel forced-air blower with stepless airflow dial and low/high heat switch that cuts double-coat drying time by 60%.",
    priceRange: "$185–$215",
    features: [
      "High-velocity airflow blasts water and loose undercoat right off the skin",
      "10-foot flexible hose keeps motor noise farther away from anxious dogs",
      "Includes round and flat concentrator nozzles plus washable rear foam filter",
    ],
    cluster: "dryers-and-vacuums",
    queryUS: "Flying Pig Flying One High Velocity Dog Grooming Dryer",
    queryES: "Flying Pig secador alta velocidad perros",
    ctaLabel: "Check Flying Pig Dryer on Amazon",
  },
  SHELANDY_DRYER: {
    id: "shelandy-3-2hp",
    brand: "Shelandy",
    model: "3.2 HP Stepless Force Dryer (STL-1902)",
    badge: "Best Budget Force Dryer",
    title: "Shelandy 3.2 HP Stepless Adjustable Pet Force Dryer",
    subtitle: "Lightweight, sub-$80 forced-air dog dryer that blasts water from medium-to-large coats without the skin-burn risk of human dryers.",
    priceRange: "$68–$85",
    features: [
      "Stepless wind dial lets you ramp airflow gently for nervous puppies and ears",
      "Includes 4 interchangeable nozzles for fluff-drying, blasting, or spot drying",
      "Pays for itself after just 2 skipped salon deshedding visits",
    ],
    cluster: "dryers-and-vacuums",
    queryUS: "Shelandy 3.2HP stepless adjustable pet hair force dryer",
    queryES: "Shelandy secador perros alta velocidad",
    ctaLabel: "Check Shelandy Dryer on Amazon",
  },
  NEAKASA_P2_PRO: {
    id: "neakasa-p2-pro",
    brand: "Neakasa",
    model: "P2 Pro Pet Grooming Vacuum Kit",
    badge: "Best Grooming Vacuum",
    title: "Neakasa P2 Pro 2L Pet Grooming Vacuum & Clipper Kit",
    subtitle: "All-in-one 10,500Pa low-noise vacuum that sucks 99% of shed undercoat and clipped fur straight into a 2-liter HEPA canister.",
    priceRange: "$139–$179",
    features: [
      "Large 2L quick-empty dustbin handles full shedding sessions on Labs and Huskies",
      "52 dB eco mode keeps nervous dogs relaxed indoors on hardwood or carpet",
      "Bundles deshedding tool, slicker brush, electric clipper, and crevice nozzle",
    ],
    cluster: "dryers-and-vacuums",
    queryUS: "Neakasa P2 Pro Pet Grooming Vacuum Kit",
    queryES: "Neakasa P2 Pro aspirador peluqueria perros",
    ctaLabel: "Check Neakasa P2 Pro on Amazon",
  },
  FLYING_PIG_TABLE: {
    id: "flying-pig-table",
    brand: "Flying Pig",
    model: "Heavy-Duty 36\" / 44\" Folding Grooming Table",
    badge: "Best Home Grooming Table",
    title: "Flying Pig Heavy-Duty Folding Dog Grooming Table",
    subtitle: "330 lb-rated rust-resistant steel frame with bone-textured non-slip rubber mat, clamp arm, loop, and under-table storage basket.",
    priceRange: "$135–$175",
    features: [
      "Zero-wobble goal-post steel legs stabilize heavy Goldendoodles and Shepherds",
      "Folds flat in 30 seconds to store cleanly in a garage or laundry closet",
      "Ergonomic 32-inch working height saves your lower back during 45-minute grooms",
    ],
    cluster: "tables-and-bathing-stations",
    queryUS: "Flying Pig Heavy Duty Folding Dog Grooming Table",
    queryES: "mesa peluqueria canina plegable profesional",
    ctaLabel: "Check Flying Pig Table on Amazon",
  },
  BOOSTER_BATH: {
    id: "booster-bath",
    brand: "Booster Bath",
    model: "Elevated Pet Bathing Center",
    badge: "Best Elevated Dog Tub",
    title: "Booster Bath Elevated Pet Bathing Center (Medium/Large/XL)",
    subtitle: "360-degree walk-around raised washing station with 3-point harness restraint, fan spray nozzle, and drain hose—no more kneeling over tubs.",
    priceRange: "$175–$220",
    features: [
      "Supports dogs up to 175 lbs with non-slip textured rubber floor mat",
      "Snaps apart in 60 seconds for flat seasonal storage in garage or shed",
      "Built-in shampoo caddy and quick-connect fan sprayer speed rinsing by 40%",
    ],
    cluster: "tables-and-bathing-stations",
    queryUS: "Booster Bath Elevated Pet Bathing Center",
    queryES: "banera elevada perros portatil",
    ctaLabel: "Check Booster Bath on Amazon",
  },
  WATERPIK_WAND: {
    id: "waterpik-pet-wand-pro",
    brand: "Waterpik",
    model: "Pet Wand Pro Dog Shower Attachment",
    badge: "Best Bath Sprayer Wand",
    title: "Waterpik Pet Wand Pro Indoor/Outdoor Dog Shower Attachment",
    subtitle: "Contoured comb-spray wand with an 8-foot hose that drives warm water directly down to dense double-coat skin for residue-free rinsing.",
    priceRange: "$35–$48",
    features: [
      "One-handed water flow dial switches from high-penetration spray to gentle face stream",
      "Includes both indoor shower diverter and outdoor garden hose adapter",
      "Cuts bathtub shampoo rinse time in half to prevent soap-residue itching",
    ],
    cluster: "tables-and-bathing-stations",
    queryUS: "Waterpik Pet Wand Pro Dog Shower Attachment",
    queryES: "Waterpik Pet Wand Pro ducha perros",
    ctaLabel: "Check Waterpik Wand on Amazon",
  },
  BIG_G_SLICKER: {
    id: "chris-christensen-big-g",
    brand: "Chris Christensen",
    model: "Big G Coral Slicker Brush",
    badge: "Gold Standard Doodle Brush",
    title: "Chris Christensen Big G Coral Long-Pin Slicker Brush",
    subtitle: "Salon-favorite long-pin curved slicker that reaches straight through dense curly Doodle and Poodle hair to stop mats before they form.",
    priceRange: "$62–$69",
    features: [
      "30% more angled pins than standard slickers cut line-brushing time in half",
      "Flexible cushion pad glides cleanly without causing painful brush burn",
      "Prevents $30–$60 salon dematting fees on Goldendoodles, Poodles, and Bichons",
    ],
    cluster: "brushes-shears-and-deshedding",
    queryUS: "Chris Christensen Big G Dog Slicker Brush Coral",
    queryES: "Chris Christensen Big G carda perro",
    ctaLabel: "Check Big G Slicker on Amazon",
  },
  MAXPOWER_RAKE: {
    id: "maxpower-planet-rake",
    brand: "Maxpower Planet",
    model: "Dual-Sided Undercoat Dematting Rake",
    badge: "Best Value Shedding Tool",
    title: "Maxpower Planet Dual-Sided 9/17-Tooth Undercoat Rake",
    subtitle: "Rounded-outside, sharpened-inside stainless teeth slice stubborn mats with the 9-tooth side and lift dead undercoat with the 17-tooth side.",
    priceRange: "$11–$15",
    features: [
      "Protects live topcoat guard hairs on Golden Retrievers, Huskies, and Shepherds",
      "Rounded tips massage skin safely without scraping sensitive areas",
      "Under $15—an essential staple for spring and fall coat-blow season",
    ],
    cluster: "brushes-shears-and-deshedding",
    queryUS: "Maxpower Planet Original Pet Grooming Rake",
    queryES: "rastrillo subpelo perros doble cara deslanador",
    ctaLabel: "Check Maxpower Rake on Amazon",
  },
  GIMARS_SHEARS: {
    id: "gimars-6-in-1-shears",
    brand: "Gimars",
    model: "6-in-1 Titanium Safety Round-Tip Scissors Kit",
    badge: "Safest Home Shear Kit",
    title: "Gimars 6-in-1 4CR Titanium Dog Grooming Scissors Kit",
    subtitle: "Complete straight, curved, and thinning shear kit with rounded safety tips so DIY owners can trim around eyes, ears, and paws confidently.",
    priceRange: "$24–$34",
    features: [
      "Blunt round tips eliminate accidental eye or ear-leather pokes on wiggly dogs",
      "Includes thinning shears to erase clipper tracks and blend face fluff naturally",
      "Silicone finger mufflers reduce metallic clicking noises near sensitive ears",
    ],
    cluster: "brushes-shears-and-deshedding",
    queryUS: "Gimars 6 in 1 Dog Grooming Scissors Safety Round Tip",
    queryES: "tijeras peluqueria canina punta redondeada kit",
    ctaLabel: "Check Gimars Shears on Amazon",
  },
  EARTHBATH_SHAMPOO: {
    id: "earthbath-oatmeal-aloe",
    brand: "Earthbath",
    model: "Oatmeal & Aloe Dog Shampoo (16 oz / 1-Gallon)",
    badge: "Best Sensitive Skin Wash",
    title: "Earthbath Oatmeal & Aloe Soap-Free Dog Shampoo",
    subtitle: "pH-balanced, soap-free colloidal oatmeal formula that soothes itchy dry skin, rinses clean, and never strips topical flea treatments.",
    priceRange: "$15 (16 oz) / $48 (Gallon)",
    features: [
      "10:1 gallon concentrate drops per-bath shampoo spend under $0.45",
      "Available in Fragrance-Free or Vanilla & Almond for allergy-prone coats",
      "Zero parabens, sulfates, or harsh detergents that disrupt canine skin pH",
    ],
    cluster: "shampoos-and-coat-care",
    queryUS: "Earthbath Oatmeal and Aloe Dog Shampoo",
    queryES: "Earthbath champu avena aloe perros",
    ctaLabel: "Check Earthbath on Amazon",
  },
  ICE_ON_ICE: {
    id: "chris-christensen-ice-on-ice",
    brand: "Chris Christensen",
    model: "Ice on Ice Detangler & Finishing Spray",
    badge: "Top Salon Detangler",
    title: "Chris Christensen Ice on Ice Detangling & Finishing Spray",
    subtitle: "Moroccan argan-infused coat shield that creates instant slicker-brush slip, repels outdoor dirt, and protects coats from UV dryness.",
    priceRange: "$28–$34",
    features: [
      "Works wet or dry to break down friction knots behind ears and under harnesses",
      "Available as a 16:1 concentrate for multi-dog households seeking low unit cost",
      "Zero sticky oil residue that attracts dust between baths",
    ],
    cluster: "shampoos-and-coat-care",
    queryUS: "Chris Christensen Ice on Ice Detangler Dog Spray",
    queryES: "Chris Christensen Ice on Ice desenredante perros",
    ctaLabel: "Check Ice on Ice on Amazon",
  },
  DREMEL_7350: {
    id: "dremel-7350-pet",
    brand: "Dremel",
    model: "7350-PET 4V Cordless Nail Grinder",
    badge: "Most Trusted Nail Grinder",
    title: "Dremel 7350-PET 4V USB-Rechargeable Dog Nail Grinder",
    subtitle: "Lightweight cordless rotary grinder engineered for quiet, smooth beveling on black or thick nails without splintering claws.",
    priceRange: "$34–$42",
    features: [
      "Smooth low-vibration motor reduces paw pulling on grinder-shy dogs",
      "Standard replaceable 60-grit sanding bands keep lifetime upkeep under $5/yr",
      "Pays for itself after just 2 skipped $20 walk-in salon nail grinds",
    ],
    cluster: "nails-ears-and-hygiene",
    queryUS: "Dremel 7350-PET Cordless Pet Nail Grinder",
    queryES: "Dremel 7350 PET lima unas perros",
    ctaLabel: "Check Dremel 7350-PET on Amazon",
  },
  CASFUY_GRINDER: {
    id: "casfuy-6-speed",
    brand: "Casfuy",
    model: "6-Speed Quiet Dog Nail Grinder (N20)",
    badge: "Best Quiet LED Grinder",
    title: "Casfuy 6-Speed Quiet Dog Nail Grinder with Dual LEDs",
    subtitle: "Under-40 dB diamond-bit drum grinder with dual LED quick-finder lights and 3 port sizes for toy breeds up to giant claws.",
    priceRange: "$24–$32",
    features: [
      "Dual LED lights help illuminate the pink blood quick inside light and medium claws",
      "6 adjustable RPM speeds let you start gentle and step up for thick nails",
      "Long-lasting diamond drum bit eliminates frequent sanding band swaps",
    ],
    cluster: "nails-ears-and-hygiene",
    queryUS: "Casfuy 6-Speed Dog Nail Grinder LED",
    queryES: "Casfuy lima unas perro silenciosa LED",
    ctaLabel: "Check Casfuy Grinder on Amazon",
  },
  SAFARI_CLIPPER: {
    id: "safari-nail-trimmer",
    brand: "Safari",
    model: "Professional Stainless Steel Nail Trimmer (770045)",
    badge: "Top Salon Plier Clipper",
    title: "Safari Professional Stainless Steel Dog Nail Trimmer",
    subtitle: "Razor-sharp double-edged stainless steel blades slice cleanly through tough nails with zero crushing—backed by a built-in safety stop.",
    priceRange: "$12–$16",
    features: [
      "Clean shear action prevents painful nail splitting common with dull clippers",
      "Ergonomic rubberized grip provides steady control for 1 mm sliver cuts",
      "Pair with Miracle Care Kwik Stop Styptic Powder for complete home nail safety",
    ],
    cluster: "nails-ears-and-hygiene",
    queryUS: "Safari Professional Stainless Steel Nail Trimmer for Dogs",
    queryES: "Safari cortaunas perros acero inoxidable profesional",
    ctaLabel: "Check Safari Trimmer on Amazon",
  },
};

export function getClusterRecommendations(
  cluster: ClusterSlug,
  limit = 3
): AmazonProductRecommendation[] {
  const all = Object.values(AMAZON_CATALOG);
  const primary = all.filter((p) => p.cluster === cluster);
  if (primary.length >= limit) return primary.slice(0, limit);
  // Blend high-ROI cross-cluster essentials for breed/salon clusters
  const fallbackIds =
    cluster === "breed-grooming-budgets"
      ? ["ANDIS_AGC2", "FLYING_PIG_DRYER", "BIG_G_SLICKER", "EARTHBATH_SHAMPOO"]
      : cluster === "salon-costs-and-diy-savings"
        ? ["ONEISALL_RFC676", "SHELANDY_DRYER", "DREMEL_7350", "FLYING_PIG_TABLE"]
        : ["ANDIS_AGC2", "SHELANDY_DRYER", "EARTHBATH_SHAMPOO"];
  const extra = fallbackIds
    .map((k) => AMAZON_CATALOG[k])
    .filter((x) => x && !primary.some((p) => p.id === x.id));
  return [...primary, ...extra].slice(0, limit);
}
