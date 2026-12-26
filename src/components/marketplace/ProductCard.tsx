import Link from "next/link";
import Image from "next/image";
import { User, MapPin, Clock } from "lucide-react";
import type { Listing } from "@/types/listing";
import { formatIDR } from "@/lib/formatPrice";
import { relativeDate } from "@/lib/utils";

interface ProductCardProps {
  listing: Listing;
}

export default function ProductCard({ listing }: ProductCardProps) {
  return (
    <Link
      href={"/listing/" + listing.id}
      className="block overflow-hidden rounded-xl"
    >
      <div className="bg-surface rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:scale-[1.02] transition-all duration-200 border border-border-color">
        <div className="relative aspect-square">
          <Image
            src={listing.image_url}
            alt={listing.title}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
          {listing.is_sold && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white text-main-text font-bold px-4 py-1.5 rounded-full text-sm uppercase tracking-wide">
                Sold
              </span>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-main-text text-sm line-clamp-2 mb-1">
            {listing.title}
          </h3>
          <p className="text-primary font-bold text-lg mb-2">
            {formatIDR(listing.price)}
          </p>
          <span className="inline-block bg-light-blue text-primary text-xs px-2 py-0.5 rounded-full mb-3">
            {listing.category}
          </span>
          <div className="flex items-center gap-1.5 mt-1">
            <User
              size={12}
              className="text-secondary-text"
              aria-hidden="true"
            />
            <span className="text-secondary-text text-xs">
              {listing.seller_name}
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <MapPin
              size={12}
              className="text-secondary-text"
              aria-hidden="true"
            />
            <span className="text-secondary-text text-xs">
              Universitas Indonesia
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <Clock
              size={12}
              className="text-secondary-text"
              aria-hidden="true"
            />
            <span className="text-secondary-text text-xs">
              {relativeDate(listing.created_at)}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
