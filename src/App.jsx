import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import BackToTop from './components/BackToTop/BackToTop'
import Hero from './sections/Hero/Hero'
import About from './sections/About/About'
import Skills from './sections/Skills/Skills'
import Work from './sections/Work/Work'
import Contact from './sections/Contact/Contact'

// Ordre de la maquette Nocturne : hero, à propos, compétences, projets, contact
export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <div className="grain" aria-hidden="true"></div>
    </>
  )
}
