import { Link } from 'react-router';
import PhotoSpecs from '../components/PhotoSpecs';
import PhotoViewer from '../components/PhotoViewer';

export default function PassionShot() {
  return (
    <section className="project-detail cheetah-page">
      <Link to="/projects" className="back-to-projects">
        <span aria-hidden="true">←</span>
        <span>Back to projects</span>
      </Link>

      <header className="cheetah-hero">
        <p className="cheetah-kicker">03 / Photography</p>
        <h1 id="passion-shot-title">Passion Shot</h1>
      </header>

      <article className="cheetah-section" aria-labelledby="passion-shot-title">
        <div className="photo-feature photo-feature--passion">
          <div className="photo-feature__image">
            <PhotoViewer
              src={`${import.meta.env.BASE_URL}passion-shot/passion-edit-thumbnail.jpg`}
              fullSrc={`${import.meta.env.BASE_URL}passion-shot/passion-edit.jpg`}
              alt="Lena holding an open book in bed beside a stack of books"
            />
          </div>

          <div className="photo-feature__details">
            <PhotoSpecs
              specs={[
                { label: 'Focal length', value: '6.8 mm' },
                { label: 'Aperture', value: 'f/1.8' },
                { label: 'Shutter speed', value: '1/125 s' },
                { label: 'ISO', value: '200' },
              ]}
            />

            <div className="cheetah-group-copy">
              <div className="cheetah-group-blocks">
                <div className="cheetah-group-block">
                  <h2>Concept and Composition</h2>
                  <p>
                    For my passion photograph, I wanted to capture myself doing
                    something I really enjoy: reading. I set up the shot in my
                    bedroom at night, where and when I most like to read.
                  </p>
                  <p>
                    I wore a soft hoodie and kept my blanket visible to create
                    the cosy atmosphere I wanted. I stacked the books I’d
                    brought with me and held up the one I was reading at the time.
                  </p>

                  <h3>Lighting</h3>
                  <p>
                    I used my bedside lamp as the light source and angled it away
                    from me so it didn’t shine directly on my face. I mounted my
                    phone on a tripod facing the bed to keep the framing steady.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cheetah-group-block passion-camera-notes">
          <h2>Camera Settings</h2>
          <p>
            The bedside lamp gave me enough light to use ISO 200, helping
            to preserve details like the fleece of my hoodie and the lettering
            on the book cover. I used a shutter speed of 1/125 s to reduce blur
            from my hands moving while I held the book.
          </p>
          <p>
            The wide f/1.8 aperture helped in the low light. The 6.8 mm focal
            length gave me a wide enough view to include myself, the bed and
            the books in the frame.
          </p>

          <h3>Editing</h3>
          <p>
            In Lightroom, I increased contrast and lifted the shadows while
            lowering exposure, highlights, whites and blacks. Most of the
            change came from the colour: I raised the temperature and vibrance,
            brought out the orange and yellow tones, and toned down the blues
            and teals.
          </p>
          <p>
            I cropped the image so my hands holding the book sat roughly
            one third of the way down from the top.
          </p>
        </div>
      </article>
    </section>
  );
}