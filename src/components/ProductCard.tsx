import { useState } from "react";

import { useCart } from "../cart";
import type { Product } from "../data";
import { href } from "../router";
import { Icon } from "./ui";

const categoryLabels: Record<Product["category"], string> = {
  telescopes: "TELESCOPES",
  binoculars: "BINOCULARS",
  "rifle-scopes": "RIFLE SCOPES",
  accessories: "ACCESSORIES",
};

export default function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const productPath = href(`/product/${product.slug}`);

  return (
    <article className="product-card">
      <div className="product-image">
        {product.badge && (
          <span className={`badge ${product.badge === "NEW" ? "new" : ""}`}>{product.badge}</span>
        )}
        <a className="quick-view" href={productPath} aria-label={`Quick view ${product.name}`}>
          <Icon name="eye" />
        </a>
        <a className="product-image-link" href={productPath} aria-label={product.name}>
          <img src={product.image} style={{ objectPosition: product.pos }} alt={product.name} />
        </a>
        <span className="product-number">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="product-info">
        <div className="product-type">XINVYU / {categoryLabels[product.category]}</div>
        <h3>
          <a href={productPath}>{product.name}</a>
        </h3>
        <p>{product.spec}</p>
        <div className="product-price">
          <strong>{product.price}</strong>
          <span>
            ★★★★★ <em>({product.reviewCount})</em>
          </span>
        </div>
        <div className="product-actions">
          <button
            onClick={() => {
              addItem(product.slug, 1);
              setAdded(true);
            }}
          >
            {added ? "ADDED ✓" : "ADD TO CART"}
          </button>
          <a href={productPath}>
            VIEW DETAILS <Icon name="chevron" size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
