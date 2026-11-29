import type { Metadata } from "next";
import Link from "next/link";
import InquiryForm from "@/components/inquiry-form";

export const metadata: Metadata = {
  title: "Contact our team",
  description:
    "Begin a conversation with Aurelia Estates. Our property advisors are here to help with your next move.",
};

export default function ContactPage() {
  return (
    <div className="contact-page">
      <section className="page-hero page-container contact-hero">
        <span className="eyebrow">We’d love to hear from you</span>
        <h1>Good things begin with <em>a conversation.</em></h1>
        <p>Tell us a little about what’s on your mind. We’ll take it from here.</p>
      </section>
      <section className="contact-content page-container">
        <div className="contact-sidebar">
          <span className="eyebrow">A personal reply, always</span>
          <h2>There’s a person on the other end.</h2>
          <p>
            Whether you’re looking for a new home, thinking about selling, or
            simply have a question, you’ll hear back from someone who knows the
            market and cares about your next step.
          </p>
          <div className="contact-detail">
            <span className="eyebrow">Call our team</span>
            <a href="tel:+12125550184">+1 212 555 0184</a>
            <span>Monday–Friday, 9am–6pm EST</span>
          </div>
          <div className="contact-detail">
            <span className="eyebrow">Write to us</span>
            <a href="mailto:hello@aureliaestates.com">
              hello@aureliaestates.com
            </a>
            <span>We typically reply within one business day.</span>
          </div>
          <div className="contact-detail">
            <span className="eyebrow">Come by</span>
            <span className="contact-address">38 East 65th Street<br />New York, NY 10065</span>
            <Link className="text-link" href="/about">A little about Aurelia <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="contact-form-wrap">
          <InquiryForm />
        </div>
      </section>
      <section className="office-section">
        <div className="office-copy">
          <span className="eyebrow">A place to meet</span>
          <h2>Our door is open.</h2>
          <p>
            Find us tucked into the heart of the Upper East Side. We always
            recommend getting in touch before stopping by, so we can make time
            for you.
          </p>
          <span className="office-address">38 East 65th Street<br />New York, NY 10065</span>
          <span className="office-hours">Monday–Friday · 9am–6pm</span>
        </div>
        <div className="office-map" aria-label="Aurelia Estates office location">
          <div className="map-grid" />
          <div className="map-label">
            <span className="map-pin">A</span>
            <strong>Aurelia Estates</strong>
            <span>38 East 65th Street</span>
          </div>
          <span className="map-street street-one">MADISON AVENUE</span>
          <span className="map-street street-two">PARK AVENUE</span>
          <span className="map-street street-three">EAST 65TH STREET</span>
        </div>
      </section>
    </div>
  );
}
