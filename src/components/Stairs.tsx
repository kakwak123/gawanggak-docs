import Link from '@docusaurus/Link'
import clsx from 'clsx'
import type { CSSProperties } from 'react'

import { STAGES, STATE_LABEL } from '@site/src/data/roadmap'

import styles from './Stairs.module.css'

type Props = {
  /** `rise` becomes a real staircase when the page is wide enough; `list` always stays a ruled list (doc columns). */
  layout?: 'rise' | 'list'
}

function Check() {
  return (
    <svg className={styles.check} viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" />
    </svg>
  )
}

/** The road to the stores, drawn as the same kind of climb the app's tiers are. */
export default function Stairs({ layout = 'rise' }: Props) {
  return (
    <ol className={clsx(styles.stairs, layout === 'rise' && styles.rise)} aria-label="출시까지 8단계">
      {STAGES.map((s, i) => (
        <li key={s.name} className={styles.item} style={{ '--i': i } as CSSProperties}>
          <Link to={s.to} className={clsx(styles.step, styles[s.state])} aria-current={s.state === 'now' ? 'step' : undefined}>
            <span className={styles.num}>{i + 1}</span>
            <span className={styles.name}>{s.name}</span>
            <span className={styles.state}>
              {s.state === 'done' && <Check />}
              {STATE_LABEL[s.state]}
            </span>
            <span className={styles.note}>{s.note}</span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
