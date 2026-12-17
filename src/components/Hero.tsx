import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calculator, Sparkles, Star, Plus } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#EFFDF0] pt-6 sm:pt-10 lg:pt-12">
      <div className="wrap relative">
        {/* Top Floating Cards + Centered DM Serif Display Headline (CozyPaws Desktop Grid) */}
        <div className="relative mx-auto max-w-6xl pb-8 lg:pb-16">
          {/* Left Floating Card (lg+) */}
          <Link
            href="/#calculator"
            className="animate-slide-in-left delay-500 group hidden lg:flex flex-col w-[220px] xl:w-[245px] absolute top-6 left-0 z-20 rounded-2xl border border-[#cfead2] bg-white p-3.5 shadow-[0_14px_34px_rgba(26,61,26,0.08)] hover:border-[#E86A10] transition-all"
          >
            <div className="relative aspect-[5/4] w-full overflow-hidden rounded-xl bg-gradient-to-br from-[#EFFDF0] via-[#E2F8E5] to-[#B6ECC0] p-4 flex flex-col justify-between">
              <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1a3d1a]">
                <Calculator className="h-3 w-3 text-[#E86A10]" />
                DIY Payback
              </span>
              <div>
                <p className="font-display text-3xl text-[#1a3d1a] leading-none">2.4 Visits</p>
                <p className="mt-1 text-[11px] font-medium text-[#1a3d1a]/80">
                  Average break-even for pro A5 clippers + force dryer
                </p>
              </div>
              <span className="absolute bottom-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#1a3d1a] text-white group-hover:bg-[#E86A10] transition-colors">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-2.5 flex items-baseline justify-between px-1">
              <span className="text-xs font-medium text-[#4b5563]">Pro Home Kit ROI</span>
              <span className="text-sm font-bold text-[#1a3d1a]">$225–$430</span>
            </div>
          </Link>

          {/* Right Floating Card (lg+) */}
          <Link
            href="/#featured-gear"
            className="animate-slide-in-right delay-600 group hidden lg:flex flex-col w-[188px] xl:w-[205px] absolute top-6 right-0 z-20 rounded-2xl border border-[#cfead2] bg-white p-3.5 shadow-[0_14px_34px_rgba(26,61,26,0.08)] hover:border-[#E86A10] transition-all"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#1a3d1a] p-4 text-white flex flex-col justify-between">
              <span className="inline-flex w-fit items-center gap-1 rounded-full bg-[#E86A10] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                Doodle Benchmark
              </span>
              <div>
                <p className="text-xs text-[#B6ECC0] font-semibold">US Salon Avg</p>
                <p className="font-display text-3xl leading-none mt-0.5">$135</p>
                <div className="my-2 h-px bg-white/15" />
                <p className="text-xs text-[#B6ECC0] font-semibold">DIY At Home</p>
                <p className="font-display text-3xl text-[#B6ECC0] leading-none mt-0.5">$14</p>
              </div>
              <span className="mx-auto -mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#E86A10] text-white group-hover:scale-110 transition-transform">
                <Sparkles className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-2.5 text-center text-[11px] font-medium leading-snug text-[#4b5563]">
              Compare 20 Photo-Tested Gear Buying Guides
            </p>
          </Link>

          {/* Centered Editorial DM Serif Display Headline */}
          <div className="mx-auto max-w-3xl text-center pt-2 lg:pt-8 relative z-10">
            <span className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-[#1a3d1a]/15 bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#1a3d1a] shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#E86A10]" />
              US Dog Grooming Cost Index &amp; Home DIY Gear Lab
            </span>

            <h1 className="mt-5 font-display text-[42px] sm:text-6xl lg:text-[78px] xl:text-[88px] leading-[0.95] tracking-tight text-[#1a3d1a]">
              <span className="block">
                <span className="animate-word-pop delay-100">Cut</span>{" "}
                <span className="animate-word-pop delay-200">Your</span>{" "}
                <span className="animate-word-pop delay-300">Dog&apos;s</span>
              </span>
              <span className="block mt-1">
                <span className="animate-word-pop delay-400">Grooming</span>{" "}
                <span className="animate-word-pop delay-500 text-[#E86A10]">Bill</span>{" "}
                <span className="animate-word-pop delay-600">in</span>{" "}
                <span className="animate-word-pop delay-700">Half</span>
              </span>
            </h1>

            <p className="animate-fade-up delay-500 mx-auto mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[#4b5563]">
              Calculate what US salons charge for your exact breed, coat type, and visit schedule—then compare real Amazon clippers, high-velocity dryers, tables, and concentrates to see your DIY payback month.
            </p>

            {/* Mobile Quick Action Pills */}
            <div className="animate-fade-up delay-600 mt-6 flex flex-wrap items-center justify-center gap-3 lg:hidden">
              <Link
                href="/#calculator"
                className="inline-flex items-center gap-2 rounded-full bg-[#E86A10] px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#d45e0d] transition-colors"
              >
                <span>Launch Budget Calculator</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/#featured-gear"
                className="inline-flex items-center gap-2 rounded-full border border-[#1a3d1a]/20 bg-white px-5 py-3 text-sm font-semibold text-[#1a3d1a]"
              >
                <span>Explore Tested Gear</span>
              </Link>
            </div>
          </div>
        </div>

        {/* CozyPaws Signature Bottom 3-Panel Peeking Dogs Showcase Band */}
        <div className="animate-photo-reveal delay-400 mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-[1fr_1.28fr_1fr] items-end gap-0 pt-2">
          {/* LEFT PANEL: Mint Green Block + Peeking Dachshund SVG */}
          <div className="relative flex flex-col justify-end">
            {/* Peeking Dachshund Illustration */}
            <svg
              viewBox="0 0 260 110"
              className="mx-auto -mb-3 w-48 sm:w-56 relative z-10 drop-shadow-sm"
              aria-hidden
            >
              {/* Ears */}
              <ellipse cx="78" cy="64" rx="22" ry="34" transform="rotate(14 78 64)" fill="#7A4928" />
              <ellipse cx="182" cy="64" rx="22" ry="34" transform="rotate(-14 182 64)" fill="#7A4928" />
              {/* Head */}
              <ellipse cx="130" cy="58" rx="46" ry="42" fill="#A06238" />
              {/* Snout */}
              <ellipse cx="130" cy="74" rx="22" ry="17" fill="#C48252" />
              {/* Eyes */}
              <circle cx="111" cy="52" r="6" fill="#1a1a1a" />
              <circle cx="109" cy="50" r="2" fill="#ffffff" />
              <circle cx="149" cy="52" r="6" fill="#1a1a1a" />
              <circle cx="147" cy="50" r="2" fill="#ffffff" />
              {/* Eyebrows */}
              <ellipse cx="111" cy="40" rx="7" ry="3.5" fill="#D99B66" />
              <ellipse cx="149" cy="40" rx="7" ry="3.5" fill="#D99B66" />
              {/* Nose */}
              <ellipse cx="130" cy="68" rx="9" ry="6.5" fill="#1f1410" />
              {/* Paws resting on panel edge */}
              <ellipse cx="64" cy="98" rx="18" ry="11" fill="#A06238" />
              <ellipse cx="196" cy="98" rx="18" ry="11" fill="#A06238" />
              <path d="M58 103v-6M64 104v-6M70 103v-6" stroke="#6E3E1F" strokeWidth="2" strokeLinecap="round" />
              <path d="M190 103v-6M196 104v-6M202 103v-6" stroke="#6E3E1F" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div className="rounded-t-3xl md:rounded-tr-none bg-[#B6ECC0] px-6 py-7 sm:py-8 text-[#1a3d1a] min-h-[168px] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <p className="font-display text-4xl sm:text-5xl leading-none tabular-nums">$840+</p>
                <span className="flex items-center -space-x-1.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#B6ECC0] bg-[#E86A10] text-xs font-bold text-white">
                    US
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#B6ECC0] bg-[#1a3d1a] text-white">
                    <Plus className="h-3.5 w-3.5" />
                  </span>
                </span>
              </div>
              <p className="mt-3 text-xs sm:text-sm font-medium leading-snug text-[#1a3d1a]/85">
                Average annual household savings switching Doodles &amp; double coats from salon to DIY or hybrid care
              </p>
            </div>
          </div>

          {/* CENTER TALL PANEL: Forest Green Block + Peeking Golden Retriever SVG + Burnt Orange Pill CTA */}
          <div className="relative flex flex-col justify-end order-first md:order-none">
            {/* Peeking Golden Retriever Illustration */}
            <svg
              viewBox="0 0 320 142"
              className="mx-auto -mb-4 w-64 sm:w-72 relative z-10 drop-shadow-md"
              aria-hidden
            >
              {/* Fluffy Golden Ears */}
              <path d="M88 55 C54 62 46 108 66 122 C84 126 98 106 100 84 Z" fill="#C98A3C" />
              <path d="M232 55 C266 62 274 108 254 122 C236 126 222 106 220 84 Z" fill="#C98A3C" />
              {/* Head */}
              <ellipse cx="160" cy="68" rx="64" ry="56" fill="#E6AE5B" />
              <ellipse cx="160" cy="54" rx="50" ry="38" fill="#F0BE70" />
              {/* Muzzle */}
              <ellipse cx="160" cy="90" rx="30" ry="23" fill="#F7D394" />
              {/* Eyes */}
              <circle cx="133" cy="64" r="7.5" fill="#1e150f" />
              <circle cx="131" cy="61.5" r="2.5" fill="#ffffff" />
              <circle cx="187" cy="64" r="7.5" fill="#1e150f" />
              <circle cx="185" cy="61.5" r="2.5" fill="#ffffff" />
              {/* Nose & Smile */}
              <ellipse cx="160" cy="83" rx="13" ry="9" fill="#231914" />
              <path d="M148 97 Q160 107 172 97" fill="none" stroke="#5A391E" strokeWidth="3" strokeLinecap="round" />
              {/* Big Golden Paws Over Dark Green Panel */}
              <ellipse cx="78" cy="126" rx="26" ry="15" fill="#E6AE5B" />
              <ellipse cx="242" cy="126" rx="26" ry="15" fill="#E6AE5B" />
              <path d="M68 133v-8M78 135v-8M88 133v-8" stroke="#A86E27" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M232 133v-8M242 135v-8M252 133v-8" stroke="#A86E27" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
            <div className="rounded-t-3xl bg-[#1a3d1a] px-7 py-8 sm:py-10 text-center text-white min-h-[214px] flex flex-col items-center justify-between shadow-[0_-12px_40px_rgba(26,61,26,0.18)]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B6ECC0]">
                  Free Interactive Tool
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl leading-tight text-white">
                  Calculate Your Breed&apos;s Salon vs. DIY Budget
                </h2>
              </div>
              <Link
                href="/#calculator"
                className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#E86A10] pl-6 pr-2.5 py-2.5 text-sm font-semibold text-white shadow-lg hover:bg-[#d45e0d] transition-all group"
              >
                <span>Calculate My Savings</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT PANEL: Mint Green Block + Peeking Curly Doodle/Poodle SVG */}
          <div className="relative flex flex-col justify-end">
            {/* Peeking Curly Poodle/Doodle Illustration */}
            <svg
              viewBox="0 0 260 112"
              className="mx-auto -mb-3 w-48 sm:w-56 relative z-10 drop-shadow-sm"
              aria-hidden
            >
              {/* Fluffy Curly Topknot & Ears */}
              <circle cx="105" cy="36" r="18" fill="#E4C196" />
              <circle cx="130" cy="30" r="21" fill="#EBD0AC" />
              <circle cx="155" cy="36" r="18" fill="#E4C196" />
              <circle cx="84" cy="64" r="19" fill="#D5AE7F" />
              <circle cx="176" cy="64" r="19" fill="#D5AE7F" />
              {/* Face */}
              <ellipse cx="130" cy="64" rx="40" ry="36" fill="#EBD0AC" />
              <ellipse cx="130" cy="76" rx="22" ry="16" fill="#F5E3C8" />
              {/* Eyes */}
              <circle cx="114" cy="58" r="5.5" fill="#1e150f" />
              <circle cx="112.5" cy="56" r="1.8" fill="#ffffff" />
              <circle cx="146" cy="58" r="5.5" fill="#1e150f" />
              <circle cx="144.5" cy="56" r="1.8" fill="#ffffff" />
              {/* Nose */}
              <ellipse cx="130" cy="71" rx="8.5" ry="6" fill="#231914" />
              {/* Fluffy Paws */}
              <ellipse cx="68" cy="100" rx="18" ry="11" fill="#E4C196" />
              <ellipse cx="192" cy="100" rx="18" ry="11" fill="#E4C196" />
              <path d="M62 105v-6M68 106v-6M74 105v-6" stroke="#B68B5B" strokeWidth="2" strokeLinecap="round" />
              <path d="M186 105v-6M192 106v-6M198 105v-6" stroke="#B68B5B" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <div className="rounded-t-3xl md:rounded-tl-none bg-[#B6ECC0] px-6 py-7 sm:py-8 text-[#1a3d1a] min-h-[168px] flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <p className="font-display text-4xl sm:text-5xl leading-none tabular-nums">45+</p>
                <Star className="h-7 w-7 fill-[#E86A10] text-[#E86A10]" />
              </div>
              <p className="mt-3 text-xs sm:text-sm font-medium leading-snug text-[#1a3d1a]/85">
                Real Amazon clippers, force dryers, tables, vacuums &amp; shampoos compared with exact specs &amp; honest pros/cons
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
