import { useState } from 'react'
import { sendMessage } from '../../api/client'
import { useLang } from '../../i18n/useLang'
import styles from './Contact.module.css'

const EMPTY_FORM = { nom: '', email: '', message: '', website: '' }

// Mêmes règles que l'API (MessageManager::validate) : on prévient avant d'envoyer,
// mais c'est toujours le serveur qui a le dernier mot.
const LIMITS = { nom: 100, email: 255, messageMin: 10, messageMax: 5000 }

function validate(form, t) {
  const errors = {}
  if (!form.nom.trim() || form.nom.trim().length > LIMITS.nom) errors.nom = t.contact.errorName
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = t.contact.errorEmail
  const length = form.message.trim().length
  if (length < LIMITS.messageMin || length > LIMITS.messageMax) errors.message = t.contact.errorMessage
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [touched, setTouched] = useState({})
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState(null) // null | 'success' | 'error'
  const [serverError, setServerError] = useState({ message: '', details: [] })
  const { t } = useLang()

  const errors = validate(form, t)
  const showError = (field) => touched[field] && errors[field]

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const handleBlur = (e) => setTouched({ ...touched, [e.target.name]: true })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setTouched({ nom: true, email: true, message: true })
    if (Object.keys(errors).length > 0) return

    setSending(true)
    setStatus(null)
    try {
      await sendMessage(form)
      setStatus('success')
      setForm(EMPTY_FORM)
      setTouched({})
    } catch (err) {
      setStatus('error')
      setServerError({
        message:
          err.status === 429 ? t.contact.errorTooMany
          : err.status === 0 ? t.contact.errorNetwork
          : `${t.contact.errorSend} ${err.message}`,
        details: err.details ?? [],
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className={styles.bloom} aria-hidden="true"></div>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.head}>
          <div className="eyebrow">{t.contact.eyebrow}</div>
          <h2 className={styles.title}>
            {t.contact.titleStart}<span className="serif-i accent">{t.contact.titleEm}</span>{t.contact.titleEnd}
          </h2>
          <p className={styles.lede}>{t.contact.lede}</p>
          <div className={styles.btnRow}>
            <a href="mailto:alberty_s@live.be" className="btn btn--solid">alberty_s@live.be</a>
            <a href="https://github.com/sigmundmonchien-web" className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/suzon-alberty" className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className={styles.formWrap}>
          <p className={styles.formIntro}>{t.contact.formIntro}</p>
          <form onSubmit={handleSubmit} noValidate className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="nom">{t.contact.name}</label>
              <input
                id="nom" name="nom" type="text" maxLength={LIMITS.nom}
                value={form.nom} onChange={handleChange} onBlur={handleBlur}
                className={showError('nom') ? styles.invalid : ''}
                aria-invalid={Boolean(showError('nom'))}
                autoComplete="name"
              />
              {showError('nom') && <span className={styles.fieldError}>{errors.nom}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="email">{t.contact.email}</label>
              <input
                id="email" name="email" type="email" maxLength={LIMITS.email}
                value={form.email} onChange={handleChange} onBlur={handleBlur}
                className={showError('email') ? styles.invalid : ''}
                aria-invalid={Boolean(showError('email'))}
                autoComplete="email"
              />
              {showError('email') && <span className={styles.fieldError}>{errors.email}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="message">{t.contact.message}</label>
              <textarea
                id="message" name="message" rows="5" maxLength={LIMITS.messageMax}
                value={form.message} onChange={handleChange} onBlur={handleBlur}
                className={showError('message') ? styles.invalid : ''}
                aria-invalid={Boolean(showError('message'))}
              />
              {showError('message') && <span className={styles.fieldError}>{errors.message}</span>}
            </div>

            {/* Pot de miel anti-spam : invisible pour un humain, un robot le remplit */}
            <div style={{ position: 'absolute', left: '-10000px' }} aria-hidden="true">
              <label htmlFor="website">Ne pas remplir</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off"
                     value={form.website} onChange={handleChange} />
            </div>

            <button className="btn btn--solid" type="submit" disabled={sending}>
              {sending ? t.contact.sending : t.contact.send}
            </button>
          </form>

          <div aria-live="polite">
            {status === 'success' && (
              <p className={`${styles.alert} ${styles.alertSuccess}`}>{t.contact.success}</p>
            )}
            {status === 'error' && (
              <div className={`${styles.alert} ${styles.alertDanger}`}>
                <p>{serverError.message}</p>
                {serverError.details.length > 0 && (
                  <ul>{serverError.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
