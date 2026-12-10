import { useLang } from '../../i18n/useLang'
import styles from './Footer.module.css'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className={styles.foot}>
      <div className={`wrap ${styles.inner}`}>
        <span>{t.footer.rights}</span>
        <div className={styles.links}>
          <a href="https://github.com/sigmundmonchien-web" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/suzon-alberty" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:alberty_s@live.be">Email</a>
          <a href="#top">{t.footer.top}</a>
        </div>
      </div>
    </footer>
  )
}
