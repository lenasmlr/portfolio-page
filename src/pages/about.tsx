// Import the portrait so Vite can include it in the site build.
import portrait from '../assets/profilepic.jpg';

export default function About() {
  return (
    <section className="about-page about-profile">
      <h1>About</h1>

      {/* App.css places the bio and portrait side by side on desktop
          and stacks the portrait below the text on smaller screens. */}
      <div className="about-profile__layout">
        {/* The lead paragraph is styled separately to highlight the introduction. */}
        <div className="about-profile__copy">
          <p className="about-profile__lead">
            Hi, I’m Lena. I’m from Germany and currently studying Interaction and Experience Design in Ireland.
          </p>

          <p>
            My background is in communication design, and what drew me to UX was getting to see 
            how people actually use what I make. I like turning an idea into a prototype, 
            watching where people get stuck, and figuring out what would make it easier to use.
          </p>
        </div>

        {/* The alt text describes the portrait for visitors who can’t see it. */}
        <img
          className="about-profile__portrait"
          src={portrait}
          alt="Lena Semmler sitting on a red chair with her laptop"
        />
      </div>
    </section>
  );
}