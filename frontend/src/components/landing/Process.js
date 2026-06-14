import { useRef } from "react";
import SectionVideoBg from "@/components/landing/SectionVideoBg";
import SplitText from "@/components/landing/SplitText";
import { VIDEOS } from "@/constants/media";

const VIDEO_BG = VIDEOS.process;

const STEPS = [
  {
    n: "01",
    title: "Brief & Concept",
    body: "Una call di 30 minuti per capire cosa volete dire al mondo. Poi costruiamo un concept visivo prima ancora di scrivere una riga di codice.",
    badge: "Da 1 giorno",
  },
  {
    n: "02",
    title: "Design in movimento",
    body: "Niente wireframe statici. Il vostro prototipo nasce già animato — così quello che approvate è esattamente quello che ricevete.",
    badge: "Da 3 giorni",
  },
  {
    n: "03",
    title: "Build & Ottimizzazione",
    body: "Sviluppo performante, 90+ su Lighthouse, mobile-first. Gli effetti sono bellissimi e il sito carica in meno di 2 secondi.",
    badge: "1–4 settimane",
  },
  {
    n: "04",
    title: "Deploy & Supporto",
    body: "Live su Netlify o Vercel con CDN globale. Supporto post-lancio per 30 giorni incluso — perché i dettagli si vedono in produzione.",
    badge: "Ongoing",
  },
];

export default function Process() {
  const sectionRef = useRef(null);

  return (
    <section id="process" className="section" ref={sectionRef} data-testid="process">
      <SectionVideoBg src={VIDEO_BG} triggerRef={sectionRef} tint="mix" />
      <div className="wrap">
        <div className="eyebrow fade-in">Processo</div>
        <h2 className="section-h2 fade-up">
          <SplitText>Semplice,</SplitText><br />
          <SplitText className="gr">veloce, efficace.</SplitText>
        </h2>
        <div className="proc-list">
          {STEPS.map((s, i) => (
            <div className={`proc-row ${i % 2 === 0 ? "slide-l" : "slide-r"}`} key={s.n}>
              <div className="proc-n">{s.n}</div>
              <div className="proc-body">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
              <span className="proc-badge">{s.badge}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
