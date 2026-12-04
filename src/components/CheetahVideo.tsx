import { useRef, useState } from 'react';
import cheetahPoster from '../assets/cheetah-poster.jpg';

export default function CheetahVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showPlay, setShowPlay] = useState(true);
  const videoSrc = `${import.meta.env.BASE_URL}cheetah/cheetah-ad.mp4`;

  async function playVideo() {
    const video = videoRef.current;
    if (!video) return;

    try {
      await video.play();
    } catch {
      // Keep the button available if playback could not start.
      setShowPlay(true);
    }
  }

  return (
    <div className="cheetah-player">
      <video
        ref={videoRef}
        className="cheetah-video"
        src={videoSrc}
        poster={cheetahPoster}
        controls
        playsInline
        preload="metadata"
        aria-label="Cheetah perfume advertisement"
        onPlaying={() => {
          if (document.activeElement?.classList.contains('cheetah-player__play')) {
            videoRef.current?.focus();
          }
          setShowPlay(false);
        }}
        onEnded={() => setShowPlay(true)}
      />

      {showPlay && (
        <button
          type="button"
          className="cheetah-player__play"
          onClick={playVideo}
          aria-label="Play the Cheetah advert"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M8 5v14l12-7z" />
          </svg>
        </button>
      )}
    </div>
  );
}