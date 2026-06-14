import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll-scrubbed video background.
 * The video does NOT autoplay loop; its currentTime is driven by scroll progress
 * of the given triggerRef (defaults to the parent .section).
 *
 * If the video fails to load (e.g. 403 / CORS / unavailable), a beautiful
 * animated gradient fallback is shown instead, so the section stays cinematic.
 *
 * Props:
 *   src: video URL
 *   triggerRef: ref to the section that defines the scroll range
 *   start / end: ScrollTrigger anchors (defaults cover the whole section)
 *   tint: 'aqua' | 'blue' | 'teal' | 'mix' (used for the fallback gradient)
 */
export default function SectionVideoBg({
  src,
  triggerRef,
  start = "top bottom",
  end = "bottom top",
  tint = "mix",
}) {
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    const trigger = triggerRef?.current || wrapRef.current?.parentElement;
    if (!vid || !trigger) return;

    let duration = 0;
    let st = null;
    let raf = 0;
    let targetTime = 0;
    let cancelled = false;

    const lerp = (a, b, t) => a + (b - a) * t;

    const updateLoop = () => {
      if (cancelled) return;
      if (duration > 0) {
        const diff = targetTime - vid.currentTime;
        if (Math.abs(diff) > 0.025) {
          try {
            vid.currentTime = lerp(vid.currentTime, targetTime, 0.2);
          } catch (_) { /* ignore */ }
        }
      }
      raf = requestAnimationFrame(updateLoop);
    };

    const onMeta = () => {
      duration = vid.duration || 0;
      try { vid.pause(); } catch (_) { /* noop */ }
      st = ScrollTrigger.create({
        trigger,
        start,
        end,
        scrub: 0.6,
        onUpdate: (self) => {
          if (!duration) return;
          targetTime = Math.max(0, Math.min(duration - 0.05, self.progress * duration));
        },
      });
      raf = requestAnimationFrame(updateLoop);
    };

    const onError = () => setFailed(true);

    vid.addEventListener("loadedmetadata", onMeta, { once: true });
    vid.addEventListener("error", onError, { once: true });

    // Coerce loading on iOS / Safari
    const tryLoad = async () => {
      try {
        await vid.play();
        vid.pause();
      } catch (_) { /* ignore */ }
    };
    tryLoad();

    // Set failed if not loaded within 6s
    const timeoutId = setTimeout(() => {
      if (!duration) setFailed(true);
    }, 6000);

    return () => {
      cancelled = true;
      clearTimeout(timeoutId);
      cancelAnimationFrame(raf);
      if (st) st.kill();
      if (vid) {
        vid.removeEventListener("loadedmetadata", onMeta);
        vid.removeEventListener("error", onError);
      }
    };
  }, [src, triggerRef, start, end]);

  return (
    <div className={`section-bg tint-${tint}`} ref={wrapRef} aria-hidden="true">
      {!failed && src ? (
        <video
          ref={videoRef}
          src={src}
          muted
          playsInline
          preload="auto"
          crossOrigin="anonymous"
        />
      ) : (
        <div className="section-bg-fallback" />
      )}
    </div>
  );
}
