import Image from "next/image";
import { formatIDR } from "@/lib/formatPrice";
import { Listing } from "@/types/listing";

interface ListingDetailsProps {
  listing: Listing;
}

export default function ListingDetails({ listing }: ListingDetailsProps) {
  return (
    <div className="space-y-6">
      {/* Large responsive image */}
      <div className="relative w-full aspect-square max-w-lg mx-auto rounded-xl overflow-hidden">
        <Image
          src={listing.image_url}
          alt={listing.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 512px"
        />
      </div>

      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-bold text-main-text">{listing.title}</h1>

      {/* Price */}
      <p className="text-3xl font-bold text-primary">{formatIDR(listing.price)}</p>

      {/* Category badge */}
      <span className="inline-block bg-light-blue text-primary text-sm px-3 py-1 rounded-full font-medium">
        {listing.category}
      </span>

      {/* Description */}
      <div>
        <h2 className="text-lg font-semibold text-main-text mb-2">Description</h2>
        <p className="text-secondary-text leading-relaxed whitespace-pre-wrap">{listing.description}</p>
      </div>
    </div>
  );
}
