import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "Meet Aurelia Estates: an independent real estate agency built around a more thoughtful, personal way of finding home.",
};

const team = [
  {
    name: "Margot Ellis",
    role: "Founder & Principal",
    image: "photo-1580489944761-15a19d654956",
  },
  {
    name: "Julian Carter",
    role: "Director, New York",
    image: "photo-1500648767791-00dcc994a43e",
  },
  {
    name: "Sofia Bennett",
    role: "Director, Palm Beach",
    image: "photo-1534528741775-53994a69daeb",
  },
];

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="page-hero page-container">
        <span className="eyebrow">A good place to begin</span>
        <h1>We believe in the <em>feeling of home.</em></h1>
        <p>
          Real estate, with a little more heart. Getting to know you is where we
          start.
        </p>
      </section>
      <section className="about-story">
        <div className="about-story-image">
          <Image
            alt="Architectural detail of a sun-filled home"
            className="image-cover"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85"
          />
        </div>
        <div className="about-story-copy">
          <span className="eyebrow">How it began</span>
          <h2>A better kind of <em>real estate.</em></h2>
          <p>
            Aurelia began with a simple thought: finding a home deserves more
            than a transaction. It deserves attention, intuition and someone
            who truly understands what you need from the place you live.
          </p>
          <p>
            Since 2007, we’ve brought that belief to every conversation. We’re
            an independent team of local experts who know our neighbourhoods,
            care about the details and believe that good advice should always
            feel personal.
          </p>
          <div className="signature">Margot Ellis <span>Founder, Aurelia Estates</span></div>
        </div>
      </section>
      <section className="mission-section section-pad">
        <span className="eyebrow">What we believe</span>
        <h2>
          The best way forward is <em>together.</em>
        </h2>
        <p>
          Our mission is to make the journey to your next home feel as
          considered as the home itself. With honesty, thoughtful guidance and a
          deep respect for what makes a place yours.
        </p>
      </section>
      <section className="team-section section-pad">
        <div className="section-heading">
          <div>
            <span className="eyebrow">People make the difference</span>
            <h2>Good people, good perspective.</h2>
          </div>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <article className="team-card" key={member.name}>
              <div className="team-photo">
                <Image
                  alt={member.name}
                  className="image-cover"
                  fill
                  sizes="(max-width: 700px) 90vw, 33vw"
                  src={`https://images.unsplash.com/${member.image}?auto=format&fit=crop&w=900&q=85`}
                />
              </div>
              <span className="eyebrow">{member.role}</span>
              <h3>{member.name}</h3>
            </article>
          ))}
        </div>
      </section>
      <section className="achievement-band">
        <div><strong>18</strong><span>years of trusted perspective</span></div>
        <div><strong>3</strong><span>distinctive local markets</span></div>
        <div><strong>1:1</strong><span>care, at every step</span></div>
        <div><strong>100%</strong><span>independently minded</span></div>
      </section>
      <section className="about-cta">
        <span className="eyebrow">Come as you are</span>
        <h2>Let’s talk about <em>what’s next.</em></h2>
        <Link className="button button-dark" href="/contact">
          Meet your Aurelia team <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
