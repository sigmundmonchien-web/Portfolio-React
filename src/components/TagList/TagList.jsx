import styles from './TagList.module.css'

// Liste de technologies séparées par « · » (style des cartes et projets de la maquette).
// Le séparateur suit chaque élément (sauf le dernier) : un retour à la ligne ne commence jamais par « · ».
export default function TagList({ items }) {
  if (!items?.length) return null

  return (
    <ul className={styles.tags}>
      {items.map((item, i) => (
        <li key={item}>
          {item}
          {i < items.length - 1 && <span className={styles.sep} aria-hidden="true">·</span>}
        </li>
      ))}
    </ul>
  )
}
