import { Link, useParams } from 'react-router-dom'
import Section from '../components/Section'
import SolutionRow from '../components/SolutionRow'
import { getCategory } from '../data/categories'

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>()
  const category = slug ? getCategory(slug) : undefined

  if (!category) {
    return (
      <section className="page-header">
        <h1>Category not found</h1>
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
          <Link to="/crm-stack">CRM Stack</Link> / {category.name}
        </p>
        <h1>{category.name}</h1>
      </section>

      <Section title="The problem">
        <p className="prose">{category.problem}</p>
      </Section>

      <Section title="Who feels this">
        <p className="prose">{category.whoFeelsThis}</p>
      </Section>

      <Section title="Solutions in this category">
        {category.solutions.length > 0 ? (
          <div className="solution-list">
            {category.solutions.map((solution) => (
              <SolutionRow
                key={solution.snapshotSlug}
                snapshotSlug={solution.snapshotSlug}
                developerUrl={solution.developerUrl}
              />
            ))}
          </div>
        ) : (
          <p className="prose">Snapshots for this category are coming soon.</p>
        )}
      </Section>

      <section className="cta-block cta-block--compact">
        <p>
          <strong>Executives:</strong>{' '}
          <Link to="/contact">Contact Richard</Link> for help choosing in this category.
        </p>
        <p>
          <strong>Developers:</strong> If your product belongs here,{' '}
          <Link to="/contact">request an analysis</Link>.
        </p>
      </section>
    </>
  )
}
