import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section id="notfound" style={{ textAlign: 'center', padding: '5rem 2rem' }}>
      <h1>404</h1>
      <p>Cette page n'existe pas.</p>
      <Link to="/" className="btn" style={{ marginTop: '2rem' }}>
        Retour à l'accueil
      </Link>
    </section>
  )
}