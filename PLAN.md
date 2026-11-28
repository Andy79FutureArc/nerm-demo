# Implementation Plan — Northeast Rider Festival Pitch Demo

## Summary
A one-night pitch demo website for the **Northeast Rider Festival** designed as a dark, cinematic night-ride experience (`#070B14`, amber `#FFB347`, magenta `#FF2E88`, teal `#2EE6D6`) with floating frosted-glass UI locked to seven approved mockups and a fake ticket checkout flow. Built on **Next.js (App Router, TypeScript, Tailwind CSS v4)** using **GSAP (`3.15.1` + `@gsap/react`)** for ScrollTrigger, Draggable, and DrawSVG animations, **Lenis** for smooth scrolling synced to ScrollTrigger, **`next/font/google`** (`Bebas Neue` + `Inter`), and **`lucide-react`** icons, deployed to **Vercel**.

---

## Section Mapping (Mockups & Backgrounds)

| # | Section | Nav Target | Mockup File | Background Type |
|---|---|---|---|---|
| 1 | Hero | Logo (`#hero`) | `/assets/mockups/01-hero.png` | Video frames — Clip A (road to tunnel) |
| 2 | The Festival | `THE FESTIVAL` (`#festival`) | `/assets/mockups/02-festival.png` | Video frames — Clip B (tunnel to stage) |
| 3 | Experiences | `EXPERIENCES` (`#experiences`) | `/assets/mockups/03-experiences.png` | Video frames — Clip C (stage to aerial) |
| 4 | Ride Routes | `RIDE ROUTES` (`#routes`) | `/assets/mockups/04-routes.png` | Static — `/assets/bg/routes.webp` (parallax) |
| 5 | Camp & Stay | `CAMP & STAY` (`#camp`) | `/assets/mockups/05-camp.png` | Static — `/assets/bg/camp.webp` (crossfade) |
| 6 | Get Tickets | `GET TICKETS` (`#tickets`) | `/assets/mockups/06-tickets.png` | Static — `/assets/bg/tickets.webp` (crossfade) |
| 7 | Info | `INFO` (`#info`) | `/assets/mockups/07-info.png` | Static — `/assets/bg/info.webp` (static starry mountains) |

---

## Phased Build Plan

### Phase 0 — Project & Packages Check
- **0.1 Install missing packages & verify dependencies**
  - **Files**: `package.json`, `package-lock.json`
  - **Action**: Install `lenis` and `lucide-react` (`npm install lenis lucide-react`); verify `gsap` (>= 3.13) and `@gsap/react`. Leave `howler` unused (or remove it) per PRD.
  - **Done**: `lenis`, `lucide-react`, `gsap`, and `@gsap/react` appear in `package.json`; no extra animation libraries added.
  - **Risks**: Adding unapproved animation libraries; package version mismatch with React 19 / Next 16.
- **0.2 Asset & frame directory audit / setup**
  - **Files**: `public/frames/d/`, `public/frames/m/`, `public/assets/bg/`, `assets/mockups/`
  - **Action**: Verify frame counts in `public/frames/d` (`1280px` wide) and `public/frames/m` (`720px` wide), static backgrounds in `public/assets/bg/`, and mockups in `assets/mockups/`. Activate static-background fallback plan if frames are absent.
  - **Done**: Asset inventory confirmed; `FRAME_COUNT` value and fallback mode decided before coding.
  - **Risks**: Frame set > 15 MB stuttering on phones; missing mockups/backgrounds causing image drift.

### Phase 1 — Constants, Structure, Fonts & Global `.glass` Styles
- **1.1 Create `lib/constants.ts` and folder structure**
  - **Files**: `lib/constants.ts`, `components/`
  - **Action**: Centralize `EVENT_NAME`, `EVENT_DATES`, `EVENT_VENUE`, `EVENT_START_DATE`, `FRAME_COUNT`, ticket tiers & prices, artists (3 days, 5 headline acts), 12 clubs, 5 experiences, 3 merch items, 3 ride routes, camp/stay cards, FAQs, sponsors, contact details, and nav links. Mark unconfirmed items as placeholders.
  - **Done**: Zero hardcoded copy in components; all section text and counts import from `lib/constants.ts`.
  - **Risks**: Image generators / components drifting from constants; client mistaking placeholder data for confirmed facts.
- **1.2 Configure fonts, metadata, palette & `.glass` / `.grain` CSS**
  - **Files**: `app/layout.tsx`, `app/globals.css`
  - **Action**: Load `Bebas Neue` and `Inter` via `next/font/google`; set dark `#070B14` base, brand tokens (`#FFB347`, `#FF2E88`, `#2EE6D6`), `.glass` utility (translucent white gradient, `14px` desktop / `8px` mobile blur, bright top border, inset highlight, deep shadow, dark inner scrim, `@supports not (backdrop-filter: blur(1px))` solid dark fallback), idle float keyframes (`±6px`, `6s`), subtle grain overlay, and `prefers-reduced-motion` CSS rules.
  - **Done**: Fonts render correctly; `.glass` renders with dark fallback in unsupported browsers; only `transform`/`opacity` animate on glass.
  - **Risks**: Glass blur over redrawing canvas stuttering on mid-range Android; animating blur/shadow/size properties.

### Phase 2 — SmoothScroll (Lenis) & ScrollCanvas Frame Sequence + Preloader
- **2.1 Build `SmoothScroll.tsx` provider**
  - **Files**: `components/SmoothScroll.tsx`, `app/layout.tsx` (or `app/page.tsx`)
  - **Action**: Initialize Lenis client provider synced to GSAP (`lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`), exposing scroll-to-section helper (`~1.6s` duration) and respecting `prefers-reduced-motion`.
  - **Done**: Smooth scrolling drives ScrollTrigger cleanly with zero double-scroll jitter and clean unmount teardown.
  - **Risks**: ScrollTrigger desync or ticker memory leaks on route/HMR updates.
- **2.2 Build `ScrollCanvas.tsx` + Branded Speedometer Preloader + Static BG Layer**
  - **Files**: `components/ScrollCanvas.tsx`, `components/SpeedometerLoader.tsx` (or inline in `ScrollCanvas.tsx`), `components/BackgroundLayers.tsx`
  - **Action**: Fixed full-screen `<canvas>` with cover-fit + `devicePixelRatio` scaling; load `/frames/d/f_XXXX.webp` (`>= 768px`) or `/frames/m/f_XXXX.webp` (`< 768px`) via `new Image()`. Preload first 30 frames behind a 0–100 speedometer loader, start experience, load remaining frames in background, and call `ScrollTrigger.refresh()`. Map sections 1–3 scroll progress to frame index (`scrub: 0.5`, redraw only on frame index change). Crossfade `/assets/bg/*.webp` with slow parallax across sections 4–7 (and all 7 sections when `FRAME_COUNT === 0` or frames fail).
  - **Done**: Frames scrub smoothly forward/backward across sections 1–3, static backgrounds crossfade in sections 4–7, and static fallback renders seamlessly when frames are missing.
  - **Risks**: Video frames missing or > 15 MB on mobile; mockup backgrounds differing from video scenes; canvas redraw stutter on Android.

### Phase 3 — Nav, StickyCTA & 7-Section Scaffolding
- **3.1 Build `Nav.tsx` and `StickyCTA.tsx`**
  - **Files**: `components/Nav.tsx`, `components/StickyCTA.tsx`
  - **Action**: Floating glass navbar matching mockups (mountain-peak SVG + stacked logo left, 5 tabs `THE FESTIVAL`, `EXPERIENCES`, `RIDE ROUTES`, `CAMP & STAY`, `INFO`, amber `GET TICKETS →` button right). Active tab updates via ScrollTrigger; tabs smooth-scroll (`~1.6s`) via Lenis; mobile hamburger opens full-screen glass menu. Add persistent `StickyCTA` button (`GET TICKETS`) and subtle `"Concept preview · placeholder content"` badge.
  - **Done**: All nav links and mobile menu items scroll cleanly to sections with zero dead links; active tab highlights accurately on scroll.
  - **Risks**: Exceeding 4 glass panels in view at once if Nav + StickyCTA + section cards all use heavy backdrop blur.
- **3.2 Scaffold `app/page.tsx` with 7 `~100vh` section wrappers**
  - **Files**: `app/page.tsx`, section placeholder shells
  - **Action**: Compose the 7 sections (`~700–800vh` total height) inside `SmoothScroll` + `ScrollCanvas` + `Nav` + `StickyCTA`, keeping all text in HTML and capping visible `.glass` panels to ≤ 4 per viewport.
  - **Done**: Total page height is `~700–800vh`; section IDs match nav targets; mobile & desktop layouts scroll without horizontal overflow.
  - **Risks**: Longer page stretching the frame sequence thin and looking choppy.

### Phase 4 — The 7 Sections (In Mockup Order)
- **4.1 Section 1: `Hero.tsx`** (`01-hero.png`)
  - **Files**: `components/sections/Hero.tsx`
  - **Action**: Unframed bold `NORTHEAST RIDER FESTIVAL` headline with headlight-style reveal, subline, `EVENT_DATES` + `EVENT_VENUE`, 4 glass odometer-style countdown tiles driven client-side by `EVENT_START_DATE`, and `GET TICKETS` CTA scrolling to `#tickets`.
  - **Done**: Matches mockup layout; countdown ticks cleanly without Next.js hydration errors; `<= 4` glass panels in view (4 tiles + nav handled via non-overlapping/lightweight nav or 4-tile cap).
  - **Risks**: Hydration mismatch on `Date.now()` with Next 16 `cacheComponents`; missing date/venue from mockup.
- **4.2 Section 2: `Festival.tsx`** (`02-festival.png`)
  - **Files**: `components/sections/Festival.tsx`
  - **Action**: Pitch `"Three days. One mountain. Every rider."`, 3 stat tiles (`5,000+ riders`, `40+ clubs`, `3 days`), interactive Day 1 / Day 2 / Day 3 tabs, and 5 artist cards (`The Highway Notes`, `Mountain Echoes`, `The Night Riders`, `Velvet Dynamo`, `Higher State`) with stage, time, and spotlight hover.
  - **Done**: Switching Day tabs updates lineup cleanly; spotlight hover works on desktop; glass count capped (`<= 4` heavy glass panels in view).
  - **Risks**: 5 glass artist cards + nav exceeding 4-glass-panel budget on Android.
- **4.3 Section 3: `Experiences.tsx`** (`03-experiences.png`)
  - **Files**: `components/sections/Experiences.tsx`
  - **Action**: 5 activity cards (`Rideouts`, `Stunt Show`, `Camping`, `Food Street`, `Live Music`), unframed 12-club patch wall with hover tilt, 3 merch cards (`T-shirt`, `Patch`, `Cap`) with plain `Add` button + saddlebag counter target, and `"View in 3D – coming in phase 2"` slot.
  - **Done**: All 5 activities, 12 patches, and 3 merch items render; plain `Add` buttons increment saddlebag counter immediately.
  - **Risks**: Clubs wall accidentally framed in glass (PRD requires bold/unframed); merch/ticket coupling (keep separate).
- **4.4 Section 4: `Routes.tsx`** (`04-routes.png`)
  - **Files**: `components/sections/Routes.tsx`
  - **Action**: 3 Day 1–3 rideout cards showing distance (`120 / 160 / 180 km`), duration (`4 / 5 / 6 hrs`), difficulty, elevation profile, and SVG route container over `/assets/bg/routes.webp` parallax backdrop.
  - **Done**: Cards match mockup; topographic backdrop parallaxes smoothly; SVG path ready for Phase 6 scroll draw.
  - **Risks**: Route stats are placeholders; SVG scaling issues across mobile/desktop viewports.
- **4.5 Section 5: `Camp.tsx`** (`05-camp.png`)
  - **Files**: `components/sections/Camp.tsx`
  - **Action**: Riders' Campground card (tents, hot showers, bonfire nights, `Book Camping` CTA scrolling to `#tickets` with Camp tier highlight), Homestays & Hotels cards, subtle card float, and `"View in 3D – coming in phase 2"` tent slot over `/assets/bg/camp.webp`.
  - **Done**: Section crossfades cleanly; cards float gently (`transform` only); `Book Camping` links to `#tickets`.
  - **Risks**: Dead link on `Book Camping` or empty placeholder copy.
- **4.6 Section 6: `Tickets.tsx`** (`06-tickets.png`)
  - **Files**: `components/sections/Tickets.tsx`
  - **Action**: 3 glass pass cards — `Rider ₹4,999`, `Rider + Camping ₹7,999` (`Most Popular`, amber rim), `VIP ₹12,999` — with feature lists, desktop pointer tilt (`<= 6°`), `"Limited passes. Secure checkout via UPI & cards."`, and `Buy Pass` button opening the checkout modal for that tier.
  - **Done**: All 3 pass cards match mockup hierarchy; `Most Popular` has amber rim; `Buy Pass` triggers modal with selected tier.
  - **Risks**: Exceeding 4 glass panels in view; client mistaking fake checkout for live Razorpay.
- **4.7 Section 7: `Info.tsx`** (`07-info.png`)
  - **Files**: `components/sections/Info.tsx`
  - **Action**: FAQ accordion (venue access, refunds, own motorcycle, camping), contact card with WhatsApp link, venue map card (`Eastern Hills, Northeast India` with hover), sponsor strip, and footer over `/assets/bg/info.webp`.
  - **Done**: FAQ items expand/collapse smoothly; WhatsApp/contact buttons work; zero dead links in footer.
  - **Risks**: Missing final venue/sponsors/contact info (must display cleanly as labeled placeholders).

### Phase 5 — Fake Checkout Modal
- **5.1 Build `CheckoutModal.tsx` and wire to `Tickets.tsx`**
  - **Files**: `components/CheckoutModal.tsx`, `components/sections/Tickets.tsx`
  - **Action**: Modal triggered by `Buy Pass` with selected tier summary, rider name input, club dropdown (from 12 clubs + Independent), quantity selector (`₹` total live calculation), `UPI` / `Card` UI tabs, submit button, and confirmation screen displaying a placeholder SVG/QR graphic + booking reference + `"Demo only — no payment processed"`.
  - **Done**: Complete flow works end-to-end with keyboard `Esc` / close button, zero network calls or stored data, and clear demo disclaimer.
  - **Risks**: Coupling checkout to saddlebag merch drag; client assuming real Razorpay backend exists.

### Phase 6 — Signature Interactions (In Strict PRD Priority Order)
- **6.1 Priority 1: Speedometer HUD (`~45 min`)**
  - **Files**: `components/SpeedometerHUD.tsx`, `app/page.tsx`
  - **Action**: Fixed corner gauge displaying live `km/h` derived from Lenis/ScrollTrigger scroll velocity and odometer ticks advancing per section (`01`–`07`).
  - **Done**: Needle/readout responds smoothly to scroll speed and returns to `0 km/h` at rest; stays clear of `StickyCTA` on mobile.
  - **Risks**: Overlapping `StickyCTA` or Nav on small `360px` screens.
- **6.2 Priority 2: Velocity-Reactive Artist Marquee (`~30 min`)**
  - **Files**: `components/sections/Festival.tsx`
  - **Action**: Horizontal marquee of artist names whose speed and subtle skew react to scroll velocity via GSAP ticker/ScrollTrigger.
  - **Done**: Continuous loop with smooth velocity boost & skew on scroll; pauses/flattens under `prefers-reduced-motion`.
  - **Risks**: Layout shift or horizontal overflow if container lacks `overflow-hidden`.
- **6.3 Priority 3: Route Draws Itself (`~1.5 h`)**
  - **Files**: `components/sections/Routes.tsx`
  - **Action**: Glowing SVG route path animated via `stroke-dashoffset` (or GSAP `DrawSVGPlugin`) tied to `#routes` ScrollTrigger, with a bike icon tracking along the path.
  - **Done**: Path draws cleanly from start to finish on scroll and reverses on scroll up; bike icon stays aligned to path.
  - **Risks**: GSAP plugin registration order; SVG coordinate mismatch across screen sizes.
- **6.4 Priority 4: Saddlebag Drag-to-Basket + Demo Basket (`~2 h`)**
  - **Files**: `components/sections/Experiences.tsx`
  - **Action**: GSAP `Draggable` on merch cards (`hitTest` dropzone, `touch-action: pan-y` + handle on coarse pointers), per-card `Add` -> `[-] qty [+]` stepper, and tap/hover `"Demo basket: merch checkout comes in the full build"` panel with item steppers, `x` remove, rupee totals from constants, and `"Empty basket"` (in-memory React state only, no link to ticket checkout).
  - **Done**: Dragging or tapping `Add`/`+`/`-`/`x`/`Empty basket` updates counter with a transform-only bag bounce; finger scrolling over merch cards works natively; `reducedMotion` disables drag while keeping all buttons.
  - **Risks**: Drag gestures hijacking touch scrolling on Android (disable drag on touch/small screens or restrict to drag handle).

### Phase 7 — Mobile Pass, Reduced Motion & Fallbacks
- **7.1 Mobile responsiveness, glass budget & pointer/tilt guardrails**
  - **Files**: `app/globals.css`, `components/**/*.tsx`
  - **Action**: Verify `8px` mobile blur (drop to `6px` if phone test stutters), disable hover tilt (`<= 6°`) and custom cursor on touch devices, ensure `<= 4` glass panels per viewport, check `360px`–`412px` Android widths.
  - **Done**: Smooth scroll and legible contrast on mobile viewport; zero horizontal scroll; readable HUD & StickyCTA spacing.
  - **Risks**: Mid-range Android GPU stutter from excessive backdrop blur or large frame memory.
- **7.2 `prefers-reduced-motion` & Static-Background Fallback Verification**
  - **Files**: `components/ScrollCanvas.tsx`, `components/SmoothScroll.tsx`, `app/globals.css`
  - **Action**: When `prefers-reduced-motion: reduce` is active, disable Lenis smooth scroll override, draw a single static frame (or static hero image), and stop idle float/marquee/HUD motion. Verify automatic fallback when `/frames` is empty.
  - **Done**: Site remains 100% navigable, readable, and interactive with reduced motion enabled and with `FRAME_COUNT = 0`.
  - **Risks**: ScrollTrigger pinning/animations trapping content when reduced motion is enabled.

### Phase 8 — Build & Vercel Deploy
- **8.1 Production build & real-device check**
  - **Files**: All modified files
  - **Action**: Run `npm run build` once cleanly (per PRD, skip standalone `tsc`/`eslint` runs during dev; fix any build errors). Test live preview on a real mobile phone on the same network, and record a backup screen capture.
  - **Done**: `npm run build` exits `0`; Lighthouse mobile performance target `>= 80`; first interaction `< 3s` on 4G.
  - **Risks**: Next 16 `cacheComponents` prerender failures; large frame bundle hurting 4G load time.
- **8.2 Deploy to Vercel**
  - **Files**: Vercel project config (if needed)
  - **Action**: Deploy main branch / project to Vercel and verify live HTTPS URL on desktop + phone.
  - **Done**: Live Vercel link loads preloader, 7 sections, and fake checkout without console errors.
  - **Risks**: Missing `public/assets` or `public/frames` files if `.gitignore` excludes them or assets weren't committed.

---

## Scope-Cut & Static-Background Fallback Strategy

### If Time Runs Short (Skip / Simplify Order)
1. **Skip Priority 4 (Saddlebag GSAP Draggable & custom cursor)** — keep the plain `Add` button + counter badge on merch cards.
2. **Skip Priority 3 (Route SVG draw + bike tracking)** — render a clean static glowing SVG route path with elevation profile.
3. **Simplify Priority 2 (Velocity marquee)** — use a pure CSS marquee without scroll-velocity skew.
4. **Simplify Priority 1 (Speedometer HUD)** — show static section indicator ticks without velocity math.
5. **Never skip**: Preloader/background presentation, Nav + 7 sections matching mockups, Fake Checkout Modal, `prefers-reduced-motion`, and `npm run build` + Vercel deploy.

### Static-Background Fallback (PRD Rule)
- **Trigger**: If video frames are not ready (currently `0` frames in `public/frames/d` and `public/frames/m`), or if Flow clip generation exceeds ~90 minutes.
- **Behaviour**: Disable `ScrollCanvas` frame sequence and render crossfading static backgrounds (via ScrollTrigger opacity crossfade + slow parallax) across **all 7 sections** (`/assets/bg/*.webp` for sections 4–7, plus clean mockup backgrounds or dark atmospheric night-ride CSS gradients for sections 1–3 when images are absent).
