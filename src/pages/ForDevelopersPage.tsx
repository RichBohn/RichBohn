import { Link } from 'react-router-dom'
import Section from '../components/Section'

export default function ForDevelopersPage() {
  return (
    <>
      <section className="page-header">
        <h1>For Software Developers</h1>
        <p className="page-header__lead">
          Press releases and review sites don't create understanding. Independent analysis does.
        </p>
      </section>

      <Section title="The gap">
        <p className="prose">
          You built something that changes how sales teams work, but buyers still reduce your
          product to a G2 star rating. Feature lists don't earn trust. Executives need someone
          who can explain what your CRM does for the salesperson on Monday morning.
        </p>
      </Section>

      <Section title="What I do">
        <p className="prose">
          I dig beneath press releases, webinars, and review-site summaries. I study how your
          product works in a real sales organization, place it in the CRM Stack by the problem
          it solves, and write a Software Snapshot in one clear voice.
        </p>
      </Section>

      <Section title="What you get">
        <ul className="method-list">
          <li>A Software Snapshot executives can trust</li>
          <li>Placement in the right CRM Stack category</li>
          <li>Plain-English positioning—not marketing copy</li>
          <li>Kindle ebook publication when the full review is complete</li>
        </ul>
      </Section>

      <section className="cta-block">
        <h2>Request an analysis</h2>
        <p>Tell me about your product and the sales problem it solves.</p>
        <Link to="/contact" className="btn btn--primary">
          Request an analysis
        </Link>
      </section>
    </>
  )
}
