"use client";

import { useEffect } from "react";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { EVENT_NAME } from "@/lib/constants";
import { useCart } from "./CartProvider";
import { useSmoothScroll } from "./SmoothScroll";

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/**
 * Shared glass merch cart drawer.
 * Fits 390px viewports, scrolls internally, leaves StickyCTA (bottom-right)
 * unblocked, and respects prefers-reduced-motion.
 */
export default function CartDrawer() {
  const {
    lines,
    totalCount,
    totalInr,
    changeQty,
    removeItem,
    clearCart,
    drawerOpen,
    closeDrawer,
    merchCheckoutOpen,
    openMerchCheckout,
  } = useCart();
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (!drawerOpen || merchCheckoutOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen, merchCheckoutOpen, closeDrawer]);

  if (!drawerOpen) return null;

  const isEmpty = lines.length === 0;

  return (
    <div
      className="fixed inset-0 z-[25] pointer-events-none"
      role="dialog"
      aria-modal="true"
      aria-label={`${EVENT_NAME} merch cart drawer`}
    >
      {/* Dimmed click-away backdrop (below StickyCTA z-30 so Get Tickets stays unblocked) */}
      <div
        className="pointer-events-auto fixed inset-0 z-[25] bg-[#070B14]/72"
        onClick={closeDrawer}
        aria-hidden="true"
      />

      {/* Panel anchored above bottom StickyCTA so Get Tickets stays visible & clickable */}
      <aside
        className={`glass-lite glass-rim-amber pointer-events-auto fixed top-3 right-3 bottom-[76px] left-3 sm:left-auto sm:w-[376px] z-[45] flex flex-col rounded-[20px] bg-[#09101E]/95 p-4 sm:p-5 text-[#F5F7FA] shadow-2xl ${
          reducedMotion ? "" : "transition-transform duration-200"
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-[#FFB347]/45 bg-[#FFB347]/15">
              <ShoppingBag
                className="h-4 w-4 text-[#FFB347]"
                aria-hidden="true"
              />
            </div>
            <div>
              <h2 className="headline-display text-2xl leading-none text-white">
                MERCH CART
              </h2>
              <p className="mt-1 text-[10px] tracking-[0.12em] text-[#B6C4D8] uppercase">
                Demo only, no real payment
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeDrawer}
            className="cursor-pointer rounded-lg p-1.5 text-[#B6C4D8] hover:bg-white/10 hover:text-white"
            aria-label="Close merch cart"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="my-3 flex-1 overflow-y-auto pr-1">
          {isEmpty ? (
            <div className="flex h-full min-h-[160px] flex-col items-center justify-center text-center">
              <ShoppingBag
                className="mb-2.5 h-8 w-8 text-[#7E90A8]"
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-[#D8E2F0]">
                Your cart is empty.
              </p>
              <p className="mt-1 text-xs text-[#7E90A8]">
                Tap Add on any merch item or drop one into the saddlebag.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-white/10">
              {lines.map(({ item, qty, lineTotalInr }) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-2.5 py-3"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display-clean text-lg leading-tight text-white">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#B6C4D8]">
                      {item.priceLabel} each
                    </p>
                  </div>

                  {/* Stepper */}
                  <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-1.5 py-0.5">
                    <button
                      type="button"
                      onClick={() => changeQty(item.id, -1)}
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-white hover:bg-white/15 hover:text-[#FFB347]"
                      aria-label={`Remove one ${item.name}`}
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-5 text-center text-xs font-bold text-white tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => changeQty(item.id, 1)}
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-white hover:bg-white/15 hover:text-[#FFB347]"
                      aria-label={`Add one ${item.name}`}
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Line subtotal + remove */}
                  <div className="flex items-center gap-1.5">
                    <span className="min-w-[62px] text-right text-xs font-bold text-[#FFB347] tabular-nums">
                      {formatInr(lineTotalInr)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="cursor-pointer rounded p-1 text-[#7E90A8] hover:bg-white/10 hover:text-[#FF2E88]"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer: Subtotal + Empty + Checkout */}
        <div className="space-y-3 border-t border-white/15 pt-3.5">
          <div className="flex items-center justify-between">
            <div>
              <span className="block text-[10px] tracking-[0.16em] text-[#7E90A8] uppercase">
                Subtotal ({totalCount} {totalCount === 1 ? "item" : "items"})
              </span>
              <span className="font-display-clean text-3xl text-[#FFB347] tabular-nums">
                {formatInr(totalInr)}
              </span>
            </div>

            {!isEmpty && (
              <button
                type="button"
                onClick={clearCart}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#FF2E88]/45 bg-[#FF2E88]/10 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-[#FF2E88] uppercase transition-colors hover:bg-[#FF2E88]/20"
                aria-label="Clear merch cart"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <button
            type="button"
            disabled={isEmpty}
            onClick={openMerchCheckout}
            className={`flex w-full items-center justify-center gap-2 rounded-[12px] px-5 py-3 text-xs sm:text-sm ${
              isEmpty
                ? "cursor-not-allowed border border-white/15 bg-white/5 text-[#7E90A8] opacity-60"
                : "btn-amber cursor-pointer"
            }`}
          >
            <span>CHECKOUT</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </aside>
    </div>
  );
}
