import { useEffect, useState } from 'react'
import { useLang } from '../../i18n/useLang'
import styles from './BackToTop.module.css'

// Flèche fixe en bas à droite pour remonter en haut de la page.
// Elle n'apparaît qu'une fois l'accueil dépassé, pour ne pas encombrer le premier écran.
export default function BackToTop() {
  const { t } = useLang()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTop = () => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <button
      type="button"
      className={`${styles.button} ${visible ? styles.visible : ''}`}
      onClick={goTop}
      aria-label={t.footer.backToTop}
      tabIndex={visible ? 0 : -1}
    >
      <span aria-hidden="true">↑</span>
    </button>
  )
}
