"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  Bike,
  ChevronRight,
  Flame,
  GripVertical,
  Minus,
  Music,
  Plus,
  ShoppingBag,
  Tent,
  Utensils,
} from "lucide-react";
import {
  CLUB_PATCHES,
  EXPERIENCES_ACTIVITIES,
  MERCH_ITEMS,
  type ClubPatch,
  type MerchItem,
} from "@/lib/constants";
import { useSmoothScroll } from "@/components/SmoothScroll";
import { useCart } from "@/components/CartProvider";

gsap.registerPlugin(Draggable, useGSAP);

function ActivityIcon({
  name,
}: {
  name: "Bike" | "Flame" | "Tent" | "Utensils" | "Music";
}) {
  const props = { className: "h-8 w-8 text-white", "aria-hidden": true as const };
  switch (name) {
    case "Bike":
      return <Bike {...props} />;
    case "Flame":
      return <Flame {...props} />;
    case "Tent":
      return <Tent {...props} />;
    case "Utensils":
      return <Utensils {...props} />;
    case "Music":
      return <Music {...props} />;
  }
}

function ClubPatchEmblem({ patch }: { patch: ClubPatch }) {
  return (
    <div
      className="group relative flex h-24 w-24 sm:h-28 sm:w-28 items-center justify-center rounded-full border-[3px] border-dashed bg-[#0B1220] p-2 shadow-[0_12px_28px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105 hover:-rotate-3"
      style={{ borderColor: patch.ringColor }}
      title={patch.name}
    >
      <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-white/15 bg-gradient-to-b from-[#162238] to-[#080D18] p-2 text-center">
        <svg viewBox="0 0 48 34" className="h-9 w-12" aria-hidden="true">
          <path
            d="M4 28L16 10L24 20L32 8L44 28Z"
            fill="none"
            stroke={patch.accentColor}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="24"
            r="3"
            fill={patch.ringColor}
            opacity="0.9"
          />
        </svg>
        <span className="mt-0.5 text-[9px] font-bold tracking-[0.18em] text-white/90 uppercase">
          {patch.shortCode}
        </span>
      </div>
    </div>
  );
}

function MerchArtwork({ variant }: { variant: MerchItem["variant"] }) {
  if (variant === "tshirt") {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
        <path
          d="M20 12L10 20L16 28L20 25V52H44V25L48 28L54 20L44 12C41 16 37 18 32 18C27 18 23 16 20 12Z"
          fill="#121B2E"
          stroke="#CBD5E1"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M23 36L29 27L34 33L38 28L42 36Z"
          fill="#FF2E88"
          opacity="0.85"
        />
      </svg>
    );
  }
  if (variant === "patch") {
    return (
      <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
        <circle
          cx="32"
          cy="32"
          r="22"
          fill="#0E1729"
          stroke="#FFB347"
          strokeWidth="2.5"
          strokeDasharray="4 3"
        />
        <path
          d="M17 39L27 23L34 32L40 24L48 39Z"
          fill="none"
          stroke="#2EE6D6"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
      <path
        d="M14 38C14 25 22 18 32 18C42 18 50 25 50 38L56 42C45 45 25 45 14 40Z"
        fill="#121B2E"
        stroke="#FF2E88"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M25 32L31 24L37 32" fill="none" stroke="#F5F7FA" strokeWidth="1.8" />
    </svg>
  );
}

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function Experiences() {
  const sectionRef = useRef<HTMLElement>(null);
  const dropzoneRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSmoothScroll();
  const { getQty, changeQty, totalCount, totalInr, openDrawer } = useCart();
  const [dropActive, setDropActive] = useState(false);

  const prevCountRef = useRef(totalCount);
  useEffect(() => {
    if (prevCountRef.current !== totalCount) {
      prevCountRef.current = totalCount;
      const dropEl = dropzoneRef.current;
      if (dropEl && !reducedMotion) {
        gsap.fromTo(
          dropEl,
          { scale: 1 },
          {
            scale: 1.07,
            duration: 0.14,
            yoyo: true,
            repeat: 1,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
    }
  }, [totalCount, reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion) return;

      const sectionEl = sectionRef.current;
      const dropEl = dropzoneRef.current;
      if (!sectionEl || !dropEl) return;

      const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
      const cards = sectionEl.querySelectorAll<HTMLElement>(
        "[data-merch-draggable]"
      );
      const instances: Draggable[] = [];

      cards.forEach((card) => {
        const itemId = card.dataset.merchDraggable;
        const item = MERCH_ITEMS.find((m) => m.id === itemId);
        if (!item) return;

        // On touch devices, restrict drag trigger to the handle so vertical
        // finger scrolling over the merch cards never gets blocked.
        const handle = card.querySelector<HTMLElement>("[data-drag-handle]");
        const triggerTarget = isCoarsePointer && handle ? handle : card;

        const [draggable] = Draggable.create(card, {
          type: "x,y",
          trigger: triggerTarget,
          dragClickables: false,
          zIndexBoost: true,
          cursor: isCoarsePointer ? "auto" : "grab",
          activeCursor: "grabbing",
          onDrag() {
            setDropActive(this.hitTest(dropEl, "20%"));
          },
          onDragEnd() {
            const movedEnough = Math.hypot(this.x, this.y) > 12;
            const droppedInBag = movedEnough && this.hitTest(dropEl, "20%");
            setDropActive(false);

            if (droppedInBag) {
              changeQty(item.id, 1);
            }

            gsap.to(this.target, {
              x: 0,
              y: 0,
              duration: 0.35,
              ease: "power3.out",
              clearProps: "transform",
            });
          },
        });

        if (draggable) instances.push(draggable);
      });

      return () => {
        instances.forEach((d) => d.kill());
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion, changeQty] }
  );

  return (
    <section
      ref={sectionRef}
      id="experiences"
      className="relative flex min-h-screen w-full items-center px-4 sm:px-6 pt-28 pb-20"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8">
        {/* Heading */}
        <div>
          <h2 className="headline-display text-5xl sm:text-6xl text-white">
            EXPERIENCES
          </h2>
          <span className="accent-bar mt-2" />
        </div>

        {/* 5 Activity Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
          {EXPERIENCES_ACTIVITIES.map((activity) => (
            <div
              key={activity.id}
              className={`glass-lite ${
                activity.accent === "teal"
                  ? "glass-rim-teal"
                  : "glass-rim-magenta"
              } flex flex-col items-center justify-center gap-3 rounded-[16px] px-4 py-6 text-center transition-transform duration-300 hover:-translate-y-1`}
            >
              <ActivityIcon name={activity.iconName} />
              <span className="font-display-clean text-xl tracking-[0.12em] text-white">
                {activity.label}
              </span>
            </div>
          ))}
        </div>

        {/* Middle Row: THE CLUBS + 12 Unframed Club Patch Badges */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <h3 className="headline-display text-4xl sm:text-5xl text-white">
              THE CLUBS
            </h3>
            <span className="accent-bar mt-2" />
            <p className="mt-2 text-[10px] tracking-[0.18em] text-[#7E90A8] uppercase">
              [Club names TBC · 12 Patch Slots]
            </p>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 sm:gap-4">
            {CLUB_PATCHES.map((patch) => (
              <ClubPatchEmblem key={patch.id} patch={patch} />
            ))}
          </div>
        </div>

        {/* Bottom Row: FESTIVAL MERCH + Cart Chip + 3 Merch Cards + Saddlebag Drop Zone */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-end justify-between gap-3 lg:w-44 lg:flex-col lg:items-start">
            <div>
              <h3 className="headline-display text-4xl text-white">
                FESTIVAL
                <br />
                MERCH
              </h3>
              <span className="accent-bar mt-2" />
              <p className="mt-2 text-[10px] tracking-[0.14em] text-[#2EE6D6] uppercase">
                View in 3D · Phase 2
              </p>
            </div>

            {/* Small glass-lite cart chip in the Merch section */}
            <button
              type="button"
              onClick={openDrawer}
              className="glass-lite glass-rim-amber inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-white transition-transform hover:scale-[1.02]"
              aria-label={`Open merch cart (${totalCount} items, ${formatInr(
                totalInr
              )})`}
            >
              <ShoppingBag
                className="h-3.5 w-3.5 text-[#FFB347]"
                aria-hidden="true"
              />
              <span className="tabular-nums">
                {totalCount} · {formatInr(totalInr)}
              </span>
            </button>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MERCH_ITEMS.map((item) => {
              const qty = getQty(item.id);
              return (
                <div
                  key={item.id}
                  data-merch-draggable={item.id}
                  className={`glass-lite touch-pan-y select-none ${
                    item.accent === "teal"
                      ? "glass-rim-teal"
                      : "glass-rim-magenta"
                  } flex items-center justify-between gap-2 rounded-[16px] px-3.5 py-3.5 will-change-transform`}
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    {!reducedMotion && (
                      <span
                        data-drag-handle
                        className="inline-flex shrink-0 touch-none items-center rounded p-1 text-[#7E90A8] hover:text-[#FFB347] md:cursor-grab"
                        title="Drag into saddlebag"
                        aria-hidden="true"
                      >
                        <GripVertical className="h-4 w-4" />
                      </span>
                    )}
                    <MerchArtwork variant={item.variant} />
                    <div className="min-w-0">
                      <p className="font-display-clean text-lg leading-tight text-white">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#FFB347]">
                        {item.priceLabel}
                      </p>
                    </div>
                  </div>

                  {/* Quantity control: "Add" at 0, [-] qty [+] stepper when > 0 */}
                  {qty === 0 ? (
                    <button
                      type="button"
                      data-clickable="true"
                      onClick={() => changeQty(item.id, 1)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-white/8 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-white uppercase transition-colors hover:border-[#FFB347] hover:text-[#FFB347]"
                      aria-label={`Add ${item.name} to cart`}
                    >
                      <span>Add</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  ) : (
                    <div
                      data-clickable="true"
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#FFB347]/50 bg-[#070B14]/75 px-1.5 py-1"
                    >
                      <button
                        type="button"
                        data-clickable="true"
                        onClick={() => changeQty(item.id, -1)}
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-[#FFB347]"
                        aria-label={`Remove one ${item.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span
                        className="min-w-5 text-center text-xs font-bold text-[#FFB347] tabular-nums"
                        aria-live="polite"
                      >
                        {qty}
                      </span>
                      <button
                        type="button"
                        data-clickable="true"
                        onClick={() => changeQty(item.id, 1)}
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-white/90 transition-colors hover:bg-white/15 hover:text-[#FFB347]"
                        aria-label={`Add one ${item.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Saddlebag Dropzone (tap opens shared Cart Drawer) */}
            <div
              ref={dropzoneRef}
              id="saddlebag-dropzone"
              className={`glass glass-rim-amber flex items-center justify-between gap-2 rounded-[16px] px-4 py-3.5 transition-transform duration-150 will-change-transform ${
                dropActive ? "scale-[1.03]" : ""
              }`}
            >
              <button
                type="button"
                onClick={openDrawer}
                aria-label={`Open merch cart (${totalCount} items, ${formatInr(
                  totalInr
                )})`}
                className="flex flex-1 cursor-pointer items-center justify-between gap-3 text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-13 shrink-0 items-center justify-center rounded-[12px] border border-[#FFB347]/45 bg-[#FFB347]/15">
                    <ShoppingBag
                      className="h-6 w-6 text-[#FFB347]"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.16em] text-white uppercase">
                      {dropActive ? "DROP TO ADD" : "SADDLEBAG"}
                    </p>
                    <p className="mt-0.5 text-[10px] tracking-[0.1em] text-[#B6C4D8]">
                      {totalCount > 0
                        ? `${formatInr(totalInr)} · Tap for cart`
                        : "Drag or tap Add"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span
                    data-saddlebag-count
                    className="flex h-7 min-w-7 items-center justify-center rounded-full bg-[#FFB347] px-2 text-xs font-extrabold text-[#120B03] tabular-nums"
                  >
                    {totalCount}
                  </span>
                  <ChevronRight
                    className="h-4 w-4 text-[#FFB347]"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
