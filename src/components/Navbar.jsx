import { NavLink, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useLang } from '../i18n/useLang'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [hovered, setHovered] = useState(false)
  const { lang, toggle, t } = useLang()

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const handleScroll = () => setHidden(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isVisible = !hidden || hovered

  return (
    <>
      <div
        style={{
          position: 'fixed', top: 0, left: 0,
          width: '100%', height: '20px', zIndex: 1001,
          pointerEvents: hidden ? 'auto' : 'none'
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <header
        onMouseLeave={() => setHovered(false)}
        style={{
          position: 'fixed', top: 0, left: 0, width: '100%',
          transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.3s ease',
          zIndex: 1000,
        }}
      >
        <div className="header-inner">
          <NavLink to="/" className="mylogo">
            <img src="/portfolio-react/logo-initiales.svg" alt="Logo de Suzon Alberty" />
          </NavLink>

          <input
            type="checkbox"
            id="menu-toggle"
            className="menu-toggle"
            checked={menuOpen}
            onChange={() => setMenuOpen(!menuOpen)}
          />
          <label htmlFor="menu-toggle" className="hamburger" aria-label="Menu mobile">
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
            <span className="hamburger-line"></span>
          </label>

          <nav>
            <ul>
              <li><NavLink to="/" end onClick={closeMenu}>{t.nav.home}</NavLink></li>
              <li><NavLink to="/about" onClick={closeMenu}>{t.nav.about}</NavLink></li>
              <li><NavLink to="/portfolio" onClick={closeMenu}>{t.nav.portfolio}</NavLink></li>
              <li><NavLink to="/services" onClick={closeMenu}>{t.nav.services}</NavLink></li>
              <li><NavLink to="/contact" onClick={closeMenu}>{t.nav.contact}</NavLink></li>
            </ul>
          </nav>

          <button className="lang-toggle" onClick={toggle} aria-label="Changer de langue">
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>
      </header>
    </>
  )
}