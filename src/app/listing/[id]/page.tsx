import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getListingById } from "@/lib/listingsService";
import ListingDetails from "@/components/listing/ListingDetails";
import SellerInfo from "@/components/listing/SellerInfo";
import MessageSellerForm from "@/components/listing/MessageSellerForm";
import BuyNowButton from "@/components/listing/BuyNowButton";
import StripeConnectButton from "@/components/listing/StripeConnectButton";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ListingPage({ params }: Props) {
  const { id } = await params;

  let listing = null;
  let fetchError = false;

  try {
    listing = await getListingById(id);
  } catch {
    fetchError = true;
  }

  // Error state (Supabase unreachable or unexpected error)
  if (fetchError) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-main-text mb-4">
          Something went wrong
        </h1>
        <p className="text-secondary-text mb-8">
          We couldn&apos;t load this listing. Please try again later.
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

  // Not found state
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
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-secondary-text hover:text-primary transition-colors mb-6 group"
      >
        <ArrowLeft
          size={16}
          aria-hidden="true"
          className="group-hover:-translate-x-1 transition-transform"
        />
        Back to Marketplace
      </Link>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ListingDetails listing={listing} />
        <div className="space-y-6">
          <SellerInfo listing={listing} />

          {/* Buy Now — only if seller has connected Stripe and item not sold */}
          {listing.stripe_account_id && (
            <BuyNowButton
              listingId={listing.id}
              isSold={listing.is_sold ?? false}
            />
          )}

          {/* Connect Stripe — shown to the seller (email match hint) */}
          <div className="bg-surface border border-border-color rounded-xl p-6">
            <h3 className="font-semibold text-main-text mb-3">
              Seller Payments
            </h3>
            {listing.stripe_account_id ? (
              <StripeConnectButton
                sellerEmail={listing.seller_email}
                listingId={listing.id}
                isConnected={true}
              />
            ) : (
              <div className="space-y-3">
                <p className="text-secondary-text text-sm">
                  Are you the seller? Connect Stripe to accept payments for this
                  listing.
                </p>
                <StripeConnectButton
                  sellerEmail={listing.seller_email}
                  listingId={listing.id}
                  isConnected={false}
                />
              </div>
            )}
          </div>

          <MessageSellerForm listingId={listing.id} />
        </div>
      </div>
    </div>
  );
}
