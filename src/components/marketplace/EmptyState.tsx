import { SearchX } from "lucide-react";
import Link from "next/link";

interface EmptyStateProps {
  hasFilters: boolean;
}

export default function EmptyState({ hasFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <SearchX
        size={64}
        className="text-secondary-text mb-4"
        aria-hidden="true"
      />
      {hasFilters ? (
        <>
          <h2 className="text-xl font-semibold text-main-text">
            No listings found
          </h2>
          <p className="text-secondary-text mt-2">
            Try a different search or category filter.
          </p>
        </>
      ) : (
        <>
          <h2 className="text-xl font-semibold text-main-text">
            No listings yet
          </h2>
          <p className="text-secondary-text mt-2">
            Be the first to sell something on Campus Market!
          </p>
        </>
      )}
      <Link
        href="/sell"
        className="inline-block mt-4 px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-dark-blue transition-colors font-medium"
      >
        Post a Listing
      </Link>
    </div>
  );
}
