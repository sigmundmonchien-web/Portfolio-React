import { useState, useEffect } from 'react'
import { getProjects } from '../api/api'
import { useLang } from '../i18n/useLang'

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
    <section id="portfolio">
      <div className="portfolio-text-block">
        <h1>{t.portfolio.title} <em>{t.portfolio.titleEm}</em></h1>
        <div className="portfolio-text-content">
          <p className="intro">{t.portfolio.intro}</p>
          <p className="conclusion">{t.portfolio.conclusion}</p>
        </div>
      </div>

      <div className="portfolio-sections">
        {loading && (
          <div className="loading-state">
            <span className="loading-dot"></span>
            <span className="loading-dot"></span>
            <span className="loading-dot"></span>
          </div>
        )}
        {error && <p className="error">{error}</p>}
        {!loading && !error && projects.length === 0 && (
          <p className="empty-state">{t.portfolio.empty}</p>
        )}
        {projects.map(project => (
          <div className="project-card" key={project.id}>
            {project.image
              ? <img
                  className="project-card-image"
                  src={IMAGE_BASE + encodeURIComponent(project.image)}
                  alt={`${project.titre}`}
                />
              : <div className="project-card-image-placeholder">{t.portfolio.noImage}</div>
            }
            <div className="project-card-body">
              <h2>{project.titre}</h2>
              <p>{project.description}</p>
              {project.technologies?.length > 0 && (
                <div className="project-card-techs">
                  {project.technologies.map(tech => (
                    <span className="tech-tag" key={tech.id}>{tech.nom}</span>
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