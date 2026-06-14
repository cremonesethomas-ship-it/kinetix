import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const HERO_VIDEO = "https://customer-assets.emergentagent.com/job_dc604480-8030-48ac-9d5b-e24027a9c853/artifacts/hex1.mp4";

export default function Hero() {
  const heroRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    let tl;
    const t = setTimeout(() => {
      tl = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.05 });
      tl.fromTo(
        ".hero-h1 .line span",
        { yPercent: 110 },
        { yPercent: 0, duration: 1.2, stagger: 0.14 }
      );
      tl.to(subRef.current, { opacity: 1, y: 0, duration: 1 }, "-=0.8");
      tl.to(ctaRef.current, { opacity: 1, y: 0, duration: 1 }, "-=0.7");
    }, 50);
    return () => {
      clearTimeout(t);
      if (tl) tl.kill();
    };
  }, []);

  return (
    <section id="hero" ref={heroRef}>
      {!videoFailed ? (
        <video
          src={HERO_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onError={() => setVideoFailed(true)}
        />
      ) : (
        <div className="hero-fallback" aria-hidden="true" />
      )}
      <div className="hero-ov" />
      <div className="hero-content">
        <div className="hero-badge">
          <span className="ping" />
          We Code The Motion
        </div>
        <h1 className="hero-h1" data-testid="hero-title">
          <span className="line"><span>KINETIX</span></span>
          <span className="line gr"><span>.LAB</span></span>
        </h1>
        <p className="hero-sub" ref={subRef}>
          Esperienze web cinematiche costruite con WebGL, Three.js e GSAP.
          Motion design che cattura — e converte.
        </p>
        <div className="hero-ctas" ref={ctaRef}>
          <a className="btn-p" href="#contact" data-testid="hero-cta-primary">Inizia un progetto</a>
          <a className="btn-g" href="#services" data-testid="hero-cta-secondary">Scopri i servizi</a>
        </div>
      </div>
      <div className="scroll-hint" aria-hidden="true">
        <span>scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
