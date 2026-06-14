import SplitText from "@/components/landing/SplitText";

export default function Contact() {
  return (
    <section id="contact" data-testid="contact">
      <div className="contact-glow" aria-hidden="true" />
      <h2 className="contact-h2 fade-up">
        <SplitText>Pronti a</SplitText><br />
        <SplitText className="gr">muoversi?</SplitText>
      </h2>
      <p className="contact-sub fade-up">
        Ogni progetto inizia con una conversazione. Raccontateci la vostra idea —
        il resto lo facciamo noi.
      </p>
      <a className="contact-btn fade-up" href="mailto:ciao@kinetix.lab" data-testid="contact-cta" data-magnetic>
        Inizia un progetto
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
