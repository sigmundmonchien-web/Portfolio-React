import { useRef } from 'react'
import { useLang } from '../../i18n/useLang'
import MouseRipple from '../../components/MouseRipple/MouseRipple'
import Typewriter from '../../components/Typewriter/Typewriter'
import portraitHalftone from '../../assets/portrait-halftone.png'
import flowerDaisy from '../../assets/flower-daisy.png'
import flowerSprig from '../../assets/flower-sprig.png'
import flowerLeaf from '../../assets/flower-leaf.png'
import styles from './Hero.module.css'

// Petits cadres autour du portrait : fleurs séchées façon herbier, en trame de points
const CROPS = [
  { src: flowerDaisy, className: styles.cropTopRight },
  { src: flowerSprig, className: styles.cropMidRight },
  { src: flowerLeaf, className: styles.cropBottomLeft },
]

export default function Hero() {
  const { t } = useLang()
  const heroRef = useRef(null)

  return (
    <section id="top" ref={heroRef} className={styles.hero}>
      <MouseRipple targetRef={heroRef} />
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
