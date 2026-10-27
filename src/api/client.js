/*
 * Client de l'API du portfolio (Portfolio-MVC, API v1).
 * L'adresse vient de la variable d'environnement VITE_API_URL :
 *   - en local : fichier .env.development
 *   - en ligne : fichier .env.production (voir .env.example)
 *
 * L'API répond toujours { data: ... } ou { error: { status, message, details } }.
 * request() renvoie directement "data", ou lance une ApiError en cas de problème.
 */

const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '')

export class ApiError extends Error {
  constructor(message, status = 0, details = []) {
    super(message)
    this.name = 'ApiError'
    this.status = status    // code HTTP (0 = serveur injoignable)
    this.details = details  // liste d'erreurs de validation (422)
  }
}

async function request(path, options = {}) {
  if (!API_URL) {
    throw new ApiError("Adresse de l'API manquante (VITE_API_URL).")
  }

  let response
  try {
    response = await fetch(API_URL + path, {
      ...options,
      headers: { Accept: 'application/json', ...options.headers },
    })
  } catch {
    // Pas de réponse du tout : serveur éteint, mauvaise adresse ou CORS refusé
    throw new ApiError("Impossible de joindre l'API.")
  }

  let body = null
  try {
    body = await response.json()
  } catch {
    // Réponse qui n'est pas du JSON (page d'erreur du serveur, par exemple)
  }

  if (!response.ok) {
    throw new ApiError(
      body?.error?.message ?? `Erreur ${response.status}`,
      response.status,
      body?.error?.details ?? [],
    )
  }
  return body?.data
}

// lang : 'fr' ou 'en' — l'API renvoie les textes traduits, ou le français si la traduction manque
export const getProjects = (lang = 'fr') => request(`/projects?lang=${lang}`)

export const getProject = (id, lang = 'fr') => request(`/projects/${encodeURIComponent(id)}?lang=${lang}`)

export const getCompetences = (lang = 'fr') => request(`/competences?lang=${lang}`)

export const getTechnologies = () => request('/technologies')

// data : { nom, email, message, website } — "website" est le pot de miel anti-spam (toujours vide pour un humain)
export const sendMessage = (data) =>
  request('/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
