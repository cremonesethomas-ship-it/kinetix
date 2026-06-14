import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll-scrubbed video background.
 *
 * Always renders both an animated gradient fallback (visible behind) AND a video
 * (fades in once metadata loads). The video's currentTime is driven by scroll
 * progress \u2014 it never plays on its own.
 *
 * Props:
 *   src        : video URL
 *   triggerRef : ref to the section that defines the scroll range
 *   start/end  : ScrollTrigger anchors
 *   tint       : 'aqua' | 'blue' | 'teal' | 'mix'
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
  const [ready, setReady] = useState(false);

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
        if (Math.abs(diff) > 0.04) {
          try {
            vid.currentTime = lerp(vid.currentTime, targetTime, 0.18);
          } catch (_) { /* ignore seek errors */ }
        }
      }
      raf = requestAnimationFrame(updateLoop);
    };

    const onMeta = () => {
      duration = vid.duration || 0;
      try { vid.pause(); } catch (_) { /* noop */ }
      setReady(true);
      if (st) st.kill();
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
    };

    vid.addEventListener("loadedmetadata", onMeta);
    raf = requestAnimationFrame(updateLoop);

    // Try to coerce loading on iOS / Safari
    const tryLoad = async () => {
      try { await vid.play(); vid.pause(); } catch (_) { /* ignore */ }
    };
    tryLoad();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      if (st) st.kill();
      if (vid) vid.removeEventListener("loadedmetadata", onMeta);
    };
  }, [src, triggerRef, start, end]);

  return (
    <div className={`section-bg tint-${tint}`} ref={wrapRef} aria-hidden="true">
      {/* Always-visible animated gradient (also a graceful fallback) */}
      <div className="section-bg-fallback" />
      {/* Video sits on top; fades in once metadata is loaded */}
      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        preload="auto"
        className={`section-bg-video ${ready ? "is-ready" : ""}`}
      />
    </div>
  );
}
