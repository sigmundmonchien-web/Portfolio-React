import { getProjects } from '../../api/client'
import { useApiData } from '../../api/useApiData'
import { useLang } from '../../i18n/useLang'
import TagList from '../../components/TagList/TagList'
import styles from './Work.module.css'

// Couleurs des "blooms" quand un projet n'a pas d'image : variées d'un projet à l'autre
const BLOOM_VARIANTS = [styles.thumbA, styles.thumbB, styles.thumbC, styles.thumbD]

// Libellé de la vignette (fig.02 / hospitaliere) : le mot le plus long du titre, sans accents
const slug = (title) =>
  title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .reduce((longest, word) => (word.length > longest.length ? word : longest), '') || 'projet'

export default function Work() {
  const { t, lang } = useLang()
  const { data: projects, loading, error } = useApiData(getProjects, lang)

  return (
    <section id="work" className={`section ${styles.work}`}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head}>
          <div className={styles.headL}>
            <div className="eyebrow">{t.work.eyebrow}</div>
            <h2 className={styles.title}>
              {t.work.titleStart}<span className="serif-i">{t.work.titleEm}</span>{t.work.titleEnd}
            </h2>
          </div>
          {projects?.length > 0 && <span className={styles.count}>{t.work.count(projects.length)}</span>}
        </div>

        {!projects && loading && <p className={styles.status}>{t.work.loading}</p>}
        {!projects && error && <p className={styles.status}>{t.work.error}</p>}
        {projects?.length === 0 && <p className={styles.status}>{t.work.empty}</p>}

        {projects?.length > 0 && (
          <ol className={styles.list}>
            {projects.map((project, i) => (
              <li key={project.id} className={styles.project}>
                <span className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>

                <div className={`${styles.thumb} ${project.image_url ? '' : BLOOM_VARIANTS[i % BLOOM_VARIANTS.length]}`}>
                  {project.image_url ? (
                    <img src={project.image_url} alt={t.work.imageAlt(project.titre)} loading="lazy" />
                  ) : (
                    <>
                      <div className={`bloom ${styles.bloom1}`}></div>
                      <div className={`bloom ${styles.bloom2}`}></div>
                      <div className="dots"></div>
                    </>
                  )}
                  <span className={styles.label}>fig.{String(i + 2).padStart(2, '0')} / {slug(project.titre)}</span>
                </div>

                <div className={styles.body}>
                  <div className={styles.titleRow}>
                    <h3>{project.titre}</h3>
                    {project.badge && <span className="badge">{project.badge}</span>}
                  </div>
                  <p>{project.description}</p>
                  <TagList items={project.technologies.map((tech) => tech.nom)} />
                  {(project.lien_demo || project.lien_code) && (
                    <div className={styles.links}>
                      {project.lien_demo && (
                        <a href={project.lien_demo} target="_blank" rel="noopener noreferrer">{t.work.demo}</a>
                      )}
                      {project.lien_code && (
                        <a href={project.lien_code} target="_blank" rel="noopener noreferrer">{t.work.code}</a>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}

        <p className={styles.more}>
          {t.work.moreStart}
          <a href="https://github.com/sigmundmonchien-web/Portfolio-React" target="_blank" rel="noopener noreferrer">{t.work.moreLink}</a>
          {t.work.moreMiddle}
          <a href="https://github.com/sigmundmonchien-web" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          {t.work.moreEnd}
        </p>
      </div>
    </section>
  )
}
