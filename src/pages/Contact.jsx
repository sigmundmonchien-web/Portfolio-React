import { useState } from 'react'
import { sendMessage } from '../Api/Api'
import { useLang } from '../i18n/useLang'
import styles from './Contact.module.css'

export default function Contact() {
  const [form, setForm] = useState({ nom: '', email: '', message: '' })
  const [touched, setTouched] = useState({})
  const [sending, setSending] = useState(false)
  const [sentOk, setSentOk] = useState(null)
  const [errorMsg, setErrorMsg] = useState('')
  const { t } = useLang()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleBlur = (e) => setTouched({ ...touched, [e.target.name]: true })
  const isValid = form.nom.trim() && form.email.includes('@') && form.message.trim()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isValid) return
    setSending(true)
    try {
      await sendMessage(form)
      setSentOk(true)
      setForm({ nom: '', email: '', message: '' })
      setTouched({})
    } catch (err) {
      setSentOk(false)
      setErrorMsg(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className={`wrap ${styles.contact}`}>
      <div className={styles.grid}>
        <div className={styles.info}>
          <div className="eyebrow">{t.contact.eyebrow}</div>
          <h2 className={styles.title}>{t.contact.title}</h2>
          <p className={styles.intro}>{t.contact.intro}</p>
          <div className={styles.links}>
            <div className={styles.linkItem}>
              <span className={styles.linkLabel}>Email</span>
              <a href="mailto:alberty_s@live.be">alberty_s@live.be</a>
            </div>
            <div className={styles.linkItem}>
              <span className={styles.linkLabel}>GitLab</span>
              <a href="https://git.bes-webdeveloper-seraing.be/alberty" target="_blank" rel="noreferrer">
                git.bes-webdeveloper-seraing.be/alberty
              </a>
            </div>
            <div className={styles.linkItem}>
              <span className={styles.linkLabel}>Portfolio</span>
              <a href="https://alberty.bes-webdeveloper-seraing.be/portfolio-react" target="_blank" rel="noreferrer">
                https://alberty.bes-webdeveloper-seraing.be/portfolio-react
              </a>
            </div>
          </div>
        </div>

        <div className={styles.formWrap}>
          <p className={styles.formIntro}>{t.contact.formIntro}</p>
          <form onSubmit={handleSubmit} noValidate className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="nom">{t.contact.name}</label>
              <input
                id="nom" name="nom" type="text"
                value={form.nom} onChange={handleChange} onBlur={handleBlur}
                className={touched.nom && !form.nom.trim() ? styles.invalid : ''}
                autoComplete="name"
              />
              {touched.nom && !form.nom.trim() && (
                <span className={styles.fieldError}>{t.contact.errorName}</span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="email">{t.contact.email}</label>
              <input
                id="email" name="email" type="email"
                value={form.email} onChange={handleChange} onBlur={handleBlur}
                className={touched.email && !form.email.includes('@') ? styles.invalid : ''}
                autoComplete="email"
              />
              {touched.email && !form.email.includes('@') && (
                <span className={styles.fieldError}>{t.contact.errorEmail}</span>
              )}
            </div>

            <div className={styles.field}>
              <label htmlFor="message">{t.contact.message}</label>
              <textarea
                id="message" name="message" rows="5"
                value={form.message} onChange={handleChange} onBlur={handleBlur}
                className={touched.message && !form.message.trim() ? styles.invalid : ''}
              />
              {touched.message && !form.message.trim() && (
                <span className={styles.fieldError}>{t.contact.errorMessage}</span>
              )}
            </div>

            <button className="btn btn--solid" type="submit" disabled={sending || !isValid}>
              {sending ? t.contact.sending : t.contact.send}
            </button>
          </form>

          {sentOk === true && <p className={`${styles.alert} ${styles.alertSuccess}`}>{t.contact.success}</p>}
          {sentOk === false && <p className={`${styles.alert} ${styles.alertDanger}`}>{t.contact.errorSend} {errorMsg}</p>}
        </div>
      </div>
    </section>
  )
}
