import Section from '../components/Section'
import ContactForm from '../components/ContactForm'

export default function ContactPage() {
  return (
    <>
      <section className="page-header">
        <h1>Contact</h1>
        <p className="page-header__lead">
          Developer or executive—tell me the sales problem first. I'll reply within two business
          days with a clear next step.
        </p>
      </section>

      <Section title="What happens next">
        <p className="prose">
          I read every request personally. If you are choosing a CRM, I will point you to the
          right category in the stack. If you are a developer, I will tell you honestly whether
          an independent analysis makes sense for your product right now.
        </p>
      </Section>

      <Section>
        <ContactForm />
      </Section>
    </>
  )
}
