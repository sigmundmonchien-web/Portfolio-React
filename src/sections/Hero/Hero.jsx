import { useLang } from '../../i18n/useLang'
import portraitHalftone from '../../assets/portrait-halftone.png'
import styles from './Hero.module.css'

// Petits cadres décoratifs autour du portrait (maquette Nocturne) : purement visuels
const CROPS = [
  { word: 'like', className: styles.cropTopRight, accent: true },
  { word: 'a', className: styles.cropMidRight, alt: true },
  { word: 'dream', className: styles.cropBottomLeft },
]

export default function Hero() {
  const { t } = useLang()

  return (
    <section id="top" className={styles.hero}>
      <div className={styles.vignette}></div>
      <div className={`wrap ${styles.grid}`}>

        <div className={styles.col}>
          <div className={`eyebrow ${styles.eyebrowRow}`}>
            <span className={styles.rule}></span>
            {t.hero.eyebrow}
          </div>
          <h1 className={styles.title}>
            Suzon<br />
            <span className="serif-i accent">Alberty</span>
          </h1>
          <p className={styles.lede}>{t.hero.lede}</p>
          <div className={styles.btnRow}>
            <a href="#work" className="btn btn--solid">{t.hero.ctaWork}</a>
            <a href="#contact" className="btn btn--ghost">{t.hero.ctaContact}</a>
          </div>
          <ul className={styles.stack}>
            {t.hero.stack.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        </div>

        <div className={styles.figframe}>
          <div className={styles.figframeInner}>
            <div className={`bloom ${styles.bloomA}`}></div>
            <div className={`bloom ${styles.bloomB}`}></div>
            <div className={`bloom ${styles.bloomC}`}></div>
            <img className={styles.photo} src={portraitHalftone} alt={t.hero.portraitAlt} />
            <div className="dots"></div>
            <div className={`dots ${styles.dotsDark}`}></div>
            <div className={styles.label}>fig.01 / bloom</div>
          </div>
          <div className={styles.figframeRule}></div>

          {CROPS.map(({ word, className, accent, alt }) => (
            <div key={word} className={`${styles.crop} ${className}`} aria-hidden="true">
              <div className={`${styles.cropWord} ${accent ? 'accent' : ''}`}>{word}</div>
              <div className={`${styles.cropTile} ${alt ? styles.cropTileAlt : ''}`}></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
