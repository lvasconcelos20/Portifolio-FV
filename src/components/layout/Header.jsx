import { useState, useEffect } from 'react';
import { ThemeToggle } from '../ui/ThemeToggle';
import './Header.css';

const NAV_LINKS = [
  { href: '#projetos', label: 'Projetos' },
  { href: '#sobre',    label: 'Sobre' },
  { href: '#contato',  label: 'Contato' },
];

/**
 * Header — Navegação principal com suporte a scroll e mobile
 */
export function Header({ theme, onCycleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fecha menu ao redimensionar para desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = () => setMenuOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`} role="banner">
      <div className="container header__inner">
        {/* Logo / Nome */}
        <a href="#topo" className="header__logo" aria-label="Início — Portfólio de Felipe Vasconcelos">
          <span className="header__logo-bracket" aria-hidden="true">{'{'}</span>
          <span className="header__logo-name">Felipe</span>
          <span className="header__logo-accent">Vasconcelos</span>
          <span className="header__logo-bracket" aria-hidden="true">{'}'}</span>
        </a>

        {/* Navegação Desktop */}
        <nav className="header__nav" aria-label="Navegação principal">
          <ul className="header__nav-list" role="list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="header__nav-link">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <ThemeToggle theme={theme} onCycle={onCycleTheme} />

          {/* Botão menu mobile */}
          <button
            type="button"
            className="header__menu-btn"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="header__hamburger" aria-hidden="true">
              {menuOpen ? '✕' : '☰'}
            </span>
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <nav
        id="mobile-menu"
        className={`header__mobile-nav ${menuOpen ? 'header__mobile-nav--open' : ''}`}
        aria-label="Navegação mobile"
        aria-hidden={!menuOpen}
      >
        <ul className="header__mobile-list" role="list">
          {NAV_LINKS.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="header__mobile-link"
                onClick={handleNavClick}
                tabIndex={menuOpen ? 0 : -1}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
