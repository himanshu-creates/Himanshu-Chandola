import { useEffect } from 'react';

export default function MobileLightbox({ photo, onClose }) {
  useEffect(() => {
    if (!photo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [photo, onClose]);

  if (!photo) return null;

  return (
    <div
      className="m-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      onClick={onClose}
    >
      <div className="m-lightbox__card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="m-lightbox__close"
          onClick={onClose}
          aria-label="Close photo"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
        <img src={photo.src} alt={photo.alt} className="m-lightbox__img" />
        <p className="m-lightbox__caption">{photo.alt}</p>
      </div>
    </div>
  );
}
