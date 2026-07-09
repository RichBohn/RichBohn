import { Link } from 'react-router-dom'
import Section from '../components/Section'

export default function ForExecutivesPage() {
  return (
    <>
      <section className="page-header">
        <h1>For Business Executives</h1>
        <p className="page-header__lead">
          15,000 solutions. Same-sounding demos. You need plain answers.
        </p>
      </section>

      <Section title="The overwhelm">
        <p className="prose">
          Every vendor promises to transform your sales organization. Demos blur together.
          Review sites summarize features but skip the question that matters: will this help
          my team take better care of customers and sell more now?
        </p>
      </Section>

      <Section title="What I do">
        <p className="prose">
          I map your real sales problem to the right category in the CRM Stack, short-list
          solutions with independent Software Snapshots, and write analysis you can act on—not
          marketing fluff.
        </p>
      </Section>

      <Section title="What changes">
        <p className="prose">
          You stop guessing. Your CRM choice ties to how your team actually sells and serves
          customers. When a full review exists, you can buy the Kindle ebook and share it with
          your leadership team.
        </p>
      </Section>

      <section className="cta-block">
        <div className="cta-block__actions">
          <Link to="/contact" className="btn btn--primary">
            Ask for guidance
          </Link>
          <Link to="/crm-stack" className="btn btn--secondary">
            Start in the CRM Stack
          </Link>
        </div>
      </section>
    </>
  )
}
