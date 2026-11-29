"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { SectionId } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollToSection: (sectionId: SectionId, duration?: number) => void;
  getVelocity: () => number;
  reducedMotion: boolean;
  setScrollLocked: (locked: boolean) => void;
  scrollVelocity: number;
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToSection: () => {},
  getVelocity: () => 0,
  reducedMotion: false,
  setScrollLocked: () => {},
  scrollVelocity: 0,
  activeSection: "hero",
  setActiveSection: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionId>("hero");

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(mediaQuery.matches);
    updateMotion();
    mediaQuery.addEventListener("change", updateMotion);

    if (mediaQuery.matches) {
      return () => {
        mediaQuery.removeEventListener("change", updateMotion);
      };
    }

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    const handleLenisScroll = (instance: Lenis) => {
      ScrollTrigger.update();
      setScrollVelocity(instance.velocity);
    };

    lenis.on("scroll", handleLenisScroll);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    ScrollTrigger.refresh();

    return () => {
      mediaQuery.removeEventListener("change", updateMotion);
      gsap.ticker.remove(updateTicker);
      lenis.off("scroll", handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback(
    (sectionId: SectionId, duration = 1.6) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (reducedMotion || !lenisRef.current) {
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
        return;
      }

      lenisRef.current.scrollTo(target, {
        duration,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    },
    [reducedMotion]
  );

  const setScrollLocked = useCallback((locked: boolean) => {
    if (locked) lenisRef.current?.stop();
    else lenisRef.current?.start();
  }, []);

  const getVelocity = useCallback(() => {
    return lenisRef.current?.velocity ?? 0;
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{
        scrollToSection,
        getVelocity,
        reducedMotion,
        setScrollLocked,
        scrollVelocity,
        activeSection,
        setActiveSection,
      }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
