import { FormEvent, useEffect, useRef, useState } from "react";

import {
  collections,
  featuredProducts,
  purchasePlans,
  ratingBars,
  reviews,
  scenarios,
} from "../data";
import { href } from "../router";
import PhotoLightbox from "../components/PhotoLightbox";
import ProductCard from "../components/ProductCard";
import ReviewCard from "../components/ReviewCard";
import { Button, Heading, Icon, type IconName } from "../components/ui";

function Hero() {
  return (
    <section className="hero" id="home">
      <img
        src="/images/xinvyu-hero.png"
        alt="XINVYU professional spotting scope overlooking a mountain range at dusk"
      />
      <div className="hero-shade" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span />
            PROFESSIONAL OPTICAL EQUIPMENT
          </div>
          <h1>
            PRECISION OPTICS.
            <br />
            <em>EXPLORE BEYOND.</em>
          </h1>
          <p>
            Discover the world with advanced optical technology. Professional telescopes,
            binoculars, and custom optical solutions engineered for precision and reliability.
          </p>
          <div className="button-row">
            <Button href="/shop">Explore Products</Button>
            <Button outline dark href="/custom-solutions">
              Custom Solutions
            </Button>
          </div>
        </div>
        <div className="hero-spec">
          <span>FIELD TESTED</span>
          <strong>60×</strong>
          <small>OPTICAL ZOOM</small>
        </div>
      </div>
      <div className="slider-control">
        <b>01</b>
        <span>
          <i />
        </span>
        <em>03</em>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    ["settings", "PRECISION ENGINEERING", "Advanced optical technology"],
    ["shield", "QUALITY ASSURANCE", "Strict inspection standards"],
    ["tool", "OEM / ODM SERVICE", "Flexible custom solutions"],
    ["globe", "GLOBAL SHIPPING", "Reliable worldwide delivery"],
    ["headset", "PROFESSIONAL SUPPORT", "Responsive technical assistance"],
  ] as [IconName, string, string][];
  return (
    <section className="trust-bar">
      <div className="container trust-grid">
        {items.map(([icon, title, text]) => (
          <div className="trust-item" key={title}>
            <span>
              <Icon name={icon} size={27} />
            </span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function FeaturedProducts() {
  const tabs = [
    { label: "All Products", path: "/shop" },
    { label: "Telescopes", path: "/telescopes" },
    { label: "Binoculars", path: "/binoculars" },
    { label: "Rifle Scopes", path: "/rifle-scopes" },
    { label: "Accessories", path: "/accessories" },
  ];
  return (
    <section className="section products-section" id="telescopes">
      <div className="container">
        <Heading
          title="OUR FEATURED PRODUCTS"
          text="Explore professional optical equipment designed for precision, performance, and reliability."
        />
        <div className="tabs">
          {tabs.map((tab) => (
            <a href={href(tab.path)} key={tab.label}>
              {tab.label}
            </a>
          ))}
        </div>
        <div className="product-grid">
          {featuredProducts.map((product, index) => (
            <ProductCard product={product} index={index} key={product.slug} />
          ))}
        </div>
        <div className="center">
          <Button outline href="/shop">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
}

function Technology() {
  const features = [
    [
      "eye",
      "HD OPTICAL LENS",
      "High-definition performance with outstanding edge-to-edge clarity.",
    ],
    [
      "layers",
      "ADVANCED COATING",
      "Enhanced light transmission and dramatically reduced reflection.",
    ],
    ["focus", "PRECISION FOCUSING", "Smooth, accurate adjustment with tactile control."],
    ["shield", "DURABLE CONSTRUCTION", "Rugged materials made for demanding environments."],
  ] as [IconName, string, string][];
  return (
    <section className="technology">
      <div className="tech-image">
        <img src="/images/xinvyu-lens.png" alt="Close-up of advanced XINVYU optical lens coating" />
        <div className="tech-callout">
          <span>01</span>
          <p>
            MULTI-LAYER
            <br />
            <b>OPTICAL COATING</b>
          </p>
        </div>
      </div>
      <div className="tech-copy">
        <Heading
          eyebrow="ENGINEERED FOR PRECISION"
          title={"SEE EVERY DETAIL.\nEXPERIENCE EVERY MOMENT."}
          light
        />
        <p className="tech-intro">
          From advanced lens coatings to precision focusing systems, every detail is designed to
          deliver clear images, stable performance, and dependable operation.
        </p>
        <div className="feature-grid">
          {features.map(([icon, title, text]) => (
            <div className="tech-feature" key={title}>
              <Icon name={icon} size={25} />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
        <Button href="/telescopes">Learn More</Button>
      </div>
    </section>
  );
}

function Scenarios() {
  return (
    <section className="section scenarios">
      <div className="container">
        <Heading
          title="EXPLORE THE WORLD WITH XINVYU"
          text="Professional optics for every adventure and observation experience."
        />
        <div className="scenario-grid">
          {scenarios.map((s) => (
            <article className="image-card" key={s.title}>
              <img src={s.image} alt={s.title} />
              <div className="image-overlay" />
              <div className="image-copy">
                <span>{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <a href={href(s.path)}>
                  EXPLORE EXPERIENCE <Icon name="arrow" size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OEM() {
  return (
    <section className="oem" id="custom-solutions">
      <img
        src="/images/xinvyu-oem.png"
        alt="Precision optical lens components for OEM manufacturing"
      />
      <div className="oem-gradient" />
      <div className="container oem-inner">
        <div className="oem-copy">
          <Heading
            eyebrow="OEM & ODM SOLUTIONS"
            title={"YOUR VISION.\nOUR OPTICAL EXPERTISE."}
            light
          />
          <p>
            XINVYU provides flexible optical manufacturing solutions for global brands,
            distributors, and professional businesses. From optical configurations to branding and
            packaging, we turn your ideas into market-ready products.
          </p>
          <div className="capabilities">
            {[
              "Custom Optical Design",
              "Private Label Manufacturing",
              "Product Configuration",
              "Custom Packaging & Branding",
            ].map((x) => (
              <span key={x}>
                <i>
                  <Icon name="check" size={14} />
                </i>
                {x}
              </span>
            ))}
          </div>
          <div className="button-row">
            <Button href="/contact">Request a Custom Quote</Button>
            <Button outline dark href="/custom-solutions">
              Explore OEM / ODM
            </Button>
          </div>
        </div>
      </div>
      <span className="oem-index">OPTICAL ENGINEERING / 06</span>
    </section>
  );
}

function Collections() {
  return (
    <section className="section collections">
      <div className="container-wide">
        <Heading
          title="EXPLORE OUR COLLECTIONS"
          text="Find the right optical equipment for your needs."
        />
        <div className="collection-grid">
          {collections.map((c, i) => (
            <article className="collection-card" key={c.title}>
              <img src={c.image} alt={c.title} />
              <div className="image-overlay" />
              <div className="collection-copy">
                <span>0{i + 1}</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <a href={href(c.path)}>
                  EXPLORE <Icon name="arrow" size={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PurchaseOptions() {
  return (
    <section className="purchase" id="ways-to-buy">
      <div className="container">
        <div className="purchase-head">
          <span className="purchase-eyebrow">HOW TO BUY</span>
          <h2>
            Three ways to buy. <em>Choose what fits.</em>
          </h2>
          <p>
            Choose the channel that matches how your funding flows and how your purchase is
            classified.
            <br />
            Every channel ships the same optical engineering — only the terms and support change.
          </p>
        </div>
        <div className="purchase-grid">
          {purchasePlans.map((plan) => (
            <article
              id={plan.id}
              key={plan.id}
              className={`plan-card ${plan.featured ? "featured" : ""}`}
            >
              {plan.featured && <span className="plan-badge">MOST CHOSEN</span>}
              <span className="plan-icon">
                <Icon name={plan.icon} size={23} />
              </span>
              <span className="plan-audience">{plan.audience}</span>
              <h3>{plan.title}</h3>
              <p>{plan.text}</p>
              <ul className="plan-features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Icon name="check" size={13} />
                    {feature}
                  </li>
                ))}
              </ul>
              <a className="plan-btn" href={href(plan.path)}>
                {plan.cta}
                <Icon name="arrow" size={15} />
              </a>
            </article>
          ))}
        </div>
        <div className="purchase-note">
          <Icon name="headset" size={15} />
          <span>
            Not sure which channel applies?{" "}
            <a href={href("/contact")}>Talk to our procurement team</a>.
          </span>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [progress, setProgress] = useState(0);
  const [lightbox, setLightbox] = useState<{ review: number; photo: number } | null>(null);

  const updateScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const ratio = max > 0 ? Math.min(1, Math.max(0, track.scrollLeft / max)) : 0;
    setProgress(ratio);
    setAtStart(track.scrollLeft <= 2);
    setAtEnd(track.scrollLeft >= max - 2);
  };

  const scrollReviews = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".review-card");
    const gap = parseFloat(getComputedStyle(track).columnGap || "20") || 20;
    const step = (card?.offsetWidth ?? track.clientWidth) + gap;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const stepPhoto = (direction: number) => {
    setLightbox((current) => {
      if (!current) return current;
      const total = reviews[current.review].photos.length;
      return { ...current, photo: (current.photo + direction + total) % total };
    });
  };

  useEffect(() => {
    updateScroll();
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(updateScroll);
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="reviews-head">
          <div className="reviews-title">
            <div className="eyebrow">VERIFIED CUSTOMER STORIES</div>
            <h2>WHAT OUR CUSTOMERS SAY</h2>
            <p>
              Real feedback — and real photos — from astronomers, outdoor explorers, agencies,
              and distribution partners around the world.
            </p>
          </div>
          <div className="reviews-summary">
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
          </div>
        </div>

        <div className="reviews-toolbar">
          <span className="reviews-photo-total">
            <Icon name="camera" size={16} />
            386 customer photos shared
          </span>
          <div className="reviews-arrows">
            <span className="review-counter">06 STORIES</span>
            <button
              onClick={() => scrollReviews(-1)}
              disabled={atStart}
              aria-label="Previous reviews"
            >
              <Icon name="chevronLeft" size={18} />
            </button>
            <button onClick={() => scrollReviews(1)} disabled={atEnd} aria-label="Next reviews">
              <Icon name="chevron" size={18} />
            </button>
          </div>
        </div>

        <div className="review-viewport">
          <div className="review-track" ref={trackRef} onScroll={updateScroll}>
            {reviews.map((review, reviewIndex) => (
              <ReviewCard
                key={review.name}
                review={review}
                reviewIndex={reviewIndex}
                onPhotoClick={(reviewIndexValue, photoIndex) =>
                  setLightbox({ review: reviewIndexValue, photo: photoIndex })
                }
              />
            ))}
          </div>
        </div>

        <div className="review-progress">
          <span style={{ width: `${10 + progress * 90}%` }} />
        </div>
        <div className="reviews-footer">
          <span className="review-hint">SWIPE OR DRAG TO EXPLORE ALL STORIES</span>
          <a className="review-link" href={href("/reviews")}>
            VIEW ALL REVIEWS <Icon name="arrow" size={16} />
          </a>
        </div>

        <div className="review-share">
          <span className="review-share-icon">
            <Icon name="camera" size={24} />
          </span>
          <div>
            <h3>SHOW US YOUR VIEW</h3>
            <p>
              Share a photo of your XINVYU setup or what you see through it. Featured photos earn
              10% off a future order.
            </p>
          </div>
          <a href={href("/contact")}>
            SHARE YOUR PHOTOS <Icon name="arrow" size={15} />
          </a>
        </div>

        {lightbox && (
          <PhotoLightbox
            review={reviews[lightbox.review]}
            photoIndex={lightbox.photo}
            onClose={() => setLightbox(null)}
            onStep={stepPhoto}
            onSelect={(photo) => setLightbox({ ...lightbox, photo })}
          />
        )}
      </div>
    </section>
  );
}

function AssuranceNews() {
  const assurances = [
    ["01", "QUALITY CONTROL", "Every product undergoes careful multi-stage quality inspection."],
    [
      "02",
      "PROFESSIONAL MANUFACTURING",
      "Reliable production processes backed by optical expertise.",
    ],
    ["03", "GLOBAL BUSINESS SUPPORT", "Supporting customers and partners in markets worldwide."],
    ["04", "CONTINUOUS INNOVATION", "Developing optics for evolving professional demands."],
  ];
  const news = [
    [
      "MAY 24, 2026",
      "How to Choose the Right Telescope",
      "A practical guide to aperture, focal length, mounts, and your observation goals.",
      "/images/xinvyu-hero.png",
    ],
    [
      "APR 10, 2026",
      "Understanding Optical Magnification",
      "Why magnification is only one part of a clear, useful viewing experience.",
      "https://images.unsplash.com/photo-1446776877081-d282a0f896e2?auto=format&fit=crop&w=900&q=85",
    ],
    [
      "MAR 18, 2026",
      "The Advantage of Advanced Lens Coatings",
      "How modern coatings improve transmission, contrast, and color fidelity.",
      "/images/xinvyu-lens.png",
    ],
  ];
  return (
    <section className="assurance" id="about-us">
      <div className="container assurance-inner">
        <div className="factory-image">
          <img
            src="/images/xinvyu-oem.png"
            alt="XINVYU precision optical manufacturing laboratory"
          />
          <span>
            MANUFACTURING
            <br />
            EXCELLENCE
          </span>
        </div>
        <div className="assurance-copy">
          <Heading
            eyebrow="THE XINVYU STANDARD"
            title="WHY CHOOSE XINVYU"
            text="Committed to optical innovation, quality manufacturing, and customer satisfaction."
            light
          />
          <div className="assurance-list">
            {assurances.map((a) => (
              <div key={a[0]}>
                <span>{a[0]}</span>
                <div>
                  <h3>{a[1]}</h3>
                  <p>{a[2]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="container news-wrap">
        <div className="news-title">
          <div>
            <span className="eyebrow">KNOWLEDGE & EXPERTISE</span>
            <h2>NEWS & INSIGHTS</h2>
          </div>
          <a href="#" onClick={(event) => event.preventDefault()}>
            VIEW ALL ARTICLES <Icon name="arrow" size={16} />
          </a>
        </div>
        <div className="news-grid">
          {news.map((n) => (
            <article className="news-card" key={n[1]}>
              <div>
                <img src={n[3]} alt={n[1]} />
              </div>
              <small>{n[0]} · OPTICAL GUIDE</small>
              <h3>{n[1]}</h3>
              <p>{n[2]}</p>
              <a href="#" onClick={(event) => event.preventDefault()}>
                READ MORE <Icon name="arrow" size={15} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inquiry() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <section className="inquiry">
      <img src="/images/xinvyu-hero.png" alt="" />
      <div className="inquiry-shade" />
      <div className="container inquiry-inner">
        <div className="inquiry-copy">
          <span className="eyebrow">START A CONVERSATION</span>
          <h2>
            LET’S EXPLORE
            <br />
            <em>NEW POSSIBILITIES</em>
          </h2>
          <p>
            Looking for professional optical products, customized solutions, or business
            cooperation? Our team is ready to help.
          </p>
          <div className="contact-lines">
            <span>
              <Icon name="mail" /> sales@xinvyu-optics.com
            </span>
            <span>
              <Icon name="phone" /> +1 888 398 1236
            </span>
            <span>
              <Icon name="location" /> Global sales & support
            </span>
          </div>
        </div>
        <form className="inquiry-form" onSubmit={submit}>
          <div className="form-head">
            <span>BUSINESS INQUIRY</span>
            <b>Response within 24 hours</b>
          </div>
          <div className="form-grid">
            <label>
              FULL NAME *<input required placeholder="Your name" />
            </label>
            <label>
              EMAIL ADDRESS *<input required type="email" placeholder="name@company.com" />
            </label>
            <label>
              COMPANY NAME
              <input placeholder="Company or organization" />
            </label>
            <label>
              PRODUCT INTEREST
              <select defaultValue="">
                <option value="" disabled>
                  Select a category
                </option>
                <option>Telescopes</option>
                <option>Binoculars</option>
                <option>Scopes & Accessories</option>
                <option>Military & Defense</option>
                <option>Law Enforcement</option>
                <option>Wholesale / Distribution</option>
                <option>OEM / ODM</option>
              </select>
            </label>
            <label>
              QUANTITY
              <input type="number" placeholder="Estimated quantity" />
            </label>
            <label className="full">
              MESSAGE *<textarea required placeholder="Tell us about your requirements..." />
            </label>
          </div>
          {sent ? (
            <div className="form-success">
              <Icon name="check" /> Thank you. Our optical specialists will contact you shortly.
            </div>
          ) : (
            <Button type="submit">Send Your Inquiry</Button>
          )}
          <small>For product inquiries, OEM/ODM projects, and wholesale cooperation.</small>
        </form>
      </div>
    </section>
  );
}


export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <FeaturedProducts />
      <Technology />
      <Scenarios />
      <OEM />
      <Collections />
      <PurchaseOptions />
      <Reviews />
      <AssuranceNews />
      <Inquiry />
    </>
  );
}
