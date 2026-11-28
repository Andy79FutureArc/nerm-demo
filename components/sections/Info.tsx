"use client";

import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  Phone,
  Settings,
  Trees,
  Waves,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { CONTACT_INFO, EVENT_NAME, FAQS, SPONSORS } from "@/lib/constants";

function SponsorGlyph({
  icon,
}: {
  icon: "mountains" | "waves" | "pines" | "compass" | "stripes" | "gear";
}) {
  const cls = "h-7 w-7 text-[#CBD5E1]";
  switch (icon) {
    case "mountains":
      return <Mountain className={cls} aria-hidden="true" />;
    case "waves":
      return <Waves className={cls} aria-hidden="true" />;
    case "pines":
      return <Trees className={cls} aria-hidden="true" />;
    case "compass":
      return <Compass className={cls} aria-hidden="true" />;
    case "stripes":
      return (
        <svg viewBox="0 0 32 24" className="h-6 w-8 fill-[#CBD5E1]" aria-hidden="true">
          <path d="M4 20L10 4h4L8 20H4zm9 0L19 4h4l-6 16h-4zm9 0L28 4h4l-6 16h-4z" />
        </svg>
      );
    case "gear":
      return <Settings className={cls} aria-hidden="true" />;
  }
}

export default function Info() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  return (
    <section
      id="info"
      className="relative flex min-h-screen w-full flex-col justify-between px-4 sm:px-6 pt-28 pb-10"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8">
        {/* Header */}
        <div>
          <h2 className="headline-display text-5xl sm:text-6xl text-white">
            INFO
          </h2>
          <span className="accent-bar mt-2" />
          <p className="mt-4 text-xs font-medium tracking-[0.24em] text-[#D8E2F0] uppercase">
            FREQUENTLY ASKED QUESTIONS
          </p>
        </div>

        {/* Main 2-column grid: FAQ Accordion left | Contact + Venue Map right */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* FAQ Accordion */}
          <div className="flex flex-col gap-3 lg:col-span-7">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`glass-lite ${
                    isOpen ? "glass-rim-teal" : ""
                  } overflow-hidden rounded-[14px]`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className="h-5 w-1 shrink-0 rounded-full bg-[#2EE6D6] shadow-[0_0_10px_rgba(46,230,214,0.85)]"
                        aria-hidden="true"
                      />
                      <span className="headline-display text-xl sm:text-2xl text-white">
                        {faq.question}
                      </span>
                    </span>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#B6C4D8] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#2EE6D6]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pt-3 pb-4 pl-9 text-[11px] leading-relaxed tracking-[0.12em] text-[#D8E2F0] uppercase">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Contact + Map Card */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Get in Touch */}
            <div className="glass-lite rounded-[16px] p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <span className="h-5 w-1 rounded-full bg-[#FF2E88] shadow-[0_0_10px_rgba(255,46,136,0.85)]" />
                <h3 className="headline-display text-2xl sm:text-3xl text-white">
                  GET IN TOUCH
                </h3>
              </div>

              <div className="mt-4 space-y-2.5 border-b border-white/10 pb-4 text-xs tracking-[0.14em] text-[#E2E8F0]">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#2EE6D6]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B6C4D8]" aria-hidden="true" />
                  <span className="break-all">{CONTACT_INFO.email}</span>
                </a>
                <a
                  href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 transition-colors hover:text-[#2EE6D6]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#B6C4D8]" aria-hidden="true" />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </div>

              <div className="mt-4">
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-amber inline-flex w-full items-center justify-center gap-2 rounded-[12px] px-5 py-3 text-xs sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>CHAT ON WHATSAPP</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Festival Venue Map Card */}
            <div className="group glass-lite glass-rim-teal relative flex flex-col justify-between overflow-hidden rounded-[16px] p-5 sm:flex-row sm:items-center">
              <div className="relative z-10 max-w-[200px]">
                <h3 className="headline-display text-2xl text-white">
                  {CONTACT_INFO.venueTitle}
                </h3>
                <p className="mt-2 flex items-start gap-2 text-[11px] font-medium leading-relaxed tracking-[0.14em] text-[#D8E2F0] uppercase">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-white"
                    aria-hidden="true"
                  />
                  <span>{CONTACT_INFO.venueLocation}</span>
                </p>
              </div>

              {/* Stylized glowing topographic venue map graphic */}
              <div
                className="relative mt-4 h-32 w-full sm:mt-0 sm:w-56 shrink-0 overflow-hidden rounded-[12px] border border-[#2EE6D6]/25 bg-[#061320] transition-transform duration-300 group-hover:scale-[1.03]"
                aria-hidden="true"
              >
                <svg viewBox="0 0 240 130" className="h-full w-full">
                  <path
                    d="M0 95 Q60 65 110 85 T240 40"
                    fill="none"
                    stroke="rgba(46,230,214,0.28)"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M0 60 Q75 30 140 55 T240 18"
                    fill="none"
                    stroke="rgba(46,230,214,0.2)"
                    strokeWidth="1"
                  />
                  <path
                    d="M15 120 Q85 95 145 78 T235 28"
                    fill="none"
                    stroke="#FFB347"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <circle cx="160" cy="64" r="12" fill="rgba(255,179,71,0.25)" />
                  <circle cx="160" cy="64" r="5.5" fill="#FFB347" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Sponsors strip */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="h-px flex-1 bg-white/15" />
            <p className="text-[11px] font-medium tracking-[0.26em] text-[#D8E2F0] uppercase">
              OUR SPONSORS
            </p>
            <span className="h-px flex-1 bg-white/15" />
          </div>

          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
            {SPONSORS.map((sponsor) => (
              <div
                key={sponsor.id}
                title={sponsor.name}
                className="glass-lite flex h-16 items-center justify-center rounded-[14px] px-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <SponsorGlyph icon={sponsor.icon} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer matching 07-info.png */}
      <footer className="mx-auto mt-10 flex w-full max-w-[1320px] flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row">
        <BrandLogo compact />

        <div className="flex items-center gap-5 text-xs font-semibold tracking-[0.14em] text-[#D8E2F0]">
          <a
            href="#info"
            aria-label="Instagram placeholder"
            className="transition-colors hover:text-[#FFB347]"
          >
            IG
          </a>
          <a
            href="#info"
            aria-label="YouTube placeholder"
            className="transition-colors hover:text-[#FFB347]"
          >
            YT
          </a>
          <a
            href="#info"
            aria-label="Facebook placeholder"
            className="transition-colors hover:text-[#FFB347]"
          >
            FB
          </a>
          <a
            href="#info"
            aria-label="X placeholder"
            className="transition-colors hover:text-[#FFB347]"
          >
            X
          </a>
        </div>

        <p className="text-[11px] tracking-[0.18em] text-[#B6C4D8] uppercase">
          © {EVENT_NAME} · CONCEPT DEMO (PLACEHOLDER CONTENT)
        </p>
      </footer>
    </section>
  );
}
