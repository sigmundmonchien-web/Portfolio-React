import { useLang } from '../i18n/useLang'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-left">
          <p>{t.footer.rights}</p>
        </div>
        <div className="footer-right">
          <a href="https://git.bes-webdeveloper-seraing.be/alberty" target="_blank" rel="noreferrer">GitLab</a>
          <a href="mailto:alberty_s@live.be">Email</a>
        </div>
      </div>
    </footer>
  )
}