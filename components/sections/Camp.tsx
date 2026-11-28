"use client";

import { useState } from "react";
import { ArrowRight, Flame, ShowerHead, Tent } from "lucide-react";
import { CAMP_FEATURES, STAY_OPTIONS } from "@/lib/constants";
import { useSmoothScroll } from "@/components/SmoothScroll";

function CampFeatureIcon({
  name,
}: {
  name: "Tent" | "ShowerHead" | "Flame";
}) {
  const cls = "h-6 w-6 text-white";
  switch (name) {
    case "Tent":
      return <Tent className={cls} aria-hidden="true" />;
    case "ShowerHead":
      return <ShowerHead className={cls} aria-hidden="true" />;
    case "Flame":
      return <Flame className={cls} aria-hidden="true" />;
  }
}

function StayIllustration({ variant }: { variant: "homestays" | "hotels" }) {
  return (
    <div
      className="relative h-32 sm:h-full sm:w-44 shrink-0 overflow-hidden rounded-[12px] border border-white/10"
      style={{
        background:
          variant === "homestays"
            ? "radial-gradient(circle at 60% 65%, rgba(255, 179, 71, 0.35), rgba(10, 22, 38, 0.95) 75%)"
            : "radial-gradient(circle at 55% 55%, rgba(46, 230, 214, 0.25), rgba(10, 20, 36, 0.95) 75%)",
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 160 110" className="h-full w-full">
        {variant === "homestays" ? (
          <>
            <path d="M10 92 L55 58 L95 72 L150 48 L150 110 L10 110 Z" fill="#07101E" />
            <path d="M35 88 L80 42 L128 88 Z" fill="#172438" stroke="#2EE6D6" strokeWidth="1.5" />
            <rect x="52" y="72" width="54" height="24" fill="#121D30" />
            <rect x="64" y="77" width="12" height="12" fill="#FFB347" opacity="0.9" />
            <rect x="84" y="77" width="12" height="12" fill="#FFB347" opacity="0.85" />
          </>
        ) : (
          <>
            <path d="M10 88 L65 48 L110 66 L150 40 L150 110 L10 110 Z" fill="#07101E" />
            <rect x="44" y="34" width="72" height="62" rx="4" fill="#162338" stroke="#2EE6D6" strokeWidth="1.4" />
            <g fill="#FFB347" opacity="0.9">
              <rect x="54" y="44" width="10" height="8" rx="1" />
              <rect x="74" y="44" width="10" height="8" rx="1" />
              <rect x="94" y="44" width="10" height="8" rx="1" />
              <rect x="54" y="60" width="10" height="8" rx="1" />
              <rect x="74" y="60" width="10" height="8" rx="1" />
              <rect x="94" y="60" width="10" height="8" rx="1" />
              <rect x="72" y="76" width="16" height="20" rx="1" />
            </g>
          </>
        )}
      </svg>
    </div>
  );
}

export default function Camp() {
  const { scrollToSection } = useSmoothScroll();
  const [expandedStay, setExpandedStay] = useState<string | null>(null);

  return (
    <section
      id="camp"
      className="relative flex min-h-screen w-full items-center px-4 sm:px-6 pt-28 pb-20"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-6">
        {/* Header */}
        <div className="max-w-xl">
          <h2 className="headline-display text-5xl sm:text-6xl text-white">
            CAMP &amp; STAY
          </h2>
          <span className="accent-bar mt-2" />
          <p className="mt-4 text-xs sm:text-sm leading-relaxed tracking-[0.18em] text-[#D8E2F0] uppercase">
            REST, RECHARGE AND CONNECT WITH FELLOW RIDERS IN THE HEART OF THE
            MOUNTAINS.
          </p>
        </div>

        {/* 2-Column Layout matching 05-camp.png */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Riders' Campground card */}
          <div className="glass glass-rim-magenta float-idle rounded-[20px] p-6 sm:p-7 lg:col-span-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-[#FF2E88] shadow-[0_0_12px_rgba(255,46,136,0.85)]" />
                <h3 className="headline-display text-3xl sm:text-4xl text-white">
                  THE RIDERS&rsquo; CAMPGROUND
                </h3>
              </div>
              <span className="shrink-0 rounded-full border border-[#2EE6D6]/35 bg-[#2EE6D6]/10 px-2.5 py-1 text-[9px] font-semibold tracking-[0.14em] text-[#2EE6D6] uppercase">
                View in 3D · Phase 2
              </span>
            </div>

            <p className="mt-3 text-xs leading-relaxed tracking-[0.12em] text-[#B6C4D8] uppercase">
              A DEDICATED CAMPING ZONE FOR MOTORCYCLISTS, BUILT FOR COMFORT,
              COMMUNITY AND LATE-NIGHT STORIES.
            </p>

            <div className="mt-5 divide-y divide-white/10">
              {CAMP_FEATURES.map((feat) => (
                <div
                  key={feat.id}
                  className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:gap-4"
                >
                  <div className="flex min-w-[165px] items-center gap-3">
                    <CampFeatureIcon name={feat.iconName} />
                    <span className="font-display-clean text-xl italic tracking-wider text-white">
                      {feat.title}
                    </span>
                  </div>
                  <span
                    className="hidden h-7 w-px bg-white/15 sm:block"
                    aria-hidden="true"
                  />
                  <p className="text-[11px] leading-relaxed tracking-[0.12em] text-[#D8E2F0] uppercase">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => scrollToSection("tickets", 1.6)}
                className="btn-amber inline-flex cursor-pointer items-center gap-2 rounded-[12px] px-6 py-3 text-xs sm:text-sm"
              >
                <span>BOOK CAMPING</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Homestays Nearby + Hotels in Town */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            {STAY_OPTIONS.map((stay, idx) => {
              const isOpen = expandedStay === stay.id;
              return (
                <article
                  key={stay.id}
                  className="glass glass-rim-teal float-idle flex flex-col gap-4 rounded-[20px] p-4 sm:flex-row sm:items-center"
                  style={{ animationDelay: `${(idx + 1) * 1.4}s` }}
                >
                  <StayIllustration
                    variant={stay.id === "homestays" ? "homestays" : "hotels"}
                  />

                  <div className="flex flex-1 flex-col justify-between py-1">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="h-5 w-1 rounded-full bg-[#2EE6D6] shadow-[0_0_10px_rgba(46,230,214,0.8)]" />
                        <h3 className="headline-display text-2xl sm:text-3xl text-white">
                          {stay.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed tracking-[0.14em] text-[#B6C4D8] uppercase">
                        {stay.description}
                      </p>
                    </div>

                    {isOpen && (
                      <p className="mt-2 rounded-lg border border-[#2EE6D6]/25 bg-[#2EE6D6]/10 px-3 py-2 text-[11px] tracking-wider text-[#2EE6D6]">
                        [PLACEHOLDER] Partner property directory &amp; distance
                        details will be shared with confirmed dates/venue.
                      </p>
                    )}

                    <div className="mt-4 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedStay(isOpen ? null : stay.id)
                        }
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#FFB347] uppercase transition-opacity hover:opacity-85"
                      >
                        <span>{isOpen ? "HIDE DETAILS" : "VIEW"}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => scrollToSection("info", 1.6)}
                        className="cursor-pointer text-[10px] tracking-[0.14em] text-[#7E90A8] uppercase hover:text-white"
                      >
                        Ask Venue Team
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
