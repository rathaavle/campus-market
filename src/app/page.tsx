"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Category, Listing } from "@/types/listing";
import { getAllListings, filterListings } from "@/lib/listingsService";
import HeroSection from "@/components/marketplace/HeroSection";
import CategoryTabs from "@/components/marketplace/CategoryTabs";
import ProductGrid from "@/components/marketplace/ProductGrid";
import ProductGridSkeleton from "@/components/marketplace/ProductGridSkeleton";
import EmptyState from "@/components/marketplace/EmptyState";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setLoading(true);
    setFetchError(null);
    getAllListings()
      .then(setListings)
      .catch(() => setFetchError("Could not load listings. Please try again."))
      .finally(() => setLoading(false));
  }, [retryCount]);

  function retry() {
    setRetryCount((c) => c + 1);
  }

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
        {fetchError ? (
          <div className="text-center py-16">
            <p className="text-error font-medium mb-4">{fetchError}</p>
            <button
              onClick={retry}
              className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-dark-blue transition-colors"
            >
              Try Again
            </button>
          </div>
        ) : loading ? (
          <ProductGridSkeleton count={8} />
        ) : filteredListings.length > 0 ? (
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
