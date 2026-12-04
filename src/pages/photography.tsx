import { Link } from 'react-router';
import PhotoSpecs from '../components/PhotoSpecs';
import PhotoViewer from '../components/PhotoViewer';

export default function Photography() {
  return (
    <article className="project-detail cheetah-page">
      <Link to="/projects" className="back-to-projects">← Back to projects</Link>
      <header>
        <p>02 / Photography</p>
        <h1>Photography Journal</h1>
        <p>From a rainy riverbank to a room lit by a bedside lamp, these three photographs explore how framing and light change a portrait or scene. Select any photograph to see the full-size edit.</p>
      </header>
      <section aria-labelledby="aesthetic-shot-title" style={{ marginTop: "3rem" }}>
      <header className="cheetah-hero">
        <p className="cheetah-kicker">Photograph 1 of 3</p>
        <h2 id="aesthetic-shot-title">Aesthetic Shot</h2>
      </header>

      <div className="cheetah-section">
        <div className="photo-feature photo-feature--passion">
          <div className="photo-feature__image">
            <PhotoViewer
              src={`${import.meta.env.BASE_URL}aesthetic-shot/swan-thumbnail.jpg`}
              fullSrc={`${import.meta.env.BASE_URL}aesthetic-shot/swan.jpg`}
              alt="A white swan swimming in dark river water, framed by reeds"
            />
          </div>

          <div className="photo-feature__details">
            <PhotoSpecs
              specs={[
                { label: 'Focal length', value: '120 mm equiv.' },
                { label: 'Aperture', value: 'f/2.8' },
                { label: 'Shutter speed', value: '1/161 s' },
                { label: 'ISO', value: '50' },
              ]}
            />

            <div className="cheetah-group-copy">
              <div className="cheetah-group-blocks">
                <div className="cheetah-group-block">
                  <h3>Concept and Composition</h3>
                  <p>
                    I was walking by the river when I spotted a swan. I went
                    down the steps to get closer to its level and crouched so
                    the reeds would frame it and add depth to the photograph.
                  </p>
                  <p>
                    It was a gloomy, rainy day, and the white swan stood out
                    against the dark water. I used my camera’s 3 × 3 grid to
                    position the swan near the lower-left intersection.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cheetah-group-block passion-camera-notes">
          <h3>Camera Settings</h3>
          <p>
            There was enough daylight to use ISO 50, which helped keep noise
            low and preserve detail in the water and background. I shot
            handheld at 1/161 s to reduce blur as the swan swam. The aperture
            was f/2.8 and the equivalent focal length was 120 mm.
          </p>

          <h4>Editing</h4>
          <p>
            I wanted the photo to feel dreamier. In Lightroom, I lowered the
            exposure, highlights, shadows, whites and blacks, then increased
            the contrast slightly and warmed the colour temperature.
          </p>
          <p>
            I masked the swan and raised its exposure and whites so it stood
            out more clearly. Finally, I cropped the image and removed a
            distracting leaf in Photoshop.
          </p>
        </div>
      </div>
      </section>
      <section aria-labelledby="passion-shot-title" style={{ marginTop: "3rem" }}>
      <header className="cheetah-hero">
        <p className="cheetah-kicker">Photograph 2 of 3</p>
        <h2 id="passion-shot-title">Passion Shot</h2>
      </header>

      <div className="cheetah-section">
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
                  <h3>Concept and Composition</h3>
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

                  <h4>Lighting</h4>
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
          <h3>Camera Settings</h3>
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

          <h4>Editing</h4>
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
      </div>
      </section>
      <section aria-labelledby="headshot-title" style={{ marginTop: "3rem" }}>
      <header className="cheetah-hero">
        <p className="cheetah-kicker">Photograph 3 of 3</p>
        <h2 id="headshot-title">Headshot</h2>
      </header>

      <div className="cheetah-section">
        <div className="photo-feature photo-feature--passion">
          <div className="photo-feature__image">
            <PhotoViewer
              src={`${import.meta.env.BASE_URL}headshot-shot/headshot-edited-thumbnail.jpg`}
              fullSrc={`${import.meta.env.BASE_URL}headshot-shot/headshot-edited.jpg`}
              alt="Lena in a dark blue shirt against a plain wall, lit by a window"
            />
          </div>

          <div className="photo-feature__details">
            <PhotoSpecs
              specs={[
                { label: 'Camera', value: 'iPhone 16 Pro' },
                { label: 'Aperture', value: 'f/1.8' },
                { label: 'Shutter speed', value: '1/100 s' },
                { label: 'ISO', value: '160' },
              ]}
            />

            <div className="cheetah-group-copy">
              <div className="cheetah-group-blocks">
                <div className="cheetah-group-block">
                  <h3>Composition and Lighting</h3>
                  <p>
                    I wanted my professional headshot to draw attention to my
                    face. I sat in front of a blank wall and wore a simple
                    dark blue shirt to keep the frame free of distractions.
                  </p>
                  <p>
                    I set my phone on a tripod directly in front of me. The
                    window to my left was my only light source, so I turned
                    my head slightly towards it to bring more light across
                    my face.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="cheetah-group-block passion-camera-notes">
          <h3>Camera Settings</h3>
          <p>
            I took the photo on my iPhone 16 Pro using the Lightroom app,
            which let me set the ISO and shutter speed manually. The window
            light and f/1.8 aperture let me keep the ISO at 160. With the
            phone on a tripod and me sitting still, 1/100 s was enough to
            get a sharp photo.
          </p>

          <h4>Editing</h4>
          <p>
            In Photoshop, I used the Spot Healing Brush to remove stray
            hairs, lint and small blemishes. I used the Patch Tool to fix
            areas that looked blurry after healing and made a few subtle
            adjustments with Liquify.
          </p>
          <p>
            In Lightroom, I lowered the highlights, lifted the shadows and
            used masks to brighten my right cheek and eyes. I used the
            3 × 3 grid to crop the image with my eyes about one third of
            the way down from the top.
          </p>
        </div>
      </div>
      </section>
    </article>
  );
}
