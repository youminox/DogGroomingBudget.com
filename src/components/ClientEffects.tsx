"use client";

import { useEffect } from "react";

export default function ClientEffects() {
  useEffect(() => {
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (revealEls.length > 0 && "IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              const delay = Number(el.dataset.revealDelay || "0") * 75;
              if (delay > 0) {
                el.style.transitionDelay = `${delay}ms`;
              }
              el.classList.add("is-revealed");
              observer.unobserve(el);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
      );
      for (const el of revealEls) observer.observe(el);

      // Fallback safety timer so above-the-fold or fast-scrolled elements never stay hidden
      const safetyTimer = window.setTimeout(() => {
        for (const el of revealEls) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 1.15) {
            el.classList.add("is-revealed");
          }
        }
      }, 650);

      const handleMove = (e: PointerEvent) => {
        const target = (e.target as HTMLElement | null)?.closest?.(".card-spot") as HTMLElement | null;
        if (!target) return;
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        target.style.setProperty("--my", `${e.clientY - rect.top}px`);
      };
      document.addEventListener("pointermove", handleMove, { passive: true });

      return () => {
        observer.disconnect();
        window.clearTimeout(safetyTimer);
        document.removeEventListener("pointermove", handleMove);
      };
    }

    for (const el of revealEls) el.classList.add("is-revealed");
  }, []);

  return null;
}
