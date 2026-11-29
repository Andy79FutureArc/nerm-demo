"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SECTION_BACKGROUNDS } from "@/lib/constants";
import { useSmoothScroll } from "./SmoothScroll";

/**
 * Step 6a: Fixed corner speedometer HUD.
 * - Uses .glass-lite (zero backdrop-filter).
 * - Animates only transform (needle rotation) and opacity.
 * - Reads live Lenis velocity into km/h and shows 7 odometer section ticks.
 * - Respects prefers-reduced-motion.
 */
export default function SpeedometerHUD() {
  const { activeSection, getVelocity, reducedMotion } = useSmoothScroll();
  const needleRef = useRef<SVGGElement>(null);
  const speedTextRef = useRef<HTMLSpanElement>(null);
  const [staticSpeed] = useState(0);

  const activeIndex = Math.max(
    0,
    SECTION_BACKGROUNDS.findIndex((s) => s.id === activeSection)
  );
  const activeMeta = SECTION_BACKGROUNDS[activeIndex] ?? SECTION_BACKGROUNDS[0];

  useEffect(() => {
    if (reducedMotion) {
      if (needleRef.current) {
        needleRef.current.style.transform = "rotate(-115deg)";
      }
      if (speedTextRef.current) {
        speedTextRef.current.textContent = "0";
      }
      return;
    }

    let smoothedSpeed = 0;

    const tick = () => {
      const rawVelocity = Math.abs(getVelocity());
      const targetSpeed = Math.min(180, rawVelocity * 3.4);
      // Smooth inertia so needle sweeps fluidly and returns cleanly to 0 at rest
      smoothedSpeed += (targetSpeed - smoothedSpeed) * 0.16;
      if (smoothedSpeed < 0.35 && targetSpeed === 0) {
        smoothedSpeed = 0;
      }

      const displaySpeed = Math.round(smoothedSpeed);
      const angle = -115 + (smoothedSpeed / 180) * 230;

      if (needleRef.current) {
        needleRef.current.style.transform = `rotate(${angle.toFixed(1)}deg)`;
      }
      if (speedTextRef.current) {
        speedTextRef.current.textContent = String(displaySpeed);
      }
    };

    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
    };
  }, [getVelocity, reducedMotion]);

  return (
    <aside
      aria-label="Scroll speedometer and section odometer"
      className="speedometer-hud pointer-events-none fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-30"
    >
      <div className="glass-lite glass-rim-amber flex items-center gap-3 rounded-[18px] px-3 py-2.5 sm:px-3.5 sm:py-3">
        {/* Compact circular gauge (rotates via transform only) */}
        <div className="relative flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center">
          <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
            <path
              d="M15 60 A31 31 0 1 1 65 60"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M15 60 A31 31 0 0 1 40 9"
              fill="none"
              stroke="#2EE6D6"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.7"
            />
            <path
              d="M52 12 A31 31 0 0 1 65 60"
              fill="none"
              stroke="#FFB347"
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.85"
            />

            <g
              ref={needleRef}
              style={{
                transformOrigin: "40px 40px",
                transform: "rotate(-115deg)",
              }}
            >
              <line
                x1="40"
                y1="40"
                x2="40"
                y2="14"
                stroke="#FF2E88"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </g>
            <circle cx="40" cy="40" r="4" fill="#FFB347" />
          </svg>

          <span className="absolute bottom-0.5 text-[9px] font-bold tracking-widest text-[var(--text-muted)] uppercase">
            KM/H
          </span>
        </div>

        {/* Speed readout + 7 section odometer ticks */}
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1.5">
            <span
              ref={speedTextRef}
              className="font-display-clean text-2xl sm:text-3xl leading-none text-[#FFB347] tabular-nums"
            >
              {staticSpeed}
            </span>
            <span className="text-[10px] font-semibold tracking-[0.16em] text-[var(--text-secondary)] uppercase">
              KM/H
            </span>
          </div>

          {/* Odometer ticks (1..7) */}
          <div className="mt-1.5 flex items-center gap-1" aria-hidden="true">
            {SECTION_BACKGROUNDS.map((sec, idx) => {
              const isCurrent = idx === activeIndex;
              const isPassed = idx < activeIndex;
              return (
                <span
                  key={sec.id}
                  className={`h-1.5 rounded-full transition-opacity duration-200 ${
                    isCurrent
                      ? "w-4 bg-[#FFB347] opacity-100"
                      : isPassed
                        ? "w-2 bg-[#2EE6D6] opacity-80"
                        : "w-2 bg-white opacity-20"
                  }`}
                />
              );
            })}
          </div>

          <p className="mt-1 hidden sm:block text-[10px] font-semibold tracking-[0.16em] text-[#F5F7FA] uppercase">
            0{activeIndex + 1} · {activeMeta.title}
          </p>
        </div>
      </div>
    </aside>
  );
}
