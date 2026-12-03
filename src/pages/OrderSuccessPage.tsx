import { useState } from "react";

import CheckoutSteps from "../components/CheckoutSteps";
import { Breadcrumb } from "../components/Layout";
import { Icon } from "../components/ui";
import { formatMoney } from "../cart";
import { readLastOrder } from "../order";
import { href } from "../router";

export default function OrderSuccessPage() {
  const [order] = useState(() => readLastOrder());

  if (!order) {
    return (
      <section className="checkout-page">
        <div className="container">
          <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Order Confirmation" }]} />
          <CheckoutSteps current={3} />
          <div className="cart-empty">
            <span className="cart-empty-icon">
              <Icon name="cart" size={30} />
            </span>
            <span className="eyebrow">NO RECENT ORDER</span>
            <h2>WE COULDN'T FIND THAT ORDER.</h2>
            <p>
              If you just placed an order, check your email for the confirmation. Otherwise, your
              cart is ready when you are.
            </p>
            <div className="button-row">
              <a className="btn btn-primary" href={href("/shop")}>
                <span>Continue Shopping</span>
                <Icon name="arrow" size={17} />
              </a>
              <a className="btn btn-outline" href={href("/contact")}>
                <span>Contact Support</span>
                <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const date = new Date(order.placedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const firstName = order.name.split(" ")[0] || "there";

  return (
    <section className="order-success">
      <div className="container">
        <Breadcrumb items={[{ label: "Home", path: "/" }, { label: "Order Confirmation" }]} />
        <CheckoutSteps current={3} />

        <div className="success-hero">
          <span className="success-icon">
            <Icon name="check" size={34} />
          </span>
          <span className="eyebrow">ORDER CONFIRMED</span>
          <h1>THANK YOU, {firstName.toUpperCase()}.</h1>
          <p>
            Your order <b>{order.number}</b> has been received. A confirmation has been sent to{" "}
            <b>{order.email}</b>.
          </p>
          <div className="success-meta">
            <div>
              <small>ORDER NUMBER</small>
              <b>{order.number}</b>
            </div>
            <div>
              <small>ORDER DATE</small>
              <b>{date}</b>
            </div>
            <div>
              <small>DELIVERY METHOD</small>
              <b>{order.shippingLabel}</b>
            </div>
          </div>
        </div>

        <div className="success-layout">
          <div className="success-details">
            <h2>ORDER DETAILS</h2>
            <div className="success-items">
              {order.items.map((item) => (
                <div key={item.slug}>
                  <a
                    className="success-item-image"
                    href={href(`/product/${item.slug}`)}
                    aria-label={item.name}
                  >
                    <img
                      src={item.image}
                      style={{ objectPosition: item.pos }}
                      alt={item.name}
                    />
                  </a>
                  <div>
                    <b>{item.name}</b>
                    <small>
                      QTY {item.quantity} · {formatMoney(item.unitPrice)} EACH
                    </small>
                  </div>
                  <span>{formatMoney(item.lineTotal)}</span>
                </div>
              ))}
            </div>

            <div className="success-address">
              <div>
                <span className="eyebrow">SHIPPING TO</span>
                <b>{order.name}</b>
                <p>{order.address}</p>
                <small>{order.email}</small>
              </div>
              <div>
                <span className="eyebrow">NEED HELP?</span>
                <b>sales@xinvyu-optics.com</b>
                <p>Reference order {order.number} when contacting support.</p>
                <a href={href("/contact")}>
                  CONTACT SUPPORT <Icon name="arrow" size={14} />
                </a>
              </div>
            </div>
          </div>

          <aside className="order-summary success-summary">
            <h2>ORDER TOTAL</h2>
            <div className="summary-lines">
              <div>
                <span>Subtotal</span>
                <b>{formatMoney(order.subtotal)}</b>
              </div>
              <div>
                <span>Shipping</span>
                <b className={order.shipping === 0 ? "free" : ""}>
                  {order.shipping === 0 ? "FREE" : formatMoney(order.shipping)}
                </b>
              </div>
              <div>
                <span>Estimated tax</span>
                <b>{formatMoney(order.tax)}</b>
              </div>
            </div>
            <div className="summary-total">
              <span>PAID</span>
              <b>{formatMoney(order.total)}</b>
            </div>
            <small className="summary-tax-note">
              Demo order — no payment was processed and no shipment will be created.
            </small>

            <div className="success-timeline">
              <div className="done">
                <span>
                  <Icon name="check" size={12} />
                </span>
                <div>
                  <b>Order confirmed</b>
                  <small>{date}</small>
                </div>
              </div>
              <div>
                <span>02</span>
                <div>
                  <b>Preparing your order</b>
                  <small>Usually within 1–2 business days</small>
                </div>
              </div>
              <div>
                <span>03</span>
                <div>
                  <b>Shipped</b>
                  <small>Tracking will be emailed to you</small>
                </div>
              </div>
            </div>

            <a className="btn btn-primary summary-checkout" href={href("/shop")}>
              <span>Continue Shopping</span>
              <Icon name="arrow" size={17} />
            </a>
            <a className="btn btn-outline success-support" href={href("/contact")}>
              <span>Contact Support</span>
              <Icon name="arrow" size={17} />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
