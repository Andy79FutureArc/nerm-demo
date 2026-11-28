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
- [x] **5.1** Build `components/CheckoutModal.tsx` (`"DEMO: no payment is taken"`, zero stored data, name, club dropdown, qty, UPI/Card tabs, `"SAMPLE"` placeholder QR success screen)
- [x] **6.1** Interaction P1: Speedometer HUD (`components/SpeedometerHUD.tsx` — live scroll velocity km/h, 7 odometer section ticks, `.glass-lite`, transform/opacity only, reduced-motion safe)
- [x] **6.2** Interaction P2: Velocity-reactive artist marquee (`components/sections/Festival.tsx` — idle drift + `getVelocity()` speed & skew, `transform` only, pauses on `prefers-reduced-motion`)
- [x] **6.3** Interaction P3: Route draws itself (`components/sections/Routes.tsx` — `stroke-dashoffset` scrubbed by ScrollTrigger, bike icon via `getPointAtLength` + tangent rotation, waypoint pins & labels fade in, reduced-motion static fallback)
- [x] **6.4** Interaction P4: Saddlebag GSAP `Draggable` + shared merch cart (`components/CartProvider.tsx`, `components/CartDrawer.tsx`, `components/Nav.tsx`, `components/sections/Experiences.tsx`, `components/CheckoutModal.tsx`, `app/page.tsx` — shared in-memory cart, glass-lite Merch & Nav chips, scrollable 390px-safe drawer clearing StickyCTA, merch checkout via `CheckoutModal` clearing cart & closing drawer on success)
- [x] **7.1** Mobile responsiveness, `<= 4` glass panel cap, and touch/tilt guardrails (verified across steps 3–6)
- [x] **7.2** Verify `prefers-reduced-motion` and static-background fallback (verified across steps 2–6)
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
