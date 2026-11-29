"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import {
  EVENT_DATES,
  EVENT_SHORT_BOTTOM,
  EVENT_SHORT_TOP,
  EVENT_START_DATE,
  EVENT_TAGLINE,
  EVENT_VENUE,
} from "@/lib/constants";
import { useSmoothScroll } from "@/components/SmoothScroll";

gsap.registerPlugin(useGSAP);

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

function isConfirmedStartDate(value: string): boolean {
  if (!value || value.includes("TBC")) return false;
  return !Number.isNaN(Date.parse(value));
}

function computeCountdown(targetIso: string): CountdownState {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    days: String(days).padStart(2, "0"),
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollToSection, reducedMotion } = useSmoothScroll();
  const hasConfirmedDate = isConfirmedStartDate(EVENT_START_DATE);

  const [countdown, setCountdown] = useState<CountdownState>({
    days: "--",
    hours: "--",
    minutes: "--",
    seconds: "--",
  });

  // Compute live countdown client-side only when EVENT_START_DATE is a real ISO date
  useEffect(() => {
    if (!hasConfirmedDate) return;
    const update = () => setCountdown(computeCountdown(EVENT_START_DATE));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [hasConfirmedDate]);

  // Headlight-style reveal on headline & countdown tiles
  useGSAP(
    () => {
      if (reducedMotion) return;
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-reveal]", {
          opacity: 0,
          y: 26,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }, sectionRef);
      return () => ctx.revert();
    },
    { scope: sectionRef, dependencies: [reducedMotion] }
  );

  const tiles: {
    label: string;
    value: string;
    rim: string;
  }[] = [
    { label: "DAYS", value: countdown.days, rim: "glass-rim-teal" },
    { label: "HOURS", value: countdown.hours, rim: "" },
    { label: "MINUTES", value: countdown.minutes, rim: "glass-rim-magenta" },
    { label: "SECONDS", value: countdown.seconds, rim: "glass-rim-teal" },
  ];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen w-full items-center px-4 sm:px-6 pt-28 pb-20"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col items-start">
        {/* Concept preview badge per Pitch Tip #2 */}
        <div
          data-hero-reveal
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[rgba(7,11,20,var(--glass-lite-bg-opacity))] px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-[var(--text-secondary)] uppercase shadow-lg"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#FFB347]" />
          Concept Preview · Content is Placeholder
        </div>

        {/* Main display headline matching 01-hero.png */}
        <h1
          data-hero-reveal
          className="hero-copy-scrim headline-display text-[56px] sm:text-[78px] lg:text-[96px] text-white"
        >
          <span className="block">{EVENT_SHORT_TOP}</span>
          <span className="block">{EVENT_SHORT_BOTTOM}</span>
        </h1>

        <span data-hero-reveal className="accent-bar mt-4" />

        <p
          data-hero-reveal
          className="hero-copy-scrim mt-5 max-w-xl text-xs sm:text-sm font-medium leading-relaxed tracking-[0.2em] text-[#D8E2F0] uppercase"
        >
          {EVENT_TAGLINE}
        </p>

        {/* Event dates & venue placeholders */}
        <div
          data-hero-reveal
          className="hero-copy-scrim mt-4 flex flex-wrap items-center gap-3 text-[11px] font-semibold tracking-[0.16em] text-[#FFB347] uppercase"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFB347]/30 bg-[#FFB347]/10 px-3 py-1">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {EVENT_DATES}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[#2EE6D6]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {EVENT_VENUE}
          </span>
        </div>

        {/* Countdown: shows "DATE TBC" while EVENT_START_DATE is a placeholder */}
        {hasConfirmedDate ? (
          <div
            data-hero-reveal
            className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
            aria-label="Festival countdown"
          >
            {tiles.map((tile) => (
              <div
                key={tile.label}
                className={`glass-lite ${tile.rim} flex min-w-[108px] sm:min-w-[122px] flex-col items-center justify-center rounded-[16px] px-5 py-4`}
              >
                <span className="font-display-clean text-4xl sm:text-5xl leading-none text-white tabular-nums">
                  {tile.value}
                </span>
                <span className="mt-1.5 text-[10px] font-medium tracking-[0.22em] text-[#B6C4D8] uppercase">
                  {tile.label}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div
            data-hero-reveal
            className="mt-7 space-y-2.5"
            aria-label="Festival countdown pending dates"
          >
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {tiles.map((tile) => (
                <div
                  key={tile.label}
                  className={`glass-lite ${tile.rim} flex min-w-[108px] sm:min-w-[122px] flex-col items-center justify-center rounded-[16px] px-4 py-4 text-center`}
                >
                  <span className="font-display-clean text-2xl sm:text-3xl leading-none tracking-[0.08em] text-[#FFB347]">
                    DATE TBC
                  </span>
                  <span className="mt-2 text-[10px] font-medium tracking-[0.22em] text-[#7E90A8] uppercase">
                    {tile.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hero GET TICKETS CTA */}
        <div data-hero-reveal className="mt-7 flex items-center gap-4">
          <button
            type="button"
            onClick={() => scrollToSection("tickets", 1.6)}
            className="btn-amber inline-flex cursor-pointer items-center gap-2.5 rounded-[12px] px-6 py-3.5 text-xs sm:text-sm"
          >
            <span>GET TICKETS</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
