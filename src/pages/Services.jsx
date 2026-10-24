import { useState, useEffect } from 'react'
import { getCompetences, getTechnologies } from '../api/client'
import { useLang } from '../i18n/useLang'
import styles from './Services.module.css'

export default function Services() {
  const [competences, setCompetences] = useState([])
  const [technologies, setTechnologies] = useState([])
  const [loadingC, setLoadingC] = useState(true)
  const [loadingT, setLoadingT] = useState(true)
  const [errorC, setErrorC] = useState(null)
  const [errorT, setErrorT] = useState(null)
  const { t } = useLang()

  useEffect(() => {
    getCompetences()
      .then(data => setCompetences(data))
      .catch(err => setErrorC(err.message))
      .finally(() => setLoadingC(false))

    getTechnologies()
      .then(data => setTechnologies(data))
      .catch(err => setErrorT(err.message))
      .finally(() => setLoadingT(false))
  }, [])

  return (
    <section id="services" className={`wrap ${styles.services}`}>
      <div className={styles.headerWrapper}>
        <div className="eyebrow">{t.services.eyebrow}</div>
        <div className={styles.headerContainer}>
          <h2 className={styles.title}>{t.services.title}</h2>
        </div>
        <p className={styles.intro}>{t.services.intro}</p>
      </div>

      <div className={styles.columns}>
        <div className={styles.card}>
          <h3 className={styles.cardTitle}>{t.services.competences}</h3>
          {loadingC && <p className={styles.loadingText}>{t.services.loading}</p>}
          {errorC && <p className={styles.error}>{errorC}</p>}
          <ul className={styles.list}>
            {competences.map(c => (
              <li key={c.id}><span className={styles.listMarker}>—</span>{c.nom}</li>
            ))}
          </ul>
        </div>

        <div className={styles.card}>
          <h3 className={styles.cardTitle}>{t.services.technologies}</h3>
          {loadingT && <p className={styles.loadingText}>{t.services.loading}</p>}
          {errorT && <p className={styles.error}>{errorT}</p>}
          <ul className={styles.list}>
            {technologies.map(tech => (
              <li key={tech.id}><span className={styles.listMarker}>—</span>{tech.nom}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
