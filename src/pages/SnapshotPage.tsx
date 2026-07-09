import { Link, useParams } from 'react-router-dom'
import { getCategory } from '../data/categories'
import { getSnapshot } from '../data/snapshots'
import { reviewStatusLabel } from '../data/categories'
import Section from '../components/Section'

export default function SnapshotPage() {
  const { slug } = useParams<{ slug: string }>()
  const snapshot = slug ? getSnapshot(slug) : undefined

  if (!snapshot) {
    return (
      <section className="page-header">
        <h1>Snapshot not found</h1>
        <p>
          <Link to="/crm-stack">Return to the CRM Stack</Link>
        </p>
      </section>
    )
  }

  return (
    <>
      <section className="page-header">
        <p className="page-header__crumb">
          <Link to="/crm-stack">CRM Stack</Link> / Software Snapshot
        </p>
        <h1>{snapshot.name}</h1>
        <div className="snapshot-header">
          <a
            href={snapshot.developerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            {snapshot.developer}
          </a>
          <span className={`solution-row__status solution-row__status--${snapshot.reviewStatus}`}>
            {reviewStatusLabel(snapshot.reviewStatus)}
          </span>
        </div>
      </section>

      <Section title="What it actually does">
        <p className="prose">{snapshot.summary}</p>
      </Section>

      <Section title="Problem it solves">
        <p className="prose">{snapshot.problem}</p>
      </Section>

      <Section title="Who it's for / not for">
        <div className="prose two-col">
          <p>
            <strong>For:</strong> {snapshot.forAudience}
          </p>
          <p>
            <strong>Not for:</strong> {snapshot.notFor}
          </p>
        </div>
      </Section>

      <Section title="Practitioner take">
        <p className="prose practitioner-take">{snapshot.practitionerTake}</p>
      </Section>

      <Section title="Related categories">
        <ul className="related-categories">
          {snapshot.categorySlugs.map((categorySlug) => {
            const category = getCategory(categorySlug)
            if (!category) return null
            return (
              <li key={categorySlug}>
                <Link to={`/category/${categorySlug}`}>{category.name}</Link>
              </li>
            )
          })}
        </ul>
      </Section>

      {snapshot.reviewStatus === 'published' && snapshot.amazonUrl ? (
        <section className="cta-block">
          <h2>Full Kindle review available</h2>
          <p>The complete independent analysis is published on Amazon.</p>
          <a
            href={snapshot.amazonUrl}
            className="btn btn--primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Buy the Kindle review on Amazon
          </a>
        </section>
      ) : (
        <section className="cta-block cta-block--compact">
          <p>
            Full review {snapshot.reviewStatus === 'in-progress' ? 'in progress' : 'planned'}.
            Browse other snapshots or <Link to="/contact">ask about this product</Link>.
          </p>
        </section>
      )}
    </>
  )
}
