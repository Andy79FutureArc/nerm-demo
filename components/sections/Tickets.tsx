"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { EVENT_NAME, TICKET_TIERS, type PassAudience, type PassDay } from "@/lib/constants";
import { useSmoothScroll } from "@/components/SmoothScroll";

import { useCart } from "@/components/CartProvider";

export default function Tickets() {
  const { addPass, openDrawer } = useCart();
  const [audience, setAudience] = useState<PassAudience>("Rider");
  const [day, setDay] = useState<PassDay>("Day 1");
  const vip = TICKET_TIERS.find((tier) => tier.id === "vip")!;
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
            CHOOSE YOUR PASS AND BE PART OF {EVENT_NAME}.
          </p>
        </div>

        <div className="ticket-audience-toggle glass-lite" role="tablist" aria-label="Pass audience">
          {(["Rider", "Public"] as const).map((option, index) => <button
            key={option} type="button" role="tab" id={`ticket-tab-${option}`}
            aria-controls={`ticket-panel-${option}`} aria-selected={audience === option}
            tabIndex={audience === option ? 0 : -1}
            onClick={() => setAudience(option)}
            onKeyDown={(event) => {
              if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
              event.preventDefault();
              const next = event.key === "Home" ? "Rider" : event.key === "End" ? "Public" : index === 0 ? "Public" : "Rider";
              setAudience(next);
              document.getElementById(`ticket-tab-${next}`)?.focus({ preventScroll: true });
            }}
          >{option === "Rider" ? "Riders" : "General public"}</button>)}
        </div>

        {/* Both panels reserve the same space, so tab changes never move the page. */}
        <div className="ticket-audience-panels">
        {(["Rider", "Public"] as const).map((panelAudience) => <div
          key={panelAudience} id={`ticket-panel-${panelAudience}`} role="tabpanel"
          aria-labelledby={`ticket-tab-${panelAudience}`} aria-hidden={audience !== panelAudience}
          inert={audience !== panelAudience} className="ticket-audience-panel"
          style={{ visibility: audience === panelAudience ? "visible" : "hidden" }}
        >
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:items-center">
          {TICKET_TIERS.filter((tier) => tier.audience === panelAudience || (panelAudience === "Rider" && tier.id === "vip")).map((tier) => {
            const tilt = tilts[tier.id] ?? { rx: 0, ry: 0 };
            return (
              <article
                data-pass-id={tier.id}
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
                  {tier.id === "vip" && <p className="mt-2 text-xs text-[#D8E2F0]">VIP, open to everyone</p>}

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
                  {tier.id === "public-day" && <label className="mb-4 block text-sm text-[#D8E2F0]">
                    Select day
                    <select aria-label="Day Pass day" value={day} onChange={(event) => setDay(event.target.value as PassDay)} className="ticket-day-select">
                      {(["Day 1", "Day 2", "Day 3"] as const).map((day) => <option key={day}>{day}</option>)}
                    </select>
                  </label>}
                  <button
                    type="button"
                    onClick={() => { addPass(tier.id, panelAudience, tier.id === "public-day" ? day : undefined); openDrawer(); }}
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

        {panelAudience === "Public" && <article className="ticket-vip-strip glass-lite glass-rim-teal">
          <div>
            <h3 className="headline-display text-3xl text-white">VIP, open to everyone</h3>
            <p className="mt-2 font-display-clean text-4xl italic">{vip.priceFormatted}</p>
          </div>
          <ul className="space-y-3">
            {vip.features.map((feature) => <li key={feature} className="flex items-start gap-2.5 text-xs font-medium tracking-[0.12em] text-[#E2E8F0] uppercase"><Check className="h-4 w-4 shrink-0" aria-hidden="true" />{feature}</li>)}
          </ul>
          <button type="button" className="btn-amber flex items-center justify-center gap-2 rounded-[12px] px-6 py-3.5 text-sm" onClick={() => { addPass(vip.id, "Public"); openDrawer(); }}>BUY PASS <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
        </article>}
        </div>)}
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
