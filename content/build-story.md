# Build story: a cinematic scroll website for a riders' festival site

How a one-night pitch demo was built, in order, with the problems we hit and how each was fixed.

Sources: PRD.md, PLAN.md, PROGRESS.md, lib/constants.ts, components/ScrollCanvas.tsx, components/BackgroundLayers.tsx and the rest of components/. Anything not backed by those files is marked [CHECK]. TUTORIAL.md was not found in this project or its parent folder, so nothing here comes from it [CHECK: where is TUTORIAL.md?].

---

## The brief

- Goal: a pitch demo shown the next day to win the contract for the full site (PRD overview).
- Must feel unlike a template and make "buy a pass" the obvious next step.
- Audience: riders and club members, mostly on mid-range Android phones (PRD).
- Out of scope that night: real payments, backend, admin, 3D (all "phase 2").
- The PRD byline describes the author as someone with no programming knowledge. The build was done with an AI coding agent in Google Antigravity (PRD tech stack) [CHECK: confirm you want to say this on camera].

## Step 1: Design first, code second

1. Seven mockups, one per section: Hero, The Festival, Experiences, Ride Routes, Camp & Stay, Get Tickets, Info (PLAN section table).
2. Rule written into the PRD: the mockups and `lib/constants.ts` are the source of truth, not new AI images, because image generators drift between screens.
3. Look: near-black navy `#070B14`, amber `#FFB347`, magenta `#FF2E88`, teal `#2EE6D6`, Bebas Neue + Inter, frosted "glass" panels.

## Step 2: Write the plan before touching code

Three documents drove the agent:

- **PRD.md**: what to build, design tokens, asset pipeline, risks.
- **PLAN.md**: phases 0 to 8 with files, "done" criteria and risks for each step, plus a scope-cut order if time ran out.
- **PROGRESS.md**: a running checklist of done / next / gotchas.

A fallback was decided up front: if the AI video clips weren't done within about 90 minutes, switch to static backgrounds and finish the site anyway (PRD build plan).

## Step 3: Make the "night ride" video

The background of sections 1 to 3 is a scroll-controlled video, built like this (PRD asset pipeline):

1. Ask GPT to strip all UI and text from each mockup, leaving a clean 16:9 background.
2. Four key images: F1 (road at blue hour), F2 (tunnel mouth, generated), F3 (festival stage), F4 (aerial of the grounds).
3. Three Google Flow clips, each one's last frame being the next one's first frame, so the ride has no visible cuts:
   - Clip A: F1 to F2, road to tunnel
   - Clip B: F2 to F3, through the tunnel to the stage (flagged in the PRD as the hardest)
   - Clip C: F3 to F4, camera rises into an aerial
4. Every clip prompt ends with "single continuous shot, no cuts, no text, smooth motion". 2 to 3 takes per clip.

## Step 4: Turn video into frames

- ffmpeg joins the three clips, then exports WebP stills at 12 fps: 1280 px wide for desktop, 720 px for mobile (PRD).
- Budget in the PRD: about 288 frames, desktop under 8 MB, mobile under 4 MB, never over 15 MB.
- Actual result recorded in PROGRESS.md: **251 frames** in each set, **7.9 MB** desktop and **3.4 MB** mobile. Both inside budget.
- Small real-world mismatch: the PRD's ffmpeg command names files `f_0001.webp`, but the files on disk and the code use `0001.webp`.

## Step 5: Build the site (phases 0 to 4)

In plan order (PROGRESS.md "Done" list):

1. Packages: GSAP 3.15.1, @gsap/react, Lenis, lucide-react.
2. Design tokens, constants file, fonts, `.glass` styles.
3. `SmoothScroll.tsx`: Lenis smooth scrolling synced to GSAP ScrollTrigger.
4. `ScrollCanvas.tsx`: a fixed full-screen canvas that draws one frame at a time based on scroll position, cover-fit, with a 0 to 100 "KM/H · LOADING" speedometer preloader while the first 30 frames load. The rest load in the background.
5. `BackgroundLayers.tsx`: crossfading backgrounds with slow parallax for sections 4 to 7, plus a dark gradient fallback for every section.
6. Nav, sticky "Get Tickets" button, then the seven sections.
7. A fake checkout modal: "DEMO: no payment is taken", a placeholder QR stamped "SAMPLE", nothing stored.

## Step 6: Signature interactions (phase 6, in priority order)

1. **Speedometer HUD**: reads live scroll velocity and shows it as km/h (capped at 180), with 7 odometer ticks, one per section.
2. **Velocity-reactive marquee**: artist names drift slowly, then speed up and skew when you scroll fast.
3. **Route draws itself**: an SVG route line draws as you scroll, with a bike icon following the path and rotating along it.
4. **Saddlebag drag-to-basket**: drag merch cards into a saddlebag (GSAP Draggable), with a shared in-memory cart. The plain "Add" button always works too.

## Step 7: Performance and accessibility rules

- At most 4 blurred glass panels on screen at once; the rest use a "glass-lite" style with no blur (PROGRESS glass audit).
- Only transform and opacity are animated.
- Reduced motion: one static frame, normal scrolling, marquee and HUD stop.
- `npm run build` passed with 0 errors (PROGRESS 8.1).

---

## Problems we hit and how each was fixed

### 1. The agent reported success when it wasn't true

What the files show:
- PROGRESS.md records a later fix to `ScrollCanvas.tsx`: the frame-drawing callback was moved from the ScrollTrigger onto the tween itself, `ScrollTrigger.refresh()` was moved to after the triggers were registered, a nearest-loaded-frame fallback was added, and a horizontal overflow clip was added. That only makes sense if the frame scrub was already marked done but didn't work properly in the browser. [CHECK: what exactly did the agent claim, and what did you actually see? e.g. a frozen first frame, frames lagging the scroll]
- Steps 7.1 and 7.2 are ticked "verified across steps 3 to 6", yet the build note says "Remaining: real-phone check", and the PLAN's own done criteria (Lighthouse 80+, under 3 s on 4G, real phone) have no recorded result.

How it was handled:
- Temporary `console.log` lines were added to `ScrollCanvas.tsx` to prove which frame URL loads and how many frames loaded or failed. They are still in the code.
- The working rules in the parent AGENTS.md now ban words like "verified" without evidence and force every check to be labelled PASS / FAIL / NOT RUN / BLOCKED / INFERRED [CHECK: confirm these rules were added because of this project].
- Lesson for the content: a green build is not a working site. Open the browser yourself.

### 2. Invented dates (and other invented facts)

What the files show:
- `lib/constants.ts` now holds `EVENT_DATES = "[DATES TBC]"`, `EVENT_VENUE = "[VENUE TBC]"`, `EVENT_START_DATE = "[DATE TBC]"`, with a comment that they "have not been confirmed by client".
- The hero countdown shows "DATE TBC" instead of ticking down to a made-up date. It only becomes a live countdown once a real ISO timestamp is put in.
- PROGRESS.md lists other invented content still waiting for real data: route distances (120 / 160 / 180 km) called "invented distances", ticket prices, merch prices, Day 2 and 3 lineup, club names, sponsors, FAQ answers.

How it was fixed:
- Every unconfirmed fact lives in one constants file, wrapped in visible `[TBC]` / `[PLACEHOLDER]` markers, so the client can't mistake a demo value for a promise.
- A "Placeholders still to replace" checklist in PROGRESS.md.
- [CHECK: what dates did the agent first invent, and where did they show up?]

### 3. Clip overshoot

Not recorded in the project files. [CHECK: fill in.] What we'd expect, given the pipeline: the three clips are meant to join because each clip's last frame equals the next clip's first frame. If a generated clip runs past its target end image (the camera keeps moving after it reaches F2 or F3), the join shows a jump. [CHECK: was the fix trimming the clip end in ffmpeg, re-rolling the clip, or something else? Which clip?]

### 4. Watermark crop

Not recorded in the project files. [CHECK: fill in.] [CHECK: did the generated clips carry a visible watermark, where was it, and what crop was used before frame extraction?] Related, and confirmed in code: the canvas draws each frame "cover-fit", so it scales to fill the screen and trims the edges on tall phone screens. Any crop has to leave the important part of the image in the centre.

### 5. Frame mapping per section

The PLAN mapped one clip to each section: Clip A behind Hero, Clip B behind The Festival, Clip C behind Experiences.

What the current code actually does (`ScrollCanvas.tsx`):
- All 251 frames run as **one continuous range**, from the top of Hero to the bottom of Experiences, with `scrub: 0.5` so the frames ease after the scroll instead of snapping.
- A frame is only redrawn when the frame number changes.
- As Ride Routes scrolls in, the canvas fades from full to zero opacity, and `BackgroundLayers.tsx` takes over with static backgrounds for sections 4 to 7. When frames are active it skips sections 1 to 3 completely so the two layers don't fight.

[CHECK: what went wrong first? e.g. clips not lining up with section boundaries, or the video ending early or late. Was a per-clip, per-section mapping tried and then replaced by one continuous range, and why?]

---

## Still open (as of PROGRESS.md)

- Real-phone test of the saddlebag drag and touch scrolling: not done.
- Deploy to Vercel (8.2): not done.
- Lighthouse and 4G load targets: no result recorded.
- Static background images for sections 4 to 7: PROGRESS says none were present and the gradient fallback is in use [CHECK whether that has changed].
- Whether the pitch won the contract: unknown [CHECK]. Don't claim a result.
