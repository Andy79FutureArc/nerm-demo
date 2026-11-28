"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { TICKET_TIERS, type TicketTier } from "@/lib/constants";
import { useSmoothScroll } from "@/components/SmoothScroll";

interface TicketsProps {
  onBuyPass: (tier: TicketTier) => void;
}

export default function Tickets({ onBuyPass }: TicketsProps) {
  const { reducedMotion } = useSmoothScroll();
  const [finePointer, setFinePointer] = useState(false);
  const [tilts, setTilts] = useState<Record<string, { rx: number; ry: number }>>(
    {}
  );

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLElement>,
    tierId: string
  ) => {
    if (!finePointer || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    // Pointer tilt capped at <= 6 degrees per PRD
    setTilts((prev) => ({
      ...prev,
      [tierId]: {
        rx: Number((-y * 6).toFixed(2)),
        ry: Number((x * 6).toFixed(2)),
      },
    }));
  };

  const handleMouseLeave = (tierId: string) => {
    setTilts((prev) => ({ ...prev, [tierId]: { rx: 0, ry: 0 } }));
  };

  return (
    <section
      id="tickets"
      className="relative flex min-h-screen w-full items-center px-4 sm:px-6 pt-28 pb-20"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8">
        {/* Heading */}
        <div className="max-w-lg">
          <h2 className="headline-display text-5xl sm:text-6xl text-white">
            FESTIVAL PASSES
          </h2>
          <span className="accent-bar mt-2" />
          <p className="mt-4 text-xs sm:text-sm leading-relaxed tracking-[0.18em] text-[#D8E2F0] uppercase">
            CHOOSE YOUR PASS AND BE PART OF THE NORTHEAST RIDER FESTIVAL.
          </p>
        </div>

        {/* 3 Ticket-Stub Glass Pass Cards (3 cards + Nav = 4 glass elements max) */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:items-center">
          {TICKET_TIERS.map((tier) => {
            const tilt = tilts[tier.id] ?? { rx: 0, ry: 0 };
            return (
              <article
                key={tier.id}
                onMouseMove={(e) => handleMouseMove(e, tier.id)}
                onMouseLeave={() => handleMouseLeave(tier.id)}
                className={`glass relative flex flex-col justify-between rounded-[22px] p-6 sm:p-8 transition-transform duration-200 will-change-transform ${
                  tier.popular
                    ? "glass-rim-amber lg:-translate-y-2 lg:py-10"
                    : "glass-rim-teal"
                }`}
                style={{
                  transform:
                    !reducedMotion && finePointer
                      ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)${
                          tier.popular ? " translateY(-6px)" : ""
                        }`
                      : undefined,
                }}
              >
                {/* Ticket stub perforated line & edge notches matching 06-tickets.png */}
                <span
                  className="pointer-events-none absolute top-5 bottom-5 right-7 border-r border-dashed border-white/20"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute top-1/3 -right-2.5 h-5 w-5 rounded-full bg-[#070B14] border-l border-white/20"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-1/4 -right-2.5 h-5 w-5 rounded-full bg-[#070B14] border-l border-white/20"
                  aria-hidden="true"
                />

                {tier.badge && (
                  <span className="absolute -top-3.5 right-6 rounded-full bg-gradient-to-r from-[#FFC66D] to-[#FFB347] px-3.5 py-1 text-[10px] font-extrabold tracking-[0.16em] text-[#120B03] uppercase shadow-[0_0_20px_rgba(255,179,71,0.7)]">
                    {tier.badge}
                  </span>
                )}

                <div className="pr-6">
                  <h3 className="headline-display text-3xl sm:text-4xl text-white">
                    {tier.name}
                  </h3>

                  <p className="mt-2 font-display-clean text-4xl sm:text-5xl italic text-white">
                    {tier.priceFormatted}
                  </p>

                  <div className="my-5 h-px w-full bg-white/15" />

                  <ul className="space-y-3">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs font-medium tracking-[0.12em] text-[#E2E8F0] uppercase"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#F5F7FA]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pr-6">
                  <button
                    type="button"
                    onClick={() => onBuyPass(tier)}
                    className="btn-amber flex w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] px-6 py-3.5 text-sm"
                  >
                    <span>BUY PASS</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom trust line matching 06-tickets.png */}
        <div className="flex items-center justify-center gap-4 pt-2 text-center">
          <span className="hidden h-px flex-1 bg-white/15 sm:block" />
          <p className="text-[11px] font-medium italic tracking-[0.22em] text-[#D8E2F0] uppercase">
            LIMITED PASSES. SECURE CHECKOUT VIA UPI &amp; CARDS.
          </p>
          <span className="hidden h-px flex-1 bg-white/15 sm:block" />
        </div>
      </div>
    </section>
  );
}
