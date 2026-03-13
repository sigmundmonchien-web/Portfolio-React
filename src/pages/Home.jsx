import { Link } from 'react-router-dom'
import { useLang } from '../i18n/useLang'

export default function Home() {
  const { t } = useLang()
  return (
    <section id="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">{t.home.eyebrow}</p>
        <h1>Suzon Alberty</h1>
        <p className="hero-subtitle">{t.home.subtitle}</p>
        <div className="hero-actions">
          <Link to="/portfolio" className="btn">{t.home.cta}</Link>
          <Link to="/contact" className="home-link">{t.home.contact}</Link>
        </div>
      </div>
    </section>
  )
}