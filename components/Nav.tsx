"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Menu, ShoppingBag, X } from "lucide-react";
import {
  EVENT_NAME,
  NAV_ITEMS,
  SECTION_BACKGROUNDS,
  type SectionId,
} from "@/lib/constants";
import BrandLogo from "./BrandLogo";
import BackgroundBrightness from "./BackgroundBrightness";
import { useSmoothScroll } from "./SmoothScroll";
import { useCart } from "./CartProvider";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Nav() {
  const navRef = useRef<HTMLElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollToSection, activeSection, setActiveSection } = useSmoothScroll();
  const { totalCount, totalInr, openDrawer } = useCart();

  useGSAP(
    () => {
      const triggers: ScrollTrigger[] = [];

      SECTION_BACKGROUNDS.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (!el) return;

        const st = ScrollTrigger.create({
          trigger: el,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveSection(sec.id),
          onEnterBack: () => setActiveSection(sec.id),
        });
        triggers.push(st);
      });

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: navRef, dependencies: [setActiveSection] }
  );

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNavigate = (sectionId: SectionId) => {
    setMobileOpen(false);
    scrollToSection(sectionId, 1.6);
  };

  return (
    <>
      <header
        ref={navRef}
        className="pointer-events-none fixed inset-x-0 top-3 sm:top-[18px] z-40 px-3 sm:px-6"
      >
        <nav
          aria-label="Primary navigation"
          className="glass pointer-events-auto mx-auto flex h-[62px] sm:h-[68px] max-w-[1320px] items-center justify-between rounded-[20px] px-4 sm:px-6"
        >
          {/* Subtle top/bottom cyan & magenta glass edge glints matching mockups */}
          <span
            className="pointer-events-none absolute -top-px left-14 right-14 h-px bg-gradient-to-r from-transparent via-[#2EE6D6]/70 to-transparent"
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute -bottom-px left-20 right-20 h-px bg-gradient-to-r from-transparent via-[#FF2E88]/60 to-transparent"
            aria-hidden="true"
          />

          {/* Left: Logo + vertical divider */}
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate("hero")}
              className="cursor-pointer rounded-lg py-1 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EE6D6]"
              aria-label={`Scroll to top ${EVENT_NAME} hero section`}
            >
              <BrandLogo />
            </button>
            <span
              className="hidden h-7 w-px bg-white/15 lg:block"
              aria-hidden="true"
            />
          </div>

          {/* Center: 5 section tabs (desktop) */}
          <ul className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.sectionId} className="relative">
                  <button
                    type="button"
                    onClick={() => handleNavigate(item.sectionId)}
                    className={`relative cursor-pointer px-1.5 py-2 text-xs font-medium tracking-[0.14em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EE6D6] ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-[var(--text-secondary)] hover:text-white"
                    }`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="pointer-events-none absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#2EE6D6] via-white to-[#FF2E88] shadow-[0_0_12px_rgba(46,230,214,0.85)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right: Compact Cart chip + Amber GET TICKETS CTA + mobile hamburger */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <BackgroundBrightness />
            <button
              type="button"
              onClick={openDrawer}
              className="glass-lite inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-2.5 sm:px-3 py-1.5 text-[11px] font-semibold tracking-wider text-white transition-colors hover:border-[#FFB347]/70 hover:text-[#FFB347]"
              aria-label={`Open merch cart (${totalCount} items, ₹${totalInr.toLocaleString(
                "en-IN"
              )})`}
            >
              <ShoppingBag
                className="h-3.5 w-3.5 text-[#FFB347]"
                aria-hidden="true"
              />
              <span className="tabular-nums">{totalCount}</span>
              <span className="hidden xl:inline text-[#B6C4D8] tabular-nums">
                · ₹{totalInr.toLocaleString("en-IN")}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleNavigate("tickets")}
              className="btn-amber hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-[10px] px-4 lg:px-5 py-2.5 text-xs"
            >
              <span>GET TICKETS</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex lg:hidden cursor-pointer items-center justify-center rounded-[12px] border border-white/20 bg-white/8 p-2.5 text-white transition-colors hover:border-[#2EE6D6]/60 focus-visible:outline-2 focus-visible:outline-[#2EE6D6]"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen mobile glass menu */}
      {mobileOpen && (
        <div
          className="glass fixed inset-0 z-50 flex flex-col justify-between bg-[#070B14]/88 p-6 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => handleNavigate("hero")}
              className="cursor-pointer"
              aria-label="Go to hero"
            >
              <BrandLogo compact />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="cursor-pointer rounded-[12px] border border-white/20 bg-white/10 p-2.5 text-white hover:border-[#FF2E88]"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-3">
            <button
              type="button"
              onClick={() => handleNavigate("hero")}
              className={`flex items-center justify-between rounded-[14px] px-4 py-3.5 text-left font-display-clean text-3xl tracking-[0.1em] transition-colors ${
                activeSection === "hero"
                  ? "bg-white/10 text-[#2EE6D6]"
                  : "text-white hover:bg-white/5"
              }`}
            >
              <span>HOME</span>
              <span className="text-xs font-sans tracking-[0.2em] text-[#7E90A8]">
                01
              </span>
            </button>

            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.sectionId;
              const num = item.sectionId === "info" ? "07" : `0${idx + 2}`;
              return (
                <button
                  key={item.sectionId}
                  type="button"
                  onClick={() => handleNavigate(item.sectionId)}
                  className={`flex items-center justify-between rounded-[14px] px-4 py-3.5 text-left font-display-clean text-3xl tracking-[0.1em] transition-colors ${
                    isActive
                      ? "bg-white/10 text-[#2EE6D6]"
                      : "text-white hover:bg-white/5"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="text-xs font-sans tracking-[0.2em] text-[#7E90A8]">
                    {num}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="space-y-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={() => handleNavigate("tickets")}
              className="btn-amber flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] px-6 py-3.5 text-sm"
            >
              <span>GET TICKETS</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="text-center text-[10px] tracking-[0.18em] text-[#7E90A8] uppercase">
              Concept Preview · Content is Placeholder
            </p>
          </div>
        </div>
      )}
    </>
  );
}
