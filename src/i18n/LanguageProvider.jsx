import { useState } from 'react'
import { LanguageContext } from './LanguageContext'
import { translations } from './translations'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('fr')
  const toggle = () => setLang(l => l === 'fr' ? 'en' : 'fr')
  const t = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  )
}