import { Listing } from "@/types/listing";
import ProductCard from "@/components/marketplace/ProductCard";

interface ProductGridProps {
  listings: Listing[];
}

export default function ProductGrid({ listings }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {listings.map((listing) => (
        <ProductCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
}
