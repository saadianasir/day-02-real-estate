import Image from "next/image";
import Link from "next/link";
import PropertyCard from "@/components/property-card";
import { properties } from "@/lib/properties";

const heroImage =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90";

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <Image
          alt="Sunlit modern Mediterranean home opening onto a garden"
          className="hero-image"
          fill
          priority
          sizes="100vw"
          src={heroImage}
        />
        <div className="hero-shade" />
        <div className="hero-content page-container">
          <span className="hero-kicker"><i /> A more personal kind of property</span>
          <h1>
            Find a place
            <br />
            <em>to become.</em>
          </h1>
          <p>
            Extraordinary homes, thoughtfully found.
            <br />
            A real estate experience that feels like yours.
          </p>
          <div className="hero-actions">
            <Link className="button button-light" href="/properties">
              Explore our residences <span aria-hidden="true">↗</span>
            </Link>
            <Link className="hero-text-link" href="/about">
              The Aurelia approach <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
        <div className="hero-index"><span>01</span> / 04</div>
        <div className="hero-caption">A quieter kind of extraordinary · Montecito, CA</div>
      </section>

      <section className="home-intro section-pad">
        <div className="intro-meta">
          <span className="eyebrow">A note on finding home</span>
          <span className="intro-line" />
        </div>
        <div className="intro-copy">
          <h2>
            It’s not simply where you live.
            <br />
            <em>It’s how you feel when you’re there.</em>
          </h2>
          <p>
            The right home changes everything. We bring a more considered,
            deeply personal approach to finding the places that feel like they
            were always meant for you.
          </p>
          <Link className="text-link" href="/about">
            A little about us <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <span className="intro-number">01</span>
      </section>

      <section className="featured-section section-pad">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Places with a point of view</span>
            <h2>Considered residences.</h2>
          </div>
          <Link className="text-link" href="/properties">
            View all properties <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="property-grid featured-grid">
          {properties.slice(0, 3).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section className="editorial-section">
        <div className="editorial-image">
          <Image
            alt="Warm, natural textures in a beautifully composed modern home"
            className="image-cover"
            fill
            sizes="(max-width: 800px) 100vw, 50vw"
            src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85"
          />
          <span className="editorial-image-caption">The beauty is in the details</span>
        </div>
        <div className="editorial-copy">
          <span className="eyebrow">A different point of view</span>
          <h2>We believe the best things are found <em>with feeling.</em></h2>
          <p>
            Not more choice. More meaning. We know the details that turn a
            beautiful property into your home, and we take the time to find
            them with you.
          </p>
          <div className="editorial-stat">
            <strong>18</strong>
            <span>years of helping people<br />find their somewhere</span>
          </div>
          <Link className="text-link" href="/about">
            Get to know Aurelia <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <section className="services-preview section-pad">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Here for every next step</span>
            <h2>A thoughtful way forward.</h2>
          </div>
          <Link className="text-link" href="/services">
            Explore our services <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="service-preview-grid">
          {[
            ["01", "Finding your home", "A focused search, shaped around the way you want to live.", "/properties"],
            ["02", "Selling with care", "A considered strategy for presenting your home at its very best.", "/services"],
            ["03", "A clearer perspective", "Thoughtful advice for your next property decision.", "/services"],
          ].map(([number, title, copy, href]) => (
            <Link className="service-preview-card" href={href} key={number}>
              <span className="service-number">{number}</span>
              <span className="service-arrow" aria-hidden="true">↗</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="testimonial-section">
        <span className="eyebrow">Kind words, honestly meant</span>
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote>
          Aurelia understood what we were looking for before we had the words
          for it. We didn’t just find a house — we found our home.
        </blockquote>
        <div className="quote-attribution">
          <span className="quote-rule" />
          <span>Olivia &amp; James R. <i>·</i> Palm Beach</span>
        </div>
      </section>

      <section className="home-cta">
        <div className="home-cta-copy">
          <span className="eyebrow">Your next chapter begins somewhere</span>
          <h2>Let’s find your <em>somewhere.</em></h2>
          <p>Good things begin with a conversation. We’d love to hear yours.</p>
          <Link className="button button-light" href="/contact">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <span className="cta-flower" aria-hidden="true">✳</span>
      </section>
    </>
  );
}
