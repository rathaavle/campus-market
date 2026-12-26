export interface Order {
  id: string
  listing_id: string | null
  stripe_session_id: string
  stripe_payment_intent_id: string | null
  amount_total: number
  platform_fee: number
  buyer_email: string | null
  status: "pending" | "paid" | "failed"
  created_at: string
}
