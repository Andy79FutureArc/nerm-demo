"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { FRAME_COUNT, USE_FRAMES } from "@/lib/constants";
import { useSmoothScroll } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function getFrameUrl(index: number, isDesktop: boolean): string {
  return `/frames/${isDesktop ? "d" : "m"}/${String(index + 1).padStart(4, "0")}.webp`;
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

/** The first frame is server-rendered; animation downloads never gate the page. */
export default function ScrollCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const firstFrameRef = useRef<HTMLImageElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>([]);
  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(-1);
  const redrawRef = useRef<(force?: boolean) => void>(() => {});
  const pumpRef = useRef<() => void>(() => {});
  const { reducedMotion } = useSmoothScroll();
  const [canvasOpacity, setCanvasOpacity] = useState(1);
  const framesEnabled = USE_FRAMES && FRAME_COUNT > 0;

  useEffect(() => {
    if (!framesEnabled) return;
    const viewport = window.matchMedia("(min-width: 768px)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const begin = () => {
      let cancelled = false;
      let pumpFrame: number | undefined;
      const active = new Map<number, AbortController>();
      const requested = new Set<number>();
      const desktop = viewport.matches;
      const canvas = canvasRef.current;
      framesRef.current = new Array(FRAME_COUNT).fill(null);
      currentFrameRef.current = -1;
      if (canvas) canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);

      const first = firstFrameRef.current;
      if (first?.complete && first.naturalWidth > 0 && first.currentSrc.includes(`/frames/${desktop ? "d" : "m"}/`)) {
        first.style.visibility = "visible";
        framesRef.current[0] = first;
      }

      const redraw = (force = false) => {
        if (cancelled || motion.matches || !canvas) return;
        // Frame zero is always available as the exact inline static fallback.
        let nearest = 0;
        for (let index = 1; index < FRAME_COUNT; index++) {
          if (framesRef.current[index] && Math.abs(index - targetFrameRef.current) < Math.abs(nearest - targetFrameRef.current)) nearest = index;
        }
        if (!force && nearest === currentFrameRef.current) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        const image = framesRef.current[nearest];
        if (image) drawCoverFit(canvas, ctx, image);
        else ctx.clearRect(0, 0, canvas.width, canvas.height);
        currentFrameRef.current = nearest;
      };
      redrawRef.current = redraw;

      const scrollFrame = () => {
        const hero = document.getElementById("hero");
        const experiences = document.getElementById("experiences");
        if (!hero || !experiences) return targetFrameRef.current;
        const start = hero.getBoundingClientRect().top + window.scrollY;
        const end = experiences.getBoundingClientRect().bottom + window.scrollY;
        return Math.round(Math.max(0, Math.min(1, (window.scrollY - start) / Math.max(1, end - start))) * (FRAME_COUNT - 1));
      };

      const load = async (index: number) => {
        const controller = new AbortController();
        active.set(index, controller);
        requested.add(index);
        const timeout = window.setTimeout(() => controller.abort(), 10000);
        let objectUrl: string | undefined;
        try {
          const response = await fetch(getFrameUrl(index, desktop), { signal: controller.signal, priority: "low" });
          if (!response.ok) return;
          const blob = await response.blob();
          if (cancelled || controller.signal.aborted) return;
          objectUrl = URL.createObjectURL(blob);
          const image = new Image();
          image.decoding = "async";
          image.src = objectUrl;
          await image.decode();
          if (cancelled || controller.signal.aborted) return;
          framesRef.current[index] = image;
          redraw();
        } catch {
          // Failures and timeouts leave the nearest image/static first frame visible.
        } finally {
          window.clearTimeout(timeout);
          if (objectUrl) URL.revokeObjectURL(objectUrl);
          active.delete(index);
          if (!cancelled) schedulePump();
        }
      };

      const pump = () => {
        if (cancelled || motion.matches) return;
        while (active.size < 6) {
          const target = scrollFrame();
          let next = -1;
          for (let index = 1; index < FRAME_COUNT; index++) {
            if (!requested.has(index) && (next < 0 || Math.abs(index - target) < Math.abs(next - target))) next = index;
          }
          if (next < 0) break;
          void load(next);
        }
      };
      // Let canceled network requests drain before filling their slots again.
      const schedulePump = () => {
        if (pumpFrame !== undefined || cancelled) return;
        pumpFrame = window.requestAnimationFrame(() => {
          pumpFrame = undefined;
          pump();
        });
      };
      pumpRef.current = schedulePump;
      redraw(true);
      schedulePump();
      return () => {
        cancelled = true;
        if (pumpFrame !== undefined) window.cancelAnimationFrame(pumpFrame);
        for (const controller of active.values()) controller.abort();
      };
    };

    let stop = begin();
    const restart = () => { stop(); stop = begin(); };
    const resize = () => redrawRef.current(true);
    viewport.addEventListener("change", restart);
    motion.addEventListener("change", restart);
    window.addEventListener("resize", resize);
    return () => {
      stop();
      redrawRef.current = () => {};
      pumpRef.current = () => {};
      viewport.removeEventListener("change", restart);
      motion.removeEventListener("change", restart);
      window.removeEventListener("resize", resize);
    };
  }, [framesEnabled]);

  useGSAP(() => {
    if (!framesEnabled) return;
    const heroEl = document.getElementById("hero");
    const experiencesEl = document.getElementById("experiences");
    const routesEl = document.getElementById("routes");
    if (!heroEl || !experiencesEl) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scrubTween: gsap.core.Tween | undefined;
    if (!reduce) {
      const playhead = { frame: 0 };
      scrubTween = gsap.to(playhead, {
        frame: FRAME_COUNT - 1,
        ease: "none",
        onUpdate: () => {
          targetFrameRef.current = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(playhead.frame)));
          redrawRef.current();
          pumpRef.current();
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
      fadeTrigger = reduce
        ? ScrollTrigger.create({
            trigger: routesEl,
            start: "top 85%",
            onEnter: () => setCanvasOpacity(0),
            onLeaveBack: () => setCanvasOpacity(1),
          })
        : ScrollTrigger.create({
            trigger: routesEl,
            start: "top 85%",
            end: "top 25%",
            scrub: true,
            onUpdate: (self) => setCanvasOpacity(1 - self.progress),
          });
    }
    ScrollTrigger.refresh();
    return () => {
      scrubTween?.scrollTrigger?.kill();
      scrubTween?.kill();
      fadeTrigger?.kill();
    };
  }, { dependencies: [framesEnabled, reducedMotion] });

  if (!framesEnabled) return null;
  return (
    <>
      <div className="hero-first-frame pointer-events-none fixed inset-0 z-[1]" style={{ opacity: canvasOpacity }} aria-hidden="true">
        <picture>
          <source media="(min-width: 768px)" srcSet="/frames/d/0001.webp" />
          <img
            ref={firstFrameRef}
            src="/frames/m/0001.webp"
            alt=""
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            style={{ visibility: "hidden" }}
            className="absolute inset-0 h-full w-full object-cover"
            onLoad={(event) => {
              event.currentTarget.style.visibility = "visible";
              framesRef.current[0] = event.currentTarget;
              redrawRef.current(true);
            }}
            onError={(event) => { event.currentTarget.style.visibility = "hidden"; }}
          />
        </picture>
      </div>
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[1] h-full w-full" style={{ opacity: canvasOpacity }} aria-hidden="true" />
      <div className="canvas-scrim pointer-events-none fixed inset-0 z-[2]" style={{ opacity: canvasOpacity }} aria-hidden="true" />
    </>
  );
}
