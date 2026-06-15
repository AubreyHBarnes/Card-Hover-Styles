import VariantSection from './components/VariantSection'
import { attorneys } from './data/attorneys'
import styles from './App.module.css'

const variants = [
  {
    variant: 'lift',
    label: 'Option 1 — Lift',
    description:
      'Card elevates off the page on hover. Clean and subtle — works in any context.',
  },
  {
    variant: 'slideUp',
    label: 'Option 2 — Overlay Slide Up',
    description:
      'A translucent panel rises from the bottom, inviting deeper engagement without obscuring the photo.',
  },
  {
    variant: 'zoomIn',
    label: 'Option 3 — Zoom In',
    description:
      'Photo pulls forward on hover. The gradient deepens automatically to keep text legible.',
  },
  {
    variant: 'colorWash',
    label: 'Option 4 — Color Wash',
    description:
      'Brand color washes over the image on hover. Strong identity signal, works well with a defined palette.',
  },
  {
    variant: 'borderFrame',
    label: 'Option 5 — Border Frame',
    description:
      'An inset frame draws in from the corners on hover. Architectural and precise.',
  },
  {
    variant: 'blurFocus',
    label: 'Option 6 — Blur Focus',
    description:
      'Photo softens and the name/title step forward. Puts emphasis on identity over likeness.',
  },
  {
    variant: 'slideInfo',
    label: 'Option 7 — Slide Info Panel',
    description:
      'Name and title slide into frame from the left. Keeps the photo unobstructed at rest.',
  },
  {
    variant: 'vignette',
    label: 'Option 8 — Vignette Deepen',
    description:
      'A radial vignette closes in on hover for a cinematic, studio-portrait feel.',
  },
]

export default function App() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Attorney Profile Card</p>
        <h1 className={styles.title}>Hover Style Options</h1>
        <p className={styles.subtitle}>
          Hover over any card to preview the interaction. Each option below
          represents a distinct visual direction for stakeholder review.
        </p>
      </header>

      <main className={styles.main}>
        {variants.map(({ variant, label, description }) => (
          <VariantSection
            key={variant}
            variant={variant}
            label={label}
            description={description}
            attorneys={attorneys}
          />
        ))}
      </main>

      <footer className={styles.footer}>
        <p>Placeholder photography via Picsum Photos &mdash; replace with actual headshots before delivery.</p>
      </footer>
    </div>
  )
}
