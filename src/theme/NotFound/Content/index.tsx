import Link from '@docusaurus/Link'
import type { Props } from '@theme/NotFound/Content'
import clsx from 'clsx'

import styles from './styles.module.css'

/** The 404 page in the site's own voice, with a way back to the two places people come for. */
export default function NotFoundContent({ className }: Props) {
  return (
    <main className={clsx(styles.page, className)}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>이 주소에는 페이지가 없어요</h1>
      <p className={styles.text}>주소가 바뀌었거나 링크가 잘못됐을 수 있어요. 로드맵이나 첫 화면에서 다시 찾아보세요.</p>
      <div className={styles.actions}>
        <Link className={clsx('gkButton', 'gkButton--primary')} to="/docs/roadmap">로드맵 보기</Link>
        <Link className="gkButton" to="/">첫 화면으로 가기</Link>
      </div>
    </main>
  )
}
