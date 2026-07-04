import { useLang } from '../i18n/useLang'

export default function AboutMe() {
  const { t } = useLang()
  return (
    <section id="aboutme">
      <div className="aboutme-text">
        <h1>{t.about.title}</h1>
        <p>{t.about.p1}</p>
        <p>{t.about.p2}</p>
        <p>{t.about.p3}</p>
        <p className="aboutme-hobbies">{t.about.hobbies}</p>
      </div>
      <div className="aboutme-photo">
        <img src="/portfolio-react/photoportfolio.png" alt="Photo de Suzon Alberty" />
      </div>
    </section>
  )
}