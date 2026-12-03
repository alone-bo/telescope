import { FormEvent, useEffect, useState } from "react";

import { useCart } from "../cart";
import { getProduct, nav } from "../data";
import { href, isNavActive, type Route } from "../router";
import { Icon } from "./ui";

export function Header({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const product = route.name === "product" && route.slug ? getProduct(route.slug) : undefined;
  const navRoute = product ? { ...route, path: `/${product.category}` } : route;

  useEffect(() => {
    setOpen(false);
  }, [route.path]);

  return (
    <header className="relative z-50">
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>
            ENGLISH <span className="muted">⌄</span>
          </span>
          <span>
            USD <span className="muted">⌄</span>
          </span>
          <span className="utility-hide">+1 888 398 1236</span>
          <span className="utility-hide">CUSTOMER SUPPORT</span>
          <span className="utility-hide">ACCOUNT</span>
          <a href={href("/cart")}>CART ({count})</a>
        </div>
      </div>
      <div className="nav-bar">
        <div className="container nav-inner">
          <a className="logo" href={href("/")}>
            <span className="logo-mark">
              <i />
              <i />
            </span>
            <span>
              XINVYU<small>PRECISION OPTICS</small>
            </span>
          </a>
          <nav className="desktop-nav">
            {nav.map((item) =>
              item.children ? (
                <div
                  className={`nav-dropdown-wrap ${
                    isNavActive(item.path, navRoute) ? "active" : ""
                  }`}
                  key={item.label}
                >
                  <a href={href(item.path)} className={isNavActive(item.path, navRoute) ? "active" : ""} aria-current={isNavActive(item.path, navRoute) ? "page" : undefined}>
                    {item.label}
                    <span className="nav-caret">⌄</span>
                  </a>
                  <div className="nav-dropdown">
                    <span className="nav-dropdown-label">PROCUREMENT SEGMENTS</span>
                    {item.children.map((child) => (
                      <a href={href(child.path)} key={child.label}>
                        <span className="nav-drop-icon">
                          <Icon name={child.icon} size={18} />
                        </span>
                        <span className="nav-drop-copy">
                          <b>{child.label}</b>
                          <small>{child.text}</small>
                        </span>
                        <Icon name="chevron" size={14} />
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={item.label}
                  href={href(item.path)}
                  className={isNavActive(item.path, navRoute) ? "active" : ""}
                  aria-current={isNavActive(item.path, navRoute) ? "page" : undefined}
                >
                  {item.label}
                </a>
              )
            )}
          </nav>
          <div className="nav-tools">
            <button
              aria-label="Search products"
              onClick={() => {
                window.location.hash = "/shop";
              }}
            >
              <Icon name="search" />
            </button>
            <button className="desktop-tool" aria-label="Account">
              <Icon name="user" />
            </button>
            <a
              aria-label={`Shopping cart, ${count} ${count === 1 ? "item" : "items"}`}
              className="cart-btn"
              href={href("/cart")}
            >
              <Icon name="cart" />
              <b>{count}</b>
            </a>
            <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
              <Icon name={open ? "x" : "menu"} size={25} />
            </button>
          </div>
        </div>
        {open && (
          <nav className="mobile-nav">
            {nav.map((item) => (
              <div className="mobile-group" key={item.label}>
                <a href={href(item.path)} onClick={() => setOpen(false)}>
                  {item.label}
                  <Icon name="chevron" size={16} />
                </a>
                {item.children && (
                  <div className="mobile-subnav">
                    {item.children.map((child) => (
                      <a href={href(child.path)} key={child.label} onClick={() => setOpen(false)}>
                        <span>
                          <Icon name={child.icon} size={16} />
                        </span>
                        <span>
                          <b>{child.label}</b>
                          <small>{child.text}</small>
                        </span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

const footerColumns: { title: string; links: { label: string; path: string }[] }[] = [
  {
    title: "PRODUCTS",
    links: [
      { label: "Telescopes", path: "/telescopes" },
      { label: "Binoculars", path: "/binoculars" },
      { label: "Rifle Scopes", path: "/rifle-scopes" },
      { label: "Accessories", path: "/accessories" },
      { label: "Shop All", path: "/shop" },
    ],
  },
  {
    title: "SECTORS",
    links: [
      { label: "Military & Defense", path: "/sectors/military-defense" },
      { label: "Law Enforcement", path: "/sectors/law-enforcement" },
      { label: "Wholesale", path: "/sectors/wholesale" },
      { label: "Sector Overview", path: "/sectors" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About XINVYU", path: "/about" },
      { label: "Manufacturing", path: "/about" },
      { label: "Custom Solutions", path: "/custom-solutions" },
      { label: "Customer Reviews", path: "/reviews" },
      { label: "Contact", path: "/contact" },
    ],
  },
  {
    title: "SUPPORT",
    links: [
      { label: "Contact Us", path: "/contact" },
      { label: "FAQs", path: "/contact" },
      { label: "Shipping & Returns", path: "/contact" },
      { label: "Warranty", path: "/contact" },
    ],
  },
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);
  const subscribe = (event: FormEvent) => {
    event.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer>
      <div className="container footer-main">
        <div className="footer-brand">
          <a className="logo" href={href("/")}>
            <span className="logo-mark">
              <i />
              <i />
            </span>
            <span>
              XINVYU<small>PRECISION OPTICS</small>
            </span>
          </a>
          <p>
            Professional optical equipment and customized optical solutions for customers worldwide.
          </p>
          <div className="socials">
            <a href="#" aria-label="Facebook" onClick={(event) => event.preventDefault()}>
              f
            </a>
            <a href="#" aria-label="Instagram" onClick={(event) => event.preventDefault()}>
              ig
            </a>
            <a href="#" aria-label="YouTube" onClick={(event) => event.preventDefault()}>
              ▶
            </a>
            <a href="#" aria-label="LinkedIn" onClick={(event) => event.preventDefault()}>
              in
            </a>
          </div>
        </div>
        {footerColumns.map((column) => (
          <div className="footer-col" key={column.title}>
            <h3>{column.title}</h3>
            {column.links.map((link) => (
              <a href={href(link.path)} key={link.label}>
                {link.label}
              </a>
            ))}
          </div>
        ))}
        <div className="newsletter">
          <h3>STAY CONNECTED</h3>
          <p>Product releases, optical guides, and news — delivered occasionally.</p>
          <form onSubmit={subscribe}>
            <input type="email" required placeholder="Email address" disabled={subscribed} />
            <button aria-label="Subscribe" disabled={subscribed}>
              <Icon name={subscribed ? "check" : "arrow"} />
            </button>
          </form>
          <small>
            {subscribed
              ? "You're on the list. Welcome to the XINVYU field notes."
              : "By subscribing, you agree to our privacy policy."}
          </small>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>© 2026 XINVYU. ALL RIGHTS RESERVED.</span>
          <div>
            <a href={href("/contact")}>PRIVACY POLICY</a>
            <a href={href("/contact")}>TERMS & CONDITIONS</a>
            <a href={href("/contact")}>SHIPPING POLICY</a>
          </div>
          <b>VISA&nbsp;&nbsp; MC&nbsp;&nbsp; PAYPAL</b>
        </div>
      </div>
      <button className="chat" aria-label="Chat with customer support">
        <Icon name="chat" size={24} />
        <span>1</span>
      </button>
    </footer>
  );
}

export function Breadcrumb({
  items,
}: {
  items: { label: string; path?: string }[];
}) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={`${item.label}-${index}`}>
          {item.path ? <a href={href(item.path)}>{item.label}</a> : <b aria-current="page">{item.label}</b>}
          {index < items.length - 1 && <i>/</i>}
        </span>
      ))}
    </nav>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  image,
  pos,
  breadcrumb,
  stats,
  actions,
}: {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  pos?: string;
  breadcrumb: { label: string; path?: string }[];
  stats?: { value: string; label: string }[];
  actions?: React.ReactNode;
}) {
  return (
    <section className="page-hero">
      <img src={image} style={{ objectPosition: pos }} alt="" />
      <div className="page-hero-shade" />
      <div className="container page-hero-inner">
        <div className="page-hero-main">
          <Breadcrumb items={breadcrumb} />
          <div className="page-hero-copy">
            <span className="page-hero-eyebrow">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{text}</p>
            {actions && <div className="button-row page-hero-actions">{actions}</div>}
          </div>
        </div>
        {stats && (
          <div className="page-hero-stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <small>{stat.label}</small>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function PageCta({
  eyebrow,
  title,
  text,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: string;
  text: string;
  primary: { label: string; path: string };
  secondary?: { label: string; path: string };
}) {
  return (
    <section className="page-cta">
      <div className="container page-cta-inner">
        <div>
          <span className="page-cta-eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="button-row">
          <a className="btn btn-primary" href={href(primary.path)}>
            <span>{primary.label}</span>
            <Icon name="arrow" size={17} />
          </a>
          {secondary && (
            <a className="btn btn-outline btn-dark" href={href(secondary.path)}>
              <span>{secondary.label}</span>
              <Icon name="arrow" size={17} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function InquiryForm({
  interest,
  heading = "BUSINESS INQUIRY",
  note = "Response within 24 hours",
}: {
  interest?: string;
  heading?: string;
  note?: string;
}) {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <form className="inquiry-form" onSubmit={submit}>
      <div className="form-head">
        <span>{heading}</span>
        <b>{note}</b>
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
          <select defaultValue={interest ?? ""}>
            <option value="" disabled>
              Select a category
            </option>
            <option>Telescopes</option>
            <option>Binoculars</option>
            <option>Scopes & Accessories</option>
            <option>Military & Defense</option>
            <option>Law Enforcement</option>
            <option>Wholesale & Distribution</option>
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
        <button className="btn btn-primary inquiry-submit" type="submit">
          <span>Send Your Inquiry</span>
          <Icon name="arrow" size={17} />
        </button>
      )}
      <small>For product inquiries, OEM/ODM projects, and wholesale cooperation.</small>
    </form>
  );
}
