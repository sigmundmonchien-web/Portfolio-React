import { getCompetences } from '../../api/client'
import { useApiData } from '../../api/useApiData'
import { useLang } from '../../i18n/useLang'
import TagList from '../../components/TagList/TagList'
import styles from './Skills.module.css'

// a., b., c. … comme dans la maquette
const index = (i) => `${String.fromCharCode(97 + (i % 26))}.`

export default function Skills() {
  const { t, lang } = useLang()
  const { data: competences, loading, error } = useApiData(getCompetences, lang)

  return (
    <section id="skills" className="section">
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head}>
          <div className="eyebrow">{t.skills.eyebrow}</div>
          <h2 className={styles.title}>
            {t.skills.titleStart}<span className="serif-i">{t.skills.titleEm}</span>{t.skills.titleEnd}
          </h2>
        </div>

        {!competences && loading && <p className={styles.status}>{t.skills.loading}</p>}
        {!competences && error && <p className={styles.status}>{t.skills.error}</p>}

        {competences && (
          <div className={styles.grid}>
            {competences.map((competence, i) => (
              <article key={competence.id} className={styles.card}>
                <span className={styles.idx}>{index(i)}</span>
                <h3>{competence.nom}</h3>
                {competence.description && <p>{competence.description}</p>}
                <TagList items={competence.technologies.map((tech) => tech.nom)} />
              </article>
            ))}
          </div>
        )}

        <p className={styles.note}>{t.skills.note}</p>
      </div>
    </section>
  )
}
