import { useState, useEffect } from 'react'
import { getCompetences, getTechnologies } from '../api/api'
import { useLang } from '../i18n/useLang'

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
    <section id="services">
      <div className="header-intro-wrapper">
        <div className="header-container">
          <h1>{t.services.title}</h1>
        </div>
        <p className="intro">{t.services.intro}</p>
      </div>

      <div className="services-columns">
        <div className="services-container">
          <h2>{t.services.competences}</h2>
          {loadingC && <p className="loading-text">{t.services.loading}</p>}
          {errorC && <p className="error">{errorC}</p>}
          <ul className="competence-list">
            {competences.map(c => (
              <li key={c.id}><span className="list-marker">—</span>{c.nom}</li>
            ))}
          </ul>
        </div>

        <div className="services-container">
          <h2>{t.services.technologies}</h2>
          {loadingT && <p className="loading-text">{t.services.loading}</p>}
          {errorT && <p className="error">{errorT}</p>}
          <ul className="tech-list">
            {technologies.map(tech => (
              <li key={tech.id}><span className="list-marker">—</span>{tech.nom}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}