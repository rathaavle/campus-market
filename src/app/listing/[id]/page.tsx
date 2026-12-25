import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getListingById } from "@/lib/listingsService";
import ListingDetails from "@/components/listing/ListingDetails";
import SellerInfo from "@/components/listing/SellerInfo";
import MessageSellerForm from "@/components/listing/MessageSellerForm";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ListingPage({ params }: Props) {
  const { id } = await params;
  const listing = await getListingById(id);

  if (!listing) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-main-text mb-4">404</h1>
        <p className="text-secondary-text mb-2 text-lg">Listing not found.</p>
        <p className="text-secondary-text mb-8">
          This listing may have been removed or the link is incorrect.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg hover:bg-dark-blue transition-colors font-medium"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-secondary-text hover:text-primary transition-colors mb-6 group"
      >
        <ArrowLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
          aria-hidden="true"
        />
        Back to Marketplace
      </Link>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: image + details */}
        <ListingDetails listing={listing} />

        {/* Right: seller info + message form */}
        <div className="space-y-6">
          <SellerInfo listing={listing} />
          <MessageSellerForm listingId={listing.id} />
        </div>
      </div>
    </div>
  );
}
