"use client"

import { useState } from "react"
import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/Button"

interface Props {
  listingId: string
  isSold: boolean
}

export default function BuyNowButton({ listingId, isSold }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (isSold) {
    return (
      <div className="w-full py-3 text-center bg-gray-100 text-secondary-text rounded-lg font-medium">
        Sold
      </div>
    )
  }

  async function handleBuyNow() {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listing_id: listingId }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Failed to start checkout")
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
        className="w-full bg-green-600 hover:bg-green-700"
        onClick={handleBuyNow}
        loading={loading}
        disabled={loading}
      >
        {!loading && <ShoppingCart size={16} className="mr-2" aria-hidden="true" />}
        Buy Now
      </Button>
      {error && (
        <p className="text-error text-sm text-center" role="alert">{error}</p>
      )}
    </div>
  )
}
