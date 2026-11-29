Northeast Rider Festival: Website PRD
28 Nov 2026 · @I am guy with no programming knowledge
Overview
The goal is a pitch demo, shown tomorrow, that wins the contract for the full Northeast Rider Festival website. It must feel unlike a template site and make buying a pass the obvious next step.
• Event: a festival for all riders' clubs, with live bands, artists, rideouts and other activities. Dates, venue and final name confirmation are open items.
• Audience: riders, club members and festival fans, mostly on mid-range Android phones in India.
• Reference: the NERM site (nerm.online) is used only for content structure. It has no schedule, ticket prices or clear registration status, so this site must have all three.
• Demo success: the client sees a scroll-driven night ride, a glass interface matching the approved mockups, and a fake ticket flow, then agrees to the contract.
• Out of scope tonight: working payments, backend, admin dashboard and 3D (all phase 2 or the real build).
Brand and visual design
The look is a dark cinematic night-ride world with a floating glass interface, locked to the seven approved mockups. Image generators drift between screens, so the HTML constants and the mockups, not new images, are the source of truth.
Item
Spec
Name
Northeast Rider Festival (single constant EVENT_NAME)
Logo
Mountain-peak mark plus stacked name, as in the mockups
Palette
Near-black navy #070B14, amber #FFB347, neon magenta #FF2E88, teal #2EE6D6
Fonts
Bebas Neue or Anton for display (all caps, wide tracking); Inter for body
Currency
Indian rupees (₹)
Tone
Premium automotive-launch microsite, not a SaaS template
Header (identical on every screen): floating frosted-glass bar, logo left, tabs THE FESTIVAL, EXPERIENCES, RIDE ROUTES, CAMP & STAY, INFO, and an amber filled GET TICKETS → button on the right. The active tab highlights as the user scrolls. On mobile it becomes a hamburger that opens a full-screen glass menu.
Glass spec: translucent white gradient, backdrop blur 14px desktop and 8px mobile, 1px border with a brighter top edge, inset highlight, deep soft shadow, and a dark inner scrim for text contrast. A solid dark panel replaces it where backdrop-filter is unsupported.
Where glass is used: ticket passes, lineup cards, nav and the sticky CTA. Headlines and the clubs wall stay unframed and bold.
Floating: slow idle drift (±6px, 6s, staggered), parallax depth between cards, pointer tilt up to 6° on desktop only, and an amber or magenta rim light on hover.
Site structure
The homepage is seven sections of about 100vh each (roughly 700–800vh of scroll), one per nav tab, because a longer page stretches the frame sequence thin and looks choppy. Full pages for gallery, merch and details belong to the real build.
#
Nav tab
Section
Background
1
(logo)
Hero: name, dates, venue, countdown
Video frames, Clip A (road to tunnel)
2
THE FESTIVAL
Pitch, stats, lineup, Day 1/2/3
Video frames, Clip B (tunnel to stage)
3
EXPERIENCES
Activities, clubs wall, merch with saddlebag
Video frames, Clip C (stage to festival-ground aerial)
4
RIDE ROUTES
Three rideouts, route draws on scroll
Static topographic map, parallax
5
CAMP & STAY
Riders' campground, homestays, hotels
Static campsite image, crossfade
6
GET TICKETS
Audience tabs, glass pass cards, shared cart and fake checkout
Static aerial grounds, crossfade
7
INFO
FAQ, contact, venue map, sponsors, footer
Static starry mountains
Nav behaviour: each tab smooth-scrolls to its section over about 1.6s so the frames visibly play through. No tab may be a dead link; Camp & Stay and Info must carry real placeholder content. A sticky GET TICKETS button stays visible on every section.
Section specs
Each section must match its approved mockup for layout and style; the content below is the minimum. All text values come from lib/constants.ts.
Section
Required content
Interaction
1. Hero
Headline NORTHEAST RIDER FESTIVAL, subline, event dates and venue (missing from the mockup), four glass countdown tiles driven by EVENT_START_DATE, GET TICKETS
Headlight-style reveal on the headline; odometer-style countdown
2. The Festival
One-line pitch "Three days. One mountain. Every rider.", stat tiles (5,000+ riders, 40+ clubs, 3 days), Day 1/2/3 tabs, five artist cards (The Highway Notes, Mountain Echoes, The Night Riders, Velvet Dynamo, Higher State) with stage and time
Day tab switch; velocity-reactive marquee of artist names; spotlight hover on cards
3. Experiences
Five activity cards (Rideouts, Stunt Show, Camping, Food Street, Live Music), 12 club patch badges, merch cards (T-shirt, patch, cap)
Patch tilt on hover; drag a merch item into the saddlebag, counter updates; every item also has a plain Add button
4. Ride Routes
Day 1 to 3 rideout cards with distance, duration, difficulty and elevation profile
Glowing route draws with scroll; bike icon follows the path
5. Camp & Stay
Riders' Campground card (tents, hot showers, bonfire nights, Book Camping), homestays and hotels cards
Crossfade in; card float
6. Tickets
Riders / General public toggle (default Riders). Riders: Rider ₹4,999, Rider + Camping ₹7,999 (Most Popular, amber rim), VIP ₹12,999. General public: Day Pass ₹1,499 (Day 1 / Day 2 / Day 3 selector), 3-Day Pass ₹2,999 (Most Popular), 3-Day + Camping ₹5,499. DEMO PRICING, confirm with client.
Public passes include festival grounds and live music, not rides or community events. Public camping uses “DEDICATED CAMPING (3 NIGHTS)”, matching Rider + Camping. VIP, open to everyone, remains the third Rider card; General public also has a full-width VIP strip with the same ₹12,999 price, three existing benefits and its own Buy button. On mobile the strip is a normal full-width card at the bottom.
Pass tilt; Buy Pass adds the selected pass to the shared cart and opens the drawer. Checkout and reservation confirmation preserve audience and selected day. “Limited passes. Secure checkout via UPI & cards.”
7. Info
FAQ accordion (venue access, refunds, own motorcycle, camping), contact card with WhatsApp button, venue map card, sponsor strip, footer
Accordion expand; map card hover
Global: sticky nav and GET TICKETS button, custom cursor on desktop, subtle grain overlay, speedometer HUD fixed in a corner.
Scroll animation and interactions
The core mechanic is a scroll-controlled image sequence: a fixed full-screen canvas draws numbered frames of a night ride, and GSAP ScrollTrigger maps scroll progress to the frame index, so scrolling plays the ride forward and backward. Lenis provides smooth scrolling, synced to ScrollTrigger.
Sequence rules
1.  Draw with cover-fit logic and devicePixelRatio handling; redraw only when the frame index changes (scrub about 0.5).
2.  Serve /frames/d (1280 px wide) above 768px screen width and /frames/m (720 px wide) below.
3.  Show a branded speedometer loader (0 to 100) while the first 30 frames load, start the experience, then load the rest in the background.
4.  Frames cover sections 1–3 only. Sections 4–7 use static backgrounds crossfaded by ScrollTrigger.
5.  All text stays in HTML. Never rely on text inside the video.
Signature interactions (build in this order; stop when time runs out)
Priority
Feature
Notes
Est. time
1
Speedometer HUD
Fixed gauge in a corner, km/h from scroll velocity, odometer ticks per section
45 min
2
Velocity marquee
Artist names scroll sideways, speed and skew follow scroll speed
30 min
3
Route draws itself
SVG path with animated stroke-dashoffset, bike icon follows
1.5 h
4
Saddlebag drag-to-basket
GSAP Draggable on merch cards into a saddlebag, counter badge; plain Add button always present
2 h
The drag mechanic is for merch only. Ticket buying must never depend on it.
Fallbacks: prefers-reduced-motion shows one static frame with normal scroll. If the video frames are not ready, turn off ScrollCanvas and use crossfading static backgrounds for all sections.
Asset pipeline
The ride is built from four key images and three Google Flow clips, where each clip's last frame is the next clip's first frame so the ride has no visible cuts. Clean backgrounds come from the approved mockups.
Key image
Role
Source
F1
Start of Clip A
Clean hero background (road at blue hour, tunnel glow far ahead)
F2
End of A, start of B
Generated: road arriving at tunnel mouth, amber interior
F3
End of B, start of C
Clean lineup background (festival stage, spotlights, parked bikes)
F4
End of C
Clean experiences background (festival-ground aerial with headlight rows)
Clip
Frames
Motion
A
F1 to F2
Forward dolly along the road, fog parting, to the tunnel entrance
B
F2 to F3
Through the tunnel, emerging toward the lit main stage
C
F3 to F4
Camera rises into a high aerial of the grounds
Every key-image prompt carries the shared style block: cinematic night photography, anamorphic, haze, navy and teal shadows with amber headlight glow and magenta-cyan neon, no text, no logos, no brand names, generic motorcycles only. Every clip prompt ends with: single continuous shot, no cuts, no text, smooth motion. Generate each clip 2–3 times and pick the best.
Clean backgrounds: attach each mockup to GPT and ask it to remove all UI and text, keeping only the background scene at 16:9. Do this for all seven mockups. Hero, lineup and experiences feed the key images; routes, camp, tickets and info become static backgrounds.
Frame extraction (ffmpeg)
printf "file 'A.mp4'\nfile 'B.mp4'\nfile 'C.mp4'\n" > list.txt
ffmpeg -f concat -safe 0 -i list.txt -c:v libx264 -crf 18 full.mp4
mkdir -p frames/d frames/m
ffmpeg -i full.mp4 -vf "fps=12,scale=1280:-2" -c:v libwebp -quality 65 frames/d/f_%04d.webp
ffmpeg -i full.mp4 -vf "fps=12,scale=720:-2"  -c:v libwebp -quality 60 frames/m/f_%04d.webp
Size budget: about 288 frames; desktop set under 8 MB and mobile set under 4 MB. If larger, lower fps to 10 or quality to 55; over 15 MB will stutter on phones.
File names: mockups as /assets/mockups/01-hero.png to 07-info.png in section order; static backgrounds as /assets/bg/routes.webp, camp.webp, tickets.webp, info.webp.
Tech stack and requirements
The build is a Next.js App Router project in TypeScript and Tailwind, built in Google Antigravity and deployed to Vercel so the client gets a live link. No other animation library is added.
npx create-next-app@latest ./     # TypeScript, ESLint, Tailwind, App Router
npm install gsap @gsap/react lenis lucide-react
npm run dev
Skipped on purpose: Howler audio (adds failure points, not needed to win), and tsc and eslint runs (only npm run build is run, once, at the end). GSAP 3.13 or later includes ScrollTrigger, Draggable and DrawSVG; check with npm list gsap.
Project structure
• lib/constants.ts: EVENT_NAME, EVENT_DATES, EVENT_VENUE, EVENT_START_DATE, FRAME_COUNT, ticket tiers and prices, artists, clubs.
• components/ScrollCanvas.tsx (client): fixed canvas, frames mapped to scroll.
• components/SmoothScroll.tsx: Lenis provider (lenis.on('scroll', ScrollTrigger.update), gsap.ticker.add(t => lenis.raf(t*1000)), gsap.ticker.lagSmoothing(0)).
• One component per section (Hero, Festival, Experiences, Routes, Camp, Tickets, Info), plus Nav and StickyCTA.
• app/page.tsx composes the sections; frames in public/frames/d and public/frames/m; backgrounds in public/assets/bg.
Rules: register GSAP plugins inside useGSAP with cleanup; preload frames with new Image(), not next/image; call ScrollTrigger.refresh() after frames load; fonts via next/font/google; glass styles as a .glass class in globals.css.
Performance, mobile and accessibility
Requirement
Target
Glass panels in view at once
4 maximum
Animated properties on glass
transform and opacity only; never blur, shadow or size
Backdrop blur
14px desktop, 8px mobile, solid fallback
Mobile Lighthouse performance
80 or higher
Load on 4G
Under 3 s to first interaction
Motion
Respect prefers-reduced-motion
Testing
Check on a real phone before the meeting, not only DevTools
Ticketing and phase 2
Ticketing is the part of this project that makes money, and it is also its hardest part. The demo fakes it; the real build must not.
Demo: Buy Pass adds to the shared cart. Cart quantities and remove actions apply to individual pass/day lines. Checkout shows an order summary, name, club dropdown, Pay now / Reserve now, pay within 15 days (for orders containing passes), and UPI/Card tabs (interface only). Confirmation shows a SAMPLE QR, the same pass audience/day metadata, totals and the existing reservation pay-by deadline. No payments, no server persistence and no real ticket holds.
Real build requirements
• Razorpay with UPI and cards; confirm whose merchant account receives the money.
• Tiers, quantity limits, inventory and protection against overselling.
• GST invoices, refund rules, confirmation by email and WhatsApp.
• QR ticket generation and an entry-scanning flow for staff.
• Supabase for orders and tickets; admin dashboard for sales, check-ins and clubs.
• Group booking and club registration, plus a club leaderboard of tickets bought.
Phase 2: immersive features (separate quote)
The Next.js component structure lets 3D be added later without a rebuild. Install three @react-three/fiber @react-three/drei when needed and lazy-load it.
Feature
Approach
Dependency
Step inside the tent
360° panorama of the tent interior in a modal; drag or tilt to look around
One equirectangular image (AI panoramas often show seams, so test early)
3D merch viewer
Rotatable cap, T-shirt, saddlebag
3D models (GLB) made from images
Bike or tent turntable
Frame sequence mapped to drag
One orbit clip per object
Leave a "View in 3D – coming in phase 2" slot in Camp & Stay and Merch. A walkable 3D scene or 3D in the main ride scene is a separate production job and should be priced separately.
Build plan, risks and pitch
The demo is a one-night build, so the plan protects the finish line first and the polish second. If the Flow clips are not done within about 90 minutes of starting them, switch to all-static backgrounds and finish the site.
Order
Step
Time
1
Clean backgrounds from the seven mockups (GPT)
30 min
2
Generate F2, then Clips A, B, C in Flow (2–3 takes each)
1–1.5 h
3
Concatenate and extract frames with ffmpeg; check sizes
15 min
4
Set up Next.js project and packages
15 min
5
Build in Antigravity: structure, sections, glass UI, nav
~2 h
6
Add interactions in priority order (HUD, marquee, route, saddlebag)
as time allows
7
Test on a real phone; npm run build; deploy to Vercel
1 h
8
Optional: mobile mockups for hero and tickets
if time remains
Risks
Risk
Mitigation
Veo morphs bikes, crowds or text; Clip B (tunnel to stage) is hardest
Keep all text in HTML; reroll with prompt changes; fall back to one clip plus a crossfade
Frame sequence too heavy for phones
Check size before building; mobile set at 720 px; lower fps or quality
Glass blur over a redrawing canvas stutters on mid-range Android
Cap glass panels, lower mobile blur to 6px, solid fallback
Mockup backgrounds differ from the video scenes
Video covers sections 1–3 only; static backgrounds for 4–7
Image generators drift between screens
Mockups and constants are the source of truth in the build
Client wants a firm quote in the meeting
Quote the demo as free and the build as a separate scoped phase
Demo sets expectations the real build cannot meet
Say which parts are video frames, which are static, and what is phase 2
Pitch tips
1.  Lead with the client's problem: make riders and fans feel the festival and buy passes before they arrive.
2.  Label the demo "concept preview, content is placeholder".
3.  Show only what you built; one strong sequence beats five weak ones.
4.  Record a screen capture as a backup in case the venue Wi-Fi or a phone struggles.
5.  Close with the live link, the approved mockups and the phase 2 slide.
Open items and master prompt
Seven facts are still unknown and every one of them is currently a placeholder in the mockups. Replace them before the real build, and label them as placeholders in the demo.
[ ] Final event name: "Northeast Rider Festival" is very close to the reference site's "North East Riders Meet" and "North East Alliance of Riders". Confirm with the client to avoid confusion or a trademark complaint.
[ ] Event dates and venue (missing from the hero; the Info map says only "Eastern Hills, Northeast India").
[ ] Real lineup, stages and time slots (current artist names and times are placeholders).
[ ] Real ticket tiers, prices, capacity, and whose Razorpay account collects payment.
[ ] Real ride routes (current 120/160/180 km, 4/5/6 hrs and difficulty are invented).
[ ] Real merch items and prices (current ₹1,299 / ₹299 / ₹899 are placeholders).
[ ] Client logo, brand colours and sponsor logos; real club names for the patch wall.
Master Antigravity prompt (attach the seven mockups; frames must already be in public/frames)
Build the Northeast Rider Festival pitch demo in the existing Next.js (App Router,
TypeScript, Tailwind) project. gsap, @gsap/react, lenis and lucide-react are
installed; add no other animation libraries. Ticketing is a FAKE demo flow.

VISUAL REFERENCE: /assets/mockups/01-hero.png ... 07-info.png. Match layout,
glass style, typography and spacing closely.

CORE MECHANIC: fixed full-screen <canvas> drawing frames from /frames/d
(>=768px) or /frames/m, mapped to scroll progress by ScrollTrigger (scrub 0.5).
Frames cover sections 1-3 only. Sections 4-7 use /assets/bg/*.webp crossfaded
by ScrollTrigger with slow parallax. Preload first 30 frames behind a branded
speedometer loader, then the rest in the background. Lenis smooth scroll synced
to ScrollTrigger. prefers-reduced-motion: static frame, normal scroll.

SECTIONS (7, ~100vh each): Hero, The Festival (pitch, stats, Day 1-3 tabs, 5
artist cards), Experiences (5 activities, 12 club patches, merch with saddlebag
GSAP Draggable + plain Add buttons), Ride Routes (SVG route draws on scroll,
bike follows), Camp & Stay, Tickets (Riders / General public tabs, shared VIP option; Buy Pass adds to shared cart;
checkout modal with order summary, name, club dropdown, UPI/Card tabs or 15-day reservation, then success
screen with placeholder QR), Info (FAQ accordion, contact, map card, sponsors,
footer). Hero shows EVENT_DATES and EVENT_VENUE; countdown reads EVENT_START_DATE.

NAV: floating glass bar exactly as the mockups: logo left, tabs THE FESTIVAL,
EXPERIENCES, RIDE ROUTES, CAMP & STAY, INFO, amber GET TICKETS button. Tabs
smooth-scroll (Lenis, ~1.6s) to their sections; active tab via ScrollTrigger;
mobile hamburger with full-screen glass menu. No dead links. Sticky Get Tickets.

GLOBAL: speedometer HUD from scroll velocity, velocity-reactive artist marquee,
custom cursor (desktop), grain overlay.

DESIGN: base #070B14, amber #FFB347, magenta #FF2E88, teal #2EE6D6. Fonts via
next/font/google: Bebas Neue (display, all caps, wide tracking) and Inter.
.glass class in globals.css: translucent white gradient, backdrop blur 14px
(8px under 768px), bright top border, inset highlight, deep shadow, dark inner
scrim, @supports fallback. Float animation, depth parallax, pointer tilt <=6deg
(desktop only). Max 4 glass elements in view; animate only transform/opacity.

STRUCTURE: lib/constants.ts (EVENT_NAME, EVENT_DATES, EVENT_VENUE,
EVENT_START_DATE, FRAME_COUNT, tiers, artists, clubs); components/ScrollCanvas.tsx
(client), SmoothScroll.tsx, one component per section, Nav, StickyCTA. Register
GSAP plugins in useGSAP with cleanup; preload with new Image(); call
ScrollTrigger.refresh() after frames load. `npm run build` must pass.

## Ticket audience and cart acceptance — 29 November 2026

- All six unique passes live in the single `TICKET_TIERS` array in `lib/constants.ts`, with id, audience, name, price, feature list and explicit popular flag. VIP is one pass (`vip`) shared by both audiences; it merges into one cart item labelled **Everyone**. Other pass lines show **Rider** or **Public**.
- Public Day Pass defaults to Day 1. Day 1, Day 2 and Day 3 are distinct cart variants; repeated selections of the same day merge quantities. The selected day must appear on the cart line, checkout summary and reservation confirmation.
- Rider card prices/features and the existing three-column desktop layout are preserved. Riders has no additional VIP strip. General public has three primary cards and the full-width VIP strip below. Exactly one Most Popular card per tab: Rider + Camping and 3-Day Pass.
- The glass audience toggle is at least 44 px high and full width below 768 px; cards are one column below 768 px. Tabs support keyboard navigation. Inactive panels are inert and hidden from assistive technology; both panels reserve the same outer height so tab switches preserve scroll position and the next section's position.
- All pass variants support the existing 15-day demo reservation deadline, including the event-date cap when configured. Mixed carts may contain rider passes, public passes and merchandise. Pass line quantities retain the existing five-pass cap; merchandise quantities retain their existing behavior. Confirmation snapshots order details before the cart is cleared.
- Scope excludes frame loading, drawing, scrubbing, fades, brightness controls and all non-ticket sections.
