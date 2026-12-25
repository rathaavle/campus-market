export interface SellerMessage {
  id: string;
  listing_id: string;
  buyer_name: string;
  buyer_email: string;
  message: string;
  created_at: string; // ISO 8601 date string
}
