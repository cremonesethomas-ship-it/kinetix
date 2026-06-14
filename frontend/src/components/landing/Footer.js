export default function Footer() {
  return (
    <footer className="footer" data-testid="site-footer">
      <div>© {new Date().getFullYear()} KINETIX.LAB · We Code The Motion</div>
      <div className="footer-links">
        <a href="#hero">Top</a>
        <a href="#services">Servizi</a>
        <a href="#contact">Contatti</a>
      </div>
    </footer>
  );
}
