import { supabase } from "@/lib/supabase";
import { Listing, Category } from "@/types/listing";

// Phase 2: All functions are now async and query Supabase PostgreSQL

export async function getAllListings(): Promise<Listing[]> {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data as Listing[];
}

export async function getListingById(id: string): Promise<Listing | null> {
  const { data, error } = await supabase
    .from("listings")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    // PGRST116 = no rows returned — not an error, just not found
    if (error.code === "PGRST116") return null;
    throw new Error(error.message);
  }
  return data as Listing;
}

export function filterListings(
  listings: Listing[],
  query: string,
  category: Category,
): Listing[] {
  // Phase 2: filtering is still done client-side after fetching all listings
  // For large datasets, move this to a Supabase query in Phase 3
  return listings.filter((listing) => {
    const matchesCategory = category === "All" || listing.category === category;
    const lq = query.toLowerCase();
    const matchesQuery =
      query === "" ||
      listing.title.toLowerCase().includes(lq) ||
      listing.description.toLowerCase().includes(lq);
    return matchesCategory && matchesQuery;
  });
}
