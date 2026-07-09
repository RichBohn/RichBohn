import { Link } from 'react-router-dom'
import { getSnapshot } from '../data/snapshots'
import { reviewStatusLabel } from '../data/categories'

interface SolutionRowProps {
  snapshotSlug: string
  developerUrl: string
}

export default function SolutionRow({ snapshotSlug, developerUrl }: SolutionRowProps) {
  const snapshot = getSnapshot(snapshotSlug)
  if (!snapshot) return null

  return (
    <div className="solution-row">
      <div className="solution-row__logo" aria-hidden="true">
        {snapshot.name.charAt(0)}
      </div>
      <a
        href={developerUrl}
        className="solution-row__developer"
        target="_blank"
        rel="noopener noreferrer"
      >
        {snapshot.developer}
      </a>
      <Link to={`/snapshot/${snapshot.slug}`} className="solution-row__name">
        {snapshot.name}
      </Link>
      <span className={`solution-row__status solution-row__status--${snapshot.reviewStatus}`}>
        {reviewStatusLabel(snapshot.reviewStatus)}
      </span>
    </div>
  )
}
