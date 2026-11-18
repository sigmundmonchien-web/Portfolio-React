import { useLang } from '../../i18n/useLang'
import Typewriter from '../../components/Typewriter/Typewriter'
import portraitHalftone from '../../assets/portrait-halftone.png'
import portraitEyes from '../../assets/portrait-eyes.png'
import portraitFace from '../../assets/portrait-face.png'
import portraitMouth from '../../assets/portrait-mouth.png'
import styles from './Hero.module.css'

// Petits cadres autour du portrait : trois détails d'une autre photo, en trame de points
const CROPS = [
  { src: portraitEyes, className: styles.cropTopRight },
  { src: portraitFace, className: styles.cropMidRight },
  { src: portraitMouth, className: styles.cropBottomLeft },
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
            <Typewriter className={styles.label} text="fig.01 / bloom" delay={700} />
          </div>
          <div className={styles.figframeRule}></div>

          {CROPS.map(({ src, className }) => (
            <div key={src} className={`${styles.crop} ${className}`} aria-hidden="true">
              <img src={src} alt="" className={styles.cropPhoto} loading="lazy" />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
