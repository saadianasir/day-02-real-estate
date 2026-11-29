"use client";

import { useMemo, useState } from "react";
import type { Property } from "@/lib/properties";
import PropertyCard from "@/components/property-card";

export default function PropertyExplorer({
  properties,
}: {
  properties: Property[];
}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All residences");
  const [bedrooms, setBedrooms] = useState("Any");

  const filteredProperties = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return properties.filter((property) => {
      const matchesQuery =
        !needle ||
        `${property.name} ${property.city} ${property.location}`
          .toLowerCase()
          .includes(needle);
      const matchesType = type === "All residences" || property.type === type;
      const matchesBedrooms =
        bedrooms === "Any" || property.bedrooms >= Number(bedrooms);
      return matchesQuery && matchesType && matchesBedrooms;
    });
  }, [bedrooms, properties, query, type]);

  return (
    <>
      <div className="property-filters">
        <label className="filter-search">
          <span className="filter-icon" aria-hidden="true">⌕</span>
          <span className="sr-only">Search by location or property</span>
          <input
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by location or name"
            type="search"
            value={query}
          />
        </label>
        <label className="filter-select">
          <span className="sr-only">Property type</span>
          <select onChange={(event) => setType(event.target.value)} value={type}>
            <option>All residences</option>
            <option>Villa</option>
            <option>Residence</option>
            <option>Penthouse</option>
            <option>Estate</option>
          </select>
        </label>
        <label className="filter-select">
          <span className="sr-only">Minimum bedrooms</span>
          <select
            onChange={(event) => setBedrooms(event.target.value)}
            value={bedrooms}
          >
            <option value="Any">Any bedrooms</option>
            <option value="3">3+ bedrooms</option>
            <option value="4">4+ bedrooms</option>
            <option value="5">5+ bedrooms</option>
            <option value="6">6+ bedrooms</option>
          </select>
        </label>
      </div>
      <div aria-live="polite" className="results-count">
        {filteredProperties.length} thoughtfully selected{" "}
        {filteredProperties.length === 1 ? "residence" : "residences"}
      </div>
      {filteredProperties.length ? (
        <div className="property-grid">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="empty-results">
          <span className="eyebrow">A little more exploring</span>
          <h2>No residences found</h2>
          <p>Try another location, property type or bedroom count.</p>
          <button
            className="text-link"
            onClick={() => {
              setQuery("");
              setType("All residences");
              setBedrooms("Any");
            }}
            type="button"
          >
            Clear your filters <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}
    </>
  );
}
