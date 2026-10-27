import { useEffect, useState } from 'react'
import { LanguageContext } from './LanguageContext'
import { translations } from './translations'

const STORAGE_KEY = 'lang'

// Langue de départ : choix précédent du visiteur, sinon langue du navigateur (anglais si non francophone)
function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'fr' || saved === 'en') return saved
  } catch {
    // stockage indisponible (navigation privée…) : on ignore
  }
  return navigator.language?.toLowerCase().startsWith('fr') ? 'fr' : 'en'
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)
  const toggle = () => setLang((l) => (l === 'fr' ? 'en' : 'fr'))
  const t = translations[lang]

  // Langue du document (lecteurs d'écran, correcteurs) + titre et description de la page
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignoré
    }
  }, [lang, t])

  return (
    <LanguageContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  )
}
