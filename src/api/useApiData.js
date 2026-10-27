import { useEffect, useState } from 'react'

/*
 * Charge des données de l'API et les recharge quand la langue change.
 *   const { data, loading, error } = useApiData(getProjects, lang)
 * Pendant un rechargement (changement de langue), les anciennes données restent affichées
 * pour éviter que la section ne clignote.
 */
export function useApiData(fetcher, lang) {
  // "loadedFor" = langue des données actuellement en mémoire ; tant qu'elle diffère de "lang", on charge
  const [state, setState] = useState({ data: null, error: null, loadedFor: null })

  useEffect(() => {
    let cancelled = false // ignore une réponse arrivée après un nouveau changement de langue

    fetcher(lang)
      .then((data) => !cancelled && setState({ data, error: null, loadedFor: lang }))
      .catch((error) => !cancelled && setState((s) => ({ ...s, error, loadedFor: lang })))

    return () => {
      cancelled = true
    }
  }, [fetcher, lang])

  return { data: state.data, error: state.error, loading: state.loadedFor !== lang }
}
