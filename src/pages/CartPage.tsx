import CheckoutSteps from "../components/CheckoutSteps";
import { Breadcrumb } from "../components/Layout";
import ProductCard from "../components/ProductCard";
import { Heading, Icon } from "../components/ui";
import {
  FREE_SHIPPING_THRESHOLD,
  TAX_RATE,
  formatMoney,
  shippingCostFor,
  useCart,
} from "../cart";
import { products, type Product } from "../data";
import { href } from "../router";

const categoryLabels: Record<Product["category"], string> = {
  telescopes: "TELESCOPES",
  binoculars: "BINOCULARS",
  "rifle-scopes": "RIFLE SCOPES",
  accessories: "ACCESSORIES",
};

export default function CartPage() {
  const { detailedLines, count, subtotal, setQuantity, removeItem } = useCart();
  const shipping = shippingCostFor(subtotal);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const recommended = products.filter((product) => product.category === "accessories");

  return (
    <section className="cart-page">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Shopping Cart" }]} />
        <div className="cart-title">
          <div>
            <span className="eyebrow">YOUR SELECTION</span>
            <h1>SHOPPING CART</h1>
            <p>Review your equipment, adjust quantities, and continue to a secure checkout.</p>
          </div>
          <span className="cart-count">
            {String(count).padStart(2, "0")} {count === 1 ? "ITEM" : "ITEMS"}
          </span>
        </div>

        <CheckoutSteps current={1} />

        {detailedLines.length ? (
          <div className="cart-layout">
            <div className="cart-items">
              <div className="cart-table-head">
                <span className="cart-head-product">PRODUCT</span>
                <span>PRICE</span>
                <span>QUANTITY</span>
                <span>TOTAL</span>
              </div>

              {detailedLines.map((line) => (
                <article className="cart-item" key={line.product.slug}>
                  <a
                    className="cart-item-image"
                    href={href(`/product/${line.product.slug}`)}
                    aria-label={line.product.name}
                  >
                    <img
                      src={line.product.image}
                      style={{ objectPosition: line.product.pos }}
                      alt={line.product.name}
                    />
                  </a>
                  <div className="cart-item-info">
                    <small>{categoryLabels[line.product.category]}</small>
                    <h3>
                      <a href={href(`/product/${line.product.slug}`)}>{line.product.name}</a>
                    </h3>
                    <p>{line.product.spec}</p>
                    <button
                      className="cart-remove"
                      onClick={() => removeItem(line.product.slug)}
                    >
                      REMOVE
                    </button>
                  </div>
                  <div className="cart-item-price">{formatMoney(line.unitPrice)}</div>
                  <div className="cart-qty">
                    <button
                      onClick={() => setQuantity(line.product.slug, line.quantity - 1)}
                      disabled={line.quantity <= 1}
                      aria-label={`Decrease quantity of ${line.product.name}`}
                    >
                      <Icon name="minus" size={13} />
                    </button>
                    <span>{line.quantity}</span>
                    <button
                      onClick={() => setQuantity(line.product.slug, line.quantity + 1)}
                      aria-label={`Increase quantity of ${line.product.name}`}
                    >
                      <Icon name="plus" size={13} />
                    </button>
                  </div>
                  <div className="cart-item-total">{formatMoney(line.lineTotal)}</div>
                </article>
              ))}

              <div className="cart-items-foot">
                <a href={href("/shop")}>
                  <Icon name="arrowLeft" size={14} /> CONTINUE SHOPPING
                </a>
                <span>
                  <Icon name="truck" size={15} /> Free standard shipping over{" "}
                  {formatMoney(FREE_SHIPPING_THRESHOLD)}
                </span>
              </div>
            </div>

            <aside className="order-summary cart-summary">
              <h2>ORDER SUMMARY</h2>
              <div className="summary-lines">
                <div>
                  <span>Subtotal</span>
                  <b>{formatMoney(subtotal)}</b>
                </div>
                <div>
                  <span>Shipping</span>
                  <b className={shipping === 0 ? "free" : ""}>
                    {shipping === 0 ? "FREE" : formatMoney(shipping)}
                  </b>
                </div>
                <div>
                  <span>Estimated tax</span>
                  <b>{formatMoney(tax)}</b>
                </div>
              </div>

              {remainingForFreeShipping > 0 && (
                <div className="summary-progress">
                  <p>
                    Add <b>{formatMoney(remainingForFreeShipping)}</b> for free shipping
                  </p>
                  <span>
                    <i
                      style={{
                        width: `${Math.min(
                          100,
                          (subtotal / FREE_SHIPPING_THRESHOLD) * 100
                        )}%`,
                      }}
                    />
                  </span>
                </div>
              )}

              <div className="summary-total">
                <span>TOTAL</span>
                <b>{formatMoney(total)}</b>
              </div>
              <small className="summary-tax-note">
                Estimated tax included. Final tax is confirmed at checkout.
              </small>

              <a className="btn btn-primary summary-checkout" href={href("/checkout")}>
                <span>Proceed to Checkout</span>
                <Icon name="arrow" size={17} />
              </a>

              <div className="summary-trust">
                <span>
                  <Icon name="shield" size={14} /> Secure checkout
                </span>
                <span>
                  <Icon name="check" size={14} /> 30-day returns
                </span>
                <span>
                  <Icon name="award" size={14} /> 2-year warranty
                </span>
              </div>
              <div className="summary-payments">VISA · MASTERCARD · AMEX · PAYPAL</div>
            </aside>
          </div>
        ) : (
          <div className="cart-empty">
            <span className="cart-empty-icon">
              <Icon name="cart" size={30} />
            </span>
            <span className="eyebrow">YOUR CART IS EMPTY</span>
            <h2>NOTHING IN VIEW YET.</h2>
            <p>
              Add optics, accessories, or a configured system to your cart and it will appear
              here.
            </p>
            <div className="button-row">
              <a className="btn btn-primary" href={href("/shop")}>
                <span>Shop All Products</span>
                <Icon name="arrow" size={17} />
              </a>
              <a className="btn btn-outline" href={href("/telescopes")}>
                <span>Explore Telescopes</span>
                <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
        )}

        <section className="cart-recommended">
          <Heading
            eyebrow="COMPLETE YOUR SETUP"
            title={detailedLines.length ? "ADD THE ESSENTIALS." : "POPULAR RIGHT NOW."}
            text="Mounts, cases, and care essentials selected to keep your optics field-ready."
          />
          <div className="product-grid">
            {recommended.map((product, index) => (
              <ProductCard product={product} index={index} key={product.slug} />
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
