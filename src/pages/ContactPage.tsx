import { InquiryForm, PageHero } from "../components/Layout";
import { Heading, Icon } from "../components/ui";
import { href } from "../router";

const faqs = [
  [
    "How quickly will I receive a response?",
    "Business inquiries receive a response within 24 hours. Procurement and OEM programs may take one additional business day while we review the requirement.",
  ],
  [
    "Can I request a formal quotation?",
    "Yes. Share your product selection, quantities, and delivery location. We can issue a formal quotation with lead time and compliance information.",
  ],
  [
    "Do you support wholesale and private label?",
    "We do. Wholesale programs begin at 20 units, and private label options are available from 100 units depending on the product platform.",
  ],
  [
    "Where do you ship?",
    "We ship to customers in 12 markets through coordinated international logistics. Availability and lead times are confirmed at quotation.",
  ],
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="CONTACT XINVYU"
        title="LET'S TALK OPTICS."
        text="Product questions, procurement programs, OEM projects, or wholesale partnerships—start here."
        image="/images/xinvyu-hero.png"
        pos="52% 55%"
        breadcrumb={[{ label: "Home", path: "/" }, { label: "Contact" }]}
        stats={[
          { value: "24h", label: "Response target" },
          { value: "12", label: "Markets served" },
          { value: "1:1", label: "Specialist support" },
        ]}
        actions={
          <a className="btn btn-primary" href="mailto:sales@xinvyu-optics.com">
            <span>Email Our Team</span>
            <Icon name="arrow" size={17} />
          </a>
        }
      />

      <section className="section contact-page">
        <div className="container contact-page-grid">
          <div className="contact-copy">
            <div className="eyebrow">HOW WE CAN HELP</div>
            <h2>TELL US WHAT YOU NEED TO SEE.</h2>
            <p>
              The more context you share about the environment, quantity, and purchasing process,
              the faster we can point you to the right product or program.
            </p>

            <div className="contact-cards">
              <a href="mailto:sales@xinvyu-optics.com">
                <span>
                  <Icon name="mail" size={20} />
                </span>
                <div>
                  <small>GENERAL & PRODUCT INQUIRIES</small>
                  <b>sales@xinvyu-optics.com</b>
                </div>
                <Icon name="arrow" size={15} />
              </a>
              <a href="mailto:oem@xinvyu-optics.com">
                <span>
                  <Icon name="tool" size={20} />
                </span>
                <div>
                  <small>OEM / ODM PROGRAMS</small>
                  <b>oem@xinvyu-optics.com</b>
                </div>
                <Icon name="arrow" size={15} />
              </a>
              <a href="tel:+18883981236">
                <span>
                  <Icon name="phone" size={20} />
                </span>
                <div>
                  <small>SALES & PROCUREMENT</small>
                  <b>+1 888 398 1236</b>
                </div>
                <Icon name="arrow" size={15} />
              </a>
            </div>

            <div className="contact-meta">
              <span>
                <Icon name="clock" size={15} /> Monday–Friday · 08:00–18:00 UTC
              </span>
              <span>
                <Icon name="location" size={15} /> Global sales & support
              </span>
            </div>

            <div className="contact-sectors">
              <b>PROCUREMENT SECTORS</b>
              <div>
                <a href={href("/sectors/military-defense")}>Military & Defense</a>
                <a href={href("/sectors/law-enforcement")}>Law Enforcement</a>
                <a href={href("/sectors/wholesale")}>Wholesale</a>
              </div>
            </div>
          </div>

          <InquiryForm heading="SEND AN INQUIRY" note="Response within 24 hours" />
        </div>
      </section>

      <section className="section faq-section">
        <div className="container">
          <Heading
            eyebrow="QUICK ANSWERS"
            title="FREQUENTLY ASKED QUESTIONS."
            text="A few things customers ask before starting a conversation."
          />
          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <Icon name="plus" size={18} />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
