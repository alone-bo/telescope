import { useEffect, useRef } from "react";

import type { Review } from "../data";
import { Icon } from "./ui";

export default function PhotoLightbox({
  review,
  photoIndex,
  onClose,
  onStep,
  onSelect,
}: {
  review: Review;
  photoIndex: number;
  onClose: () => void;
  onStep: (direction: number) => void;
  onSelect: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = review.photos[photoIndex];

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onStep(1);
      if (event.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [review, photoIndex, onClose, onStep]);

  return (
    <div
      className="photo-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Customer photos from ${review.name}`}
      onClick={onClose}
    >
      <div className="lightbox-panel" onClick={(event) => event.stopPropagation()}>
        <button
          className="lightbox-close"
          ref={closeRef}
          onClick={onClose}
          aria-label="Close photo viewer"
        >
          <Icon name="x" size={20} />
        </button>
        <div className="lightbox-stage">
          <img src={photo.src} style={{ objectPosition: photo.pos }} alt={photo.alt} />
          <button
            className="lightbox-nav prev"
            onClick={() => onStep(-1)}
            aria-label="Previous photo"
          >
            <Icon name="chevronLeft" size={22} />
          </button>
          <button
            className="lightbox-nav next"
            onClick={() => onStep(1)}
            aria-label="Next photo"
          >
            <Icon name="chevron" size={22} />
          </button>
        </div>
        <div className="lightbox-bar">
          <div>
            <span className="lightbox-label">CUSTOMER PHOTO · {review.name}</span>
            <p>{photo.alt}</p>
          </div>
          <span className="lightbox-count">
            {String(photoIndex + 1).padStart(2, "0")} /{" "}
            {String(review.photos.length).padStart(2, "0")}
          </span>
        </div>
        <div className="lightbox-thumbs">
          {review.photos.map((item, index) => (
            <button
              key={item.src + index}
              className={index === photoIndex ? "active" : ""}
              onClick={() => onSelect(index)}
              aria-label={`View photo ${index + 1}`}
            >
              <img src={item.src} style={{ objectPosition: item.pos }} alt="" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
