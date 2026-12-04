import { Link } from 'react-router';
import CheetahVideo from '../components/CheetahVideo';
import PhotoViewer from '../components/PhotoViewer';

const mediaFolder = `${import.meta.env.BASE_URL}cheetah/`;

const productionPhotos = [
  {
    file: 'filming-day-2.jpeg',
    alt: 'The group setting up a scene on the second day of filming',
    caption: 'Setting up on day two',
  },
  {
    file: 'filming-day-1.jpeg',
    alt: 'Crew members preparing to film outside a brick building',
    caption: 'Preparing an outdoor shot',
  },
  {
    file: 'filming-day-1-2.jpeg',
    alt: 'The crew checking the storyboard on a tablet beside the camera phone',
    caption: 'Checking the storyboard on set',
  },
];

export default function Project1() {
  return (
    <section className="project-detail cheetah-page">
      <Link to="/projects" className="back-to-projects">
        <span aria-hidden="true">←</span>
        <span>Back to projects</span>
      </Link>

      <header className="cheetah-hero">
        <p className="cheetah-kicker">01 / Video Production · Group Project</p>
        <h1>Cheetah</h1>
      </header>

      <article className="cheetah-section" aria-labelledby="cheetah-group-title">
        <p className="cheetah-kicker">01 / Group Blog</p>
        <h2 id="cheetah-group-title">Cheetah Perfume Ad</h2>

        <div className="cheetah-intro">
          <p>A short perfume ad built around a misdirect and a final reveal.</p>
          <p>
            <strong>My role:</strong> Storyboard, bottle label, on-screen
            graphics, and closing voice-over.
          </p>
        </div>

        <CheetahVideo />

        <div className="cheetah-group-copy">
          <p className="cheetah-group-credits">
            <strong>Group members:</strong> Muthoni Kamau, Fanni Pörneczi,
            Lena Semmler, Aaron King, Atharva Predeshi and Rohith Sunil.
          </p>

          <div className="cheetah-group-blocks">
            {/* First block: concept and planning */}
            <div className="cheetah-group-block">
              <h3>Concept and Purpose</h3>
              <p>
                We developed an advertisement for Cheetah perfume around a wife
                who notices an unfamiliar scent on her husband and becomes
                suspicious. The idea began with a perfume that a group member
                could provide. We included humour and built the story around the
                wife misunderstanding her husband’s interest in the perfume.
                The scent causes the suspicion and eventually explains his
                behaviour. Our aim was to communicate the perfume’s appeal
                through the characters’ reactions.
              </p>
              <p>
                We chose a home as a main location because it suited the
                relationship story and gave us access to furniture, props and
                space for filming. Working with resources already available to
                the group made the concept practical and affordable to produce.
              </p>

              <h3>Script and Storyboard</h3>
              <p>
                We organised the script around a setup, an investigation and a
                reveal. The greeting introduces the unfamiliar scent, the
                investigation develops the wife’s suspicion, and the ending
                reveals the husband’s interest in the perfume. It allowed us to
                build the misunderstanding before explaining it through the
                product.
              </p>
              <p>
                The storyboard translates that structure into framing and
                action. The closer view of the wife noticing the scent directs
                attention to her expression. Later, the view of the package
                from her perspective gives the audience access to the clue she
                sees. The planned ending shows the husband applying the
                perfume, followed by the wife taking it and a product shot.
                These choices connect the story back to the item being
                advertised.
              </p>
              <p>
                The script recorded the actions and audio, and the storyboard
                gave us a visual reference during production. We returned to it
                when part of the sequence seemed unclear thus helped us discuss
                how adjacent scenes connected.
              </p>

              <h3>Camera and Lighting</h3>
              <p>
                We used an iPhone 16 Pro and mainly selected the 2x view to frame
                the subjects more tightly and reduce distractions around them.
                We also experimented with tighter product details. The filming
                approach combined wider compositions to establish the setting
                with closer views to draw attention to the perfume and its
                branding.
              </p>

            </div>

            {/* Second block: filming, editing and review */}
            <div className="cheetah-group-block">

              <p>
                We used a tripod for several shots to keep the framing steady,
                particularly when working with tighter views. The Blackmagic
                Camera app allowed us to adjust exposure and shutter speed for
                different lighting conditions. For outdoor filming, we preferred
                warmer, softer natural light. Indoors, we checked that the
                subjects were sufficiently illuminated and used additional
                lighting when needed. These decisions supported the dramatic,
                slightly mysterious mood described in our shooting plan while
                keeping the people and product visible.
              </p>

              <h3>Editing and Audio</h3>
              <p>
                Before editing began, we discussed using sharp cuts instead of
                extended transitions or fades between scenes. We felt that
                elaborate transitions would add time without helping explain
                the story. The initial rough cut was too long, so we reviewed
                the footage and removed pauses, still frames and sequences that
                did not communicate their intended meaning clearly.
              </p>
              <p>
                This review exposed a difference between knowing the story and
                seeing it communicated on screen. A scene could make sense to
                us because we knew its purpose yet still be unclear to someone
                watching. We therefore prioritised the actions needed to reduce
                the misunderstanding, painting as clear of a picture as
                possible without filler.
              </p>
              <p>
                During editing we also added in the musical pieces to better
                communicate the feelings and emotions of the story. We wanted
                something that had a bit of a tempo to it during the
                investigation scenes to give the audience a sense of drama, but
                then ending with a soft melody upon the reveal of the husband
                using the perfume on himself. This really added to the story
                but helping the audience understand what they were supposed to
                get from each scene. The final addition was the audio clip with
                our tagline “Cheetah for her, makes your husband go wild” to
                advertise the product but also add a bit of a comedic aspect to
                it since the husband went wild in the sense that he used the
                perfume himself.
              </p>

              <h3>Final Review</h3>
              <p>
                The main lesson from the production was that a shared idea
                still needs to be tested through performance, framing and
                editing. Reviewing the storyboard during filming and
                questioning the rough cut helped us identify where our
                intentions were not clear enough. Having audio and music
                decided upon ahead of time would also be helpful as we could
                use it during our filming to assist with pacing. A fuller
                walkthrough before recording would help us resolve those
                problems earlier in a future production and lessen the strain
                on the editor.
              </p>

              {/* Add the group’s music references here when you have the links. */}
            </div>
          </div>
        </div>
      </article>

      <article
  className="cheetah-section cheetah-reflection"
  aria-labelledby="cheetah-reflection-title"
>
  <p className="cheetah-kicker">02 / Individual Reflection</p>
  <h2 id="cheetah-reflection-title">
    Behind the Scenes: The Making of Cheetah
  </h2>

  <div className="cheetah-group-copy">
    <p className="cheetah-group-credits">
      <strong>By</strong> Lena Semmler
    </p>

    <div className="cheetah-group-blocks">
      <div className="cheetah-group-block">
        <h3>Developing the Concept</h3>
        <p>
          At the start of the video production, we sat down together and
          quickly decided that we wanted to create a perfume ad. We came up
          with some simple ideas, agreed on a direction and discussed who
          would take on each role. This was surprisingly easy, as some of
          our group members already had experience in certain roles. I took
          on the role of storyboard designer.
        </p>
        <p>
          After Alan showed us an example of the kind of video he was
          expecting, we knew we had to revise our plan. During the next
          brainstorming session, everyone shared ideas, and we eventually
          decided on the story of the “(not) cheating husband”. Once the
          first draft of the script was finished, we agreed on the ending.
        </p>

        <h3>My Role: Storyboard and Graphics</h3>
        <p>
          Once the second draft of the script was ready, I started working on
          the storyboard. This was the most challenging part of the visual
          work for me. I had to imagine how each scene could be filmed, where
          the characters would stand and how the camera would move. I mostly
          used the rule of thirds to compose the shots.
        </p>
        <p>
          We hadn’t decided on every filming location yet, so I knew some
          scenes might look different in the final video. This taught me
          that a storyboard gives the team a clear plan, but the framing
          sometimes needs to change once you’re on location.
        </p>
        <p>
          Before filming, we needed a name and logo for the perfume bottle.
          Because our story was about a (not) cheating husband, I came up
          with the name Cheetah as a play on words. I designed the bottle
          label, notification graphics, title card and corner logo in
          Illustrator. This was the easiest part for me because I already
          had experience in graphic design.
        </p>
      </div>

      <div className="cheetah-group-block">
        <h3>Recording the Voice-over</h3>
        <p>
          I recorded the closing voice-over, saying the perfume’s name and
          the tagline: “For her. Makes your husband go wild.” This was the
          hardest part for me because I don’t like hearing the sound of my
          own voice. I focused on saying the lines clearly and recorded a
          few versions so we could choose the one that fit best.
        </p>

        <h3>Filming Days</h3>
        <p>
          We filmed on my iPhone 16 Pro over two days so Rohit would have
          enough time to edit the video. Aaron, Fanni and I worked closely
          with Atharva, who was responsible for filming, to get each shot
          as close as possible to what we had imagined.
        </p>
        <p>
          Before each shot, we discussed the setup and what the actors
          needed to do. When we ran into a problem, we talked through
          alternatives as a group. We changed some shots to suit the layout
          of the location and used a ring light when we needed to brighten
          the scene.
        </p>

        <h3>Conclusion</h3>
        <p>
          I enjoyed working on this project. Our group worked well together,
          and when we had to change plans, we could talk through the options
          and move on. I’m especially proud of the storyboard because I had
          never made one before.
        </p>
        <p>
          I learned that the storyboard gives everyone a starting point for
          filming, even when the final shots turn out differently. Next
          time, I’d confirm the filming locations earlier so I could draw
          the scenes more accurately. I’m also glad I gave the voice-over a
          try, even though I felt uncomfortable recording it.
        </p>
      </div>
    </div>
  </div>

  <div style={{ marginTop: '2rem' }}>
    <h3>Production Photos</h3>
    <div className="cheetah-gallery">
      {productionPhotos.map((photo) => (
        <figure key={photo.file}>
          <PhotoViewer
            src={`${mediaFolder}${photo.file}`}
            alt={photo.alt}
          />
          <figcaption>{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  </div>
</article>
    </section>
  );
}