import { Link } from 'react-router';
import cheetahCover from '../assets/cheetah.jpg';

// Vite provides the base URL so public images also load when the site
// is hosted under /portfolio-page/ on GitHub Pages.
const baseUrl = import.meta.env.BASE_URL;

// Each entry contains the information needed to render one project card.
// The first entry is featured. Vite bundles the imported Cheetah cover;
// the photography thumbnails are served from the public folder.
const projects = [
  {
    number: '01',
    title: 'Cheetah',
    category: 'Video production · Group project',
    description:
      'A short perfume ad built around a misdirect and a final reveal. I created the storyboard, designed the bottle label and on-screen graphics, and recorded the closing voice-over.',
    path: '/projects/project-1',
    image: cheetahCover,
    alt: 'Cheetah perfume bottle with an illustrated label on dark satin',
  },
  {
    number: '02',
    title: 'Aesthetic Shot',
    category: 'Photography',
    description:
      'A swan photographed from the riverbank, framed by reeds against dark water.',
    path: '/projects/aesthetic-shot',
    image: `${baseUrl}aesthetic-shot/swan-thumbnail.jpg`,
    alt: 'A white swan swimming in dark river water, framed by reeds',
  },
  {
    number: '03',
    title: 'Passion Shot',
    category: 'Photography',
    description:
      'A self-portrait about reading at night, lit by my bedside lamp and edited in warm tones.',
    path: '/projects/passion-shot',
    image: `${baseUrl}passion-shot/passion-edit-thumbnail.jpg`,
    alt: 'Lena holding an open book in bed beside a stack of books',
  },
  {
    number: '04',
    title: 'Headshot',
    category: 'Photography',
    description:
      'A professional self-portrait using natural window light and a plain background.',
    path: '/projects/headshot',
    image: `${baseUrl}headshot-shot/headshot-edited-thumbnail.jpg`,
    alt: 'Lena in a dark blue shirt against a plain wall, lit by a window',
  },
];

export default function Projects() {
  return (
    <section className="projects-page work-index">
      <h1>Projects</h1>

      {/* Reuse the same card layout for every project.
          The featured class lets CSS give the first card a larger layout. */}
      <div className="work-index__grid">
        {projects.map((project, index) => (
          <article
            key={project.number}
            className={`work-index__item${index === 0 ? ' work-index__item--featured' : ''}`}
          >
            {/* The thumbnail is also a link. Its label names the destination,
                while the image's alt text describes what the photo shows. */}
            <Link
              to={project.path}
              className="work-index__image-link"
              aria-label={`View ${project.title}`}
            >
              <img
                className="work-index__image"
                src={project.image}
                alt={project.alt}
              />
            </Link>

            <div className="work-index__details">
              <p className="work-index__label">
                {project.number} / {project.category}
              </p>

              <h2>{project.title}</h2>
              <p className="work-index__description">{project.description}</p>

              {/* Include the title in the link's accessible name so each
                  “See more” link tells screen reader users where it goes. */}
              <Link
                to={project.path}
                className="see-more-link work-index__link"
                aria-label={`See more: ${project.title}`}
              >
                <span>See more</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}