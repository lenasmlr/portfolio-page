const email = 'lena.semmler.par@gmail.com';

export default function Contact() {
  return (
    <section className="contact-page">
      <h1>Get in touch</h1>

      <a className="contact-email" href={`mailto:${email}`}>
        {email.toUpperCase()}
        <span className="contact-email-arrow" aria-hidden="true">↗</span>
      </a>

      <div className="existing-class contact-socials">        
        <a
          href="https://www.linkedin.com/in/lena-semmler-96261623a"
          className="contact-social-link"
        >
          <span>LinkedIn</span>
          <span aria-hidden="true">↗</span>
        </a>

        <a
          href="https://www.behance.net/lenasemmler"
          className="contact-social-link"
        >
          <span>Behance</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}