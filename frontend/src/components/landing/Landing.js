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

      // rv-split: per-letter reveal with stagger
      gsap.utils.toArray(".rv-split").forEach((root) => {
        const chars = root.querySelectorAll(".rv-char");
        if (!chars.length) return;
        gsap.to(chars, {
          y: "0%",
          rotate: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: { each: 0.025, from: "start" },
          scrollTrigger: { trigger: root, start: "top 88%" },
        });
      });
    });

    return () => ctx.revert();
  }, []);

  // Magnetic effect for primary CTAs
  useEffect(() => {
    const targets = document.querySelectorAll("[data-magnetic]");
    const handlers = [];
    targets.forEach((el) => {
      const onMove = (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(el, {
          x: x * 0.25,
          y: y * 0.25,
          duration: 0.4,
          ease: "power3.out",
        });
      };
      const onLeave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      };
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      handlers.push([el, onMove, onLeave]);
    });
    return () => {
      handlers.forEach(([el, m, l]) => {
        el.removeEventListener("mousemove", m);
        el.removeEventListener("mouseleave", l);
      });
    };
  }, []);

  // 3D tilt for reel tiles
  useEffect(() => {
    const tiles = document.querySelectorAll(".reel-item");
    const cleanups = [];
    tiles.forEach((tile) => {
      const tilt = tile.querySelector(".reel-tilt") || tile;
      const onMove = (e) => {
        const rect = tile.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(tilt, {
          rotateY: x * 8,
          rotateX: -y * 6,
          duration: 0.45,
          ease: "power3.out",
        });
      };
      const onLeave = () => {
        gsap.to(tilt, { rotateY: 0, rotateX: 0, duration: 0.8, ease: "power3.out" });
      };
      tile.addEventListener("mousemove", onMove);
      tile.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        tile.removeEventListener("mousemove", onMove);
        tile.removeEventListener("mouseleave", onLeave);
      });
    });
    return () => cleanups.forEach((c) => c());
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
