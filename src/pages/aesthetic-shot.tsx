import { Link } from 'react-router';
import PhotoSpecs from '../components/PhotoSpecs';
import PhotoViewer from '../components/PhotoViewer';

export default function AestheticShot() {
  return (
    <section className="project-detail cheetah-page">
      <Link to="/projects" className="back-to-projects">
        <span aria-hidden="true">←</span>
        <span>Back to projects</span>
      </Link>

      <header className="cheetah-hero">
        <p className="cheetah-kicker">02 / Photography</p>
        <h1 id="aesthetic-shot-title">Aesthetic Shot</h1>
      </header>

      <article className="cheetah-section" aria-labelledby="aesthetic-shot-title">
        <div className="photo-feature photo-feature--passion">
          <div className="photo-feature__image">
            <PhotoViewer
              src={`${import.meta.env.BASE_URL}aesthetic-shot/swan.jpg`}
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
                  <h2>Concept and Composition</h2>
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
          <h2>Camera Settings</h2>
          <p>
            There was enough daylight to use ISO 50, which helped keep noise
            low and preserve detail in the water and background. I shot
            handheld at 1/161 s to reduce blur as the swan swam. The aperture
            was f/2.8 and the equivalent focal length was 120 mm.
          </p>

          <h3>Editing</h3>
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
      </article>
    </section>
  );
}