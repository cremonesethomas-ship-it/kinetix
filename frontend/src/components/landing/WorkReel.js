import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionVideoBg from "@/components/landing/SectionVideoBg";
import SplitText from "@/components/landing/SplitText";
import { VIDEOS } from "@/constants/media";

const VIDEO_BG = VIDEOS.reel;

const TILES = [
  {
    n: "001",
    name: "Motion Design",
    cat: "Animation",
    // colorful motion / light trails / kinetic
    img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1600&q=80&auto=format&fit=crop",
  },
  {
    n: "002",
    name: "WebGL Scenes",
    cat: "Realtime 3D",
    // 3D neon abstract / cyberpunk render
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&q=80&auto=format&fit=crop",
  },
  {
    n: "003",
    name: "3D Experiences",
    cat: "Immersive",
    // futuristic 3d shapes / studio render
    img: "https://images.unsplash.com/photo-1633412802994-5c058f151b66?w=1600&q=80&auto=format&fit=crop",
  },
  {
    n: "004",
    name: "Creative Code",
    cat: "Generative",
    // generative art / code aesthetic
    img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1600&q=80&auto=format&fit=crop",
  },
  {
    n: "005",
    name: "Marketing",
    cat: "Brand & Growth",
    // marketing campaign / brand strategy
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=80&auto=format&fit=crop",
  },
];

export default function WorkReel() {
  const sectionRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return;

    let st;
    const setup = () => {
      const totalScroll = track.scrollWidth - window.innerWidth;
      // Skip horizontal scroll on small screens
      if (window.innerWidth <= 800 || totalScroll < 0) return;

      const tween = gsap.to(track, {
        x: -totalScroll,
        ease: "none",
      });

      st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${totalScroll}`,
        pin: pin,
        scrub: 0.6,
        animation: tween,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(
            TILES.length - 1,
            Math.floor(self.progress * TILES.length)
          );
          setActive(idx);
        },
      });
    };

    setup();
    const onResize = () => {
      if (st) st.kill();
      setup();
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (st) st.kill();
    };
  }, []);

  return (
    <section id="reel" ref={sectionRef} data-testid="work-reel">
      <div className="reel-pin" ref={pinRef}>
        <SectionVideoBg src={VIDEO_BG} triggerRef={sectionRef} tint="aqua" />
        <div className="reel-hd fade-up">
          <div className="eyebrow">Il nostro lavoro</div>
          <h2>
            <SplitText>Motion</SplitText><br />
            <SplitText className="gr">in azione.</SplitText>
          </h2>
        </div>

        <div className="reel-track" ref={trackRef}>
          {TILES.map((t, i) => (
            <div className="reel-item" key={t.n}>
              <div className="reel-tilt">
                <img src={t.img} alt={t.name} loading="lazy" />
                <div className="reel-label">
                  <div className="reel-n">{t.n}</div>
                  <div className="reel-name">{t.name}</div>
                  <div className="reel-cat">{t.cat}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reel-dots" aria-hidden="true">
          {TILES.map((_, i) => (
            <div key={i} className={`r-dot ${i === active ? "on" : ""}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
