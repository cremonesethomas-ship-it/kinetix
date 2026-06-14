import { useRef } from "react";
import SectionVideoBg from "@/components/landing/SectionVideoBg";
import SplitText from "@/components/landing/SplitText";
import { VIDEOS } from "@/constants/media";

const VIDEO_BG = VIDEOS.services;

const SERVICES = [
  {
    n: "1",
    title: "Web Experiences",
    body: "Landing page cinematiche, micrositi immersivi, siti corporate con scroll storytelling. Non template — esperienze costruite sulla vostra identità.",
    tags: ["GSAP", "Three.js", "Next.js", "Netlify"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2" y="2" width="18" height="14" rx="2" />
        <path d="M7 20h8M11 16v4" />
      </svg>
    ),
    cls: "slide-l",
  },
  {
    n: "2",
    title: "Motion Design",
    body: "Animazioni UI, scroll effects, microinterazioni e transizioni di pagina. Il movimento racconta il vostro brand prima ancora che l'utente legga.",
    tags: ["GSAP", "Lottie", "Framer", "CSS"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M11 2L2 7l9 5 9-5-9-5z" />
        <path d="M2 12l9 5 9-5" />
        <path d="M2 17l9 5 9-5" />
      </svg>
    ),
    cls: "fade-up",
  },
  {
    n: "3",
    title: "3D & WebGL",
    body: "Scene Three.js, shader personalizzati, particle systems, ambienti 3D nel browser. Tecnologia da videogioco applicata al web marketing.",
    tags: ["Three.js", "GLSL", "R3F", "WebGPU"],
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" />
        <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    cls: "slide-r",
  },
];

export default function Services() {
  const sectionRef = useRef(null);

  return (
    <section id="services" className="section" ref={sectionRef} data-testid="services">
      <SectionVideoBg src={VIDEO_BG} triggerRef={sectionRef} tint="blue" />
      <div className="wrap">
        <div className="eyebrow fade-in">Servizi</div>
        <h2 className="section-h2 fade-up">
          <SplitText>Quello che</SplitText><br />
          <SplitText className="gr">costruiamo.</SplitText>
          <small>Dalla concept art al go-live — tutto in casa nostra.</small>
        </h2>
        <div className="srv-grid">
          {SERVICES.map((s) => (
            <article className={`srv-card ${s.cls}`} key={s.n}>
              <span className="srv-n">{s.n}</span>
              <div className="srv-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <div className="srv-tags">
                {s.tags.map((t) => (
                  <span className="srv-tag" key={t}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
