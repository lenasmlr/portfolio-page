import { Aperture, Camera, Focus, Gauge, Timer } from 'lucide-react';

type SpecName = 'Camera' | 'Focal length' | 'Aperture' | 'Shutter speed' | 'ISO';
type PhotoSpec = { label: SpecName; value: string };

// Match each camera setting to a Lucide icon.
// To swap an icon later, change it here rather than on each project page.
const icons = {
  Camera,
  'Focal length': Focus,
  Aperture,
  'Shutter speed': Timer,
  ISO: Gauge,
};

export default function PhotoSpecs({ specs }: { specs: PhotoSpec[] }) {
  return (
    // A description list pairs each setting name (dt) with its value (dd).
    <dl className="photo-specs" aria-label="Camera settings">
      {specs.map(({ label, value }) => {
        const Icon = icons[label];

        return (
          <div className="photo-specs__item" key={label}>
            <dt>
              {/* Keep the wrapper so App.css still controls the icon's
                  colour and size. The text label already names the setting. */}
              <span className="photo-specs__icon">
                <Icon strokeWidth={1.6} aria-hidden="true" />
              </span>
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        );
      })}
    </dl>
  );
}