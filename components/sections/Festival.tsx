"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Clock, Tent } from "lucide-react";
import {
  EVENT_PITCH,
  FESTIVAL_STATS,
  LINEUP_DAYS,
  type ArtistSlot,
} from "@/lib/constants";
import { useSmoothScroll } from "@/components/SmoothScroll";

function ArtistSilhouette({
  variant,
  accent,
}: {
  variant: ArtistSlot["silhouette"];
  accent: "teal" | "magenta";
}) {
  const glowColor =
    accent === "teal" ? "rgba(46, 230, 214, 0.45)" : "rgba(255, 46, 136, 0.48)";

  return (
    <div
      className="relative flex h-36 w-full items-end justify-center overflow-hidden rounded-t-[16px]"
      style={{
        background: `radial-gradient(circle at 50% 42%, ${glowColor} 0%, rgba(10, 17, 32, 0.92) 72%)`,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 120 110"
        className="h-32 w-32 fill-[#060911] drop-shadow-[0_0_10px_rgba(0,0,0,0.6)]"
      >
        {variant === "guitarist" && (
          <>
            <circle cx="58" cy="24" r="10" />
            <path d="M40 44c4-6 12-8 18-8s15 4 19 12l12 22-8 6-11-16v48H46V64l-14 8-5-9 13-19z" />
            <path d="M30 62l56-16 3 6-56 16z" opacity="0.95" />
          </>
        )}
        {variant === "vocalist" && (
          <>
            <circle cx="60" cy="24" r="10" />
            <path d="M44 40c5-4 11-5 16-5s12 2 16 7l10 24-9 4-8-14v54H51V60l-10 14-8-6 11-28z" />
            <rect x="68" y="28" width="4" height="82" rx="2" />
          </>
        )}
        {variant === "drummer" && (
          <>
            <circle cx="60" cy="26" r="10" />
            <path d="M42 42h36l6 24H36l6-24z" />
            <ellipse cx="60" cy="86" rx="22" ry="18" />
            <ellipse cx="32" cy="70" rx="14" ry="4" />
            <ellipse cx="88" cy="70" rx="14" ry="4" />
          </>
        )}
        {variant === "bassist" && (
          <>
            <circle cx="58" cy="24" r="10" />
            <path d="M42 42c6-5 12-6 18-5l18 8 6 20-9 3-6-12v54H48V64l-12 10-6-8 12-24z" />
            <path d="M26 56l64-10 2 6-64 10z" />
          </>
        )}
        {variant === "frontman" && (
          <>
            <circle cx="60" cy="24" r="10" />
            <path d="M42 41c5-5 12-6 18-6s13 2 18 7l10 26-9 4-9-16v54H50V58l-10 15-8-5 10-27z" />
            <circle cx="78" cy="30" r="4" />
          </>
        )}
      </svg>
    </div>
  );
}

export default function Festival() {
  const [selectedDayId, setSelectedDayId] = useState<"day1" | "day2" | "day3">(
    "day1"
  );
  const marqueeTrackRef = useRef<HTMLDivElement>(null);
  const { getVelocity, reducedMotion } = useSmoothScroll();

  const activeDay =
    LINEUP_DAYS.find((d) => d.id === selectedDayId) ?? LINEUP_DAYS[0];

  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;

    if (reducedMotion) {
      track.style.transform = "translate3d(0px, 0, 0) skewX(0deg)";
      return;
    }

    let offsetX = 0;
    let smoothVel = 0;

    const tick = (_time: number, deltaMs: number) => {
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth <= 0) return;

      const dt = Math.min(deltaMs || 16.6, 50) / 1000;
      const rawVel = getVelocity();
      smoothVel += (rawVel - smoothVel) * 0.14;
      if (Math.abs(smoothVel) < 0.02 && rawVel === 0) {
        smoothVel = 0;
      }

      // Slow idle drift (-44 px/s) + velocity-reactive boost & skew
      const speedPxPerSec = -44 - smoothVel * 7.5;
      offsetX += speedPxPerSec * dt;

      if (offsetX <= -halfWidth) offsetX += halfWidth;
      if (offsetX > 0) offsetX -= halfWidth;

      const skewDeg = Math.max(-12, Math.min(12, -smoothVel * 0.32));
      track.style.transform = `translate3d(${offsetX.toFixed(
        2
      )}px, 0, 0) skewX(${skewDeg.toFixed(2)}deg)`;
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [getVelocity, reducedMotion, selectedDayId]);

  return (
    <section
      id="festival"
      className="relative flex min-h-screen w-full items-center px-4 sm:px-6 pt-28 pb-20"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-6">
        {/* Top bar: Pitch glass pill left + 3 stat tiles right */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="glass-lite glass-rim-magenta inline-flex items-center rounded-[16px] px-6 py-4">
            <p className="text-lg sm:text-2xl font-medium italic tracking-wide text-white">
              {EVENT_PITCH}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {FESTIVAL_STATS.map((stat) => (
              <div
                key={stat.label}
                className={`glass-lite ${
                  stat.accent === "magenta"
                    ? "glass-rim-magenta"
                    : "glass-rim-teal"
                } flex min-w-[96px] sm:min-w-[136px] flex-col items-center justify-center rounded-[16px] px-4 py-3.5 text-center`}
              >
                <span className="font-display-clean text-3xl sm:text-4xl italic leading-none text-white">
                  {stat.value}
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section headline + Day 1/2/3 segmented tabs */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="headline-display text-5xl sm:text-6xl text-white">
              THE LINEUP
            </h2>
            <span className="accent-bar mt-2" />
          </div>

          {/* Day 1 / Day 2 / Day 3 glass tab switcher */}
          <div
            className="glass-lite inline-flex w-fit items-center rounded-full p-1"
            role="tablist"
            aria-label="Festival lineup days"
          >
            {LINEUP_DAYS.map((day) => {
              const isSelected = day.id === selectedDayId;
              return (
                <button
                  key={day.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedDayId(day.id)}
                  className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold tracking-[0.16em] uppercase transition-all ${
                    isSelected
                      ? "border border-[#2EE6D6]/75 bg-[#2EE6D6]/20 text-white shadow-[0_0_16px_rgba(46,230,214,0.45)]"
                      : "border border-transparent text-[#B6C4D8] hover:text-white"
                  }`}
                >
                  {day.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 5 Artist Cards matching 02-festival.png */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {activeDay.artists.map((artist) => (
            <article
              key={artist.id}
              className={`group glass-lite ${
                artist.accent === "teal"
                  ? "glass-rim-teal"
                  : "glass-rim-magenta"
              } relative flex flex-col overflow-hidden rounded-[18px] transition-transform duration-300 hover:-translate-y-1.5`}
            >
              {/* Spotlight hover overlay (opacity only) */}
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    artist.accent === "teal"
                      ? "radial-gradient(circle at 50% 20%, rgba(46, 230, 214, 0.22), transparent 70%)"
                      : "radial-gradient(circle at 50% 20%, rgba(255, 46, 136, 0.22), transparent 70%)",
                }}
                aria-hidden="true"
              />

              <ArtistSilhouette
                variant={artist.silhouette}
                accent={artist.accent}
              />

              <div className="relative flex flex-1 flex-col justify-between gap-3 p-4">
                <h3 className="font-display-clean text-2xl italic leading-tight text-white">
                  {artist.name}
                </h3>

                <div className="space-y-1.5 border-t border-white/10 pt-3 text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                  <p className="flex items-center gap-2 text-white/90">
                    <Tent
                      className="h-3.5 w-3.5 shrink-0 text-[#FFB347]"
                      aria-hidden="true"
                    />
                    <span>{artist.stage}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock
                      className="h-3.5 w-3.5 shrink-0 text-[#2EE6D6]"
                      aria-hidden="true"
                    />
                    <span>{artist.time}</span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Step 6b: Velocity-reactive artist marquee (transform only; pauses on reduced motion) */}
        <div
          id="artist-marquee-slot"
          className="overflow-hidden border-y border-white/10 py-2.5 text-xs font-semibold tracking-[0.26em] text-[#7E90A8] uppercase select-none"
        >
          <div
            ref={marqueeTrackRef}
            className="flex w-max items-center whitespace-nowrap will-change-transform"
          >
            {(reducedMotion ? [0] : [0, 1]).map((copyIdx) => {
              const items = reducedMotion
                ? activeDay.artists
                : [...activeDay.artists, ...activeDay.artists];
              return (
                <div
                  key={copyIdx}
                  className="flex items-center gap-6 pr-6"
                  aria-hidden={copyIdx === 1}
                >
                  {items.map((artist, idx) => (
                    <span
                      key={`${copyIdx}-${artist.id}-${idx}`}
                      className="inline-flex items-center gap-6"
                    >
                      <span className="font-display-clean text-lg tracking-[0.18em] text-[#D8E2F0]">
                        {artist.name}
                      </span>
                      <span className="text-[#FF2E88]">•</span>
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
