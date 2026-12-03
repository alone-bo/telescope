import { InquiryForm, PageHero } from "../components/Layout";
import ProductCard from "../components/ProductCard";
import { Heading, Icon } from "../components/ui";
import { getProduct, getSector } from "../data";
import { href } from "../router";

export default function SectorPage({ slug }: { slug: string }) {
  const sector = getSector(slug);

  if (!sector) {
    return (
      <section className="section not-found">
        <div className="container">
          <span className="eyebrow">404 / SECTOR NOT FOUND</span>
          <h1>THIS PROCUREMENT PATH IS NOT ACTIVE.</h1>
          <p>Return to our sector overview to find the right channel.</p>
          <a className="btn btn-primary" href={href("/sectors")}>
            <span>View All Sectors</span>
            <Icon name="arrow" size={17} />
          </a>
        </div>
      </section>
    );
  }

  const recommended = sector.recommended
    .map((productSlug) => getProduct(productSlug))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <>
      <PageHero
        eyebrow={sector.eyebrow}
        title={sector.title}
        text={sector.text}
        image={sector.image}
        pos={sector.pos}
        breadcrumb={[
          { label: "Home", path: "/" },
          { label: "Sectors", path: "/sectors" },
          { label: sector.name },
        ]}
        stats={sector.stats}
        actions={
          <>
            <a className="btn btn-primary" href={href("/contact")}>
              <span>Start a Conversation</span>
              <Icon name="arrow" size={17} />
            </a>
            <a className="btn btn-outline btn-dark" href={href("/shop")}>
              <span>View Products</span>
              <Icon name="arrow" size={17} />
            </a>
          </>
        }
      />

      <section className="section sector-overview">
        <div className="container sector-overview-grid">
          <div>
            <div className="eyebrow">WHY XINVYU</div>
            <h2>PROCUREMENT WITHOUT FRICTION.</h2>
            <p>{sector.description}</p>
            <div className="sector-badges">
              <span>
                <Icon name="shield" size={15} /> Documented quality control
              </span>
              <span>
                <Icon name="clock" size={15} /> Priority fulfillment
              </span>
              <span>
                <Icon name="headset" size={15} /> Dedicated account support
              </span>
            </div>
          </div>
          <div className="compliance-card">
            <span className="compliance-label">PROGRAM READINESS</span>
            <h3>BUILT FOR FORMAL PURCHASING.</h3>
            <ul>
              {sector.compliance.map((item) => (
                <li key={item}>
                  <Icon name="check" size={13} /> {item}
                </li>
              ))}
            </ul>
            <a href={href("/contact")}>
              REQUEST DOCUMENTATION <Icon name="arrow" size={14} />
            </a>
          </div>
        </div>
      </section>

      <section className="section sector-capabilities">
        <div className="container">
          <Heading
            eyebrow="WHAT YOUR TEAM GETS"
            title="MORE THAN THE OPTIC."
            text="Every program includes the operational, documentation, and support layers that keep equipment in service."
          />
          <div className="capability-grid">
            {sector.capabilities.map((capability) => (
              <article key={capability.title}>
                <span className="cap-icon">
                  <Icon name={capability.icon} size={22} />
                </span>
                <h3>{capability.title}</h3>
                <p>{capability.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {sector.wholesaleTiers && (
        <section className="section wholesale-tiers">
          <div className="container">
            <Heading
              eyebrow="PARTNER TIERS"
              title="PRICING THAT GROWS WITH YOU."
              text="Start with a stockist order, then scale into dealer or distributor terms as your market develops."
            />
            <div className="tier-grid">
              {sector.wholesaleTiers.map((tier, index) => (
                <article className={index === 1 ? "tier-card featured" : "tier-card"} key={tier.tier}>
                  <span className="tier-index">0{index + 1}</span>
                  <h3>{tier.tier}</h3>
                  <strong>{tier.units}</strong>
                  <p>{tier.benefit}</p>
                  <a href={href("/contact")}>
                    APPLY FOR THIS TIER <Icon name="arrow" size={14} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section sector-products">
        <div className="container">
          <Heading
            eyebrow="RECOMMENDED CONFIGURATIONS"
            title="FIELD-PROVEN STARTING POINTS."
            text={`Products most frequently specified for ${sector.name.toLowerCase()} programs.`}
          />
          <div className="product-grid">
            {recommended.map((product, index) => (
              <ProductCard product={product} index={index} key={product.slug} />
            ))}
          </div>
        </div>
      </section>

      <section className="section sector-process">
        <div className="container">
          <Heading
            eyebrow="HOW IT WORKS"
            title="FROM REQUIREMENT TO DELIVERY."
            text="A clear, documented path from first conversation to equipment in service."
            light
          />
          <div className="process-grid">
            {sector.process.map((step) => (
              <article key={step.step}>
                <span>{step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inquiry sector-inquiry">
        <img src={sector.image} style={{ objectPosition: sector.pos }} alt="" />
        <div className="inquiry-shade" />
        <div className="container inquiry-inner">
          <div className="inquiry-copy">
            <span className="eyebrow">START A PROCUREMENT CONVERSATION</span>
            <h2>
              LET'S BUILD
              <br />
              <em>YOUR PROGRAM.</em>
            </h2>
            <p>
              Tell us what your team needs to see, where you operate, and how your purchasing
              process works. We will respond with a clear next step.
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
          <InquiryForm
            interest={sector.name}
            heading={`${sector.name.toUpperCase()} INQUIRY`}
            note="Response within 24 hours"
          />
        </div>
      </section>
    </>
  );
}
