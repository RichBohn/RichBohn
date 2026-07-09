import { Link } from 'react-router-dom'
import Section from '../components/Section'

export default function AboutPage() {
  return (
    <>
      <section className="page-header">
        <h1>About Richard Bohn</h1>
        <p className="page-header__lead">
          Practitioner first. Analyst second. Four decades of CRM evolution.
        </p>
      </section>

      <Section>
        <div className="prose">
          <p>
            You're either building a CRM and watching buyers bounce after a star rating, or
            you're trying to pick one and drowning in demos that all sound the same. In both
            cases, you need someone who understands the sales problem first—and the software
            second.
          </p>
          <p>
            Long before I became an independent CRM analyst, I was a salesman, then a regional
            sales manager, VP of sales, VP of marketing, and divisional president. I used this
            technology to close deals and run teams when it wasn't even called CRM yet. That
            practitioner history is still how I read every product I study.
          </p>
          <p>
            I have lived through the stack from dBASE II to AI-powered platforms, with an
            engineering degree and a Kellogg business education behind the analysis. I ask
            developers one question over and over: how does this help salespeople take better
            care of customers and sell more now?—then I write the answer in plain English.
          </p>
          <p>
            I do this work so the right products get understood, and the right buyers stop
            guessing. If that is what you need, start in the CRM Stack or buy a finished Kindle
            review on Amazon.
          </p>
        </div>
      </Section>

      <Section title="Method">
        <ul className="method-list">
          <li>Engineering rigor — understand how the product actually works</li>
          <li>Kellogg business education — tie technology to business outcomes</li>
          <li>Developer-level access — go beneath marketing materials</li>
          <li>Plain-English translation — write for the sales floor, not the press release</li>
        </ul>
      </Section>

      <section className="cta-block">
        <div className="cta-block__actions">
          <Link to="/crm-stack" className="btn btn--primary">
            Browse the CRM Stack
          </Link>
          <a
            href="https://www.amazon.com"
            className="btn btn--secondary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Kindle reviews on Amazon
          </a>
        </div>
      </section>
    </>
  )
}
