import Card from './Card'
import styles from './VariantSection.module.css'

export default function VariantSection({ variant, label, description, attorneys }) {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.label}>{label}</h2>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={styles.grid}>
        {attorneys.map((attorney) => (
          <Card key={attorney.id} attorney={attorney} variant={variant} />
        ))}
      </div>
    </section>
  )
}
