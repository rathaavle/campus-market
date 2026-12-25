import { SearchX } from "lucide-react";
import Link from "next/link";

interface EmptyStateProps {
  hasFilters: boolean;
}

export default function EmptyState({ hasFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <SearchX size={64} className="text-secondary-text mb-4" />
      {hasFilters ? (
        <>
          <h2 className="text-xl font-semibold">No listings found</h2>
          <p className="mt-2 text-secondary-text">
            Try a different search or category filter.
          </p>
        </>
      ) : (
        <>
          <h2 className="text-xl font-semibold">No listings yet</h2>
          <p className="mt-2 text-secondary-text">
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
