import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STATS = [
  { count: 5, sfx: "+", lbl: "Anni di esperienza" },
  { count: 60, sfx: "+", lbl: "Progetti completati" },
  { count: 12, sfx: "", lbl: "Tecnologie core" },
  { count: 100, sfx: "%", lbl: "Clienti soddisfatti" },
];

export default function StatsBar() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const numEls = root.querySelectorAll(".stat-num");

    const ctx = gsap.context(() => {
      numEls.forEach((el, i) => {
        const target = STATS[i].count;
        const sfx = STATS[i].sfx;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 80%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(obj.v) + sfx;
          },
        });
      });
      gsap.fromTo(
        root,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: root, start: "top 90%" },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div className="stats" ref={ref} data-testid="stats-bar">
      {STATS.map((s, i) => (
        <div className="stat" key={i}>
          <div className="stat-num">0</div>
          <div className="stat-lbl">{s.lbl}</div>
        </div>
      ))}
    </div>
  );
}
