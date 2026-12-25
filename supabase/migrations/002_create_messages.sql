-- Create messages table
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  listing_id uuid REFERENCES listings(id) ON DELETE CASCADE,
  buyer_name text NOT NULL,
  buyer_email text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Anyone can insert a message (contact seller without auth)
CREATE POLICY "messages_insert_public"
  ON messages FOR INSERT
  WITH CHECK (true);

-- Only the listing's seller can read messages about their listing
CREATE POLICY "messages_select_seller"
  ON messages FOR SELECT
  USING (
    listing_id IN (
      SELECT id FROM listings
      WHERE seller_email = current_setting('request.jwt.claims', true)::json->>'email'
    )
  );
