import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const titles = {
  '/': 'Suzon Alberty | Accueil',
  '/about': 'Suzon Alberty | À propos',
  '/portfolio': 'Suzon Alberty | Portfolio',
  '/services': 'Suzon Alberty | Services',
  '/contact': 'Suzon Alberty | Contact',
}

export default function PageTitle() {
  const location = useLocation()

  useEffect(() => {
    document.title = titles[location.pathname] || 'Suzon Alberty | Portfolio'
  }, [location])

  return null
}