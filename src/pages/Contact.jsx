import { useState } from 'react'
import { sendMessage } from '../Api/Api'
import { useLang } from '../i18n/useLang'
import {  } from '../i18n/LanguageContext'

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
    <section id="contact">
      <div className="contact-container">
        <div className="contact-info">
          <h1>{t.contact.title}</h1>
          <p className="intro">{t.contact.intro}</p>
          <div className="contact-links">
            <div className="contact-link-item">
              <span className="contact-link-label">Email</span>
              <a href="mailto:alberty_s@live.be">alberty_s@live.be</a>
            </div>
            <div className="contact-link-item">
              <span className="contact-link-label">GitLab</span>
              <a href="https://git.bes-webdeveloper-seraing.be/alberty" target="_blank" rel="noreferrer">
                git.bes-webdeveloper-seraing.be/alberty
              </a>
            </div>
            <div className="contact-link-item">
              <span className="contact-link-label">Portfolio</span>
              <a href="https://alberty.bes-webdeveloper-seraing.be/portfolio-react" target="_blank" rel="noreferrer">
                https://alberty.bes-webdeveloper-seraing.be/portfolio-react
              </a>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <p className="form-intro">{t.contact.formIntro}</p>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="nom">{t.contact.name}</label>
              <input
                id="nom" name="nom" type="text"
                value={form.nom} onChange={handleChange} onBlur={handleBlur}
                className={touched.nom && !form.nom.trim() ? 'invalid' : ''}
                autoComplete="name"
              />
              {touched.nom && !form.nom.trim() && (
                <span className="field-error">{t.contact.errorName}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="email">{t.contact.email}</label>
              <input
                id="email" name="email" type="email"
                value={form.email} onChange={handleChange} onBlur={handleBlur}
                className={touched.email && !form.email.includes('@') ? 'invalid' : ''}
                autoComplete="email"
              />
              {touched.email && !form.email.includes('@') && (
                <span className="field-error">{t.contact.errorEmail}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="message">{t.contact.message}</label>
              <textarea
                id="message" name="message" rows="5"
                value={form.message} onChange={handleChange} onBlur={handleBlur}
                className={touched.message && !form.message.trim() ? 'invalid' : ''}
              />
              {touched.message && !form.message.trim() && (
                <span className="field-error">{t.contact.errorMessage}</span>
              )}
            </div>

            <button className="btn" type="submit" disabled={sending || !isValid}>
              {sending ? t.contact.sending : t.contact.send}
            </button>
          </form>

          {sentOk === true && <p className="alert alert-success">{t.contact.success}</p>}
          {sentOk === false && <p className="alert alert-danger">{t.contact.errorSend} {errorMsg}</p>}
        </div>
      </div>
    </section>
  )
}