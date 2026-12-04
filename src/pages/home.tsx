import { Link } from 'react-router';
import portrait from '../assets/profilepic.jpg';

export default function Home() {
  return (
    <section className="editorial-home" aria-labelledby="home-name">
      <div className="editorial-home__hero">
        {/* Decorative portrait; your name is already in the heading. */}
        <img className="editorial-home__portrait" src={portrait} alt="" />

        <h1 id="home-name" className="editorial-home__name">
          <span>Lena</span>
          <span>Semmler</span>
        </h1>
      </div>

      <p className="editorial-home__role">UX &amp; Interaction Designer</p>

      <Link to="/projects" className="editorial-home__link">
        <span>View my work</span>
        <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}