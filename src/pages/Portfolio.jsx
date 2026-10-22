import { useState, useEffect } from 'react'
import { getProjects } from '../api/api'
import { useLang } from '../i18n/useLang'
import styles from './Portfolio.module.css'

const IMAGE_BASE = 'https://alberty.bes-webdeveloper-seraing.be/portfoliodynamique/admin/uploads/'

export default function Portfolio() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { t } = useLang()

  useEffect(() => {
    getProjects()
      .then(data => setProjects(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <section id="portfolio" className={styles.portfolio}>
      <div className={`wrap ${styles.head}`}>
        <div className={styles.headL}>
          <div className="eyebrow">{t.portfolio.eyebrow}</div>
          <h2 className={styles.title}>{t.portfolio.title} <em className={styles.titleEm}>{t.portfolio.titleEm}</em></h2>
        </div>
        <div className={styles.headR}>
          <p className={styles.intro}>{t.portfolio.intro}</p>
          <p className={styles.conclusion}>{t.portfolio.conclusion}</p>
        </div>
      </div>

      <div className={`wrap ${styles.grid}`}>
        {loading && (
          <div className={styles.loadingState}>
            <span className={styles.loadingDot}></span>
            <span className={styles.loadingDot}></span>
            <span className={styles.loadingDot}></span>
          </div>
        )}
        {error && <p className={styles.error}>{error}</p>}
        {!loading && !error && projects.length === 0 && (
          <p className={styles.emptyState}>{t.portfolio.empty}</p>
        )}
        {projects.map(project => (
          <div className={styles.card} key={project.id}>
            {project.image
              ? <img
                  className={styles.cardImage}
                  src={IMAGE_BASE + encodeURIComponent(project.image)}
                  alt={`${project.titre}`}
                />
              : <div className={styles.cardImagePlaceholder}>{t.portfolio.noImage}</div>
            }
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{project.titre}</h3>
              <p className={styles.cardDesc}>{project.description}</p>
              {project.technologies?.length > 0 && (
                <div className={styles.techs}>
                  {project.technologies.map(tech => (
                    <span className={styles.techTag} key={tech.id}>{tech.nom}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
