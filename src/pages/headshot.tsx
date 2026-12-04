import { Link } from 'react-router';
import PhotoSpecs from '../components/PhotoSpecs';
import PhotoViewer from '../components/PhotoViewer';

export default function Headshot() {
  return (
    <section className="project-detail cheetah-page">
      <Link to="/projects" className="back-to-projects">
        <span aria-hidden="true">←</span>
        <span>Back to projects</span>
      </Link>

      <header className="cheetah-hero">
        <p className="cheetah-kicker">04 / Photography</p>
        <h1 id="headshot-title">Headshot</h1>
      </header>

      <article className="cheetah-section" aria-labelledby="headshot-title">
        <div className="photo-feature photo-feature--passion">
          <div className="photo-feature__image">
            <PhotoViewer
              src={`${import.meta.env.BASE_URL}headshot-shot/headshot-thumbnail.jpg`}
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
                  <h2>Composition and Lighting</h2>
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
          <h2>Camera Settings</h2>
          <p>
            I took the photo on my iPhone 16 Pro using the Lightroom app,
            which let me set the ISO and shutter speed manually. The window
            light and f/1.8 aperture let me keep the ISO at 160. With the
            phone on a tripod and me sitting still, 1/100 s was enough to
            get a sharp photo.
          </p>

          <h3>Editing</h3>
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
      </article>
    </section>
  );
}