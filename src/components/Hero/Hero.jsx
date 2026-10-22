import { useLang } from '../../i18n/useLang'
import portraitHalftone from '../../assets/portrait-halftone.png'
import styles from './Hero.module.css'

export default function Hero() {
  const { t } = useLang()

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.vignette}></div>
      <div className={`wrap ${styles.grid}`}>

        <div className={styles.col}>
          <div className={`eyebrow ${styles.eyebrowRow}`}>
            <span className={styles.rule}></span>
            {t.home.eyebrow}
          </div>
          <h1 className={styles.title}>
            Suzon<br />
            <span className="serif-i accent">Alberty</span>
          </h1>
          <p className={styles.lede}>{t.home.subtitle}</p>
          <div className={styles.btnRow}>
            <a href="#portfolio" className="btn btn--solid">{t.home.cta}</a>
            <a href="#contact" className="btn btn--ghost">{t.home.contact}</a>
          </div>
        </div>

        <div className={styles.figframe}>
          <div className={styles.figframeInner}>
            <div className={`bloom ${styles.bloomA}`}></div>
            <div className={`bloom ${styles.bloomB}`}></div>
            <div className={`bloom ${styles.bloomC}`}></div>
            <img className={styles.photo} src={portraitHalftone} alt="Suzon Alberty" />
            <div className="dots"></div>
            <div className={`dots ${styles.dotsDark}`}></div>
            <div className={styles.label}>fig.01 / portrait</div>
          </div>
          <div className={styles.figframeRule}></div>
        </div>

      </div>
    </section>
  )
}
