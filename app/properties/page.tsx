import type { Metadata } from "next";
import Link from "next/link";
import PropertyExplorer from "@/components/property-explorer";
import { properties } from "@/lib/properties";

export const metadata: Metadata = {
  title: "Exceptional properties",
  description:
    "Explore a considered collection of distinctive homes in New York, Palm Beach, California and beyond.",
};

export default function PropertiesPage() {
  return (
    <div className="listing-page">
      <section className="page-hero page-container">
        <span className="eyebrow">A collection of the considered</span>
        <h1>Find your <em>somewhere.</em></h1>
        <p>
          Distinctive homes, each with a story of their own.
          <br />
          Let’s discover the one that feels like yours.
        </p>
      </section>
      <section className="listing-content page-container">
        <PropertyExplorer properties={properties} />
      </section>
      <section className="listing-note">
        <span className="eyebrow">Something specific in mind?</span>
        <h2>The right home may not be on this page.</h2>
        <p>
          Tell us what you’re looking for. Our private collection often includes
          homes not yet listed publicly.
        </p>
        <Link className="text-link" href="/contact">
          Start a private search <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </div>
  );
}
