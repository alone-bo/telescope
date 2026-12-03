import { useState } from "react";

import { PageCta, PageHero } from "../components/Layout";
import ProductCard from "../components/ProductCard";
import { Icon } from "../components/ui";
import { categories, products, type CategorySlug, type Product } from "../data";

const shopCategoryFilters: Record<string, CategorySlug> = {
  Telescopes: "telescopes",
  Binoculars: "binoculars",
  "Rifle Scopes": "rifle-scopes",
  Accessories: "accessories",
};

const filterSlugs: Record<string, string[]> = {
  Astronomical: ["professional-astronomical-telescope", "apochromatic-refractor-102"],
  Spotting: ["hd-pro-spotting-scope"],
  Travel: ["compact-travel-telescope"],
  Birding: ["compact-8x32-field-binoculars", "high-power-ed-binoculars"],
  Marine: ["marine-7x50-binoculars"],
  Astronomy: ["wide-field-10x50-binoculars", "professional-astronomical-telescope"],
  Tactical: ["tactical-precision-rifle-scope", "mil-spec-prism-scope-1-8x24"],
  Hunting: ["lightweight-hunting-scope-3-12x42"],
  "Long Range": ["long-range-ffp-scope-5-25x56"],
  Support: ["carbon-fiber-tripod", "universal-scope-mount"],
  Protection: ["carry-case-harness"],
  Care: ["optical-cleaning-kit"],
};

const sortProducts = (list: Product[], sort: string) => {
  const sorted = [...list];
  if (sort === "price-low" || sort === "price-high") {
    const value = (product: Product) =>
      Number(product.price.replace(/[^0-9.]/g, "")) || 0;
    sorted.sort((a, b) =>
      sort === "price-low" ? value(a) - value(b) : value(b) - value(a)
    );
  } else if (sort === "rating") {
    sorted.sort((a, b) => b.rating - a.rating);
  } else {
    sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }
  return sorted;
};

export default function CategoryPage({ slug }: { slug: CategorySlug | "all" }) {
  const isAll = slug === "all";
  const category = isAll ? null : categories[slug];
  const filters = isAll
    ? ["All Products", "Telescopes", "Binoculars", "Rifle Scopes", "Accessories"]
    : category?.filters ?? [];
  const [filter, setFilter] = useState(filters[0] ?? "All Products");
  const [sort, setSort] = useState("featured");

  const baseProducts = isAll
    ? products
    : products.filter((product) => product.category === slug);

  let filtered = baseProducts;
  if (!filter.startsWith("All")) {
    const mappedCategory = shopCategoryFilters[filter];
    if (mappedCategory) {
      filtered = products.filter((product) => product.category === mappedCategory);
    } else if (filterSlugs[filter]) {
      filtered = baseProducts.filter((product) => filterSlugs[filter].includes(product.slug));
    }
  }

  const visible = sortProducts(filtered, sort);
  const name = isAll ? "All Products" : category?.name ?? "Products";

  return (
    <>
      <PageHero
        eyebrow={isAll ? "FULL CATALOGUE" : category?.eyebrow ?? "OPTICAL RANGE"}
        title={isAll ? "PRECISION OPTICS FOR EVERY MISSION." : category?.title ?? "OPTICAL EQUIPMENT."}
        text={
          isAll
            ? "Browse the complete XINVYU range: telescopes, binoculars, rifle scopes, and the accessories that keep them field-ready."
            : category?.text ?? ""
        }
        image={isAll ? "/images/xinvyu-hero.png" : category?.image ?? "/images/xinvyu-hero.png"}
        pos={isAll ? "62% 50%" : category?.pos}
        breadcrumb={[
          { label: "Home", path: "/" },
          ...(isAll
            ? [{ label: "Shop All" }]
            : [
                { label: "Products", path: "/shop" },
                { label: category?.name ?? name },
              ]),
        ]}
        stats={
          isAll
            ? [
                { value: "16", label: "Products" },
                { value: "04", label: "Categories" },
                { value: "12", label: "Markets served" },
              ]
            : category?.stats
        }
        actions={
          <a className="btn btn-primary" href="#/contact">
            <span>Request Guidance</span>
            <Icon name="arrow" size={17} />
          </a>
        }
      />

      <section className="section catalog-section">
        <div className="container">
          <div className="catalog-head">
            <div>
              <div className="eyebrow">SHOP {name.toUpperCase()}</div>
              <h2>{isAll ? "THE FULL RANGE" : "CHOOSE YOUR INSTRUMENT"}</h2>
              <p>
                {isAll
                  ? "Every product is built around the same principle: optical clarity that stays dependable in the field."
                  : category?.intro}
              </p>
            </div>
            <span className="catalog-count">
              {String(visible.length).padStart(2, "0")} PRODUCTS
            </span>
          </div>

          <div className="catalog-toolbar">
            <div className="tabs catalog-tabs">
              {filters.map((item) => (
                <button
                  className={filter === item ? "active" : ""}
                  key={item}
                  onClick={() => setFilter(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <label className="sort-control">
              SORT BY
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option value="featured">Featured</option>
                <option value="rating">Top rated</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
          </div>

          {visible.length ? (
            <div className="product-grid catalog-grid">
              {visible.map((product, index) => (
                <ProductCard product={product} index={index} key={product.slug} />
              ))}
            </div>
          ) : (
            <div className="catalog-empty">
              <Icon name="focus" size={28} />
              <h3>NO PRODUCTS IN THIS FILTER</h3>
              <p>Try another category or browse the full range.</p>
              <button onClick={() => setFilter(filters[0])}>RESET FILTER</button>
            </div>
          )}

          <div className="category-notes">
            {([
              ["shield", "FIELD-TESTED", "Every model is inspected and tested before it ships."],
              ["award", "2-YEAR WARRANTY", "Covered optical and mechanical support as standard."],
              ["headset", "EXPERT SUPPORT", "Talk to an optics specialist before you buy."],
            ] as const).map(([icon, title, text]) => (
              <div key={title}>
                <Icon name={icon} size={22} />
                <div>
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="NEED HELP CHOOSING?"
        title="TELL US HOW YOU OBSERVE."
        text="Our specialists can match magnification, aperture, and accessories to the way you actually use your optics."
        primary={{ label: "Talk to a Specialist", path: "/contact" }}
        secondary={{ label: "Explore Custom Solutions", path: "/custom-solutions" }}
      />
    </>
  );
}
