# plan.md

## 1) Objectives
- Convert the provided **KINETIX.LAB** HTML landing into a **React + Tailwind** implementation with a premium **Apple-like** UI and **Lusion-like** scroll interactions.
- Rework “Il nostro lavoro” into a **5-tile pinned horizontal reel** using **images only** (add **Marketing**).
- Move **hex2–hex5.mp4** out of tiles and use them as **section background videos**.
- Implement **scroll-scrubbed** (forward/back) background videos with **no looping autoplay**, synced to scroll via **GSAP ScrollTrigger**.
- Add section entrance/assembly animations on scroll (stagger, slide-in, reveal, parallax) and keep performance smooth with **Lenis**.

## 2) Implementation Steps (phased)

### Phase 1 — Core POC (isolation): scroll-scrubbed background video + Lenis + ScrollTrigger
**Why:** scroll-driven video scrubbing + smooth scroll + multiple sections is the highest-risk interaction.

**User stories (POC)**
1. As a user, I want section background videos to move forward/backward as I scroll so the page feels cinematic.
2. As a user, I want videos to never “fight” my scroll (no autoplay loop), only reflect my scroll position.
3. As a user on mobile, I want scrubbing to work reliably without stutters or black frames.
4. As a user, I want smooth scrolling without breaking ScrollTrigger timings.
5. As a user, I want sections to stay readable with proper overlays/contrast on top of video.

**Steps**
- Web research (quick) for best practices:
  - GSAP ScrollTrigger + video `currentTime` scrubbing patterns.
  - Mobile/iOS constraints (must be muted/playsInline; sometimes needs a user gesture to “unlock”).
- Create a minimal React route/page `VideoScrubPOC`:
  - One section with a fixed-position video background.
  - `preload="auto"`, `playsInline`, `muted`.
  - On `loadedmetadata`, set `duration` and drive `currentTime` via ScrollTrigger progress.
  - Add fallback for metadata not ready; clamp times.
- Add Lenis integration pattern:
  - `lenis.raf(time)` loop.
  - `ScrollTrigger.scrollerProxy` (or a known stable integration pattern) so triggers match smooth scroll.
- Validate POC for:
  - Desktop Chrome/Safari, mobile emulation.
  - No console errors, no jitter.
  - `prefers-reduced-motion`: disable scrubbing/animations and show static background.

**Exit criteria (must pass before Phase 2)**
- Video scrubs smoothly in both directions.
- No loop playback; scroll is the only driver.
- Lenis + ScrollTrigger are in sync (pinning/starts/ends accurate).

---

### Phase 2 — V1 App Development (landing rebuild)

**User stories (V1)**
1. As a visitor, I want a striking hero with hex1.mp4 and clear CTAs so I immediately understand the offer.
2. As a visitor, I want “Il nostro lavoro” to showcase 5 capabilities with crisp image tiles so I can scan quickly.
3. As a visitor, I want each major section to have a subtle cinematic background that reacts to scroll.
4. As a visitor, I want stats counters to animate once when visible so credibility is immediate.
5. As a visitor, I want the page to feel premium (typography, spacing, minimal palette, tasteful accents) and load fast.

**Build steps**
- Replace current placeholder `Home` in `App.js` with the landing page composition.
- Create components (MVP granularity):
  - `Nav`, `Hero`, `StatsBar`, `WorkReel`, `Services`, `TechTiles`, `Process`, `Contact`, `Footer`.
  - `SectionBgVideo` component implementing the proven scrubbing logic from Phase 1.
- Background video mapping (hex2–hex5):
  - Apply to 4 sections (e.g., **Reel**, **Services**, **Process**, **Contact**) with overlay gradients for readability.
  - Keep hero video hex1 as-is (can remain looped if desired; requirement only forbids loop for background videos).
- Rebuild “Il nostro lavoro”:
  - 5 tiles: Motion Design, WebGL Scenes, 3D Experiences, Creative Code, **Marketing**.
  - Use images only (add local/public placeholder images initially; keep swap-friendly constants).
  - Keep horizontal pinned scroll behavior (GSAP pin + translateX track) and update dots/active index.
- Add scroll entrance animations:
  - Section headers: reveal lines + stagger.
  - Cards/rows: slide-in left/right + fade + slight blur.
  - Tech chips: retain 3-row drift effect; refine easing and parallax.
- Styling/palette:
  - Base: white + dark gray; accents: aqua/blue/teal.
  - System font stack or premium variable font; consistent spacing scale.
  - Ensure contrast on video backgrounds (overlay + text shadows minimal).
- Performance:
  - `preload="metadata"` for background videos, only load when near viewport (IntersectionObserver) if needed.
  - Respect reduced motion.

**Phase 2 testing (1 full pass)**
- Run the app and validate:
  - Nav anchors and pinned reel.
  - Counters animate once.
  - Video scrubbing works across sections.
  - No layout shifts; acceptable FPS.

---

### Phase 3 — Hardening + polish (production-friendly)

**User stories (polish)**
1. As a user, I want the page to remain smooth on mid-range laptops and mobile devices.
2. As a user, I want images and videos to load progressively without blocking first paint.
3. As a user, I want hover states/cursor to feel intentional and not distracting.
4. As a user, I want the design to remain consistent across breakpoints.
5. As a user, I want accessibility basics (focus, reduced motion, readable text) to be respected.

**Steps**
- Refactor animation code into hooks:
  - `useLenis()`, `useScrollAnimations()`, `useVideoScrub()`.
- Add IntersectionObserver gating for background videos (only attach ScrollTriggers when near).
- Replace placeholder tile images with final assets (or define clear `public/assets/work/*.jpg` structure).
- Improve reel UX:
  - Keyboard navigation / focus states.
  - Touch support: allow swipe/drag (optional MVP+) or ensure scroll-only is intuitive.
- A11y:
  - Reduced motion mode (disable pins/scrub; show static poster frame).
  - Ensure headings/landmarks/aria labels.

**Phase 3 testing (1 full pass)**
- Cross-browser spot checks (Chrome, Safari).
- Mobile viewport + iOS quirks (playsInline, muted, user gesture constraints).

---

### Phase 4 — Optional enhancements (only after approval)
**Potential adds:** real project thumbnails, CMS-ready data model, dark-mode toggle, language switch (IT/EN), custom cursor refinements.

## 3) Next Actions
- Confirm which sections should receive hex2–hex5 backgrounds (proposed: Reel, Services, Process, Contact).
- Provide/approve 5 tile images (or confirm we can start with placeholders + later swap).
- Approve whether hero video remains looping (recommended) while background videos are scroll-scrubbed.
- Start Phase 1 POC implementation and do not proceed until scrubbing is verified.

## 4) Success Criteria
- “Il nostro lavoro” shows **5 image tiles** (includes **Marketing**) and retains pinned horizontal scroll.
- **hex2–hex5** are used **only** as **scroll-scrubbed section backgrounds** (no loop autoplay).
- Sections animate in on scroll with a premium, minimal aesthetic (Apple-like) and interactive feel (Lusion-like).
- Smooth scrolling works (Lenis) without breaking ScrollTrigger pin/scrub.
- Lighthouse performance stays strong (target 90+ on desktop) and no major accessibility regressions.
