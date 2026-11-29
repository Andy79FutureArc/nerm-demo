# Progress Tracker — Throttle Fest Pitch Demo

## Read first
- [PRD.md](file:///Users/andy/AppsWithAndy/WebApp/Riders%20Club/nerm_tickets/PRD.md) — Product requirements, design tokens, section specs, asset pipeline, and master prompt.
- [PLAN.md](file:///Users/andy/AppsWithAndy/WebApp/Riders%20Club/nerm_tickets/PLAN.md) — Phased implementation plan, file targets, acceptance criteria, and fallback strategy.

---

## Done
- [x] **0.1** Install `lenis` and `lucide-react`; verify `gsap` (`3.15.1` >= `3.13`) & `@gsap/react` (`2.1.2`)
- [x] **0.2** Audit `/public/frames/{d,m}`, `/public/assets/bg`, and `/assets/mockups`
- [x] **1.1** Extract design tokens (`lib/design-tokens.ts`), create `lib/constants.ts` (`USE_FRAMES = false`, `FRAME_COUNT = 0`, `[DATES TBC]`, `[VENUE TBC]`, `[DATE TBC]`), and scaffold `public/assets/bg/`
- [x] **1.2** Configure `Bebas Neue` & `Inter` fonts, palette, `.glass`, `.glass-lite`, `.btn-amber`, `.headline-display`, `.accent-bar`, and `.grain-overlay` (`app/layout.tsx`, `app/globals.css`)
- [x] **2.1** Build `components/SmoothScroll.tsx` (Lenis synced to GSAP ScrollTrigger, `~1.6s` `scrollToSection`, `prefers-reduced-motion` guard)
- [x] **2.2** Build `components/ScrollCanvas.tsx` (disabled until `USE_FRAMES = true` and `FRAME_COUNT > 0`, 30-frame speedometer loader, cover-fit drawing) and `components/BackgroundLayers.tsx` (`/assets/bg/*.webp` + palette CSS gradient crossfade & slow parallax)
- [x] **3.1** Build `components/BrandLogo.tsx`, `components/Nav.tsx` (floating glass bar matching mockups, ScrollTrigger active tab highlighting, `~1.6s` Lenis scroll, mobile full-screen glass menu), and `components/StickyCTA.tsx` (visible `< 768px`, or after `#hero` on desktop)
- [x] **3.2** Scaffold 7 `~100vh` sections in `app/page.tsx` and remove temporary jump strip
- [x] **4.1** Build Section 1: `components/sections/Hero.tsx` (headlight reveal, `[DATES TBC]`/`[VENUE TBC]`, `"DATE TBC"` countdown placeholder, CTA)
- [x] **4.2** Build Section 2: `components/sections/Festival.tsx` (pitch, stats, Day 1–3 tabs, 5 artist cards with spotlight hover)
- [x] **4.3** Build Section 3: `components/sections/Experiences.tsx` (5 activities, 12 unframed club patches, 3 merch cards + plain Add + saddlebag dropzone)
- [x] **4.4** Build Section 4: `components/sections/Routes.tsx` (3 rideouts, elevation profile charts, glowing SVG route map)
- [x] **4.5** Build Section 5: `components/sections/Camp.tsx` (campground, homestays, hotels, float-idle & 3D Phase 2 slot)
- [x] **4.6** Build Section 6: `components/sections/Tickets.tsx` (3 ticket-stub glass pass cards, <= 6° desktop tilt, Buy Pass trigger)
- [x] **4.7** Build Section 7: `components/sections/Info.tsx` (FAQ accordion, WhatsApp contact, `[VENUE TBC]` map card, 6 sponsor slots, footer)
- [x] **5.1** Build `components/CheckoutModal.tsx` (`"DEMO: no payment is taken"`, zero stored data, name, club dropdown, qty, UPI/Card tabs, `"Reserve now, pay within RESERVATION_DAYS days"` option with `"Pay by"` deadline & `[POLICY TBC]` notice, `"SAMPLE"` placeholder QR success screen)
- [x] **6.1** Interaction P1: Speedometer HUD (`components/SpeedometerHUD.tsx` — live scroll velocity km/h, 7 odometer section ticks, `.glass-lite`, transform/opacity only, reduced-motion safe)
- [x] **6.2** Interaction P2: Velocity-reactive artist marquee (`components/sections/Festival.tsx` — idle drift + `getVelocity()` speed & skew, `transform` only, pauses on `prefers-reduced-motion`)
- [x] **6.3** Interaction P3: Route draws itself (`components/sections/Routes.tsx` — `stroke-dashoffset` scrubbed by ScrollTrigger, bike icon via `getPointAtLength` + tangent rotation, waypoint pins & labels fade in, reduced-motion static fallback)
- [x] **6.4** Interaction P4: Saddlebag GSAP `Draggable` + shared merch cart (`components/CartProvider.tsx`, `components/CartDrawer.tsx`, `components/Nav.tsx`, `components/sections/Experiences.tsx`, `components/CheckoutModal.tsx`, `app/page.tsx` — shared in-memory cart, glass-lite Merch & Nav chips, scrollable 390px-safe drawer clearing StickyCTA, merch checkout via `CheckoutModal` clearing cart & closing drawer on success)
- [x] **7.1** Mobile responsiveness, `<= 4` glass panel cap, and touch/tilt guardrails (verified across steps 3–6)
- [x] **7.2** Verify `prefers-reduced-motion` and static-background fallback (verified across steps 2–6)
- [x] **7.3 (Readability pass)** Added tunable CSS variables in `app/globals.css` (`--canvas-scrim-*`, `--glass-bg-opacity`, `--glass-lite-bg-opacity`, `--text-secondary`, `--text-muted`, `--headline-shadow`), directional `.canvas-scrim` above `<canvas>` in `ScrollCanvas.tsx` (fading out with `canvasOpacity`), strengthened `.glass` / `.glass-lite`, brightened inactive Nav links, Festival card metadata, Hero Concept Preview pill, and Speedometer HUD labels.
- [x] **8.1 (Build check)** `npm run build` passed cleanly (`Compiled successfully`, `Finished TypeScript`, `4/4` static pages generated, 0 errors/warnings). Remaining: real-phone check & backup screen capture.
- [ ] **8.2** Deploy to Vercel and verify live link

---

## In progress
- *(Step 6d and `npm run build` complete; ready for browser/mobile testing & Vercel deploy)*

---

## Next
- Test Step 6d (saddlebag drag-to-basket + touch scrolling over merch cards) on desktop and a real phone, then deploy to Vercel (`8.2`).

---

## Decisions and gotchas

### Glass `backdrop-filter` Audit (`<= 4` elements per viewport)
- **`.glass` (`backdrop-filter: blur(...)`)**:
  - `components/Nav.tsx` (1 fixed bar; mobile full-screen menu replaces view when open)
  - `components/sections/Experiences.tsx` (`#saddlebag-dropzone` = 1; total in Experiences = **2**)
  - `components/sections/Camp.tsx` (Campground + Homestays + Hotels = 3; total in Camp = **4**)
  - `components/sections/Tickets.tsx` (3 pass cards = 3; total in Tickets = **4**)
  - `components/CheckoutModal.tsx` (1 modal card over dimmed scrim when open)
  - `components/ScrollCanvas.tsx` (1 preloader circle only while `USE_FRAMES = true` & loading)
- **`.glass-lite` (no `backdrop-filter`; gradient + highlight border + dark scrim only)**:
  - `Hero.tsx` (4 countdown tiles — keeps Hero at **1** blur)
  - `Festival.tsx` (pitch pill, 3 stat tiles, Day tab bar, 5 artist cards — keeps Festival at **1** blur)
  - `Experiences.tsx` (5 activity tiles, 3 merch cards)
  - `Routes.tsx` (3 rideout cards — keeps Routes at **1** blur)
  - `Info.tsx` (4 FAQ bars, Get in Touch card, Venue Map card, 6 sponsor tiles — keeps Info at **1** blur)
- **`StickyCTA.tsx`**: Solid `.btn-amber` (**0** blur); always shown `< 768px`, shown after `#hero` on `>= 768px`.

### Project Audit & Placeholder Status
1. **Frames (`/public/frames/d` & `/public/frames/m`)**: **251** frames in `/public/frames/d` (`0001.webp`–`0251.webp`, `7.9 MB`) and **251** frames in `/public/frames/m` (`0001.webp`–`0251.webp`, `3.4 MB`). `USE_FRAMES = true`, `FRAME_COUNT = 251`. `ScrollCanvas.tsx` fixed (`onUpdate` moved from `scrollTrigger` onto `gsap.to`, `ScrollTrigger.refresh()` moved after trigger registration, nearest-loaded-frame fallback added, `overflow-x-clip` on `body`/`main`). Temporary frame load `console.log` active for verification.
2. **Backgrounds (`/public/assets/bg`)**: No `.webp` files present; CSS palette gradient fallback active across all 7 sections.
3. **Placeholders**: `EVENT_DATES = "[DATES TBC]"`, `EVENT_VENUE = "[VENUE TBC]"`, `EVENT_START_DATE = "[DATE TBC]"` (Hero countdown displays `"DATE TBC"`), `CONTACT_INFO.venueLocation = "[VENUE TBC]"`, Day 2–3 lineup `[TBC]`, 12 clubs `[Name TBC]`, 6 sponsors `[TBC]`, FAQ answers `[PLACEHOLDER]`.

---

## Placeholders still to replace
- [x] **Final event name**: Renamed brand to `"Throttle Fest"` (`EVENT_NAME = "THROTTLE FEST"`, `EVENT_SHORT_TOP = "THROTTLE"`, `EVENT_SHORT_BOTTOM = "FEST"`).
- [ ] **Event dates & venue**: Confirm `EVENT_DATES` (`"[DATES TBC]"`), `EVENT_VENUE` / `CONTACT_INFO.venueLocation` (`"[VENUE TBC]"`), and `EVENT_START_DATE` (`"[DATE TBC]"`).
- [ ] **Real lineup, stages & time slots**: Replace placeholder artists, stages, and timings across Day 1–3 (`Day 2` & `Day 3` currently `[TBC]`).
- [ ] **Real ticket tiers, prices, capacity & Razorpay merchant**: Replace `₹4,999` / `₹7,999` / `₹12,999` placeholders and confirm merchant account (Phase 2).
- [ ] **Real ride routes**: Replace invented distances (`120 / 160 / 180 km`), durations (`4 / 5 / 6 hrs`), difficulties, and elevation profiles.
- [ ] **Real merch items & prices**: Confirm items and prices (`₹1,299 / ₹299 / ₹899`).
- [ ] **Client logo, brand colours, sponsor logos & real club names**: Replace placeholder mountain-peak mark, 6 sponsor slots (`[TBC]`), and 12 club names (`[Name TBC]`).


## Mobile audit — Phase 2, round A (29 November 2026)

- Applied only approved audit items **1, 2 and 10**. All new styling is inside `@media (max-width: 767px)` in `app/globals.css`; component changes add CSS class hooks only.
- **Cart layering:** removed the mobile wrapper stacking context, restored fixed panel positioning above the navigation, and anchored the panel above the fixed controls with an internally scrollable body. The cart close button is reachable; the sticky ticket CTA remains clickable while the drawer is open.
- **Fixed controls:** compact 144 × 56 px HUD; 160 px wide ticket button with a 44 px minimum height; safe-area-aware bottom positioning; at least a 12 px gap between controls; footer and overlay bottom clearance.
- **Checkout:** 44 px minimum control targets (including close and quantity buttons), 16 px editable fields, more opaque surface, internally scrollable viewport-limited panel, and stacked total/submit row to keep the action label on one line. No handlers, copy, dates, venue, prices, cart calculations, checkout logic or frame animation logic changed.
- **Tune mobile values in one place:** `--mobile-tap-target-height`, `--mobile-fixed-gap`, `--mobile-fixed-inset`, `--mobile-fixed-bottom`, `--mobile-hud-height`, `--mobile-ticket-width`, and `--mobile-bottom-clearance` in `app/globals.css`. Bottom clearance derives from the fixed control height, inset, gap and safe-area inset. Added no motion; the sticky container transition is disabled for reduced motion on mobile.
- **Validation:** `npm run build` passed, including TypeScript and static generation. Browser captures and assertions passed at **390 × 844**, **360 × 800**, and **430 × 932** for empty/filled cart, sticky controls, ticket and merchandise checkout, UPI/Card/reservation layouts, quantity controls and footer clearance. Normal-motion production cart closing and sticky navigation passed at 360, 640 and 767 px.
- **Desktop proof:** before/after hero and tickets screenshots at **768 × 1024** and **1440 × 1000** have **zero changed pixels** in all four comparisons (reduced motion used for deterministic captures).
- **Evidence:** before/after captures, contact sheets, geometry checks and desktop pixel comparison report are in `/tmp/nerm-mobile-round-a/`. Phone contact sheets: `360-before-after.jpg`, `390-before-after.jpg`, `430-before-after.jpg`.
- **Existing limitation:** a fresh production page with reduced motion can remain on the frame preloader (one frame completes against the initial batch count). This was observed during verification; frame/loader logic was left untouched because this round explicitly excludes it. Physical-device keyboard/safe-area behavior has not been tested.
- **Development tooling:** stale generated CSS persisted after a dev-server restart; rebuilding the generated development cache restored the new rules. Production bundle verified separately.


## Background brightness control (29 November 2026)

- Added a 44 × 44 px sun button to the navigation with a compact glass-look popover containing one labelled native range slider and Reset. Range: 50–100%, step 5, default/reset 100%. Outside pointer taps and Escape close it; Escape returns focus to the button. The slider and thumb are 44 px high, with visible keyboard focus.
- Added exactly one fixed, pointer-transparent black `.background-dimmer` above the canvas/scrim (z-index 3) and below text (z-index 10). Its opacity uses root `--bg-dim = 1 - brightness / 100`; no canvas filters, transforms or animation changes. The independent dimmer continues to dim the fallback backgrounds when the existing canvas/scrim fade out.
- The parser-blocking inline head initializer restores the validated `throttlefest-background-brightness` localStorage setting before the background can paint. Reads and writes are guarded with try/catch. Missing, corrupt, out-of-range or off-step saved values fall back to 100%; Reset saves 100%.
- `npm run build` and focused ESLint checks passed. A sandbox worker-port failure persisted in generated Turbopack cache; moving aside that cache and rebuilding with local-worker permission succeeded.
- Production Chrome checks passed at **1440 × 1000**, **390 × 844**, **360 × 800** and **430 × 932**: range/step/default, keyboard controls, Reset, outside tap, Escape/focus return, icon/slider/thumb target sizes, no popover/cart/sticky-ticket overlap, no horizontal overflow, no JavaScript/hydration errors, and pointer-transparent layering without canvas filters.
- Saved 75% survived reload at every tested size; the first rendered overlay opacity was 0.25. Corrupt values and unavailable localStorage were also exercised. During dimmed scrolling, the canvas drew 37–46 distinct frames per test scroll, with a 16.7 ms median requestAnimationFrame interval; the canvas and scrim still faded to zero before Routes while the dimmer remained at 0.25.
- Compared all 251 images in both frame sets by mean grayscale luminance: **frame 205** was brightest in both. Captured desktop/mobile text over that actual frame at **100%, 75% and 50%** without replacing frames or changing animation logic.
- Screenshots and browser evidence: `/tmp/nerm-brightness/` (`1440-comparison.jpg`, `390-comparison.jpg`, six full-size PNGs, `brightest-frames.json`, `verification.json`). Browser test harness: `/tmp/nerm-brightness-test.cjs`.
- Files changed: `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, `components/Nav.tsx`, new `components/BackgroundBrightness.tsx`, new `lib/background-brightness.ts`, and this log. Existing copy, prices, dates, venue, cart provider/drawer, checkout and frame-animation source were preserved.
- Limitations: physical-device Safari/keyboard testing was not performed; the previously documented reduced-motion frame-loader issue remains outside this change.


## General-public passes and shared ticket cart (29 November 2026)

- Added Riders / General public tabs, default Riders, with a 44 px glass toggle (full width on mobile), keyboard arrow/Home/End support, and equal reserved panel height to prevent tab-induced scroll/layout shifts.
- Riders retains Rider ₹4,999, Rider + Camping ₹7,999 (Most Popular), and VIP ₹12,999. Public offers Day Pass ₹1,499 with Day 1/2/3 selection, 3-Day Pass ₹2,999 (Most Popular), and 3-Day + Camping ₹5,499. Public benefits list live music/festival grounds without rides/community events; camping wording matches Rider + Camping. New prices are marked `DEMO PRICING, confirm with client` in the one pass-data array.
- As clarified: Riders has VIP third and no strip; Public has the same VIP pass in a full-width strip with three benefits and Buy button (full-width card on phones). VIP merges across tabs into one cart item labelled Everyone. Other pass lines retain Rider/Public and the selected day where applicable.
- Extended the existing in-memory shared cart to pass and merch lines. Added distinct day-line keys, shared VIP merging, per-line quantities/removal and computed totals. Buy Pass opens the cart. Cart, checkout order summary and demo reservation confirmation all show audience/day. Confirmation snapshots survive cart clearing; the existing 15-day deadline/date cap and demo-only payment behavior remain intact.
- Fixed the shared cart panel's desktop stacking/positioning as well as mobile; line metadata and 44 px quantity controls fit the drawer without truncating pass names.
- Validation: `npm run build`, focused TypeScript/ESLint checks and four Node cart-model tests passed. Production browser tests at 1440 × 1100 and 390 × 844 completed all six passes, VIP from both tabs, all three Day Pass days, and mixed Rider + Public Day 2 reservations. Verified the ₹6,498 mixed total, identical scroll/section geometry across tabs, one Most Popular per tab, shared VIP merging, and existing merch Card demo checkout. Additional one-column/keyboard-tab checks passed at 360, 430 and 767 px.
- Evidence: `/tmp/nerm-public-passes/` contains Riders/Public and mixed-cart screenshots at both widths, mixed-reservation screenshots and `verification.json`. Reusable cart tests: `tests/cart.test.mjs`; browser harness: `/tmp/nerm-public-passes-test.cjs`.
- Updated the Tickets/demo flow in `PRD.md`. Frame-animation and brightness source remain untouched. Physical-device testing and real payment integration remain out of scope.


## Cart drawer / bottom-sheet redesign (29 November 2026)

- Rebuilt only the cart presentation. At 768 px and above it is a 420 px right drawer (bounded by viewport width minus 16 px), starting 12 px below navigation and ending 8 px above the screen bottom. Below 768 px it is a bottom sheet with a handle bar, rounded top corners and an 85vh maximum, further constrained by nav and sticky-control clearance. A clipping viewport contains the slide-in animation; reduced motion disables it.
- Added Your cart with item count, the existing demo note, a 44 px close button, 16 px line padding, audience/day metadata, 44 px quantity/remove controls, clear action, independent scrolling body and fixed-in-panel subtotal/Checkout footer. Empty Checkout is disabled; populated Checkout retains the amber style.
- Empty state now provides Browse passes and Browse merch. Both close the cart, release its locks and use the existing section-scrolling helper. Escape and backdrop click also close it.
- Traps keyboard/programmatic focus inside the active cart, recovers focus after line removal/clearing, and returns focus to the nav cart button on dismissal. Locks native scrolling and wheel/touch background input. Added only a small pause/resume method to the existing SmoothScroll context to stop in-flight Lenis scrolling; its animation setup/ticker and the frame component are unchanged.
- Presentation locks/trapping pause while checkout is open, so the existing checkout remains usable; closing checkout restores the cart presentation. On desktop the sticky ticket control moves beside the drawer while it is open (above the HUD at narrower desktop widths); mobile uses its existing fixed-control clearance. The CTA stays visible behind the dim backdrop without overlapping the panel.
- Validation: `npm run build`, focused ESLint and all four existing cart-model tests passed. Production browser checks passed at 320, 360, 390, 430, 640, 767, 768 and 1440 px for viewport/nav/sticky clearance, desktop width/mobile maximum height, focus trap/return, background wheel/touch blocking, browse navigation, enabled/disabled Checkout, 44 px targets, 16 px line padding, pinned footer/body scrolling, quantity controls and checkout focus handoff. Final checks also cover clearing the focused control and opening during smooth-scroll inertia.
- Verified byte-for-byte unchanged: CartProvider, shared cart model, pass/pricing constants, CheckoutModal and ScrollCanvas. No cart state, totals, reservation, checkout or frame-animation logic changes.
- Screenshots: `/tmp/nerm-cart-redesign/{1440,768,390,360}-{empty,two-items,sticky-visible}.png`. The sticky-visible captures additionally show a longer scrolled cart. Browser evidence/harness: `/tmp/nerm-cart-redesign/verification.json`, `verification-all-widths.json`, `/tmp/nerm-cart-redesign-test.cjs`.
- Files changed this round: `components/CartDrawer.tsx`, `components/SmoothScroll.tsx`, `app/globals.css`, and this log. Physical-device Safari and real touch gestures remain unverified.


## Loader removal and non-blocking frame loading (29 November 2026)

- Removed the full-screen loader, progress state/number, readiness gate and obsolete 30-frame preload constant. The server-rendered hero is never gated by animation downloads; its original copy, layout, reveal design, scrim/fade timings and cart/checkout logic were preserved for this change.
- Frame 1 uses an eager high-priority responsive picture: `/frames/m/0001.webp` below 768 px and `/frames/d/0001.webp` at 768 px and above, with media-matched head preloads. The exact two first-frame assets are also embedded as a responsive CSS fallback in the initial HTML, so even blocked/stalled external first-image requests cannot leave the hero blank. This adds approximately 130 KB of binary image content (173 KB before HTML compression/base64) to the initial document in exchange for the requested guaranteed static fallback.
- Other frames load via a six-request background queue, prioritized by distance from the visitor's current scroll frame. Low-priority fetches have a 10-second abort timeout; refills wait for the next render tick so canceled requests drain before replacement. Completed/decoded frames redraw immediately at the current scroll position; nearest-loaded selection checks both directions and keeps frame 1 as the always-available fallback.
- Existing normal-motion frame scrub (0.5 s), cover fit, directional scrim and Routes fade positions were retained. Reduced motion requests only static frame 1, skips frame animation, and uses an immediate handoff to subsequent section backgrounds. No loader or loader-related scroll lock remains; cart scroll locking is untouched.
- Production cold-cache measurements at 390 × 844, three runs per current Chrome DevTools profile, no CPU throttling: Fast 4G hero 0.508 / 0.512 / 0.514 s (median **0.512 s**), verified cart interaction median **1.235 s**; Slow 4G hero 1.838 / 1.825 / 1.840 s (median **1.838 s**), verified cart interaction median **5.752 s**. These loader-removal timings precede the subsequent brightness-only CSS refinement. Profiles use calibrated CDP values: Fast 8.1 Mbps down / 165 ms latency; Slow 1.44 Mbps / 562.5 ms. Measurements are local production network emulation, not hosted/mobile hardware benchmarks.
- Verified: no loading status in cold/blocked/stalled/reduced-motion cases; correct m/d requests at 390, 768 and 1440 px; peak six concurrent animation requests including timeout replacement; no later-frame requests or canvas drawing with reduced motion; scroll-prioritized frame 205 redraw after its arrival without additional scrolling. With JavaScript disabled and every frame URL blocked, the exact matching frame-1 CSS bytes and visible server-rendered hero were verified at 390, 768 and 1440 px.
- `npm run build` and focused lint passed. Evidence: `/tmp/nerm-loader-removal/` (`timings.json`, `cases.json`, `priority-redraw.json`, cold/blocked/stalled/reduced-motion/no-JS screenshots). Harnesses: `/tmp/nerm-loader-removal-test.cjs`, `/tmp/nerm-static-first-paint.cjs`.
- Files changed for loader removal: `components/ScrollCanvas.tsx`, `components/BackgroundLayers.tsx`, `app/layout.tsx`, `lib/constants.ts`, new `lib/hero-frame-fallback.ts`, and this log.

## Brightness-at-100% diagnosis and fix (29 November 2026)

- Diagnosed before editing CSS. At slider 100%, `.background-dimmer` was already black with computed opacity **0**. The actual broad darkening came from `.canvas-scrim` (z-index 2, element opacity 1): horizontal `#070B14` alpha 0.62 → 0.42 → 0.16, compounded with vertical alpha 0.32 → 0.14 → 0.58.
- Other layers above the hero canvas: `.grain-overlay` (z60, SVG noise at 0.04 opacity); local nav `.glass` (z40, `#070B14` at 0.74 plus white 0.14/0.05 and `#0C162A` 0.42 gradient, black 0.55 shadow); countdown/HUD `.glass-lite` (base `#090F1C` 0.90, white 0.11/0.03 → `#070B14` 0.72 gradient, local black 0.50–0.52 shadows/rim glows); concept badge (`#070B14` 0.90), date/venue pills (amber 0.10 / white 0.05), headline shadows (`#070B14` 0.92 and black 0.72), and opaque amber button gradients. These are local surfaces/effects. The section gradients/vignettes are z0 below the canvas, with Hero/Festival/Experiences skipped while frames are enabled; there is no additional active full-frame hero vignette above it. Full computed layer dumps are in the before artifact directory.
- Desktop readability now retains the old scrim under the left-side copy and masks it to transparent between 45% and 65% of the viewport. At widths below 1024 px the full-frame scrim is removed; soft radial underlays protect only the title, tagline and date/venue text blocks. Added a tight title shadow and slightly more opaque countdown surfaces on narrow screens to preserve contrast without dark rectangular panels. The slider/storage/dimmer implementation, grain design and all animation logic are unchanged.
- Luminance measured as mean linear-sRGB relative Y (0–1) from raw frame pixels with the identical browser cover crop versus screenshot pixels. Desktop ROI: x1000, y140, 350 × 80 px at 1440 × 1000. Mobile ROI: x332, y124, 40 × 12 px at 390 × 844. DOM text-range checks confirmed no text intersects either ROI. Frame 160 is the mid-scroll Experiences sample; canvas opacity was 1 for both measured frames.

| Viewport / frame | Raw Y | Before Y (difference) | After Y (difference) |
| --- | ---: | ---: | ---: |
| 1440 / 1 | 0.143466 | 0.052810 (−63.19%) | 0.144089 (+0.43%) |
| 1440 / 160 | 0.065455 | 0.029044 (−55.63%) | 0.068546 (+4.72%) |
| 390 / 1 | 0.118536 | 0.047092 (−60.27%) | 0.114743 (−3.20%) |
| 390 / 160 | 0.035920 | 0.018358 (−48.89%) | 0.036703 (+2.18%) |

- All four measured text-free samples meet the within-5% target. Remaining small differences are local shadows/grain, not slider dimming. Browser assertions confirm the dimmer is exactly 0 at 100% and 0.5 at 50%, and the range remains 50–100 with step 5.
- Brightest-frame readability stress test used frame 205 behind the unmodified hero text in a test browser only; production animation was not altered. Desktop title/tagline/countdown/button contrast remained numerically identical. Final mobile conservative sampled (5th-percentile) ratios: title 16.11:1 (before 12.87), tagline 7.25:1 (before 6.57), countdown 8.52:1 (before 8.55), button 9.44:1 (unchanged). This is a focused rendered-pixel check, not a full accessibility certification.
- Screenshots at both widths, 100% and 50%, Hero and frame-160 Experiences, plus actual/stress frame-205 checks: `/tmp/nerm-brightness-fix/{before,after}/`. Machine-readable luminance/layers/contrast and scripts: `before/luminance.json`, `after/luminance.json`, `contrast.json`, `/tmp/nerm-luminance-audit.cjs`, `/tmp/nerm-bright-contrast.cjs`.
- `npm run build`, focused lint and the rendered-luminance assertions passed. Brightness fix files: `app/globals.css`, CSS class hooks only in `components/sections/Hero.tsx`, and this log. Cart/checkout logic, copy and frame/scroll-animation source were compared with their pre-fix baselines and preserved. Physical-device Safari rendering remains unverified.
