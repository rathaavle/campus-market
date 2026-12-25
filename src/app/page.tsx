"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Category, Listing } from "@/types/listing";
import { getAllListings, filterListings } from "@/lib/listingsService";
import HeroSection from "@/components/marketplace/HeroSection";
import CategoryTabs from "@/components/marketplace/CategoryTabs";
import ProductGrid from "@/components/marketplace/ProductGrid";
import EmptyState from "@/components/marketplace/EmptyState";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [listings, setListings] = useState<Listing[]>([]);

  useEffect(() => {
    getAllListings()
      .then(setListings)
      .catch(() => setListings([]));
  }, []);

  const filteredListings = useMemo(
    () => filterListings(listings, searchQuery, activeCategory),
    [listings, searchQuery, activeCategory],
  );

  const listingsSectionRef = useRef<HTMLElement>(null);

  function onExploreClick() {
    listingsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onExploreClick={onExploreClick}
      />
      <section
        ref={listingsSectionRef}
        id="listings"
        className="max-w-7xl mx-auto px-4 py-8"
      >
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-main-text mb-4">
            Browse Listings
          </h2>
          <CategoryTabs
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
        {filteredListings.length > 0 ? (
          <ProductGrid listings={filteredListings} />
        ) : (
          <EmptyState
            hasFilters={searchQuery !== "" || activeCategory !== "All"}
          />
        )}
      </section>
    </>
  );
}
