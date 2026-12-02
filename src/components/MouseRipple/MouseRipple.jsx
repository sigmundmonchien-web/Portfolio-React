import { useEffect, useRef } from 'react'
import styles from './MouseRipple.module.css'

/*
 * Halo bleu et ondes de lumière qui suivent la souris, dessinés en WebGL.
 *   <MouseRipple targetRef={sectionRef} />
 * - Le canvas est posé sur le fond en "mix-blend-mode: screen" : le noir ne change rien,
 *   seule la lumière s'ajoute. Le fond de la section reste celui du CSS.
 * - Rien ne tourne au repos : l'animation démarre quand la souris entre
 *   et s'arrête une fois le halo éteint.
 * - Rien du tout sur écran tactile ou si le visiteur a demandé moins d'animations.
 */

const VERTEX = `
  attribute vec2 position;
  void main() { gl_Position = vec4(position, 0.0, 1.0); }
`

const FRAGMENT = `
  precision mediump float;
  uniform vec2 uRes;
  uniform vec2 uMouse;
  uniform float uTime;
  uniform float uHover;
  void main() {
    // coordonnées où 1 unité = la hauteur du canvas, pour des cercles bien ronds
    vec2 p = gl_FragCoord.xy / uRes.y;
    float d = length(p - uMouse / uRes.y);
    // halo bleu doux
    vec3 col = vec3(0.43, 0.56, 0.91) * exp(-d * 7.0) * 0.32;
    // ondes : cercles de lumière fins qui s'éloignent du curseur
    float ring = sin(d * 34.0 - uTime * 3.0) * exp(-d * 4.5);
    col += vec3(0.75, 0.80, 1.0) * pow(max(ring, 0.0), 3.0) * 0.12;
    gl_FragColor = vec4(col * uHover, 1.0);
  }
`

function createProgram(gl) {
  const compile = (type, source) => {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
  }
  const vs = compile(gl.VERTEX_SHADER, VERTEX)
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT)
  if (!vs || !fs) return null
  const program = gl.createProgram()
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

export default function MouseRipple({ targetRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const target = targetRef.current
    if (!canvas || !target) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false })
    if (!gl) return // pas de WebGL : on garde simplement le fond CSS
    const program = createProgram(gl)
    if (!program) return
    gl.useProgram(program)

    // un grand triangle qui couvre tout le canvas
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, 'position')
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

    const u = {
      res: gl.getUniformLocation(program, 'uRes'),
      mouse: gl.getUniformLocation(program, 'uMouse'),
      time: gl.getUniformLocation(program, 'uTime'),
      hover: gl.getUniformLocation(program, 'uHover'),
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5) // évite de faire chauffer les écrans très denses
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, hover: 0, target: 0 }
    let raf = 0
    let time = 0
    let last = 0

    const resize = () => {
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(u.res, canvas.width, canvas.height)
    }

    const frame = (now) => {
      time += Math.min((now - last) / 1000, 0.05)
      last = now
      mouse.x += (mouse.tx - mouse.x) * 0.1
      mouse.y += (mouse.ty - mouse.y) * 0.1
      mouse.hover += (mouse.target - mouse.hover) * 0.06
      gl.uniform2f(u.mouse, mouse.x, mouse.y)
      gl.uniform1f(u.time, time)
      gl.uniform1f(u.hover, mouse.hover)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      canvas.dataset.ready = 'true' // visible seulement une fois qu'il a vraiment dessiné
      // on s'arrête quand la souris est partie et que le halo s'est éteint
      raf = mouse.target === 0 && mouse.hover < 0.005 ? 0 : requestAnimationFrame(frame)
    }

    const start = () => {
      if (!raf && !document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const rect = canvas.getBoundingClientRect()
      mouse.tx = (e.clientX - rect.left) * dpr
      mouse.ty = (rect.bottom - e.clientY) * dpr // WebGL compte les y depuis le bas
      if (mouse.target === 0) { mouse.x = mouse.tx; mouse.y = mouse.ty }
      mouse.target = 1
      start()
    }
    const onLeave = () => { mouse.target = 0 }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    target.addEventListener('pointermove', onMove)
    target.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      target.removeEventListener('pointermove', onMove)
      target.removeEventListener('pointerleave', onLeave)
      delete canvas.dataset.ready
      // Pas de loseContext() ici : en développement, React démonte et remonte le composant
      // tout de suite, et le canvas récupérerait un contexte perdu (affiché en blanc).
    }
  }, [targetRef])

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true"></canvas>
}
