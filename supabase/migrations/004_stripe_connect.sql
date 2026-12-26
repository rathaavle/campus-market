-- Add stripe_account_id to listings table (seller's connected account)
ALTER TABLE listings ADD COLUMN IF NOT EXISTS stripe_account_id text;

-- Add is_sold flag to listings
ALTER TABLE listings ADD COLUMN IF NOT EXISTS is_sold boolean DEFAULT false;

-- Orders table to record purchases
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id uuid REFERENCES listings(id) ON DELETE SET NULL,
  stripe_session_id text UNIQUE NOT NULL,
  stripe_payment_intent_id text,
  amount_total integer NOT NULL,
  platform_fee integer NOT NULL,
  buyer_email text,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Anyone can insert an order (created by webhook)
CREATE POLICY "orders_insert_public" ON orders FOR INSERT WITH CHECK (true);
-- Anyone can read orders (for confirmation page)
CREATE POLICY "orders_select_public" ON orders FOR SELECT USING (true);
CREATE POLICY "orders_update_public" ON orders FOR UPDATE USING (true);
