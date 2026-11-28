"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  FRAME_COUNT,
  SECTION_BACKGROUNDS,
  USE_FRAMES,
  type SectionBackgroundConfig,
} from "@/lib/constants";
import { useSmoothScroll } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function BackgroundLayerItem({
  bg,
  index,
  framesActive,
}: {
  bg: SectionBackgroundConfig;
  index: number;
  framesActive: boolean;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageReady(true);
    }
  }, []);

  // When ScrollCanvas is enabled & active, sections 1-3 come from the canvas frames.
  if (framesActive && bg.usesVideoFrames) {
    return null;
  }

  const overlayBackground =
    bg.id === "tickets"
      ? "linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.55) 100%), radial-gradient(circle at 50% 45%, transparent 35%, rgba(7, 11, 20, 0.72) 100%)"
      : "radial-gradient(circle at 50% 45%, transparent 35%, rgba(7, 11, 20, 0.72) 100%)";

  return (
    <div
      data-bg-layer={bg.id}
      className="pointer-events-none fixed inset-0 z-0 will-change-transform"
      style={{
        opacity: index === 0 ? 1 : 0,
      }}
      aria-hidden="true"
    >
      {/* Always-present dark themed CSS gradient fallback */}
      <div
        data-bg-parallax={bg.id}
        className="absolute -inset-[8%] will-change-transform"
        style={{ backgroundImage: bg.fallbackGradient }}
      />

      {/* Optional static image from /public/assets/bg/*.webp */}
      <img
        ref={imgRef}
        src={bg.imagePath}
        alt=""
        loading={index < 2 ? "eager" : "lazy"}
        onLoad={() => setImageReady(true)}
        onError={() => setImageReady(false)}
        data-bg-parallax={bg.id}
        className={`absolute -inset-[8%] h-[116%] w-[116%] object-cover will-change-transform transition-opacity duration-500 ${
          imageReady ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Dark scrim / vignette for glass contrast (extra 0.55 black on Tickets) */}
      <div
        className="absolute inset-0"
        style={{
          background: overlayBackground,
        }}
      />
    </div>
  );
}

export default function BackgroundLayers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSmoothScroll();
  const framesActive = USE_FRAMES && FRAME_COUNT > 0 && !reducedMotion;

  useGSAP(
    () => {
      const triggers: ScrollTrigger[] = [];

      SECTION_BACKGROUNDS.forEach((bg, index) => {
        if (framesActive && bg.usesVideoFrames) return;

        const sectionEl = document.getElementById(bg.id);
        const layerEl = containerRef.current?.querySelector<HTMLElement>(
          `[data-bg-layer="${bg.id}"]`
        );
        if (!sectionEl || !layerEl) return;

        // Crossfade section backgrounds on scroll
        if (index > 0) {
          const fadeTween = gsap.fromTo(
            layerEl,
            { opacity: 0 },
            {
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: sectionEl,
                start: "top 85%",
                end: "top 25%",
                scrub: true,
              },
            }
          );
          if (fadeTween.scrollTrigger) triggers.push(fadeTween.scrollTrigger);
        }

        // Slow parallax drift (transform only; skipped when reduced motion is active)
        if (!reducedMotion) {
          const parallaxEls = layerEl.querySelectorAll<HTMLElement>(
            `[data-bg-parallax="${bg.id}"]`
          );
          if (parallaxEls.length > 0) {
            const parallaxTween = gsap.fromTo(
              parallaxEls,
              { yPercent: -3 },
              {
                yPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionEl,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              }
            );
            if (parallaxTween.scrollTrigger) {
              triggers.push(parallaxTween.scrollTrigger);
            }
          }
        }
      });

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef, dependencies: [framesActive, reducedMotion] }
  );

  return (
    <div ref={containerRef} className="pointer-events-none fixed inset-0 z-0">
      {SECTION_BACKGROUNDS.map((bg, index) => (
        <BackgroundLayerItem
          key={bg.id}
          bg={bg}
          index={index}
          framesActive={framesActive}
        />
      ))}
    </div>
  );
}
