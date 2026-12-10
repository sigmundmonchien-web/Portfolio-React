import { useState, useEffect } from 'react'
import { useLang } from '../../i18n/useLang'
import Logo from '../Logo/Logo'
import styles from './Navbar.module.css'

// Ordre des sections dans la page (pour surligner le lien de la section visible)
const SECTIONS = ['top', 'about', 'skills', 'work', 'contact']

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [active, setActive] = useState('top')
  const { lang, toggle, t } = useLang()

  const closeMenu = () => setMenuOpen(false)

  // La barre se cache quand on descend et réapparaît dès qu'on remonte un peu
  // (ou au survol du haut de l'écran). Elle reste toujours visible en haut de la page.
  useEffect(() => {
    let lastY = window.scrollY
    const handleScroll = () => {
      const y = window.scrollY
      if (y < 80) setHidden(false)
      else if (y > lastY + 6) setHidden(true) // descend
      else if (y < lastY - 6) setHidden(false) // remonte
      else return // petit mouvement : on ne change rien, et on garde la position de référence
      lastY = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    SECTIONS.map((id) => document.getElementById(id)).filter(Boolean).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const isVisible = !hidden || hovered || menuOpen

  const link = (id, label) => (
    <a
      href={`#${id}`}
      onClick={closeMenu}
      className={`${styles.navLink} ${active === id ? styles.navLinkActive : ''}`}
      aria-current={active === id ? 'true' : undefined}
    >
      {label}
    </a>
  )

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
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        style={{ transform: isVisible ? 'translateY(0)' : 'translateY(-100%)' }}
      >
        <div className={`wrap ${styles.inner}`}>
          <a href="#top" className={styles.monogram} aria-label="Suzon Alberty"><Logo className={styles.logo} /></a>

          <input
            type="checkbox"
            id="menu-toggle"
            className={styles.menuToggle}
            checked={menuOpen}
            onChange={() => setMenuOpen(!menuOpen)}
          />
          <label htmlFor="menu-toggle" className={styles.hamburger} aria-label={t.nav.menu} aria-expanded={menuOpen}>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
            <span className={styles.hamburgerLine}></span>
          </label>

          {/* Classe pilotée par l'état React : un sélecteur #id dans un module CSS serait renommé et ne marcherait pas */}
          <nav className={`${styles.links} ${menuOpen ? styles.linksOpen : ''}`}>
            {link('skills', t.nav.skills)}
            {link('work', t.nav.work)}
            {link('about', t.nav.about)}
            <a href="#contact" onClick={closeMenu} className={styles.cta}>{t.nav.contact}</a>
          </nav>

          <button className={styles.langToggle} onClick={toggle} aria-label={t.nav.switchLang} lang={lang === 'fr' ? 'en' : 'fr'}>
            {lang === 'fr' ? 'EN' : 'FR'}
          </button>
        </div>
      </header>
    </>
  )
}
