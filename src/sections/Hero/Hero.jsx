import { useEffect, useRef } from 'react'
import { useLang } from '../../i18n/useLang'
import MouseRipple from '../../components/MouseRipple/MouseRipple'
import Typewriter from '../../components/Typewriter/Typewriter'
import portraitHalftone from '../../assets/portrait-halftone.png'
import flowerDaisy from '../../assets/flower-daisy.png'
import flowerSprig from '../../assets/flower-sprig.png'
import flowerLeaf from '../../assets/flower-leaf.png'
import styles from './Hero.module.css'

// Petits cadres autour du portrait : fleurs séchées façon herbier, en trame de points
const CROPS = [
  { src: flowerDaisy, className: styles.cropTopRight },
  { src: flowerSprig, className: styles.cropMidRight },
  { src: flowerLeaf, className: styles.cropBottomLeft },
]

// Le cadre du portrait s'incline légèrement vers la souris : les fleurs passent devant, la photo glisse derrière.
// Désactivé sur écran tactile et si le visiteur a demandé moins d'animations.
function useTilt(areaRef, frameRef) {
  useEffect(() => {
    const area = areaRef.current
    const frame = frameRef.current
    if (!area || !frame) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    let raf = 0
    const set = (x, y) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        frame.style.setProperty('--px', x.toFixed(3))
        frame.style.setProperty('--py', y.toFixed(3))
      })
    }
    const onMove = (e) => {
      const r = frame.getBoundingClientRect()
      // position de la souris par rapport au centre du cadre, bornée entre -1 et 1
      const x = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2)))
      const y = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2)))
      set(x, y)
    }
    const onLeave = () => set(0, 0)

    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
    }
  }, [areaRef, frameRef])
}

export default function Hero() {
  const { t, lang } = useLang()
  const heroRef = useRef(null)
  const frameRef = useRef(null)
  useTilt(heroRef, frameRef)

  return (
    <section id="top" ref={heroRef} className={styles.hero}>
      <MouseRipple targetRef={heroRef} />
      <div className={styles.vignette}></div>
      <div className={`wrap ${styles.grid}`}>

        <div className={styles.col}>
          <div className={`eyebrow ${styles.eyebrowRow}`}>
            <span className={styles.rule}></span>
            {t.hero.eyebrow}
          </div>
          <h1 className={styles.title}>
            Suzon<br />
            <span className="serif-i accent">Alberty</span>
          </h1>
          <p className={styles.lede}>{t.hero.lede}</p>
          <div className={styles.btnRow}>
            <a href="#work" className="btn btn--solid">{t.hero.ctaWork}</a>
            <a href="#contact" className="btn btn--ghost">{t.hero.ctaContact}</a>
          </div>
          <ul className={styles.stack}>
            {t.hero.stack.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        </div>

        <div className={styles.figframe} ref={frameRef}>
          <div className={styles.figframeInner}>
            <div className={`bloom ${styles.bloomA}`}></div>
            <div className={`bloom ${styles.bloomB}`}></div>
            <div className={`bloom ${styles.bloomC}`}></div>
            <img className={styles.photo} src={portraitHalftone} alt={t.hero.portraitAlt} />
            <div className="dots"></div>
            <div className={`dots ${styles.dotsDark}`}></div>
            <Typewriter key={lang} className={styles.label} text={t.hero.figLabel} delay={700} />
          </div>
          <div className={styles.figframeRule}></div>

          {CROPS.map(({ src, className }) => (
            <div key={src} className={`${styles.crop} ${className}`} aria-hidden="true">
              <img src={src} alt="" className={styles.cropPhoto} loading="lazy" />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
