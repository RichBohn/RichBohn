export default function Hero() {
  return (
    <section className="hero" id="top">
      <p className="hero__eyebrow">Hi, my name is</p>
      <h1 className="hero__title">Rich Bohn.</h1>
      <h2 className="hero__subtitle">I build things for the web.</h2>
      <p className="hero__lead">
        I&apos;m a software engineer specializing in building exceptional,
        high-performance digital experiences. I focus on accessible,
        human-centered products from the frontend to the infrastructure.
      </p>
      <div className="hero__actions">
        <a className="btn btn--primary" href="#projects">
          View my work
        </a>
        <a className="btn btn--ghost" href="#contact">
          Get in touch
        </a>
      </div>
    </section>
  )
}
