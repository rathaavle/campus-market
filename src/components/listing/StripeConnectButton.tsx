"use client"

import { useState } from "react"
import { ExternalLink, CheckCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/Button"

interface Props {
  sellerEmail: string
  listingId: string
  isConnected: boolean
}

export default function StripeConnectButton({ sellerEmail, listingId, isConnected }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (isConnected) {
    return (
      <div className="flex items-center gap-2 text-success text-sm font-medium">
        <CheckCircle size={16} aria-hidden="true" />
        Stripe Connected — ready to receive payments
      </div>
    )
  }

  async function handleConnect() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/stripe/connect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ seller_email: sellerEmail, listing_id: listingId }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to start onboarding")
      window.location.href = data.url
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong")
      setLoading(false)
    }
  }

  return (
    <div className="space-y-2">
      <Button
        variant="primary"
        size="lg"
        className="w-full"
        onClick={handleConnect}
        loading={loading}
        disabled={loading}
      >
        {!loading && <ExternalLink size={16} className="mr-2" aria-hidden="true" />}
        Connect with Stripe
      </Button>
      <p className="text-secondary-text text-xs text-center">
        Connect your Stripe account to receive payments for your listings.
      </p>
      {error && (
        <p className="text-error text-sm text-center" role="alert">{error}</p>
      )}
    </div>
  )
}
