export default function Skills() {
  return (
    <div className="skills-page">
      <h1>Experience</h1>

      <div className="experience-content">

        <a
  className="cv-download-button"
  href={`${import.meta.env.BASE_URL}Lena-Semmler-CV.pdf`}
  download="Lena-Semmler-CV.pdf"
>
  Download CV <span aria-hidden="true">↓</span>
</a>

        <div className="experience-columns">
          <section className="experience-section">
            <h2>PROFESSIONAL EXPERIENCE</h2>

            <article className="experience-entry">
              <p className="experience-date">2024–present</p>
              <div>
                <h3>Freelance Designer</h3>

              <ul>
              <li>Designed admission tickets and other printed materials for events.</li>
              <li>Created custom graphics and illustrations for a local scout group.</li>
              <li>Developed branded merchandise for business clients.</li>
              </ul>

              </div>
            </article>

            <article className="experience-entry">
              <p className="experience-date">6 months</p>
              <div>
                <h3>Design Intern</h3>
                <p>REINGOLD | Nuremberg, Germany</p>
                <ul>
                  <li>
                    Worked on visual identity, web and screen design, print
                    materials, and illustration.
                  </li>
                  <li>
                    Contributed to the Ahap.construction rebrand and the
                    Goethe-Institut’s “Mein Weg nach Deutschland” project.
                  </li>
                </ul>
              </div>
            </article>
          </section>

          <section className="experience-section">
            <h2>EDUCATION</h2>

            <article className="experience-entry">
              <p className="experience-date">2026–present</p>
              <div>
                <h3>MSc Interaction and Experience Design</h3>
                <p>University of Limerick, Ireland</p>
              </div>
            </article>

            <article className="experience-entry">
              <p className="experience-date">2020-2024</p>
              <div>
                <h3>BA Communication Design</h3>
                <p>Hof University of Applied Sciences, Germany</p>
                <p>Specialised in UX design.</p>
              </div>
            </article>
          </section>
        </div>
      </div>
    </div>
  );
}