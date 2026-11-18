import { useEffect, useState } from 'react'
import styles from './Typewriter.module.css'

// Les visiteurs qui ont demandé moins d'animations voient le texte complet d'emblée
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/*
 * Texte qui s'écrit lettre par lettre, comme tapé à la machine, avec un curseur qui clignote.
 *   <Typewriter text="fig.01 / bloom" delay={600} speed={90} />
 * Le texte complet reste lisible par les lecteurs d'écran dès le départ (aria-label).
 */
export default function Typewriter({ text, delay = 600, speed = 90, className = '' }) {
  const [count, setCount] = useState(() => (prefersReducedMotion() ? text.length : 0))

  useEffect(() => {
    if (count >= text.length) return
    // première lettre après "delay", puis une lettre toutes les "speed" ms, avec un léger aléa de frappe
    const wait = count === 0 ? delay : speed + Math.random() * speed * 0.6
    const timer = setTimeout(() => setCount((c) => c + 1), wait)
    return () => clearTimeout(timer)
  }, [count, text, delay, speed])

  return (
    <span className={`${styles.typewriter} ${className}`} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, count)}</span>
      <span className={styles.caret} aria-hidden="true"></span>
    </span>
  )
}
