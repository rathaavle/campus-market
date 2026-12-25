-- Create listings table
CREATE TABLE IF NOT EXISTS listings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  price numeric NOT NULL CHECK (price > 0),
  image_url text NOT NULL,
  category text NOT NULL,
  seller_email text NOT NULL,
  seller_name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

-- Anyone can read listings
CREATE POLICY "listings_select_public"
  ON listings FOR SELECT
  USING (true);

-- Anyone can insert a listing (no auth required in Phase 2)
CREATE POLICY "listings_insert_public"
  ON listings FOR INSERT
  WITH CHECK (true);

-- Only the seller can update their own listing (matched by email)
CREATE POLICY "listings_update_own"
  ON listings FOR UPDATE
  USING (seller_email = current_setting('request.jwt.claims', true)::json->>'email')
  WITH CHECK (seller_email = current_setting('request.jwt.claims', true)::json->>'email');

-- Only the seller can delete their own listing
CREATE POLICY "listings_delete_own"
  ON listings FOR DELETE
  USING (seller_email = current_setting('request.jwt.claims', true)::json->>'email');
