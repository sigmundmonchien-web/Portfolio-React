import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AboutMe from './pages/AboutMe'
import Portfolio from './pages/Portfolio'
import Services from './pages/Services'
import Contact from './pages/Contact'
import PageTitle from './components/PageTitle'  
import NotFound from './pages/NotFound'
import ScrollToTop from './components/ScrollToTop'

function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    if (isHome) {
      document.body.classList.add('page-home')
    } else {
      document.body.classList.remove('page-home')
    }
  }, [isHome])

  return (
    <>
      <Navbar />
      <PageTitle />
      <ScrollToTop />
      {isHome && (
        <div className="hero-bg">
          <img src="/portfolio-react/fondbleu.png" alt="" />
        </div>
      )}
      <main className={isHome ? '' : 'main-container'}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename='/portfolio-react'>
      <Routes>
        <Route path="/*" element={<Layout />} />
      </Routes>
    </BrowserRouter>
  )
}