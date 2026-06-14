import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import useLenisScroll from "@/hooks/useLenisScroll";
import Nav from "@/components/landing/Nav";
import Hero from "@/components/landing/Hero";
import StatsBar from "@/components/landing/StatsBar";
import WorkReel from "@/components/landing/WorkReel";
import Services from "@/components/landing/Services";
import TechTiles from "@/components/landing/TechTiles";
import Process from "@/components/landing/Process";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Landing() {
  useLenisScroll();
  const progressRef = useRef(null);
  const cursorOuter = useRef(null);
  const cursorInner = useRef(null);

  // Progress bar + custom cursor
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = (h.scrollTop || window.scrollY) / (h.scrollHeight - h.clientHeight);
      if (progressRef.current)
        progressRef.current.style.width = `${Math.max(0, Math.min(1, scrolled)) * 100}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Cursor
    const onMove = (e) => {
      if (cursorOuter.current) {
        cursorOuter.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
      if (cursorInner.current) {
        cursorInner.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };
    const onOver = (e) => {
      const t = e.target;
      if (t.closest("a, button, [data-cursor='hover']")) {
        document.body.classList.add("cur-hover");
      }
    };
    const onOut = (e) => {
      const t = e.target;
      if (t.closest("a, button, [data-cursor='hover']")) {
        document.body.classList.remove("cur-hover");
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
    };
  }, []);

  // Generic scroll reveal animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // fade-up
      gsap.utils.toArray(".fade-up").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray(".fade-in").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
        });
      });
      gsap.utils.toArray(".slide-l").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          x: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray(".slide-r").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          x: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray(".scale-in").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.utils.toArray(".blur-in").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          filter: "blur(0px)",
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });

      // rv-line: each .rv-line > * translates 0
      gsap.utils.toArray(".rv-line").forEach((line) => {
        const inner = line.children[0];
        if (!inner) return;
        gsap.to(inner, {
          y: "0%",
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: line, start: "top 90%" },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div id="progress-bar" ref={progressRef} />
      <div className="cur-outer" ref={cursorOuter} />
      <div className="cur-inner" ref={cursorInner} />

      <Nav />
      <Hero />
      <StatsBar />
      <WorkReel />
      <Services />
      <TechTiles />
      <Process />
      <Contact />
      <Footer />
    </>
  );
}
