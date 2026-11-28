"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  EVENT_NAME,
  FRAME_COUNT,
  PRELOAD_INITIAL_FRAMES,
  USE_FRAMES,
} from "@/lib/constants";
import { useSmoothScroll } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function getFrameUrl(index: number, isDesktop: boolean): string {
  const folder = isDesktop ? "/frames/d" : "/frames/m";
  const padded = String(index + 1).padStart(4, "0");
  return `${folder}/${padded}.webp`;
}

function drawCoverFit(
  canvas: HTMLCanvasElement,
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement
) {
  if (!img.complete || img.naturalWidth === 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const width = window.innerWidth;
  const height = window.innerHeight;

  if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
    canvas.width = width * dpr;
    canvas.height = height * dpr;
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
  const drawW = img.naturalWidth * scale;
  const drawH = img.naturalHeight * scale;
  const offsetX = (width - drawW) * 0.5;
  const offsetY = (height - drawH) * 0.5;

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

/**
 * Scroll-driven night-ride image sequence covering Sections 1–3 only.
 * Disabled cleanly whenever USE_FRAMES is false or FRAME_COUNT === 0, letting
 * BackgroundLayers render static backgrounds & palette gradient fallbacks.
 */
export default function ScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const currentFrameRef = useRef<number>(-1);
  const { reducedMotion } = useSmoothScroll();

  const framesEnabled = USE_FRAMES && FRAME_COUNT > 0;
  const [loadPercent, setLoadPercent] = useState(0);
  const [ready, setReady] = useState(!framesEnabled);
  const [canvasOpacity, setCanvasOpacity] = useState(1);

  useEffect(() => {
    if (!framesEnabled) {
      setReady(true);
      return;
    }

    let cancelled = false;
    const isDesktop = window.innerWidth >= 768;
    const initialCount = Math.min(PRELOAD_INITIAL_FRAMES, FRAME_COUNT);
    const totalToLoad = reducedMotion ? 1 : FRAME_COUNT;
    framesRef.current = new Array(FRAME_COUNT).fill(null);

    let initialDone = 0;
    let totalLoaded = 0;
    let totalFailed = 0;

    console.log("[ScrollCanvas] First frame URL requested:", getFrameUrl(0, isDesktop), {
      USE_FRAMES,
      FRAME_COUNT,
      reducedMotion,
    });

    const loadFrame = (index: number, isInitialBatch: boolean) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[index] = img;
        totalLoaded += 1;

        if (index === 0 && canvasRef.current && currentFrameRef.current <= 0) {
          const ctx = canvasRef.current.getContext("2d");
          if (ctx) {
            currentFrameRef.current = 0;
            drawCoverFit(canvasRef.current, ctx, img);
          }
        }

        if (isInitialBatch) {
          initialDone += 1;
          setLoadPercent(Math.round((initialDone / initialCount) * 100));
          if (initialDone >= initialCount) {
            console.log("[ScrollCanvas] Initial batch loaded:", {
              loaded: totalLoaded,
              totalInitial: initialCount,
              failed: totalFailed,
            });
            setReady(true);
          }
        } else if (totalLoaded + totalFailed >= totalToLoad) {
          console.log("[ScrollCanvas] All frames finished loading:", {
            loaded: totalLoaded,
            total: totalToLoad,
            failed: totalFailed,
          });
        }
      };
      img.onerror = () => {
        if (cancelled) return;
        totalFailed += 1;
        if (isInitialBatch) {
          initialDone += 1;
          setLoadPercent(Math.round((initialDone / initialCount) * 100));
          if (initialDone >= initialCount) {
            console.log("[ScrollCanvas] Initial batch finished (with errors):", {
              loaded: totalLoaded,
              totalInitial: initialCount,
              failed: totalFailed,
            });
            setReady(true);
          }
        } else if (totalLoaded + totalFailed >= totalToLoad) {
          console.log("[ScrollCanvas] All frames finished loading:", {
            loaded: totalLoaded,
            total: totalToLoad,
            failed: totalFailed,
          });
        }
      };
      img.src = getFrameUrl(index, isDesktop);
    };

    // Preload initial 30 frames (or frame 0 only for reduced-motion)
    const firstPass = reducedMotion ? 1 : initialCount;
    for (let i = 0; i < firstPass; i += 1) {
      loadFrame(i, true);
    }

    // Load remaining frames in the background
    if (!reducedMotion && totalToLoad > firstPass) {
      const idleTimer = window.setTimeout(() => {
        for (let i = firstPass; i < totalToLoad; i += 1) {
          loadFrame(i, false);
        }
      }, 150);
      return () => {
        cancelled = true;
        window.clearTimeout(idleTimer);
      };
    }

    return () => {
      cancelled = true;
    };
  }, [framesEnabled, reducedMotion]);

  useEffect(() => {
    if (!framesEnabled) return;
    const onResize = () => {
      const canvas = canvasRef.current;
      const img = framesRef.current[Math.max(0, currentFrameRef.current)];
      if (!canvas || !img) return;
      const ctx = canvas.getContext("2d");
      if (ctx) drawCoverFit(canvas, ctx, img);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [framesEnabled]);

  useGSAP(
    () => {
      if (!framesEnabled || !ready) return;

      const heroEl = document.getElementById("hero");
      const experiencesEl = document.getElementById("experiences");
      const routesEl = document.getElementById("routes");
      if (!heroEl || !experiencesEl) return;

      const drawFrameIndex = (targetIdx: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Fall back to nearest already-loaded frame if scrubbing ahead of background loader
        let resolvedIdx = targetIdx;
        while (resolvedIdx > 0 && !framesRef.current[resolvedIdx]) {
          resolvedIdx -= 1;
        }
        const img = framesRef.current[resolvedIdx];
        if (!img || resolvedIdx === currentFrameRef.current) return;

        currentFrameRef.current = resolvedIdx;
        drawCoverFit(canvas, ctx, img);
      };

      let scrubTween: gsap.core.Tween | undefined;
      if (!reducedMotion) {
        const playhead = { frame: 0 };

        // Put onUpdate on the scrubbed tween itself (not inside scrollTrigger)
        // so every interpolated frame during the 0.5s scrub tail is drawn.
        scrubTween = gsap.to(playhead, {
          frame: FRAME_COUNT - 1,
          ease: "none",
          onUpdate: () => {
            const idx = Math.min(
              FRAME_COUNT - 1,
              Math.max(0, Math.round(playhead.frame))
            );
            drawFrameIndex(idx);
          },
          scrollTrigger: {
            trigger: heroEl,
            endTrigger: experiencesEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }

      let fadeTrigger: ScrollTrigger | undefined;
      if (routesEl) {
        fadeTrigger = ScrollTrigger.create({
          trigger: routesEl,
          start: "top 85%",
          end: "top 25%",
          scrub: true,
          onUpdate: (self) => {
            setCanvasOpacity(1 - self.progress);
          },
        });
      }

      // Refresh ScrollTrigger AFTER triggers are registered post-ready
      ScrollTrigger.refresh();

      return () => {
        scrubTween?.scrollTrigger?.kill();
        scrubTween?.kill();
        fadeTrigger?.kill();
      };
    },
    { dependencies: [framesEnabled, reducedMotion, ready] }
  );

  if (!framesEnabled) {
    return null;
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[1] h-full w-full"
        style={{ opacity: canvasOpacity }}
        aria-hidden="true"
      />

      {!ready && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070B14] px-6 text-center"
          role="status"
          aria-live="polite"
        >
          <div className="glass glass-rim-amber flex h-44 w-44 flex-col items-center justify-center rounded-full">
            <span className="font-display-clean text-5xl text-[#FFB347]">
              {loadPercent}
            </span>
            <span className="text-[11px] tracking-[0.22em] text-[#B6C4D8] uppercase">
              KM/H · LOADING
            </span>
          </div>
          <p className="mt-6 font-display-clean text-xl tracking-[0.18em] text-white">
            {EVENT_NAME}
          </p>
        </div>
      )}
    </>
  );
}
