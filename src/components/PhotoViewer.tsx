import { useRef } from 'react';

type PhotoViewerProps = {
  src: string;
  alt: string;
  fullSrc?: string;
};

export default function PhotoViewer({ src, alt, fullSrc }: PhotoViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        className="photo-viewer-trigger"
        aria-label={`Enlarge photo: ${alt}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        <img src={src} alt={alt} loading="lazy" />
      </button>

      <dialog
        ref={dialogRef}
        className="photo-viewer-dialog"
        aria-label="Enlarged photograph"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
      >
        <button
          type="button"
          className="photo-viewer-close"
          aria-label="Close photo viewer"
          onClick={() => dialogRef.current?.close()}
        >
          ×
        </button>

        <img src={fullSrc ?? src} alt={alt} loading="lazy" />
      </dialog>
    </>
  );
}