# Angle 2: Scroll is the throttle

Before recording: Don't show the reference website mentioned in PRD.md.

## Reel script (about 42 s, about 105 words)

| Time | Voiceover | On screen |
|---|---|---|
| 0–3 s | "This isn't a video. You're driving it with your scroll." | Scroll down fast, then back up: the ride reverses |
| 3–10 s | "It's a riders' festival site. Four AI images, three AI video clips, and each clip ends exactly where the next begins." | F1 to F4 key images side by side, arrows between them |
| 10–18 s | "Then I cut the whole ride into 251 still frames: 7.9 megabytes for desktop, 3.4 for phones." | Finder: frames/d and frames/m folders, file count |
| 18–28 s | "A canvas draws one frame for every bit of scroll. Scroll back, the ride goes backwards." | ScrollCanvas.tsx side by side with the site |
| 28–36 s | "When the ride ends, it fades out and still backgrounds take over for the rest of the page." | Scroll from Experiences into Ride Routes, the crossfade |
| 36–42 s | "Next: making the clips join without a jump. Follow Apps With Andy." | Speedometer HUD needle moving, end card |

## Shot list (screen recordings)

1. Site, hero section: fast scroll down 3 s, then back up 2 s.
2. The four key images (F1 to F4) side by side [CHECK: where are these files saved? Not found in the project].
3. Google Flow with one clip playing [CHECK: do you still have access to the project/clips?]. Hide any account details.
4. Finder: `public/frames/d` and `public/frames/m`, select all to show "251 items" (4 s each). Get Info to show the folder sizes.
5. Terminal with the ffmpeg extraction command from PRD.md (you can show the command; re-running it isn't needed) [CHECK the exact command you actually ran, the PRD names files f_0001.webp but the real files are 0001.webp].
6. `components/ScrollCanvas.tsx`: the `getFrameUrl` function and the scroll trigger from `#hero` to `#experiences` (5 s each).
7. Site: slow scroll from Experiences into Ride Routes showing the canvas fade and static background (6 s).
8. Speedometer HUD close-up while scrolling fast then stopping (4 s).

## Captions

**Instagram Reels**
This isn't a video. Your scroll is the throttle. 🏍️
4 AI images → 3 AI clips → 251 frames → one canvas.
Scroll back and the ride reverses.
#scrollanimation #gsap #webdesign #aivideo #creativecoding

**LinkedIn**
For a riders' festival site, I wanted the homepage to feel like a night ride, not a template.

How it works:
1. Four key images, one for each scene.
2. Three AI video clips, each ending on the image the next one starts from, so there are no cuts.
3. ffmpeg turns the ride into 251 WebP frames: 7.9 MB for desktop, 3.4 MB for mobile.
4. A canvas draws the right frame for your scroll position. Scroll back and it plays backwards.
5. After three sections, it fades into static backgrounds so the rest of the page stays light.

The trickiest part wasn't the code. It was making three AI clips join without a visible jump.

**YouTube title options**
- I Turned AI Video Into a Website You Drive With Your Scroll
- Scroll-Driven Video Websites: The Full Build (Next.js + GSAP)

## YouTube outline (target 8–10 min [CHECK final length after the edit])

| Time | Section | Content | Screen |
|---|---|---|---|
| 0:00 | Hook | Scroll down and back up through the ride. "This isn't a video." | Site |
| 0:30 | The brief | One-night pitch demo for a riders' festival site. Must not look like a template; buying a pass must be obvious. Phones first. | PRD.md |
| 1:15 | Design first | Seven mockups, one per section. Rule: mockups and the constants file are the truth, not new AI images. | Mockups |
| 2:00 | Key images | Clean backgrounds from the mockups, then F1 to F4. | Images |
| 2:45 | Three clips, no cuts | Last frame = next first frame. Prompt ending "single continuous shot, no cuts". 2–3 takes each. | Flow |
| 3:30 | Problem: clip overshoot | [CHECK: the real story and fix] | Before/after |
| 4:15 | Problem: watermark crop | [CHECK: the real story and crop used]. Cover-fit trims edges on phones, keep the subject centred. | Frames |
| 5:00 | Frames | ffmpeg at 12 fps, 1280 px and 720 px. 251 frames, 7.9 MB / 3.4 MB vs an 8 / 4 MB budget. | Terminal, Finder |
| 5:45 | The canvas | Preload 30 frames behind a speedometer loader, load the rest in the background, cover-fit drawing, redraw only on frame change. | ScrollCanvas.tsx |
| 6:45 | Problem: frame mapping per section | Plan was one clip per section. Code now runs all 251 frames as one range from Hero to Experiences, with a 0.5 s scrub, then fades out at Ride Routes. [CHECK what went wrong first] | Code + site |
| 7:45 | Problem: "done" wasn't done | The scroll canvas needed a later fix after being marked done. Pass / fail / not run labels. | PROGRESS.md, AGENTS.md |
| 8:30 | Extras | Speedometer HUD, velocity marquee, route that draws itself, fake checkout. | Site |
| 9:15 | What's not done | No real-phone test or deploy recorded yet. [CHECK update before publishing] | PROGRESS.md |
| 9:40 | Outro | One lesson + follow. | Site |
