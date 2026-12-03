import { InquiryForm, PageCta, PageHero } from "../components/Layout";
import { Heading, Icon } from "../components/ui";
import { href } from "../router";

const capabilities = [
  ["focus", "CUSTOM OPTICAL DESIGN", "Objective, eyepiece, and coating configurations tuned to your market."],
  ["layers", "PRIVATE LABEL", "Your brand on the body, packaging, manuals, and accessories."],
  ["tool", "PRODUCT CONFIGURATION", "Reticles, mounts, magnification ranges, and finish options."],
  ["box", "PACKAGING & LOGISTICS", "Retail-ready packaging and coordinated global fulfillment."],
] as const;

const process = [
  ["01", "BRIEF", "Share the product concept, target price, market, and volume."],
  ["02", "DESIGN", "Our optical team proposes a configuration and confirms feasibility."],
  ["03", "PROTOTYPE", "Sample units are built for field evaluation and refinement."],
  ["04", "VALIDATE", "Performance, durability, and packaging are verified before release."],
  ["05", "PRODUCE", "Approved products move into scheduled production and fulfillment."],
];

export default function CustomSolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="OEM & ODM SOLUTIONS"
        title="YOUR VISION. OUR OPTICAL EXPERTISE."
        text="XINVYU provides flexible optical manufacturing for global brands, distributors, and professional organizations."
        image="/images/xinvyu-oem.png"
        pos="55% 50%"
        breadcrumb={[
          { label: "Home", path: "/" },
          { label: "Custom Solutions" },
        ]}
        stats={[
          { value: "OEM", label: "Built to spec" },
          { value: "ODM", label: "Designed with you" },
          { value: "12", label: "Markets served" },
        ]}
        actions={
          <a className="btn btn-primary" href={href("/contact")}>
            <span>Request a Custom Quote</span>
            <Icon name="arrow" size={17} />
          </a>
        }
      />

      <section className="section custom-intro">
        <div className="container custom-intro-grid">
          <div>
            <div className="eyebrow">FROM CONCEPT TO MARKET</div>
            <h2>OPTICAL PROGRAMS BUILT AROUND YOUR BRAND.</h2>
            <p>
              From optical configuration to branding and packaging, we turn product ideas into
              market-ready optical equipment. Our team works with your target price, performance
              requirements, and volume to define a program that is practical to manufacture.
            </p>
            <div className="custom-facts">
              <div>
                <strong>OEM</strong>
                <span>Manufactured to your existing specification.</span>
              </div>
              <div>
                <strong>ODM</strong>
                <span>Developed jointly from the first sketch.</span>
              </div>
            </div>
          </div>
          <div className="custom-capabilities">
            {capabilities.map(([icon, title, text]) => (
              <div key={title}>
                <span>
                  <Icon name={icon} size={20} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section custom-process">
        <div className="container">
          <Heading
            eyebrow="HOW A PROGRAM RUNS"
            title="FIVE STEPS FROM BRIEF TO PRODUCTION."
            text="A transparent process with defined checkpoints, samples, and approvals."
          />
          <div className="custom-process-grid">
            {process.map(([step, title, text]) => (
              <article key={step}>
                <span>{step}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section custom-showcase">
        <div className="container custom-showcase-grid">
          <div className="custom-showcase-image">
            <img src="/images/xinvyu-lens.png" alt="Optical lens assembly for a custom OEM program" />
            <span>OPTICAL ENGINEERING / CUSTOM PROGRAMS</span>
          </div>
          <div className="custom-showcase-copy">
            <div className="eyebrow">WHAT WE BUILD</div>
            <h2>FROM SINGLE COMPONENTS TO COMPLETE SYSTEMS.</h2>
            <p>
              We support programs across astronomy, field observation, sport optics, and
              professional instrumentation. Tell us where the optic will be used and how it needs
              to perform.
            </p>
            <ul>
              {[
                "Telescopes and spotting scopes",
                "Binocular and monocular platforms",
                "Rifle scopes and mounting systems",
                "Optical accessories and carry systems",
                "Custom packaging and retail programs",
              ].map((item) => (
                <li key={item}>
                  <Icon name="check" size={13} /> {item}
                </li>
              ))}
            </ul>
            <a className="btn btn-primary" href={href("/contact")}>
              <span>Start a Program</span>
              <Icon name="arrow" size={17} />
            </a>
          </div>
        </div>
      </section>

      <section className="inquiry custom-inquiry">
        <img src="/images/xinvyu-oem.png" alt="" />
        <div className="inquiry-shade" />
        <div className="container inquiry-inner">
          <div className="inquiry-copy">
            <span className="eyebrow">START A CONVERSATION</span>
            <h2>
              LET'S BUILD
              <br />
              <em>YOUR OPTIC.</em>
            </h2>
            <p>
              Share your concept, target volume, and timeline. Our OEM/ODM team will respond with a
              practical next step.
            </p>
            <div className="contact-lines">
              <span>
                <Icon name="mail" /> oem@xinvyu-optics.com
              </span>
              <span>
                <Icon name="phone" /> +1 888 398 1236
              </span>
              <span>
                <Icon name="location" /> Global OEM / ODM support
              </span>
            </div>
          </div>
          <InquiryForm interest="OEM / ODM" heading="OEM / ODM BRIEF" note="Response within 24 hours" />
        </div>
      </section>

      <PageCta
        eyebrow="ALREADY HAVE A SPECIFICATION?"
        title="SEND US THE DRAWING."
        text="Our team can review optical, mechanical, and packaging requirements and come back with a feasibility response."
        primary={{ label: "Send Your Specification", path: "/contact" }}
        secondary={{ label: "See Procurement Sectors", path: "/sectors" }}
      />
    </>
  );
}
