import { useState, type FormEvent } from "react";

import CheckoutSteps from "../components/CheckoutSteps";
import { Breadcrumb } from "../components/Layout";
import { Icon } from "../components/ui";
import {
  TAX_RATE,
  formatMoney,
  shippingCostFor,
  useCart,
} from "../cart";
import { makeOrderNumber, saveLastOrder, type OrderRecord } from "../order";
import { href } from "../router";

const countries = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Spain",
  "Australia",
  "Japan",
  "India",
  "Singapore",
  "United Arab Emirates",
  "Other",
];

export default function CheckoutPage() {
  const { detailedLines, subtotal, clearCart } = useCart();
  const [shippingId, setShippingId] = useState("standard");
  const [placing, setPlacing] = useState(false);

  const standardShipping = shippingCostFor(subtotal);
  const shippingOptions = [
    { id: "standard", label: "Standard Delivery", eta: "5–7 business days", price: standardShipping },
    { id: "express", label: "Express Delivery", eta: "2–3 business days", price: 34 },
    { id: "priority", label: "Priority Delivery", eta: "1–2 business days", price: 58 },
  ];
  const selectedShipping =
    shippingOptions.find((option) => option.id === shippingId) ?? shippingOptions[0];
  const tax = subtotal * TAX_RATE;
  const total = subtotal + selectedShipping.price + tax;

  const placeOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name: string) => String(form.get(name) ?? "").trim();
    const firstName = value("firstName");
    const lastName = value("lastName");
    const order: OrderRecord = {
      number: makeOrderNumber(),
      placedAt: new Date().toISOString(),
      email: value("email"),
      name: `${firstName} ${lastName}`.trim(),
      address: [
        value("address"),
        value("address2"),
        `${value("city")}, ${value("state")} ${value("postal")}`,
        value("country"),
      ]
        .filter(Boolean)
        .join(", "),
      shippingLabel: selectedShipping.label,
      items: detailedLines.map((line) => ({
        slug: line.product.slug,
        name: line.product.name,
        image: line.product.image,
        pos: line.product.pos,
        quantity: line.quantity,
        unitPrice: line.unitPrice,
        lineTotal: line.lineTotal,
      })),
      subtotal,
      shipping: selectedShipping.price,
      tax,
      total,
    };

    setPlacing(true);
    saveLastOrder(order);
    window.location.hash = "/checkout/success";
    clearCart();
  };

  if (placing) {
    return (
      <section className="checkout-page">
        <div className="container checkout-processing">
          <Icon name="clock" size={34} />
          <span className="eyebrow">FINALIZING</span>
          <h1>PROCESSING YOUR ORDER...</h1>
          <p>Preparing your confirmation. This will only take a moment.</p>
        </div>
      </section>
    );
  }

  if (!detailedLines.length) {
    return (
      <section className="checkout-page">
        <div className="container">
          <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Checkout" }]} />
          <CheckoutSteps current={2} />
          <div className="cart-empty">
            <span className="cart-empty-icon">
              <Icon name="cart" size={30} />
            </span>
            <span className="eyebrow">NOTHING TO CHECK OUT</span>
            <h2>YOUR CART IS EMPTY.</h2>
            <p>Add a product to your cart before starting checkout.</p>
            <div className="button-row">
              <a className="btn btn-primary" href={href("/shop")}>
                <span>Shop All Products</span>
                <Icon name="arrow" size={17} />
              </a>
              <a className="btn btn-outline" href={href("/cart")}>
                <span>View Cart</span>
                <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="checkout-page">
      <div className="container">
        <Breadcrumb
          items={[
            { label: "Home", path: "/" },
            { label: "Cart", path: "/cart" },
            { label: "Checkout" },
          ]}
        />
        <div className="checkout-title">
          <div>
            <span className="eyebrow">SECURE CHECKOUT</span>
            <h1>CHECKOUT</h1>
            <p>Complete your details to place the order. Payment is simulated in this demo.</p>
          </div>
          <span className="cart-count">
            <Icon name="lock" size={13} /> ENCRYPTED
          </span>
        </div>

        <CheckoutSteps current={2} />

        <form className="checkout-layout" onSubmit={placeOrder}>
          <div className="checkout-form">
            <section className="checkout-section">
              <div className="checkout-section-title">
                <span>01</span>
                <div>
                  <h2>CONTACT INFORMATION</h2>
                  <p>We will use this to send your order confirmation.</p>
                </div>
              </div>
              <div className="checkout-grid">
                <label className="full">
                  EMAIL ADDRESS *
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="name@example.com"
                  />
                </label>
                <label className="full">
                  PHONE NUMBER *
                  <input
                    required
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="+1 555 000 0000"
                  />
                </label>
              </div>
            </section>

            <section className="checkout-section">
              <div className="checkout-section-title">
                <span>02</span>
                <div>
                  <h2>SHIPPING ADDRESS</h2>
                  <p>Where should we deliver your equipment?</p>
                </div>
              </div>
              <div className="checkout-grid">
                <label>
                  FIRST NAME *
                  <input required name="firstName" autoComplete="given-name" placeholder="First name" />
                </label>
                <label>
                  LAST NAME *
                  <input required name="lastName" autoComplete="family-name" placeholder="Last name" />
                </label>
                <label className="full">
                  COMPANY (OPTIONAL)
                  <input name="company" autoComplete="organization" placeholder="Company or organization" />
                </label>
                <label className="full">
                  STREET ADDRESS *
                  <input required name="address" autoComplete="address-line1" placeholder="Street address" />
                </label>
                <label className="full">
                  APARTMENT, SUITE, ETC. (OPTIONAL)
                  <input name="address2" autoComplete="address-line2" placeholder="Apartment or suite" />
                </label>
                <label>
                  CITY *
                  <input required name="city" autoComplete="address-level2" placeholder="City" />
                </label>
                <label>
                  STATE / REGION *
                  <input required name="state" autoComplete="address-level1" placeholder="State or region" />
                </label>
                <label>
                  POSTAL CODE *
                  <input required name="postal" autoComplete="postal-code" placeholder="Postal code" />
                </label>
                <label>
                  COUNTRY *
                  <select required name="country" autoComplete="country-name" defaultValue="">
                    <option value="" disabled>
                      Select a country
                    </option>
                    {countries.map((country) => (
                      <option key={country}>{country}</option>
                    ))}
                  </select>
                </label>
              </div>
            </section>

            <section className="checkout-section">
              <div className="checkout-section-title">
                <span>03</span>
                <div>
                  <h2>DELIVERY METHOD</h2>
                  <p>Choose how quickly you need your order.</p>
                </div>
              </div>
              <div className="shipping-options">
                {shippingOptions.map((option) => (
                  <label
                    className={`shipping-option ${shippingId === option.id ? "active" : ""}`}
                    key={option.id}
                  >
                    <input
                      type="radio"
                      name="shipping"
                      value={option.id}
                      checked={shippingId === option.id}
                      onChange={() => setShippingId(option.id)}
                    />
                    <span className="shipping-radio" />
                    <span className="shipping-copy">
                      <b>{option.label}</b>
                      <small>{option.eta}</small>
                    </span>
                    <strong>{option.price === 0 ? "FREE" : formatMoney(option.price)}</strong>
                  </label>
                ))}
              </div>
            </section>

            <section className="checkout-section">
              <div className="checkout-section-title">
                <span>04</span>
                <div>
                  <h2>PAYMENT</h2>
                  <p>All transactions are encrypted. This demo does not process real payments.</p>
                </div>
              </div>
              <div className="checkout-grid">
                <label className="full">
                  CARD NUMBER *
                  <input
                    required
                    name="cardNumber"
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                  />
                </label>
                <label className="full">
                  NAME ON CARD *
                  <input required name="cardName" autoComplete="cc-name" placeholder="Full name" />
                </label>
                <label>
                  EXPIRY DATE *
                  <input required name="expiry" autoComplete="cc-exp" placeholder="MM / YY" />
                </label>
                <label>
                  SECURITY CODE *
                  <input
                    required
                    name="cvc"
                    inputMode="numeric"
                    autoComplete="cc-csc"
                    placeholder="CVC"
                  />
                </label>
              </div>
              <div className="payment-note">
                <Icon name="lock" size={15} />
                Demo checkout — no payment will be processed.
              </div>
              <div className="payment-cards">VISA · MASTERCARD · AMEX · PAYPAL</div>
            </section>

            <label className="checkout-checkbox">
              <input type="checkbox" name="billingSame" defaultChecked />
              BILLING ADDRESS SAME AS SHIPPING
            </label>

            <button className="btn btn-primary checkout-mobile-submit" type="submit">
              <span>Place Order · {formatMoney(total)}</span>
              <Icon name="arrow" size={17} />
            </button>
          </div>

          <aside className="checkout-summary order-summary">
            <h2>ORDER SUMMARY</h2>
            <div className="checkout-mini-items">
              {detailedLines.map((line) => (
                <div key={line.product.slug}>
                  <a
                    className="checkout-mini-image"
                    href={href(`/product/${line.product.slug}`)}
                    aria-label={line.product.name}
                  >
                    <img
                      src={line.product.image}
                      style={{ objectPosition: line.product.pos }}
                      alt={line.product.name}
                    />
                    <b>{line.quantity}</b>
                  </a>
                  <div>
                    <b>{line.product.name}</b>
                    <small>QTY {line.quantity}</small>
                  </div>
                  <span>{formatMoney(line.lineTotal)}</span>
                </div>
              ))}
            </div>
            <a className="checkout-edit-cart" href={href("/cart")}>
              <Icon name="arrowLeft" size={13} /> EDIT CART
            </a>

            <div className="summary-lines">
              <div>
                <span>Subtotal</span>
                <b>{formatMoney(subtotal)}</b>
              </div>
              <div>
                <span>{selectedShipping.label}</span>
                <b className={selectedShipping.price === 0 ? "free" : ""}>
                  {selectedShipping.price === 0
                    ? "FREE"
                    : formatMoney(selectedShipping.price)}
                </b>
              </div>
              <div>
                <span>Estimated tax (7.5%)</span>
                <b>{formatMoney(tax)}</b>
              </div>
            </div>

            <div className="summary-total">
              <span>TOTAL</span>
              <b>{formatMoney(total)}</b>
            </div>
            <small className="summary-tax-note">
              USD. Duties and final tax may adjust after address verification.
            </small>

            <button className="btn btn-primary summary-checkout" type="submit">
              <span>Place Order</span>
              <Icon name="arrow" size={17} />
            </button>
            <small className="checkout-terms">
              By placing your order, you agree to our terms, shipping policy, and privacy policy.
            </small>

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
          </aside>
        </form>
      </div>
    </section>
  );
}
