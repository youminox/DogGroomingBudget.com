"use client";

import { useEffect, useMemo, useState } from "react";
import { Calculator, CheckCircle2, ExternalLink, Sparkles, TrendingDown } from "lucide-react";
import {
  AMAZON_CATALOG,
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

type SizeKey = "small" | "medium" | "large" | "giant";
type CoatKey = "smooth" | "double" | "silky" | "curly";
type ModeKey = "salon" | "mobile" | "hybrid" | "diy";
type RegionTier = "low" | "avg" | "high";
type KitTier = "essential" | "midrange" | "pro";

interface BreedPreset {
  name: string;
  size: SizeKey;
  coat: CoatKey;
  defaultWeeks: number;
  baseSalon: number;
  note: string;
}

const BREED_PRESETS: BreedPreset[] = [
  { name: "Goldendoodle (Standard)", size: "large", coat: "curly", defaultWeeks: 6, baseSalon: 140, note: "Curly/fleece hybrid coat often carries a 25%–40% salon complexity fee." },
  { name: "Goldendoodle (Mini)", size: "medium", coat: "curly", defaultWeeks: 6, baseSalon: 98, note: "Requires line-brushing 3–4x weekly to avoid $25+ dematting surcharges." },
  { name: "Standard Poodle", size: "large", coat: "curly", defaultWeeks: 5, baseSalon: 128, note: "Precision face, feet, and scissoring add labor hours at salons." },
  { name: "Toy / Miniature Poodle", size: "small", coat: "curly", defaultWeeks: 5, baseSalon: 75, note: "High visit frequency (8–10x/yr) makes a cordless A5 clipper pay off fast." },
  { name: "Bernedoodle (Standard)", size: "large", coat: "curly", defaultWeeks: 6, baseSalon: 155, note: "Heavy tri-color coats take 2.5–3 hours to wash, blow out, and clip." },
  { name: "Cavapoo / Cockapoo", size: "small", coat: "curly", defaultWeeks: 6, baseSalon: 82, note: "Easy small-table DIY candidate using a 5-in-1 clipper and Big G slicker." },
  { name: "Golden Retriever", size: "large", coat: "double", defaultWeeks: 8, baseSalon: 98, note: "Needs bath, undercoat blowout, and feather outline—never a full body shave." },
  { name: "German Shepherd", size: "large", coat: "double", defaultWeeks: 8, baseSalon: 105, note: "Heavy year-round undercoat makes a force dryer or grooming vacuum shine." },
  { name: "Siberian Husky", size: "large", coat: "double", defaultWeeks: 8, baseSalon: 115, note: "Spring/fall coat blows trigger $30–$45 deshedding fees at salons." },
  { name: "Samoyed / Great Pyrenees", size: "giant", coat: "double", defaultWeeks: 8, baseSalon: 155, note: "Giant dense coats take 3+ hours; a 4.0 HP dryer pays off in 2 baths." },
  { name: "Australian Shepherd", size: "medium", coat: "double", defaultWeeks: 8, baseSalon: 90, note: "Bath, blowout, and thinning-shear sanitary/feather trim." },
  { name: "Pembroke Welsh Corgi", size: "medium", coat: "double", defaultWeeks: 8, baseSalon: 72, note: "Dense double undercoat sheds heavily—home blowout + rake saves $450+/yr." },
  { name: "Shih Tzu / Maltese", size: "small", coat: "silky", defaultWeeks: 5, baseSalon: 74, note: "Puppy-cut upkeep every 5–6 weeks totals $650–$950/yr with tips." },
  { name: "Yorkshire Terrier (Yorkie)", size: "small", coat: "silky", defaultWeeks: 6, baseSalon: 68, note: "Fine human-like hair trims cleanly with lightweight cordless clippers." },
  { name: "Bichon Frise", size: "small", coat: "curly", defaultWeeks: 5, baseSalon: 85, note: "Plush scissor-finished coats benefit hugely from hybrid home baths." },
  { name: "Miniature Schnauzer", size: "small", coat: "silky", defaultWeeks: 6, baseSalon: 76, note: "Classic #10/#7FC pattern clips cleanly at home on a 30\" table." },
  { name: "Cocker Spaniel", size: "medium", coat: "silky", defaultWeeks: 6, baseSalon: 86, note: "Frequent ear cleaning and skirt/puppy-cut upkeep." },
  { name: "French Bulldog / Pug", size: "small", coat: "smooth", defaultWeeks: 6, baseSalon: 52, note: "No haircut needed—save most by doing baths, folds, and nail grinds at home." },
  { name: "Labrador Retriever", size: "large", coat: "smooth", defaultWeeks: 8, baseSalon: 72, note: "Oily short double coat washes cleanly in 20 minutes with a shower wand." },
  { name: "Newfoundland / Berner", size: "giant", coat: "double", defaultWeeks: 8, baseSalon: 175, note: "Highest salon rates in the US—an elevated tub and HV dryer pay back immediately." },
  { name: "Custom / Mixed Breed", size: "medium", coat: "double", defaultWeeks: 8, baseSalon: 85, note: "Adjust size, coat complexity, and visit cadence below for your dog." },
];

const SIZE_BASE: Record<SizeKey, { label: string; sub: string; price: number; bathConsumable: number }> = {
  small: { label: "Small (<25 lbs)", sub: "Toy Poodle, Yorkie, Frenchie", price: 62, bathConsumable: 1.45 },
  medium: { label: "Medium (25–60 lbs)", sub: "Mini Doodle, Corgi, Spaniel", price: 88, bathConsumable: 1.95 },
  large: { label: "Large (60–90 lbs)", sub: "Golden, Husky, Std Doodle", price: 115, bathConsumable: 2.55 },
  giant: { label: "Giant (90+ lbs)", sub: "Pyrenees, Berner, Newfie", price: 158, bathConsumable: 3.35 },
};

const COAT_MULT: Record<CoatKey, { label: string; mult: number; kitRec: KitTier }> = {
  smooth: { label: "Smooth / Short Coat", mult: 0.72, kitRec: "essential" },
  double: { label: "Double Coat / Heavy Shedder", mult: 1.05, kitRec: "midrange" },
  silky: { label: "Silky / Drop Coat (Haircut)", mult: 1.12, kitRec: "midrange" },
  curly: { label: "Curly / Fleece (Doodle & Poodle)", mult: 1.28, kitRec: "pro" },
};

const REGION_MULT: Record<RegionTier, { label: string; mult: number }> = {
  low: { label: "Rural / Low-Cost US (-15%)", mult: 0.85 },
  avg: { label: "US National Average", mult: 1.0 },
  high: { label: "High-Cost Metro (+30%)", mult: 1.3 },
};

const KIT_TIERS: Record<KitTier, { label: string; cost: number; desc: string }> = {
  essential: { label: "Essential Bath & Nail ($90)", cost: 90, desc: "Shower wand, brush/rake, gallon shampoo, nail grinder" },
  midrange: { label: "Clipper + Force Dryer ($235)", cost: 235, desc: "Pro A5 clipper or vacuum kit + 3.2 HP force dryer + combs" },
  pro: { label: "Pro Salon-at-Home ($440)", cost: 440, desc: "Brushless/rotary A5 clipper + 4.0 HP dryer + folding table + Big G" },
};

export default function DogGroomingCalculator() {
  const [regionStore, setRegionStore] = useState<AmazonStoreRegion>("US");
  const [breedIdx, setBreedIdx] = useState(0);
  const [size, setSize] = useState<SizeKey>("large");
  const [coat, setCoat] = useState<CoatKey>("curly");
  const [weeks, setWeeks] = useState<number>(6);
  const [regionTier, setRegionTier] = useState<RegionTier>("avg");
  const [mode, setMode] = useState<ModeKey>("diy");
  const [kitTier, setKitTier] = useState<KitTier>("pro");
  const [includeTip, setIncludeTip] = useState<boolean>(true);
  const [dogCount, setDogCount] = useState<number>(1);

  useEffect(() => {
    setRegionStore(detectUserAmazonRegion());
  }, []);

  function handleBreedSelect(idx: number) {
    setBreedIdx(idx);
    const b = BREED_PRESETS[idx];
    if (b) {
      setSize(b.size);
      setCoat(b.coat);
      setWeeks(b.defaultWeeks);
      setKitTier(COAT_MULT[b.coat].kitRec);
    }
  }

  const calc = useMemo(() => {
    const visitsPerYear = Math.round((52 / weeks) * 10) / 10;
    const baseSession =
      SIZE_BASE[size].price * COAT_MULT[coat].mult * REGION_MULT[regionTier].mult;
    const tipMult = includeTip ? 1.18 : 1.0;

    const salonPerVisit = Math.round(baseSession * tipMult);
    const mobilePerVisit = Math.round(baseSession * 1.38 * tipMult);
    const baselineAnnual = Math.round(
      (mode === "mobile" ? mobilePerVisit : salonPerVisit) * visitsPerYear * dogCount
    );

    const kitUpfront = KIT_TIERS[kitTier].cost;
    const perBathConsumables = SIZE_BASE[size].bathConsumable; // diluted shampoo + kWh + blade oil
    const annualConsumables = Math.round(
      (perBathConsumables * visitsPerYear + 18) * dogCount // +$18/yr blade sharpening/filters
    );

    // Hybrid = half the salon haircuts (every other visit) + home baths/maintenance in between
    const hybridSalonSpend = Math.round(salonPerVisit * (visitsPerYear / 2) * dogCount);
    const hybridYear1 = hybridSalonSpend + kitUpfront + Math.round(annualConsumables * 0.6);
    const hybridYear2 = hybridSalonSpend + Math.round(annualConsumables * 0.6);

    const diyYear1 = kitUpfront + annualConsumables;
    const diyYear2 = annualConsumables;

    const chosenYear1 = mode === "hybrid" ? hybridYear1 : diyYear1;
    const chosenYear2 = mode === "hybrid" ? hybridYear2 : diyYear2;

    const savingsYear1 = Math.max(0, baselineAnnual - chosenYear1);
    const savings3Year = Math.max(
      0,
      baselineAnnual * 3 - (chosenYear1 + chosenYear2 * 2)
    );

    const perVisitNetSave =
      mode === "hybrid"
        ? Math.max(10, (salonPerVisit - perBathConsumables) * 0.5)
        : Math.max(15, salonPerVisit - perBathConsumables);
    const breakEvenVisits = Math.max(
      1,
      Math.round((kitUpfront / (perVisitNetSave * dogCount)) * 10) / 10
    );

    // Tailored Amazon equipment recommendations based on coat
    const recKeys =
      coat === "curly"
        ? ["ANDIS_AGC2", "BIG_G_SLICKER", "SHELANDY_DRYER", "FLYING_PIG_TABLE"]
        : coat === "double"
          ? ["FLYING_PIG_DRYER", "MAXPOWER_RAKE", "NEAKASA_P2_PRO", "WATERPIK_WAND"]
          : coat === "silky"
            ? ["WAHL_BRAVURA", "GIMARS_SHEARS", "EARTHBATH_SHAMPOO", "DREMEL_7350"]
            : ["WATERPIK_WAND", "EARTHBATH_SHAMPOO", "CASFUY_GRINDER", "SAFARI_CLIPPER"];

    const recs = recKeys.map((k) => AMAZON_CATALOG[k]).filter(Boolean);

    return {
      visitsPerYear,
      salonPerVisit,
      mobilePerVisit,
      baselineAnnual,
      kitUpfront,
      perBathConsumables,
      annualConsumables,
      chosenYear1,
      chosenYear2,
      savingsYear1,
      savings3Year,
      breakEvenVisits,
      recs,
    };
  }, [size, coat, weeks, regionTier, mode, kitTier, includeTip, dogCount]);

  return (
    <section id="calculator" className="wrap py-16 sm:py-22 scroll-mt-20">
      <div className="mb-10 max-w-3xl" data-reveal>
        <span className="inline-flex items-center gap-2 rounded-full bg-[#B6ECC0] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1a3d1a]">
          <Calculator className="h-3.5 w-3.5" />
          Interactive US Grooming Budget Calculator
        </span>
        <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#1a3d1a] leading-tight">
          How Much Can You Save Grooming at Home?
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#4b5563]">
          Pick your breed or customize coat complexity, visit cadence, and regional US pricing to see your true annual salon bill, equipment break-even point, and exact 3-year savings.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] items-start">
        {/* LEFT: INPUT CONTROLS */}
        <div className="rounded-3xl border border-[#cfead2] bg-white p-6 sm:p-8 shadow-[0_20px_50px_rgba(26,61,26,0.06)] space-y-6">
          {/* Breed Quick Selector */}
          <div>
            <label htmlFor="breed-preset" className="block text-xs font-bold uppercase tracking-wider text-[#1a3d1a]">
              1. Quick Breed Preset (Auto-fills Size, Coat &amp; Interval)
            </label>
            <select
              id="breed-preset"
              value={breedIdx}
              onChange={(e) => handleBreedSelect(Number(e.target.value))}
              className="mt-2 w-full rounded-2xl border border-[#cfead2] bg-[#EFFDF0]/60 px-4 py-3 text-sm font-semibold text-[#1a3d1a] focus:border-[#1a3d1a] focus:outline-none"
            >
              {BREED_PRESETS.map((b, i) => (
                <option key={b.name} value={i}>
                  {b.name} — est. ${b.baseSalon}/visit
                </option>
              ))}
            </select>
            <p className="mt-1.5 text-xs text-[#4b5563]">{BREED_PRESETS[breedIdx]?.note}</p>
          </div>

          {/* Size & Dogs Count */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#1a3d1a]">
                2. Dog Size / Weight
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(Object.keys(SIZE_BASE) as SizeKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setSize(k)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all cursor-pointer ${
                      size === k
                        ? "border-[#1a3d1a] bg-[#1a3d1a] text-white"
                        : "border-[#cfead2] bg-[#EFFDF0]/50 text-[#1a3d1a] hover:border-[#1a3d1a]"
                    }`}
                  >
                    {SIZE_BASE[k].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#1a3d1a]">
                3. Number of Dogs &amp; US Price Tier
              </span>
              <div className="mt-2 flex gap-2">
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setDogCount(n)}
                    className={`flex-1 rounded-xl border py-2 text-xs font-bold cursor-pointer ${
                      dogCount === n
                        ? "border-[#E86A10] bg-[#E86A10] text-white"
                        : "border-[#cfead2] bg-[#EFFDF0]/50 text-[#1a3d1a]"
                    }`}
                  >
                    {n} {n === 1 ? "Dog" : "Dogs"}
                  </button>
                ))}
              </div>
              <select
                aria-label="US Regional Price Tier"
                value={regionTier}
                onChange={(e) => setRegionTier(e.target.value as RegionTier)}
                className="mt-2 w-full rounded-xl border border-[#cfead2] bg-[#EFFDF0]/60 px-3 py-2 text-xs font-semibold text-[#1a3d1a]"
              >
                {(Object.keys(REGION_MULT) as RegionTier[]).map((k) => (
                  <option key={k} value={k}>
                    {REGION_MULT[k].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Coat Type */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-[#1a3d1a]">
              4. Coat Type &amp; Grooming Complexity
            </span>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {(Object.keys(COAT_MULT) as CoatKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setCoat(k)}
                  className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer ${
                    coat === k
                      ? "border-[#1a3d1a] bg-[#B6ECC0] text-[#1a3d1a] ring-1 ring-[#1a3d1a]"
                      : "border-[#cfead2] bg-white text-[#4b5563] hover:border-[#1a3d1a]"
                  }`}
                >
                  {COAT_MULT[k].label}
                </button>
              ))}
            </div>
          </div>

          {/* Frequency Slider + Strategy + Kit */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1a3d1a]">
                  5. Groom Frequency
                </span>
                <span className="rounded-full bg-[#EFFDF0] px-2.5 py-0.5 text-xs font-bold text-[#E86A10] tabular-nums">
                  Every {weeks} wks ({calc.visitsPerYear}x/yr)
                </span>
              </div>
              <input
                type="range"
                min={4}
                max={12}
                step={1}
                value={weeks}
                onChange={(e) => setWeeks(Number(e.target.value))}
                className="mt-3 w-full accent-[#E86A10] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-[#6b7280]">
                <span>4 wks (Show/Curly)</span>
                <span>8 wks</span>
                <span>12 wks</span>
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-[#1a3d1a]">
                6. Comparison Strategy
              </span>
              <div className="mt-2 grid grid-cols-2 gap-1.5">
                {[
                  { k: "diy", l: "100% Home DIY" },
                  { k: "hybrid", l: "Hybrid (50/50)" },
                  { k: "mobile", l: "vs. Mobile Van" },
                  { k: "salon", l: "vs. Salon Only" },
                ].map((m) => (
                  <button
                    key={m.k}
                    type="button"
                    onClick={() => setMode(m.k as ModeKey)}
                    className={`rounded-xl border px-2.5 py-2 text-xs font-semibold cursor-pointer ${
                      mode === m.k
                        ? "border-[#1a3d1a] bg-[#1a3d1a] text-white"
                        : "border-[#cfead2] bg-[#EFFDF0]/40 text-[#1a3d1a]"
                    }`}
                  >
                    {m.l}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Home Equipment Tier */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1a3d1a]">
                7. Home Equipment Investment Tier
              </span>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4b5563] cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeTip}
                  onChange={(e) => setIncludeTip(e.target.checked)}
                  className="accent-[#1a3d1a]"
                />
                Include 18% US salon tip
              </label>
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-3">
              {(Object.keys(KIT_TIERS) as KitTier[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKitTier(k)}
                  className={`rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                    kitTier === k
                      ? "border-[#E86A10] bg-[#E86A10]/10 ring-1 ring-[#E86A10]"
                      : "border-[#cfead2] bg-white hover:border-[#1a3d1a]"
                  }`}
                >
                  <p className="text-xs font-bold text-[#1a3d1a]">{KIT_TIERS[k].label}</p>
                  <p className="mt-1 text-[11px] leading-snug text-[#4b5563]">{KIT_TIERS[k].desc}</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: LIVE RESULTS DASHBOARD + RECOMMENDED AMAZON STACK */}
        <div className="space-y-5">
          <div className="rounded-3xl bg-[#1a3d1a] p-6 sm:p-8 text-white shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-[#B6ECC0]">
                <TrendingDown className="h-3.5 w-3.5" />
                Live Budget Breakdown ({dogCount} {dogCount === 1 ? "Dog" : "Dogs"})
              </span>
              <span className="text-xs text-white/70 tabular-nums">
                Est. ${mode === "mobile" ? calc.mobilePerVisit : calc.salonPerVisit}/visit
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/8 p-4 border border-white/10">
                <p className="text-xs font-medium text-white/70">
                  Annual {mode === "mobile" ? "Mobile Van" : "Salon"} Bill
                </p>
                <p className="mt-1 font-display text-3xl sm:text-4xl text-white tabular-nums">
                  ${calc.baselineAnnual.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl bg-[#E86A10] p-4 shadow-md">
                <p className="text-xs font-semibold text-white/90">
                  {mode === "hybrid" ? "Hybrid" : "DIY"} Year-1 Net Savings
                </p>
                <p className="mt-1 font-display text-3xl sm:text-4xl text-white tabular-nums">
                  ${calc.savingsYear1.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl bg-white/8 p-3">
                <p className="text-[11px] text-[#B6ECC0] font-semibold">3-Year Savings</p>
                <p className="mt-1 text-lg font-extrabold tabular-nums">
                  ${calc.savings3Year.toLocaleString()}
                </p>
              </div>
              <div className="rounded-2xl bg-white/8 p-3">
                <p className="text-[11px] text-[#B6ECC0] font-semibold">Break-Even</p>
                <p className="mt-1 text-lg font-extrabold tabular-nums">
                  Groom #{calc.breakEvenVisits}
                </p>
              </div>
              <div className="rounded-2xl bg-white/8 p-3">
                <p className="text-[11px] text-[#B6ECC0] font-semibold">Bath Supplies</p>
                <p className="mt-1 text-lg font-extrabold tabular-nums">
                  ${calc.perBathConsumables.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-[#B6ECC0]/15 border border-[#B6ECC0]/30 p-4 text-xs leading-relaxed text-white/90">
              <strong className="text-[#B6ECC0]">Year-2+ Annual Spend:</strong> Once your ${calc.kitUpfront} home setup pays for itself on <strong>visit #{calc.breakEvenVisits}</strong>, your ongoing annual cost drops to just{" "}
              <strong className="text-white">${calc.chosenYear2.toLocaleString()}/year</strong> (diluted 16:1 shampoo, electricity, and annual blade sharpening).
            </div>
          </div>

          {/* Matched Amazon Gear Stack */}
          <div className="rounded-3xl border border-[#cfead2] bg-white p-5 sm:p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#1a3d1a]">
                <Sparkles className="h-4 w-4 text-[#E86A10]" />
                Recommended Amazon Stack for {COAT_MULT[coat].label}
              </h3>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6b7280]">
                Amazon {regionStore === "ES" ? "ES" : "USA"}
              </span>
            </div>
            <div className="space-y-2.5">
              {calc.recs.map((item) => (
                <a
                  key={item.id}
                  href={buildAmazonSearchUrl(item.queryUS, item.queryES, regionStore)}
                  target="_blank"
                  rel="nofollow sponsored"
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[#cfead2] bg-[#EFFDF0]/45 px-4 py-3 hover:border-[#E86A10] hover:bg-[#EFFDF0] transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#1a3d1a] shrink-0" />
                      <p className="text-xs font-bold text-[#1a3d1a] truncate">
                        {item.brand} {item.model}
                      </p>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#4b5563] line-clamp-1">
                      {item.badge} · {item.priceRange}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E86A10] px-3 py-1.5 text-[11px] font-bold text-white group-hover:bg-[#d45e0d]">
                    Check Price
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-[#6b7280]">
              Affiliate link notice: Clicking Check Price opens Amazon with our associate tag at no extra cost to you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
