const BASE_URL = 'https://alberty.bes-webdeveloper-seraing.be/portfoliodynamique/api/api.php'

export async function getProjects() {
  const res = await fetch(`${BASE_URL}?what=p&_=${Date.now()}`)
  if (!res.ok) throw new Error('Erreur chargement projets')
  return res.json()
}

export async function getCompetences() {
  const res = await fetch(`${BASE_URL}?what=c&_=${Date.now()}`)
  if (!res.ok) throw new Error('Erreur chargement compétences')
  return res.json()
}

export async function getTechnologies() {
  const res = await fetch(`${BASE_URL}?what=t`)
  if (!res.ok) throw new Error('Erreur chargement technologies')
  return res.json()
}

export async function sendMessage(data) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  })
  if (!res.ok) throw new Error('Erreur envoi message')
  return res.json()
}