import { FormEvent, useState } from 'react'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="contact-success" role="status">
        <p>Thank you. Richard will reply within two business days with a clear next step.</p>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="contact-form__field">
        I am a…
        <select name="role" required defaultValue="">
          <option value="" disabled>
            Select one
          </option>
          <option value="developer">CRM software developer</option>
          <option value="executive">Business executive choosing a CRM</option>
        </select>
      </label>
      <label className="contact-form__field">
        Name
        <input type="text" name="name" required autoComplete="name" />
      </label>
      <label className="contact-form__field">
        Email
        <input type="email" name="email" required autoComplete="email" />
      </label>
      <label className="contact-form__field">
        CRM or product (if any)
        <input type="text" name="product" placeholder="e.g. HubSpot, your product name" />
      </label>
      <label className="contact-form__field">
        What do you need?
        <textarea name="need" rows={5} required placeholder="Tell me the sales problem first." />
      </label>
      <button type="submit" className="btn btn--primary">
        Send the request
      </button>
    </form>
  )
}
