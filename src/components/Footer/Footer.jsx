import { useLang } from '../../i18n/useLang'
import styles from './Footer.module.css'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className={styles.foot}>
      <div className={`wrap ${styles.inner}`}>
        <p>{t.footer.rights}</p>
        <div className={styles.links}>
          <a href="https://git.bes-webdeveloper-seraing.be/alberty" target="_blank" rel="noreferrer">GitLab</a>
          <a href="mailto:alberty_s@live.be">Email</a>
        </div>
      </div>
    </footer>
  )
}
