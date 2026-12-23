export const SITE_DOMAIN = "DogGroomingBudget.com";
export const SITE_NAME = "DogGroomingBudget";
export const SITE_URL = "https://doggroomingbudget.com";
export const SITE_TAGLINE = "Dog Grooming Cost Calculator & Home DIY Equipment Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
} as const;

export type ClusterSlug =
  | "clippers-and-blades"
  | "dryers-and-vacuums"
  | "tables-and-bathing-stations"
  | "brushes-shears-and-deshedding"
  | "shampoos-and-coat-care"
  | "nails-ears-and-hygiene"
  | "breed-grooming-budgets"
  | "salon-costs-and-diy-savings";

export interface ClusterDef {
  slug: ClusterSlug;
  name: string;
  shortName: string;
  description: string;
  eyebrow: string;
  heroStat: string;
  iconName:
    | "scissors"
    | "wind"
    | "bath"
    | "sparkles"
    | "droplets"
    | "shield"
    | "dog"
    | "calculator";
}

export const CLUSTERS: ClusterDef[] = [
  {
    slug: "clippers-and-blades",
    name: "Dog Clippers, A5 Blades & Trimmers",
    shortName: "Clippers & Blades",
    eyebrow: "Cutting Hardware",
    heroStat: "3,400–4,500 SPM",
    description:
      "Rotary and brushless A5 dog clippers, cordless trimmers, detachable ceramic vs. steel blades, and stainless steel guide comb sets tested on curly, silky, and matted coats.",
    iconName: "scissors",
  },
  {
    slug: "dryers-and-vacuums",
    name: "High-Velocity Dryers & Grooming Vacuums",
    shortName: "Dryers & Vacuums",
    eyebrow: "Blowouts & Suction",
    heroStat: "3.2–4.0+ HP",
    description:
      "Forced-air high-velocity dryers that blast water out of dense double coats in half the time, plus low-noise HEPA pet grooming vacuum kits that trap loose fur at the source.",
    iconName: "wind",
  },
  {
    slug: "tables-and-bathing-stations",
    name: "Grooming Tables, Elevated Tubs & Sprayers",
    shortName: "Tables & Tubs",
    eyebrow: "Home Ergonomics",
    heroStat: "30\"–48\" Tables",
    description:
      "Wobble-free folding and hydraulic grooming tables, raised Booster Bath tubs, high-pressure shower wands, and safe restraint arms that eliminate back strain.",
    iconName: "bath",
  },
  {
    slug: "brushes-shears-and-deshedding",
    name: "Slicker Brushes, Rakes & Grooming Shears",
    shortName: "Brushes & Shears",
    eyebrow: "Coat Maintenance",
    heroStat: "Zero Mat Fees",
    description:
      "Long-pin slicker brushes, greyhound buttercombs, safe undercoat rakes, and curved/thinning shears that prevent salon dematting fees and deliver smooth home finishes.",
    iconName: "sparkles",
  },
  {
    slug: "shampoos-and-coat-care",
    name: "Dog Shampoos, Gallon Concentrates & Detanglers",
    shortName: "Shampoos & Coats",
    eyebrow: "Dilution Economics",
    heroStat: "$0.35 / Bath",
    description:
      "16:1 and 32:1 professional gallon shampoo concentrates, soap-free oatmeal washes, medicated chlorhexidine formulas, and silicone-slip detanglers for every skin type.",
    iconName: "droplets",
  },
  {
    slug: "nails-ears-and-hygiene",
    name: "Nail Grinders, Clippers, Ears & Paw Care",
    shortName: "Nails & Hygiene",
    eyebrow: "Between-Groom Care",
    heroStat: "Save $260+/yr",
    description:
      "Quiet rotary diamond nail grinders, razor-sharp plier clippers, veterinary ear cleansers, bulldog wrinkle pastes, and enzymatic toothpastes for stress-free upkeep.",
    iconName: "shield",
  },
  {
    slug: "breed-grooming-budgets",
    name: "Breed Grooming Costs & DIY Coat Schedules",
    shortName: "Breed Budgets",
    eyebrow: "Breed Economics",
    heroStat: "36+ US Breeds",
    description:
      "Real US salon price breakdowns, exact 4-to-12-week grooming schedules, and coat-tailored home tool stacks for Goldendoodles, Poodles, Golden Retrievers, Huskies, and more.",
    iconName: "dog",
  },
  {
    slug: "salon-costs-and-diy-savings",
    name: "US Salon Pricing, Mobile Fees & Break-Even Math",
    shortName: "Salon vs. DIY",
    eyebrow: "Financial Guides",
    heroStat: "$500–$1,400/yr",
    description:
      "National salon vs. mobile van price comparisons, PetSmart vs. Petco package breakdowns, tipping math, hidden fee guides, and multi-dog DIY break-even worksheets.",
    iconName: "calculator",
  },
];

export const CLUSTER_MAP: Record<ClusterSlug, ClusterDef> = Object.fromEntries(
  CLUSTERS.map((c) => [c.slug, c])
) as Record<ClusterSlug, ClusterDef>;
