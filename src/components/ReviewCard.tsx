import type { Review } from "../data";
import { Icon } from "./ui";

export default function ReviewCard({
  review,
  reviewIndex,
  onPhotoClick,
}: {
  review: Review;
  reviewIndex: number;
  onPhotoClick?: (reviewIndex: number, photoIndex: number) => void;
}) {
  return (
    <article className="review-card">
      <div className="review-top">
        <div className="avatar">
          {review.name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </div>
        <div>
          <h4>{review.name}</h4>
          <small>
            {review.role} · {review.location}
          </small>
        </div>
        <span className="stars">★★★★★</span>
      </div>

      <div className="review-headline">
        <h3>{review.title}</h3>
        <span className="verified-chip">
          <Icon name="check" size={9} /> VERIFIED
        </span>
      </div>
      <p className="review-text">“{review.text}”</p>

      <div className="review-photo-head">
        <span>
          <Icon name="camera" size={12} /> CUSTOMER PHOTOS
        </span>
        <small>{review.date}</small>
      </div>
      <div className="review-photos">
        {review.photos.map((photo, photoIndex) => (
          <button
            key={photo.src + photoIndex}
            onClick={() => onPhotoClick?.(reviewIndex, photoIndex)}
            aria-label={`Open customer photo ${photoIndex + 1} from ${review.name}`}
          >
            <img src={photo.src} style={{ objectPosition: photo.pos }} alt={photo.alt} />
          </button>
        ))}
        <span className="review-photo-count">
          <Icon name="camera" size={11} /> {review.photos.length}
        </span>
      </div>

      <div className="review-product">
        <img src={review.productImage} alt="" />
        <div>
          <small>VERIFIED PURCHASE</small>
          <b>XINVYU {review.product}</b>
        </div>
        <Icon name="chevron" size={17} />
      </div>
    </article>
  );
}
