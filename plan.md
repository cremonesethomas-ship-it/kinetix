# plan.md (Updated)

## 1) Objectives
- Deliver a fully rebuilt **KINETIX.LAB** landing in **React + Tailwind** with premium **Apple-like** visual design and **Lusion-like** scroll-driven interactions.
- Ensure “Il nostro lavoro” is a **5-tile pinned horizontal reel** using **images only** (includes new **Marketing** tile).
- Use **hex2–hex5.mp4** as **section background videos** (not inside tiles), with **scroll-scrubbed** playback (forward/back with scroll) and **no loop autoplay**.
- Provide rich, tasteful **scroll entrance animations** (assembly/reveal effects) and maintain smoothness via **Lenis**.
- Add premium interaction polish: **SplitText per-letter reveals**, **magnetic CTAs**, **3D tilt** on tiles, **custom cursor**, and **scroll progress bar**.
- Centralize media references so the final export can be saved to a local folder and switched to `./hex*.mp4` easily.

## 2) Implementation Steps (phased)

### Phase 1 — Core POC (isolation): scroll-scrubbed background video + Lenis + ScrollTrigger
**Status: Completed (integrated directly into landing build)**

**What was validated/implemented**
- Scroll-driven video scrubbing using GSAP ScrollTrigger and `video.currentTime`.
- Smooth scrolling via Lenis integrated with ScrollTrigger updates.
- Readability overlays and cinematic grading.

**Notes**
- In the automated test environment (Playwright/Chromium), MP4 H.264 playback is unavailable due to codec constraints. Real browsers (Chrome/Safari/Edge/Firefox) will play the videos normally.

---

### Phase 2 — V1 App Development (landing rebuild)
**Status: Completed**

**Delivered scope**
- Replaced placeholder app content with the full landing composition.
- Built the landing as 9 components:
  - `Nav`, `Hero`, `StatsBar`, `WorkReel`, `Services`, `TechTiles`, `Process`, `Contact`, `Footer`.
- Implemented `SectionVideoBg`:
  - Background video is **scroll-scrubbed** via ScrollTrigger.
  - **No loop autoplay** for section background videos.
  - **Animated gradient fallback** is always rendered behind the video so the page stays cinematic even if video fails to load.
- Rebuilt “Il nostro lavoro”:
  - 5 image tiles: **Motion Design**, **WebGL Scenes**, **3D Experiences**, **Creative Code**, **Marketing**.
  - Horizontal pinned reel with dots/active state.
  - **Images only** in tiles.
- Added premium interactions:
  - `SplitText` component with per-letter reveals (`rv-split`, `rv-char`) on major headers.
  - Magnetic CTAs (`data-magnetic`) on hero + contact.
  - 3D tilt interaction on reel tiles.
  - Custom cursor + scroll progress bar.
- Added scroll entrance animations across sections:
  - `fade-up`, `slide-l`, `slide-r`, `scale-in`, `blur-in`, `rv-line`, `rv-split`.
- Styling/palette:
  - Dark gray base with **aqua/blue/teal** accents and gradient typography.
  - Apple-like typography/spacing and glassmorphism nav.

**Background video mapping (current)**
- `Hero` uses `hex1.mp4` (looping hero video; background sections are scrubbed).
- Background sections (scrubbed):
  - Reel → `hex2.mp4`
  - Services → `hex3.mp4`
  - TechTiles → `hex4.mp4`
  - Process → `hex5.mp4`

**Centralized media**
- Created `src/constants/media.js` to centralize all video URLs.
  - Easy local-folder swap: change to `./hex1.mp4` … `./hex5.mp4`.

---

### Phase 3 — Hardening + polish (production-friendly)
**Status: Partially complete (remaining optional hardening)**

**Already included (polish done in Phase 2)**
- Premium interaction layer (SplitText, magnetic, tilt, cursor, progress bar).
- Reduced motion CSS fallback behavior.
- Always-on fallback visuals behind videos.

**Remaining recommended hardening (optional, next)**
- Performance gating:
  - Add IntersectionObserver to only attach ScrollTriggers/video scrubbing when sections are near viewport.
  - Consider `preload="metadata"` for background videos + lazy start.
- Accessibility:
  - Ensure focus styles and keyboard navigation for pinned reel tiles.
  - Confirm reduced-motion mode disables scrubbing/pins and keeps content readable.
- Mobile-specific UX:
  - Validate iOS autoplay/inline constraints (muted + playsInline already present).
  - Tune pinned reel for small screens (already degrades to vertical stack <800px).

**Phase 3 testing**
- Real-browser validation (Chrome/Safari) for:
  - Background video scrubbing.
  - Pinning accuracy + Lenis sync.
  - Mobile behavior.

---

### Phase 4 — Optional enhancements (after approval)
- Stronger Lusion-like transitions:
  - Per-word/line kinetic typography (beyond per-letter)
  - Parallax depth layers on images
  - Section-to-section “scene change” transitions
- Asset upgrades:
  - Replace Unsplash placeholders with final brand imagery.
  - Add posters for videos (for instant first paint).
- SEO + deploy:
  - Meta tags, OpenGraph, structured data.
  - Static export instructions.

## 3) Next Actions
1. **User verification (real browser)**
   - Open the preview in Chrome/Safari and confirm:
     - Hero video plays.
     - Section backgrounds scrub forward/back with scroll (no looping).
2. **Local desktop folder export**
   - Place `hex1.mp4` … `hex5.mp4` in the same folder as the final exported site.
   - Update `src/constants/media.js` to:
     - `hero: "./hex1.mp4"`, `reel: "./hex2.mp4"`, `services: "./hex3.mp4"`, `tech: "./hex4.mp4"`, `process: "./hex5.mp4"`.
3. Optional refinements (only if desired)
   - Adjust animation intensity (more subtle or more dramatic).
   - Swap tile images with final assets.
   - Add Phase 3 performance gating if targeting mid/low-end devices.

## 4) Success Criteria
- “Il nostro lavoro” shows **5 image tiles** (includes **Marketing**) and retains pinned horizontal scroll.
- **hex2–hex5** are used **only** as **scroll-scrubbed section backgrounds** (no loop autoplay).
- Sections animate in on scroll with premium Apple-like aesthetic and Lusion-like motion design.
- Smooth scrolling works (Lenis) without breaking ScrollTrigger pin/scrub.
- Videos work in real browsers; test environment codec limitations are understood and do not block delivery.
- Media URLs are centralized for easy local-path swap during final export.
