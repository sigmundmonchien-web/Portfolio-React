import { useState, useEffect } from 'react'
import { useLang } from '../../i18n/useLang'
import styles from './Navbar.module.css'

const SECTIONS = ['hero', 'aboutme', 'portfolio', 'services', 'contact']

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [active, setActive] = useState('hero')
  const { lang, toggle, t } = useLang()

  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const handleScroll = () => setHidden(window.scrollY > 80)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean)
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const isVisible = !hidden || hovered

  const linkClass = (id) =>
    `${styles.navLink} ${active === id ? styles.navLinkActive : ''}`

  return (
    <>
      <div
        className={styles.hoverZone}
        style={{ pointerEvents: hidden ? 'auto' : 'none' }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      />
      <header
        className={styles.header}
        onMouseLeave={() => setHovered(false)}
        style={{ transform: isVisible ? 'translateY(0)' : 'translateY(-100%)' }}
      >
        <div className={`wrap ${styles.inner}`}>
          <a href="#hero" className={styles.monogram}>
            <img src="/portfolio-react/logo-initiales.svg" alt="Logo de Suzon Alberty" />
          </a>

          <input
            type="checkbox"
            id="menu-toggle"
            className={styles.menuToggle}
            checked={menuOpen}
            onChange={() => setMenuOpen(!menuOpen)}
          />
          <label htmlFor="menu-toggle" className={styles.hamburger} aria-label="Menu mobile">
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
          </label>

          <nav className={styles.links}>
            <a href="#hero" onClick={closeMenu} className={linkClass('hero')}>{t.nav.home}</a>
            <a href="#aboutme" onClick={closeMenu} className={linkClass('aboutme')}>{t.nav.about}</a>
            <a href="#portfolio" onClick={closeMenu} className={linkClass('portfolio')}>{t.nav.portfolio}</a>
            <a href="#services" onClick={closeMenu} className={linkClass('services')}>{t.nav.services}</a>
            <a href="#contact" onClick={closeMenu} className={styles.cta}>{t.nav.contact}</a>
          </nav>

          <button className={styles.langToggle} onClick={toggle} aria-label="Changer de langue">
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>
      </header>
    </>
  )
}
