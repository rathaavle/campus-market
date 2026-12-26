export type Category =
  | "All"
  | "Books"
  | "Bikes"
  | "Electronics"
  | "Furniture"
  | "Clothing"
  | "Other";

export interface Listing {
  id: string;
  title: string;
  description: string;
  /** Price in full IDR units, e.g. 150000 */
  price: number;
  image_url: string;
  category: Exclude<Category, "All">;
  seller_email: string;
  seller_name: string;
  /** ISO 8601 date string */
  created_at: string;
  /** Stripe Connect account ID — set after seller onboarding */
  stripe_account_id?: string | null;
  /** True after a successful purchase */
  is_sold?: boolean;
}
