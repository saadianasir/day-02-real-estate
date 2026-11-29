import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our services",
  description:
    "Personal property guidance for buying, selling, consulting and investing with Aurelia Estates.",
};

const services = [
  {
    number: "01",
    title: "Finding your home",
    subtitle: "Buy with clarity",
    description:
      "From a first conversation to the moment you turn the key, we make the search feel considered. Clear-eyed advice, local knowledge and an instinct for the places that feel right.",
    image: "photo-1600607687939-ce8a6c25118c",
    points: ["A search shaped around you", "Private and early access", "Guidance through every detail"],
  },
  {
    number: "02",
    title: "Selling with care",
    subtitle: "Show your home at its best",
    description:
      "A thoughtful sale begins with understanding what makes your home special. We build a bespoke plan around your goals, bringing the right people and the right story together.",
    image: "photo-1600566753086-00f18fb6b3ea",
    points: ["A considered valuation", "Styling and editorial storytelling", "A network of qualified buyers"],
  },
  {
    number: "03",
    title: "Property consultation",
    subtitle: "Make the next decision yours",
    description:
      "Sometimes a fresh perspective is the most valuable thing we can offer. Our consultants help you understand the market and make a confident, well-informed move.",
    image: "photo-1600607687644-c7171b42498f",
    points: ["Local market insight", "Portfolio and relocation guidance", "Independent, considered advice"],
  },
  {
    number: "04",
    title: "Investment opportunities",
    subtitle: "Look a little further ahead",
    description:
      "Whether you’re building a portfolio or making a single considered purchase, we bring perspective to the opportunity and a personal approach to every decision.",
    image: "photo-1600566753190-17f0baa2a6c3",
    points: ["Curated opportunities", "Market-led property strategy", "Ongoing personal partnership"],
  },
];

export default function ServicesPage() {
  return (
    <div className="services-page">
      <section className="page-hero page-container">
        <span className="eyebrow">Good company, whichever way you’re going</span>
        <h1>Considered at <em>every step.</em></h1>
        <p>
          Thoughtful real estate guidance for the moves that matter.
        </p>
      </section>
      <section className="services-intro">
        <span className="eyebrow">A little more personal</span>
        <p>
          Every property journey has its own shape. We meet you where you are,
          listen closely, and bring the right kind of expertise to the next
          step.
        </p>
      </section>
      <section className="services-list">
        {services.map((service, index) => (
          <article className={`service-row ${index % 2 ? "reverse" : ""}`} key={service.number}>
            <div className="service-row-image">
              <Image
                alt={`${service.title}, Aurelia Estates service`}
                className="image-cover"
                fill
                sizes="(max-width: 800px) 100vw, 50vw"
                src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=1400&q=85`}
              />
              <span className="service-row-number">{service.number}</span>
            </div>
            <div className="service-row-copy">
              <span className="eyebrow">{service.subtitle}</span>
              <h2>{service.title}.</h2>
              <p>{service.description}</p>
              <ul>
                {service.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <Link className="text-link" href="/contact">
                Talk with our team <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section className="services-cta">
        <span className="eyebrow">Your priorities, our starting point</span>
        <h2>Tell us where you’d like to go.</h2>
        <Link className="button button-light" href="/contact">
          Start a conversation <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
