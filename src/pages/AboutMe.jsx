import { useLang } from '../i18n/useLang'
import portraitHalftone from '../assets/portrait-halftone.png'
import styles from './AboutMe.module.css'

export default function AboutMe() {
  const { t } = useLang()
  return (
    <section id="aboutme" className={styles.about}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.text}>
          <div className="eyebrow">{t.about.eyebrow}</div>
          <h2 className={styles.title}>{t.about.title}</h2>
          <div className={styles.body}>
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
          </div>
          <p className={styles.hobbies}>{t.about.hobbies}</p>
        </div>
        <div className={styles.photoFrame}>
          <img src={portraitHalftone} alt="Photo de Suzon Alberty" className={styles.photo} />
        </div>
      </div>
    </section>
  )
}
