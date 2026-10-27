import { useLang } from '../../i18n/useLang'
import styles from './About.module.css'

export default function About() {
  const { t } = useLang()
  const { about } = t

  return (
    <section id="about" className="section">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.head}>
          <div className="eyebrow">{about.eyebrow}</div>
          <h2 className={styles.title}>
            {about.titleStart}<span className="serif-i accent">{about.titleEm}</span>{about.titleEnd}
          </h2>
        </div>

        <div className={styles.body}>
          {about.paragraphs.map((paragraph) => <p key={paragraph.slice(0, 20)}>{paragraph}</p>)}
          <ul className={styles.chips}>
            {about.chips.map((chip) => <li key={chip} className="chip">{chip}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
