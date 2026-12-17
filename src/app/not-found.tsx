import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#E86A10]">404 Error</p>
      <h1 className="mt-3 font-display text-4xl sm:text-6xl text-[#1a3d1a]">
        Page Not Found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm text-[#4b5563]">
        The grooming guide or comparison page you requested has moved or does not exist. Use our budget calculator or explore all 8 gear hubs below.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-[#1a3d1a] px-6 py-3 text-sm font-bold text-white hover:bg-[#2a5a2a]"
        >
          Back to Homepage
        </Link>
        <Link
          href="/#calculator"
          className="rounded-full bg-[#E86A10] px-6 py-3 text-sm font-bold text-white hover:bg-[#d45e0d]"
        >
          Open Budget Calculator
        </Link>
      </div>
    </div>
  );
}
