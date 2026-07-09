import { Link } from 'react-router-dom'
import Section from '../components/Section'
import { categories } from '../data/categories'

export default function CrmStackPage() {
  return (
    <>
      <section className="page-header">
        <h1>CRM Stack</h1>
        <p className="page-header__lead">
          A map of sales and marketing technology, organized by the problem each category
          solves. Category counts follow the spirit of Scott Brinker's MarTech landscape—200+
          categories and growing as AI reshapes the stack.
        </p>
      </section>

      <Section title="How to use this">
        <div className="prose two-col">
          <p>
            <strong>Executives:</strong> Start with the problem you feel on the sales floor,
            open the matching category, and short-list from the Software Snapshots.
          </p>
          <p>
            <strong>Developers:</strong> Find where your product belongs, see how peers are
            positioned, and request an independent analysis if yours is not listed yet.
          </p>
        </div>
      </Section>

      <Section title="Categories">
        <ul className="category-index">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link to={`/category/${category.slug}`} className="category-index__name">
                {category.name}
              </Link>
              <p>{category.problem}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section className="cta-block">
        <p>Enter a category to compare solutions, or reach out if you need guidance.</p>
        <div className="cta-block__actions">
          <Link to="/category/crm-core" className="btn btn--primary">
            Enter a category
          </Link>
          <Link to="/contact" className="btn btn--secondary">
            Contact
          </Link>
        </div>
      </section>
    </>
  )
}
