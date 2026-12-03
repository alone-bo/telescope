import { PageCta, PageHero } from "../components/Layout";
import { Heading, Icon } from "../components/ui";
import { sectors } from "../data";
import { href } from "../router";

export default function SectorsPage() {
  return (
    <>
      <PageHero
        eyebrow="PROCUREMENT SECTORS"
        title="ONE OPTICAL PARTNER. MULTIPLE MISSION PROFILES."
        text="XINVYU supports defense procurement, law enforcement units, and wholesale partners with the right optics, documentation, and delivery model."
        image="/images/xinvyu-oem.png"
        pos="55% 50%"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Sectors" }]}
        stats={[
          { value: "03", label: "Channels" },
          { value: "48h", label: "Quote response" },
          { value: "12", label: "Markets served" },
        ]}
        actions={
          <a className="btn btn-primary" href={href("/contact")}>
            <span>Talk to Procurement</span>
            <Icon name="arrow" size={17} />
          </a>
        }
      />

      <section className="section sector-overview-list">
        <div className="container">
          <Heading
            eyebrow="CHOOSE YOUR CHANNEL"
            title="HOW DO YOU BUY?"
            text="Each sector has its own terms, documentation, and support model. Choose the path that matches your procurement process."
          />
          <div className="sector-card-grid">
            {sectors.map((sector, index) => (
              <a className="sector-card" href={href(`/sectors/${sector.slug}`)} key={sector.slug}>
                <span className="sector-card-index">0{index + 1}</span>
                <span className="sector-card-icon">
                  <Icon name={sector.icon} size={24} />
                </span>
                <small>{sector.eyebrow}</small>
                <h3>{sector.name}</h3>
                <p>{sector.text}</p>
                <ul>
                  {sector.capabilities.slice(0, 3).map((capability) => (
                    <li key={capability.title}>
                      <Icon name="check" size={12} /> {capability.title}
                    </li>
                  ))}
                </ul>
                <span className="sector-card-link">
                  EXPLORE SECTOR <Icon name="arrow" size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section sector-common">
        <div className="container sector-common-grid">
          <div>
            <div className="eyebrow">A SHARED STANDARD</div>
            <h2>THE SAME OPTICAL ENGINEERING. THE RIGHT TERMS.</h2>
            <p>
              However you purchase, every XINVYU program is backed by documented quality control,
              serialized records, and specialist support. The channel changes the paperwork, not
              the standard.
            </p>
          </div>
          <div className="sector-common-list">
            {([
              ["shield", "DOCUMENTED QUALITY", "Multi-stage inspection records with every program."],
              ["clock", "PREDICTABLE DELIVERY", "Reserved production slots for approved orders."],
              ["headset", "DEDICATED SUPPORT", "A named account contact from quote to delivery."],
              ["globe", "GLOBAL LOGISTICS", "Coordinated shipping to defense, law enforcement, and dealer networks."],
            ] as const).map(([icon, title, text]) => (
              <div key={title}>
                <Icon name={icon} size={20} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="NOT SURE WHICH CHANNEL?"
        title="LET'S FIND THE RIGHT FIT."
        text="Tell us how your organization buys and we will point you to the right program, terms, and documentation."
        primary={{ label: "Contact Our Team", path: "/contact" }}
        secondary={{ label: "Explore Custom Solutions", path: "/custom-solutions" }}
      />
    </>
  );
}
