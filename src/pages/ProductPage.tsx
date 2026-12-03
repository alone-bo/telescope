import { useState } from "react";

import { useCart } from "../cart";
import { Breadcrumb, PageCta } from "../components/Layout";
import ProductCard from "../components/ProductCard";
import { Heading, Icon } from "../components/ui";
import {
  categories,
  getProduct,
  relatedProducts,
  type Product,
} from "../data";
import { href } from "../router";

function ProductDetail({ product }: { product: Product }) {
  const category = categories[product.category];
  const { addItem } = useCart();
  const gallery = [
    { src: product.image, pos: product.pos ?? "50% 50%", alt: product.name },
    { src: "/images/xinvyu-lens.png", pos: "48% 50%", alt: `${product.name} optical detail` },
    { src: "/images/xinvyu-oem.png", pos: "58% 50%", alt: `${product.name} components` },
  ];
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const related = relatedProducts(product);

  return (
    <>
      <section className="product-page">
        <div className="container">
          <Breadcrumb
            items={[
              { label: "Home", path: "/" },
              { label: category.name, path: `/${category.slug}` },
              { label: product.name },
            ]}
          />
          <div className="product-layout">
            <div className="product-gallery">
              <div className="gallery-main">
                <img
                  src={gallery[activeImage].src}
                  style={{ objectPosition: gallery[activeImage].pos }}
                  alt={gallery[activeImage].alt}
                />
                {product.badge && <span className="gallery-badge">{product.badge}</span>}
              </div>
              <div className="gallery-thumbs">
                {gallery.map((image, index) => (
                  <button
                    className={activeImage === index ? "active" : ""}
                    key={image.src + index}
                    onClick={() => setActiveImage(index)}
                    aria-label={`View product image ${index + 1}`}
                  >
                    <img src={image.src} style={{ objectPosition: image.pos }} alt="" />
                  </button>
                ))}
              </div>
            </div>

            <div className="product-purchase">
              <span className="eyebrow">XINVYU / {category.name.toUpperCase()}</span>
              <h1>{product.name}</h1>
              <div className="product-detail-rating">
                <span className="stars">★★★★★</span>
                <b>{product.rating.toFixed(1)}</b>
                <small>{product.reviewCount} verified reviews</small>
              </div>
              <p className="product-detail-summary">{product.summary}</p>
              <div className="product-detail-price">
                {product.price} <small>USD</small>
              </div>
              <div className="product-stock">
                <Icon name="check" size={14} /> In stock — ships within 2 business days
              </div>

              <div className="product-buy-row">
                <div className="quantity-control" aria-label="Quantity">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                  >
                    <Icon name="minus" size={14} />
                  </button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    <Icon name="plus" size={14} />
                  </button>
                </div>
                <button
                  className="btn btn-primary product-add"
                  onClick={() => {
                    addItem(product.slug, quantity);
                    setAdded(true);
                  }}
                >
                  <span>ADD TO CART</span>
                  <Icon name="cart" size={17} />
                </button>
              </div>

              {added && (
                <div className="product-added">
                  <Icon name="check" size={14} />
                  <span>
                    {quantity} × {product.name} added to your cart.
                  </span>
                  <a href={href("/cart")}>VIEW CART →</a>
                </div>
              )}

              <a className="product-quote-link" href={href("/contact")}>
                <Icon name="file" size={15} />
                Request a formal quote or volume pricing
                <Icon name="arrow" size={14} />
              </a>

              <ul className="product-feature-list">
                {product.features.map((feature) => (
                  <li key={feature}>
                    <Icon name="check" size={13} />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="product-assurance">
                <span>
                  <Icon name="globe" size={15} /> Global shipping
                </span>
                <span>
                  <Icon name="shield" size={15} /> 2-year warranty
                </span>
                <span>
                  <Icon name="headset" size={15} /> Expert support
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section product-details-section">
        <div className="container product-details-grid">
          <div className="product-overview">
            <div className="eyebrow">PRODUCT OVERVIEW</div>
            <h2>ENGINEERED FOR THE FIELD.</h2>
            <p>{product.description}</p>
            <div className="overview-highlights">
              {product.features.slice(0, 3).map((feature) => (
                <div key={feature}>
                  <Icon name="focus" size={20} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="spec-panel">
            <h3>TECHNICAL SPECIFICATIONS</h3>
            {product.specs.map((spec) => (
              <div key={spec.label}>
                <span>{spec.label}</span>
                <b>{spec.value}</b>
              </div>
            ))}
            <a href={href("/contact")}>
              <Icon name="download" size={15} /> DOWNLOAD SPEC SHEET
            </a>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section related-products">
          <div className="container">
            <Heading
              title="COMPLETE THE SETUP"
              text={`More ${category.name.toLowerCase()} selected for the same kind of work.`}
            />
            <div className="product-grid">
              {related.map((item, index) => (
                <ProductCard product={item} index={index} key={item.slug} />
              ))}
            </div>
          </div>
        </section>
      )}

      <PageCta
        eyebrow="NEED A CONFIGURED SYSTEM?"
        title="BUILD THE OPTIC AROUND THE MISSION."
        text="Our team can match mounts, reticles, tripods, and accessories to your exact operational requirements."
        primary={{ label: "Request a Quote", path: "/contact" }}
        secondary={{ label: "Custom Solutions", path: "/custom-solutions" }}
      />
    </>
  );
}

export default function ProductPage({ slug }: { slug: string }) {
  const product = getProduct(slug);

  if (!product) {
    return (
      <section className="section not-found">
        <div className="container">
          <span className="eyebrow">404 / PRODUCT NOT FOUND</span>
          <h1>THIS OPTIC IS OUT OF VIEW.</h1>
          <p>The product you are looking for may have moved or been retired.</p>
          <a className="btn btn-primary" href={href("/shop")}>
            <span>Browse All Products</span>
            <Icon name="arrow" size={17} />
          </a>
        </div>
      </section>
    );
  }

  return <ProductDetail product={product} />;
}
