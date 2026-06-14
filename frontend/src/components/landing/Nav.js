import { useEffect, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -40, duration: 1.4 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`} data-testid="site-nav">
      <div className="nav-brand">
        <span className="nav-dot" />
        KINETIX<span style={{ color: "#5ad7ff" }}>.LAB</span>
      </div>
      <div className="nav-links">
        <a className="nav-link" href="#reel" onClick={(e) => handleClick(e, "reel")}>Lavori</a>
        <a className="nav-link" href="#services" onClick={(e) => handleClick(e, "services")}>Servizi</a>
        <a className="nav-link" href="#process" onClick={(e) => handleClick(e, "process")}>Processo</a>
        <a className="nav-link" href="#contact" onClick={(e) => handleClick(e, "contact")}>Contatti</a>
      </div>
      <a className="nav-cta" href="#contact" onClick={(e) => handleClick(e, "contact")}>Inizia</a>
    </nav>
  );
}
