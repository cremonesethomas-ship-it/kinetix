import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionVideoBg from "@/components/landing/SectionVideoBg";
import SplitText from "@/components/landing/SplitText";
import { VIDEOS } from "@/constants/media";

const VIDEO_BG = VIDEOS.tech;

const ROW_1 = [
  { t: "Three.js", hi: true }, { t: "GSAP 3" }, { t: "WebGL 2" },
  { t: "React Three Fiber", hi: true }, { t: "GLSL Shaders" }, { t: "ScrollTrigger" },
  { t: "Lenis", hi: true }, { t: "WebGPU" }, { t: "Three.js" },
  { t: "GSAP 3", hi: true }, { t: "WebGL 2" }, { t: "React Three Fiber" },
  { t: "GLSL Shaders", hi: true },
];
const ROW_2 = [
  { t: "Next.js" }, { t: "TypeScript", hi: true }, { t: "Tailwind CSS" },
  { t: "Framer Motion" }, { t: "Netlify", hi: true }, { t: "Vercel" },
  { t: "Figma" }, { t: "Node.js", hi: true }, { t: "Next.js" },
  { t: "TypeScript" }, { t: "Tailwind CSS", hi: true }, { t: "Framer Motion" },
  { t: "Netlify", hi: true },
];
const ROW_3 = [
  { t: "Particle Systems", hi: true }, { t: "Instanced Mesh" }, { t: "Post-Processing" },
  { t: "Blender", hi: true }, { t: "HDRI Lighting" }, { t: "Procedural Geo" },
  { t: "Morph Targets", hi: true }, { t: "Raymarching" }, { t: "Particle Systems", hi: true },
  { t: "Instanced Mesh" }, { t: "Post-Processing" }, { t: "Blender", hi: true },
  { t: "HDRI Lighting" },
];

export default function TechTiles() {
  const sectionRef = useRef(null);
  const r1 = useRef(null);
  const r2 = useRef(null);
  const r3 = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const trigger = {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 0.8,
      };
      gsap.fromTo(r1.current, { xPercent: 0 }, { xPercent: -25, ease: "none", scrollTrigger: trigger });
      gsap.fromTo(r2.current, { xPercent: -20 }, { xPercent: 5, ease: "none", scrollTrigger: trigger });
      gsap.fromTo(r3.current, { xPercent: 5 }, { xPercent: -22, ease: "none", scrollTrigger: trigger });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="tech" className="tech-section section" ref={sectionRef} data-testid="tech-tiles">
      <SectionVideoBg src={VIDEO_BG} triggerRef={sectionRef} tint="teal" />
      <div className="tech-intro">
        <div className="eyebrow fade-in">Stack tecnico</div>
        <h2 className="fade-up"><SplitText>Il nostro </SplitText><SplitText className="gr">arsenale.</SplitText></h2>
      </div>
      <div className="tiles-stack">
        <div className="tiles-row" ref={r1}>
          {ROW_1.map((c, i) => (
            <div className={`t-chip ${c.hi ? "hi" : ""}`} key={i}><span className="d" />{c.t}</div>
          ))}
        </div>
        <div className="tiles-row" ref={r2}>
          {ROW_2.map((c, i) => (
            <div className={`t-chip ${c.hi ? "hi" : ""}`} key={i}><span className="d" />{c.t}</div>
          ))}
        </div>
        <div className="tiles-row" ref={r3}>
          {ROW_3.map((c, i) => (
            <div className={`t-chip ${c.hi ? "hi" : ""}`} key={i}><span className="d" />{c.t}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
