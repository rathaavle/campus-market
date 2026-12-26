import Link from "next/link"
import { CheckCircle, ShoppingBag } from "lucide-react"
import { stripe } from "@/lib/stripe"
import { formatIDR } from "@/lib/formatPrice"

interface Props {
  searchParams: Promise<{ session_id?: string; listing_id?: string }>
}

export default async function OrderSuccessPage({ searchParams }: Props) {
  const { session_id, listing_id } = await searchParams

  let session = null
  if (session_id) {
    try {
      session = await stripe.checkout.sessions.retrieve(session_id, {
        expand: ["payment_intent"],
      })
    } catch {
      // Session not found — still show success
    }
  }

  const amountPaid = session?.amount_total ?? 0
  const buyerEmail = session?.customer_details?.email ?? null

  return (
    <div className="min-h-screen bg-page-bg flex items-center justify-center px-4">
      <div className="bg-surface rounded-2xl shadow-lg p-8 max-w-md w-full text-center space-y-6">
        {/* Success icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center">
            <CheckCircle size={48} className="text-success" aria-hidden="true" />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-main-text mb-2">Payment Successful!</h1>
          <p className="text-secondary-text">
            Your purchase is confirmed. The seller has been notified.
          </p>
        </div>

        {amountPaid > 0 && (
          <div className="bg-light-blue rounded-xl p-4">
            <p className="text-secondary-text text-sm mb-1">Amount paid</p>
            <p className="text-2xl font-bold text-primary">{formatIDR(amountPaid)}</p>
          </div>
        )}

        {buyerEmail && (
          <p className="text-secondary-text text-sm">
            A confirmation will be sent to <strong>{buyerEmail}</strong>
          </p>
        )}

        <div className="border-t border-border-color pt-4 space-y-3">
          {listing_id && (
            <Link
              href={`/listing/${listing_id}`}
              className="block w-full py-2.5 px-4 border border-border-color rounded-lg text-main-text hover:bg-light-blue transition-colors text-sm font-medium"
            >
              View Listing
            </Link>
          )}
          <Link
            href="/"
            className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-primary text-white rounded-lg hover:bg-dark-blue transition-colors font-medium"
          >
            <ShoppingBag size={16} aria-hidden="true" />
            Back to Marketplace
          </Link>
        </div>
      </div>
    </div>
  )
}
