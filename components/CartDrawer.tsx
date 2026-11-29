"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { cartLineDetails } from "@/lib/cart";
import { useCart } from "./CartProvider";
import { useSmoothScroll } from "./SmoothScroll";

function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function CartDrawer() {
  const {
    lines, totalCount, totalInr, changeQty, removeItem, clearCart,
    drawerOpen, closeDrawer, checkoutOpen, openCheckout,
  } = useCart();
  const { scrollToSection, setScrollLocked } = useSmoothScroll();
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!drawerOpen || checkoutOpen) return;
    const panel = panelRef.current;
    if (!panel) return;

    const cartButton = document.querySelector<HTMLButtonElement>('header button[aria-label*="cart"]');
    const root = document.documentElement;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    const previousPadding = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${parseFloat(getComputedStyle(document.body).paddingRight) + scrollbarWidth}px`;
    }
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    root.classList.add("cart-panel-open");
    setScrollLocked(true);
    closeRef.current?.focus({ preventScroll: true });

    const focusable = () => Array.from(panel.querySelectorAll<HTMLElement>(
      'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), [tabindex="0"]'
    )).filter((element) => element.getClientRects().length > 0);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
      }
      if (event.key !== "Tab") return;
      const controls = focusable();
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        event.preventDefault();
        first?.focus();
      }
    };
    const onFocusIn = (event: FocusEvent) => {
      if (!panel.contains(event.target as Node)) closeRef.current?.focus({ preventScroll: true });
    };
    // Lenis handles wheel input itself, so overflow alone does not lock the page.
    const preventBackgroundScroll = (event: WheelEvent | TouchEvent) => {
      if (!panel.contains(event.target as Node)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("wheel", preventBackgroundScroll, { passive: false, capture: true });
    document.addEventListener("touchmove", preventBackgroundScroll, { passive: false, capture: true });
    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("wheel", preventBackgroundScroll, true);
      document.removeEventListener("touchmove", preventBackgroundScroll, true);
      root.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.paddingRight = previousPadding;
      root.classList.remove("cart-panel-open");
      setScrollLocked(false);
      if (!document.querySelector(".checkout-overlay")) cartButton?.focus({ preventScroll: true });
    };
  }, [drawerOpen, checkoutOpen, closeDrawer, setScrollLocked]);

  useEffect(() => {
    // Removing the focused line (or Clear button) must not leave focus on body.
    if (drawerOpen && !checkoutOpen && !panelRef.current?.contains(document.activeElement)) {
      closeRef.current?.focus({ preventScroll: true });
    }
  }, [lines, drawerOpen, checkoutOpen]);

  if (!drawerOpen || checkoutOpen) return null;
  const isEmpty = lines.length === 0;
  const browse = (section: "tickets" | "experiences") => {
    closeDrawer();
    requestAnimationFrame(() => scrollToSection(section, 1.6));
  };

  return (
    <div className="cart-drawer">
      <div className="cart-backdrop" onClick={closeDrawer} aria-hidden="true" />
      <div className="cart-drawer-viewport">
        <aside
          ref={panelRef}
          className="cart-drawer-panel glass-lite glass-rim-amber"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-title"
          aria-describedby="cart-demo-note"
          data-lenis-prevent
        >
          <div className="cart-sheet-handle" aria-hidden="true"><span /></div>
          <header className="cart-panel-header">
            <div>
              <div className="cart-heading">
                <h2 id="cart-title" className="headline-display">Your cart</h2>
                <span className="cart-item-count">{totalCount} {totalCount === 1 ? "item" : "items"}</span>
              </div>
              <p id="cart-demo-note">Demo only, no real payment</p>
            </div>
            <button ref={closeRef} type="button" className="cart-icon-button" onClick={closeDrawer} aria-label="Close cart">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>

          <div className="cart-panel-body">
            {isEmpty ? (
              <div className="cart-empty">
                <ShoppingBag className="h-10 w-10 text-[#FFB347]" aria-hidden="true" />
                <p>Your cart is empty</p>
                <div className="cart-empty-actions">
                  <button type="button" className="btn-amber" onClick={() => browse("tickets")}>Browse passes</button>
                  <button type="button" className="cart-secondary-button" onClick={() => browse("experiences")}>Browse merch</button>
                </div>
              </div>
            ) : (
              <ul className="cart-lines">
                {lines.map((line) => {
                  const { id, item, qty, lineTotalInr } = line;
                  const details = cartLineDetails(line);
                  const accessibleName = `${item.name}${details ? ` (${details})` : ""}`;
                  return (
                    <li key={id} className="cart-line">
                      <div className="cart-line-name">
                        <h3 className="font-display-clean">{item.name}</h3>
                        {details && <p className="cart-line-details">{details}</p>}
                        <p className="cart-unit-price">{formatInr(item.priceInr)} each</p>
                      </div>
                      <div className="cart-line-stepper">
                        <button type="button" onClick={() => changeQty(id, -1)} aria-label={`Remove one ${accessibleName}`}>
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span className="tabular-nums">{qty}</span>
                        <button type="button" onClick={() => changeQty(id, 1)} aria-label={`Add one ${accessibleName}`}>
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="cart-line-price">{formatInr(lineTotalInr)}</span>
                      <button type="button" className="cart-icon-button" onClick={() => removeItem(id)} aria-label={`Remove ${accessibleName} from cart`}>
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <footer className="cart-panel-footer">
            <div className="cart-subtotal-row">
              <div><span>Subtotal</span><strong>{formatInr(totalInr)}</strong></div>
              {!isEmpty && <button type="button" className="cart-secondary-button" onClick={clearCart} aria-label="Clear cart">Clear</button>}
            </div>
            <button type="button" disabled={isEmpty} onClick={openCheckout} className={`cart-checkout-button ${isEmpty ? "" : "btn-amber"}`}>
              Checkout <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </footer>
        </aside>
      </div>
    </div>
  );
}
