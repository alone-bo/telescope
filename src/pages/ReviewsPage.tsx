import { useState } from "react";

import { PageCta, PageHero } from "../components/Layout";
import PhotoLightbox from "../components/PhotoLightbox";
import ReviewCard from "../components/ReviewCard";
import { Icon } from "../components/ui";
import { ratingBars, reviews } from "../data";

export default function ReviewsPage() {
  const [lightbox, setLightbox] = useState<{ review: number; photo: number } | null>(null);

  const stepPhoto = (direction: number) => {
    setLightbox((current) => {
      if (!current) return current;
      const total = reviews[current.review].photos.length;
      return { ...current, photo: (current.photo + direction + total) % total };
    });
  };

  return (
    <>
      <PageHero
        eyebrow="CUSTOMER STORIES"
        title="WHAT OUR CUSTOMERS SEE."
        text="Verified feedback and field photos from astronomers, outdoor explorers, agencies, and distribution partners."
        image="/images/xinvyu-hero.png"
        pos="58% 50%"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Reviews" }]}
        stats={[
          { value: "4.9", label: "Average rating" },
          { value: "1,286", label: "Verified reviews" },
          { value: "386", label: "Customer photos" },
        ]}
        actions={
          <a className="btn btn-primary" href="#/contact">
            <span>Share Your Photos</span>
            <Icon name="camera" size={17} />
          </a>
        }
      />

      <section className="section reviews-page">
        <div className="container">
          <div className="reviews-page-summary">
            <div className="reviews-score">
              <strong>4.9</strong>
              <div>
                <span className="stars">★★★★★</span>
                <small>BASED ON 1,286 VERIFIED REVIEWS</small>
              </div>
            </div>
            <div className="rating-bars">
              {ratingBars.map((bar) => (
                <div className="rating-bar" key={bar.label}>
                  <small>{bar.label}</small>
                  <span>
                    <i style={{ width: `${bar.value}%` }} />
                  </span>
                </div>
              ))}
            </div>
            <p>
              Every review below comes from a verified purchase. Customer photos are shared with
              permission and may include field conditions, mounts, and accessories.
            </p>
          </div>

          <div className="reviews-page-grid">
            {reviews.map((review, index) => (
              <ReviewCard
                key={review.name}
                review={review}
                reviewIndex={index}
                onPhotoClick={(reviewIndex, photoIndex) =>
                  setLightbox({ review: reviewIndex, photo: photoIndex })
                }
              />
            ))}
          </div>

          <div className="reviews-page-note">
            <span>
              <span className="stars">★★★★★</span> Trusted by professionals in 12 markets.
            </span>
            <a href="#/contact">ADD YOUR STORY →</a>
          </div>
        </div>
      </section>

      {lightbox && (
        <PhotoLightbox
          review={reviews[lightbox.review]}
          photoIndex={lightbox.photo}
          onClose={() => setLightbox(null)}
          onStep={stepPhoto}
          onSelect={(photo) => setLightbox({ ...lightbox, photo })}
        />
      )}

      <PageCta
        eyebrow="BOUGHT FROM XINVYU?"
        title="SHOW US WHAT YOU SEE."
        text="Share a photo of your setup or the view through it. Featured customer photos earn 10% off a future order."
        primary={{ label: "Share Your Photos", path: "/contact" }}
        secondary={{ label: "Browse Products", path: "/shop" }}
      />
    </>
  );
}
