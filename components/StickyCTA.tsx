"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Ticket } from "lucide-react";
import { useSmoothScroll } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Persistent bottom-right CTA:
 * - Always visible on screens under 768px (< md).
 * - On desktop (>= 768px), visible only after scrolling past #hero.
 * Uses solid .btn-amber (zero backdrop-filter cost).
 */
export default function StickyCTA() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollToSection } = useSmoothScroll();
  const [pastHero, setPastHero] = useState(false);

  useGSAP(
    () => {
      const heroEl = document.getElementById("hero");
      if (!heroEl) return;

      const st = ScrollTrigger.create({
        trigger: heroEl,
        start: "top top",
        end: "bottom 35%",
        onLeave: () => setPastHero(true),
        onEnterBack: () => setPastHero(false),
      });

      return () => {
        st.kill();
      };
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className={`sticky-ticket fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-30 flex flex-col items-end gap-2 transition-all duration-300 ${
        pastHero
          ? "md:translate-y-0 md:opacity-100 md:pointer-events-auto"
          : "md:translate-y-4 md:opacity-0 md:pointer-events-none"
      }`}
    >
      <button
        type="button"
        onClick={() => scrollToSection("tickets", 1.6)}
        className="btn-amber inline-flex cursor-pointer items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 sm:py-3 text-[11px] sm:text-xs shadow-2xl"
        aria-label="Get Festival Tickets"
      >
        <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
        <span>GET TICKETS</span>
        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
