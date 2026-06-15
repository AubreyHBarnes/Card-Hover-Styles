import styles from './Card.module.css'

export default function Card({ attorney, variant }) {
  const { name, title, src } = attorney

  return (
    <article className={`${styles.card} ${styles[variant]}`}>
      <img className={styles.photo} src={src} alt={`Headshot of ${name}`} />
      <div className={styles.gradient} aria-hidden="true" />
      <div className={styles.info}>
        <p className={styles.name}>{name}</p>
        <p className={styles.title}>{title}</p>
      </div>
      {/* Extra overlay element used by certain variants */}
      <div className={styles.overlay} aria-hidden="true" />
    </article>
  )
}
