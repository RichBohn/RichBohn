import { useState } from 'react'

export default function Contact() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section section--contact" id="contact">
      <h2 className="section__title section__title--centered">
        <span className="section__num">04.</span> Get In Touch
      </h2>
      <p className="contact__lead">
        Have a project in mind or just want to say hi? Send a message and
        I&apos;ll get back to you.
      </p>

      {submitted ? (
        <div className="contact__success" role="status">
          Thanks{email ? `, ${email}` : ''}! Your message has been sent. &#9989;
        </div>
      ) : (
        <form className="contact__form" onSubmit={handleSubmit}>
          <label className="contact__field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>
          <label className="contact__field">
            <span>Message</span>
            <textarea
              name="message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about your project..."
            />
          </label>
          <button className="btn btn--primary" type="submit">
            Send message
          </button>
        </form>
      )}
    </section>
  )
}
