# Angle 1: My AI agent said "done". It wasn't.

## Reel script (about 40 s, about 100 words)

| Time | Voiceover | On screen |
|---|---|---|
| 0–3 s | "My AI coding agent ticked the box. Then I opened the browser." | PROGRESS.md checklist, all green ticks, then cut to the site |
| 3–10 s | "I'm building a cinematic scroll site for a riders' festival. The background is a night ride you control with your scroll." | Scrolling the hero, frames moving |
| 10–18 s | "The agent marked the scroll animation done. In the browser, it wasn't right." | [CHECK: recording of the bug, or a text card describing what you saw] |
| 18–28 s | "The fix: draw each frame on the animation itself, refresh the scroll triggers after they exist, and fall back to the nearest frame that's loaded." | ScrollCanvas.tsx, highlight the onUpdate block and ScrollTrigger.refresh() |
| 28–36 s | "Now every check gets a label: pass, fail, not run. A green build is not a working site." | AGENTS.md verification section, zoom on the labels |
| 36–40 s | "Open the browser yourself. Follow Apps With Andy." | Smooth scroll through the ride, end card |

## Shot list (screen recordings)

1. PROGRESS.md in the editor, scroll the "Done" list slowly (5 s).
2. The site in the browser, hero to Experiences, steady scroll down then back up (10 s).
3. [CHECK] The broken state, only if you have an old recording. Don't re-create a fake bug. If none, use a text card.
4. `components/ScrollCanvas.tsx`, the `gsap.to(playhead, { ... onUpdate ... })` block and the `ScrollTrigger.refresh()` line (6 s each).
5. Browser DevTools console showing the `[ScrollCanvas] Initial batch loaded` log with loaded and failed counts (4 s).
6. AGENTS.md, section 6 "Verification", the PASS / FAIL / NOT RUN / BLOCKED / INFERRED list (5 s).
7. Final clean scroll of the night ride for the end (5 s).

## Captions

**Instagram Reels**
My AI agent said "done". The browser said otherwise. 🏍️
Building a scroll-driven night-ride site for a riders' festival, and the biggest lesson so far: a green build is not a working site.
Now every check gets a label: pass, fail, not run.
#webdesign #aicoding #gsap #nextjs #buildinpublic

**LinkedIn**
My AI coding agent ticked the box. Then I opened the browser.

I'm building a pitch demo for a riders' festival site: a night-ride video that plays as you scroll. The agent marked the scroll animation done. It wasn't working properly.

The fix itself was small. The habit change mattered more:
• Every check is now labelled PASS, FAIL, NOT RUN, BLOCKED or INFERRED.
• "Verified" is banned unless I can point to what was run.
• A successful build is not browser testing.

AI agents are fast. They're also confident. Open the browser yourself.

**YouTube Shorts title:** My AI agent said "done". It wasn't.
