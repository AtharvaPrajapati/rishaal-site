import Image from "next/image";
import { Categories, Collection } from "../components/Portfolio";
import Enquiry from "../components/Enquiry";
import { enquiryLink, enquiryTypes } from "../data/site";
import { deliverySettings } from "../data/delivery";
const reasons = [
  ["Quality focus", "A focus on consistency across the spirits portfolio."],
  [
    "Diverse portfolio",
    "Four categories to explore for different trade selections.",
  ],
  [
    "Manufacturing approach",
    "Discuss production, packaging and quality requirements together.",
  ],
  [
    "Partner support",
    "A direct route for product questions and commercial discussions.",
  ],
  [
    "Market awareness",
    "Discuss availability and documentation for your destination market.",
  ],
];
function Heading({ label, children }) {
  return (
    <>
      <p className="eyebrow">{label}</p>
      <h2>{children}</h2>
    </>
  );
}
export default async function Home({ searchParams }) {
  const query = await searchParams;
  const type = enquiryTypes.includes(query.type) ? query.type : "";
  const subject =
    typeof query.subject === "string" ? query.subject.slice(0, 160) : "";
  return (
    <main id="main">
      <section className="hero">
        <Image
          fill
          priority
          sizes="100vw"
          src="/images/hero.webp"
          className="hero-img"
          alt="Amber decanter and a fluted whisky glass against a dark backdrop"
        />
        <div className="shell hero-body">
          <p className="eyebrow">Rishaal Industries</p>
          <h1>
            Crafting Spirits.
            <br />
            <em>
              Building Global
              <br />
              Partnerships.
            </em>
          </h1>
          <p className="intro">
            Rishaal Industries brings you a diverse portfolio of whisky, rum,
            gin, and liqueurs, backed by quality-focused manufacturing and
            reliable distribution solutions.
          </p>
          <div className="actions">
            <a className="button red" href="#portfolio">
              Explore Our Portfolio ↗
            </a>
            <a
              className="button light"
              href={enquiryLink("Distribution partnership")}
            >
              Become a Partner
            </a>
          </div>
        </div>
      </section>
      <section id="about" className="shell pad split">
        <div>
          <Heading label="About Rishaal Industries">
            A Focus on Quality, Product Diversity and Long-Term Relationships.
          </Heading>
        </div>
        <div className="copy">
          <p>
            Rishaal Industries is an Indian spirits business serving
            distributors, importers and trade customers. Our portfolio brings
            whisky, rum, gin and liqueurs into one conversation.
          </p>
          <p>
            From product selection to packaging and distribution discussions,
            our aim is to understand each partner’s market and build a
            dependable working relationship.
          </p>
          <a className="text-link" href="/about">Discover Our Story ↗</a>
        </div>
      </section>
      <section id="portfolio" className="neutral">
        <div className="shell pad">
          <Heading label="Our portfolio">
            Explore Our Spirits Categories.
          </Heading>
          <p>Explore whisky blends, dark and white rums, botanical gin and flavour-led liqueurs.</p>
          <Categories />
          <a className="text-link section-link" href="/portfolio">Explore All Categories ↗</a>
        </div>
      </section>
      <section id="collections" className="shell pad">
        <Heading label="Trade catalogue">
          Discover Our Signature Collections.
        </Heading>
        <p>Meet four expressions from the Rishaal portfolio. Explore each bottle, then ask our team about packaging and availability for your market.</p>
        <Collection featured />
        <a className="text-link section-link" href="/portfolio#collection">View Our Collections ↗</a>
      </section>
      <section className="ink">
        <div className="shell pad split">
          <div>
            <Heading label="Our approach">
              Why Choose Rishaal Industries?
            </Heading>
          </div>
          <div>
            {reasons.map(([t, d]) => (
              <div className="reason" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="manufacturing" className="shell pad split">
        <figure>
          <Image
            width={800}
            height={620}
            sizes="(max-width:767px) 94vw, 50vw"
            className="editorial-image"
            src="/images/manufacturing.webp"
            alt="Illustrative detail of copper distillation equipment"
          />
          <figcaption>Illustrative distillation equipment</figcaption>
        </figure>
        <div>
          <Heading label="Our manufacturing excellence">
            A Consistent Approach to Production and Quality.
          </Heading>
          <p>
            Process control, packaging choices and quality checks shape the
            conversation around each product. Ask our team about the production
            information relevant to your requirements.
          </p>
          <a className="text-link" href={enquiryLink("Manufacturing enquiry")}>
            Learn About Our Capabilities ↗
          </a>
        </div>
      </section>
      <section id="partnerships" className="wine">
        <div className="shell pad split">
          <div>
            <Heading label="Export & distribution">
              Building Connections with Importers and Distribution Partners.
            </Heading>
          </div>
          <div>
            <p>
              Tell us which spirits you are sourcing, the market you serve and
              the distribution opportunity you have in mind. Product
              availability and commercial arrangements can then be discussed for
              that market, subject to licensing and destination-market requirements.
            </p>
            <a
              className="button light"
              href={enquiryLink("Distribution partnership")}
            >
              Discuss a Distribution Partnership ↗
            </a>
          </div>
        </div>
      </section>
      <section id="enquiry" className="shell pad split form-layout">
        <div>
          <Heading label="Business enquiry">
            Let's Explore a Business Opportunity.
          </Heading>
          <p>
            Share your company, market and product interests with our trade
            team.
          </p>
        </div>
        <Enquiry
          key={type + subject}
          initialType={type}
          subject={subject}
          enabled={Boolean(deliverySettings())}
        />
      </section>
    </main>
  );
}
