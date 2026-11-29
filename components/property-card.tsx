import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/lib/properties";
import { formatPrice } from "@/lib/properties";

export default function PropertyCard({ property }: { property: Property }) {
  return (
    <article className="property-card">
      <Link
        aria-label={`View ${property.name}`}
        className="property-image-link"
        href={`/properties/${property.id}`}
      >
        <div className="property-image">
          <Image
            alt={`${property.name}, ${property.type === "Estate" ? "an" : "a"} ${property.type.toLowerCase()} in ${property.city}`}
            className="image-cover"
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
            src={property.image}
          />
          <span className="property-tag">{property.tag}</span>
          <span className="image-arrow" aria-hidden="true">↗</span>
        </div>
      </Link>
      <div className="property-card-body">
        <div className="property-heading">
          <div>
            <span className="eyebrow">{property.location}</span>
            <h3>
              <Link href={`/properties/${property.id}`}>{property.name}</Link>
            </h3>
          </div>
          <span className="property-price">{formatPrice(property.price)}</span>
        </div>
        <div className="property-facts">
          <span>{property.bedrooms} bedrooms</span>
          <i />
          <span>{property.bathrooms} bathrooms</span>
          <i />
          <span>{property.area.toLocaleString()} sq ft</span>
        </div>
      </div>
    </article>
  );
}
