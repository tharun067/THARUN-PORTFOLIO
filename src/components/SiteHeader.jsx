import { useEffect, useRef, useState } from "react";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#approach", label: "Approach" },
  { href: "#journey", label: "Journey" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

const SiteHeader = ({ onOpenNavigator }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuToggleRef = useRef(null);

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveSection(`#${visible.target.id}`);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.4] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const closeMobileMenuAndFocusToggle = () => {
    setMenuOpen(false);
    menuToggleRef.current?.focus();
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Tharun Chava, home">
          <span className="brand-mark" aria-hidden="true">TC</span>
          <span className="brand-name">Tharun Chava</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={activeSection === link.href ? "nav-link is-active" : "nav-link"}
              aria-current={activeSection === link.href ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
          <button className="nav-ask" type="button" onClick={onOpenNavigator}>
            Ask about my work <span aria-hidden="true">↗</span>
          </button>
        </nav>

        <button
          ref={menuToggleRef}
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={menuOpen ? "mobile-nav is-open" : "mobile-nav"}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMobileMenuAndFocusToggle}
            aria-current={activeSection === link.href ? "location" : undefined}
          >
            {link.label}
          </a>
        ))}
        <button type="button" onClick={() => { closeMobileMenuAndFocusToggle(); onOpenNavigator(); }}>
          Ask about my work <span aria-hidden="true">↗</span>
        </button>
      </nav>
    </header>
  );
};

export default SiteHeader;
