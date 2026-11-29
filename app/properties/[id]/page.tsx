import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import InquiryForm from "@/components/inquiry-form";
import { formatPrice, properties } from "@/lib/properties";

type PropertyPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return properties.map((property) => ({ id: property.id }));
}

export async function generateMetadata({
  params,
}: PropertyPageProps): Promise<Metadata> {
  const { id } = await params;
  const property = properties.find((item) => item.id === id);
  return {
    title: property?.name ?? "Property not found",
    description: property?.description,
  };
}

export default async function PropertyDetailPage({ params }: PropertyPageProps) {
  const { id } = await params;
  const property = properties.find((item) => item.id === id);
  if (!property) notFound();

  return (
    <div className="detail-page">
      <div className="detail-breadcrumb page-container">
        <Link href="/properties">Properties</Link><span>/</span><span>{property.name}</span>
      </div>
      <section aria-label={`${property.name} photo gallery`} className="detail-gallery page-container">
        <div className="gallery-main">
          <Image
            alt={`${property.name} exterior`}
            className="image-cover"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 65vw"
            src={property.gallery[0]}
          />
        </div>
        {property.gallery.slice(1, 3).map((photo, index) => (
          <div className={`gallery-side gallery-side-${index + 1}`} key={photo}>
            <Image
              alt={`${property.name} interior ${index + 1}`}
              className="image-cover"
              fill
              sizes="(max-width: 800px) 50vw, 32vw"
              src={photo}
            />
          </div>
        ))}
        <span className="gallery-count">01 / 03</span>
      </section>
      <section className="detail-content page-container">
        <div className="detail-main">
          <span className="eyebrow">{property.location} <i>·</i> {property.type}</span>
          <h1>{property.name}</h1>
          <p className="detail-description">{property.description}</p>
          <div className="detail-facts">
            <div><strong>{property.bedrooms}</strong><span>Bedrooms</span></div>
            <div><strong>{property.bathrooms}</strong><span>Bathrooms</span></div>
            <div><strong>{property.area.toLocaleString()}</strong><span>Square feet</span></div>
            <div><strong>{property.type}</strong><span>Residence type</span></div>
          </div>
          <div className="detail-about">
            <span className="eyebrow">The residence</span>
            <h2>A place to settle into.</h2>
            <p>
              {property.description} Thoughtfully considered from the first
              impression to the smallest detail, this is a home that rewards
              getting to know it.
            </p>
            <p>
              For further information, additional photography or to arrange a
              private viewing, our local team would be delighted to help.
            </p>
          </div>
        </div>
        <aside className="detail-aside">
          <div className="detail-price">{formatPrice(property.price)}</div>
          <span className="eyebrow">Aurelia private collection</span>
          <InquiryForm compact propertyName={property.name} />
        </aside>
      </section>
      <section className="detail-back">
        <Link className="text-link" href="/properties">
          <span aria-hidden="true">←</span> Return to all properties
        </Link>
      </section>
    </div>
  );
}
