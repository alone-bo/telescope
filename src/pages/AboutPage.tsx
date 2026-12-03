import { PageCta, PageHero } from "../components/Layout";
import { Heading, Icon } from "../components/ui";

const values = [
  ["focus", "PRECISION", "Optical performance is measured, documented, and repeated—not estimated."],
  ["shield", "DURABILITY", "Equipment is designed for the environment it will actually work in."],
  ["eye", "CLARITY", "Every design decision serves the image the user needs to see."],
  ["users", "PARTNERSHIP", "We work as an extension of our customers' optical teams."],
] as const;

const timeline = [
  ["2011", "FOUNDATION", "XINVYU begins as an optical design and assembly workshop."],
  ["2016", "OEM PROGRAMS", "First private-label optical programs ship to international partners."],
  ["2021", "FIELD RANGE", "The tactical and outdoor optics range is introduced."],
  ["2026", "GLOBAL SUPPORT", "Dedicated sector teams serve customers in 12 markets."],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT XINVYU"
        title="PRECISION IS A DISCIPLINE."
        text="We design and manufacture optical equipment for people who depend on what they can see."
        image="/images/xinvyu-hero.png"
        pos="60% 50%"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "About Us" }]}
        stats={[
          { value: "2011", label: "Founded" },
          { value: "12", label: "Markets served" },
          { value: "100%", label: "Inspected" },
        ]}
        actions={
          <a className="btn btn-primary" href="#/contact">
            <span>Talk to Our Team</span>
            <Icon name="arrow" size={17} />
          </a>
        }
      />

      <section className="section about-story">
        <div className="container about-story-grid">
          <div>
            <div className="eyebrow">OUR STORY</div>
            <h2>BUILT AROUND THE IMAGE.</h2>
            <p>
              XINVYU began with a simple focus: build optical equipment that performs when the
              conditions are less than ideal. That focus still shapes every product we make, from a
              first astronomy telescope to a serialized long-range optic.
            </p>
            <p>
              We combine optical design, mechanical engineering, and disciplined quality control in
              one process. The result is equipment that is straightforward to use, dependable in the
              field, and supported for the long term.
            </p>
            <div className="about-signature">
              <span>XINVYU OPTICAL ENGINEERING</span>
              <small>DESIGNED, ASSEMBLED, INSPECTED.</small>
            </div>
          </div>
          <div className="about-story-image">
            <img src="/images/xinvyu-lens.png" alt="Precision optical lens assembly" />
            <span>
              MULTI-LAYER
              <br />
              OPTICAL COATING
            </span>
          </div>
        </div>
      </section>

      <section className="about-stats">
        <div className="container">
          {[
            ["15", "YEARS OF OPTICAL WORK"],
            ["40+", "PRODUCT PLATFORMS"],
            ["12", "MARKETS SERVED"],
            ["100%", "FINAL INSPECTION"],
          ].map(([value, label]) => (
            <div key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section about-manufacturing">
        <div className="container about-manufacturing-grid">
          <div className="about-factory">
            <img src="/images/xinvyu-oem.png" alt="XINVYU optical manufacturing and inspection" />
            <span>
              MANUFACTURING
              <br />
              EXCELLENCE
            </span>
          </div>
          <div className="about-manufacturing-copy">
            <div className="eyebrow">THE XINVYU STANDARD</div>
            <h2>ENGINEERED, THEN VERIFIED.</h2>
            <p>
              Every optical system moves through staged inspection: incoming components, assembly,
              optical alignment, environmental checks, and final release. Records stay with the
              product.
            </p>
            <div className="quality-list">
              {([
                ["focus", "OPTICAL ALIGNMENT", "Centering and collimation verified on every unit."],
                ["shield", "ENVIRONMENTAL TESTING", "Fog, shock, and water resistance checked by model."],
                ["file", "TRACEABLE RECORDS", "Serialized inspection and warranty documentation."],
              ] as const).map(([icon, title, text]) => (
                <div key={title}>
                  <span>
                    <Icon name={icon} size={18} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section about-values">
        <div className="container">
          <Heading
            eyebrow="WHAT WE OPTIMIZE FOR"
            title="FOUR THINGS WE DO NOT COMPROMISE."
            text="These principles guide product decisions from the first optical layout to the final inspection."
          />
          <div className="value-grid">
            {values.map(([icon, title, text]) => (
              <article key={title}>
                <span>
                  <Icon name={icon} size={22} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-timeline">
        <div className="container">
          <Heading eyebrow="OUR PATH" title="A FOCUSED HISTORY." text="A steady expansion from optical assembly to global optical programs." />
          <div className="timeline-grid">
            {timeline.map(([year, title, text]) => (
              <article key={year}>
                <span>{year}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        eyebrow="WORK WITH XINVYU"
        title="SEE WHAT WE CAN BUILD TOGETHER."
        text="Whether you need a single optic, a configured program, or a private-label range, our team can help."
        primary={{ label: "Start a Conversation", path: "/contact" }}
        secondary={{ label: "Explore Custom Solutions", path: "/custom-solutions" }}
      />
    </>
  );
}
