import { Link } from 'react-router-dom'
import DoorCards from '../components/DoorCards'
import Section from '../components/Section'
import { topCategories } from '../data/categories'

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <p className="hero__eyebrow">Richard Bohn — Independent CRM Analyst</p>
        <h1 className="hero__title">
          I help CRM software developers and business executives cut through 15,000
          solutions so you can take better care of customers and sell more now.
        </h1>
        <p className="hero__subhead">
          The CRM stack is huge and most review sites only skim the surface. I bring a
          salesperson's eye and an analyst's rigor to the products that actually matter.
        </p>
        <p className="hero__body">
          I map sales and marketing technology by the real problem each category solves,
          then write independent Software Snapshots you can trust. When a full review is
          done, you can buy it as a Kindle ebook on Amazon.
        </p>
        <Link to="/crm-stack" className="btn btn--primary">
          Browse the CRM Stack
        </Link>
      </section>

      <Section title="Where do you fit?">
        <DoorCards />
      </Section>

      <Section title="Why this isn't another review site">
        <div className="prose">
          <p>
            G2 and Capterra are useful starting points, but they rarely answer the question
            buyers actually ask: <em>what does this do for the salesperson on Monday morning?</em>
          </p>
          <p>
            I have spent four decades as a sales practitioner and independent analyst. I dig
            beneath press releases and star ratings to understand how a CRM actually works in a
            sales organization—then I write it in plain English.
          </p>
        </div>
      </Section>

      <Section title="CRM Stack preview">
        <p className="section__lead">
          The stack is organized by the sales and marketing problem each category solves—not
          by vendor marketing categories.
        </p>
        <ul className="category-preview">
          {topCategories.map((category) => (
            <li key={category.slug}>
              <Link to={`/category/${category.slug}`}>{category.name}</Link>
              <span>{category.problem}</span>
            </li>
          ))}
        </ul>
        <Link to="/crm-stack" className="text-link">
          Explore the full CRM Stack →
        </Link>
      </Section>

      <Section title="How I work">
        <ol className="steps">
          <li>
            <strong>Problem</strong> — Name the real sales or marketing problem.
          </li>
          <li>
            <strong>Category</strong> — Find where it lives in the CRM Stack.
          </li>
          <li>
            <strong>Snapshot</strong> — Read an independent Software Snapshot.
          </li>
          <li>
            <strong>Decision</strong> — Choose with confidence—or buy the Kindle review on
            Amazon.
          </li>
        </ol>
      </Section>

      <section className="cta-block">
        <h2>Ready for analysis you can actually use?</h2>
        <p>
          Browse the CRM Stack, open a Software Snapshot, and when a full review is finished,
          buy the Kindle ebook on Amazon.
        </p>
        <Link to="/crm-stack" className="btn btn--primary">
          Browse the CRM Stack
        </Link>
      </section>
    </>
  )
}
