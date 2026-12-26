import { NextRequest, NextResponse } from "next/server";
import { stripe, PLATFORM_FEE_PERCENT } from "@/lib/stripe";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { listing_id } = await req.json();
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    if (!listing_id) {
      return NextResponse.json(
        { error: "listing_id is required" },
        { status: 400 },
      );
    }

    // Fetch listing from Supabase
    const { data: listing, error } = await supabase
      .from("listings")
      .select("*")
      .eq("id", listing_id)
      .single();

    if (error || !listing) {
      return NextResponse.json({ error: "Listing not found" }, { status: 404 });
    }

    if (listing.is_sold) {
      return NextResponse.json(
        { error: "This item has already been sold" },
        { status: 400 },
      );
    }

    if (!listing.stripe_account_id) {
      return NextResponse.json(
        { error: "Seller has not connected Stripe" },
        { status: 400 },
      );
    }

    // Convert IDR price to smallest unit (cents equivalent)
    // Stripe uses smallest currency unit — for IDR that's already rupiah (no cents)
    const amountIDR = Math.round(listing.price);
    const platformFee = Math.round(amountIDR * (PLATFORM_FEE_PERCENT / 100));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "idr",
            product_data: {
              name: listing.title,
              description: listing.description.slice(0, 500),
              images: listing.image_url ? [listing.image_url] : [],
            },
            unit_amount: amountIDR,
          },
          quantity: 1,
        },
      ],
      payment_intent_data: {
        application_fee_amount: platformFee,
        on_behalf_of: listing.stripe_account_id,
        transfer_data: {
          destination: listing.stripe_account_id,
        },
      },
      success_url: `${appUrl}/order-success?session_id={CHECKOUT_SESSION_ID}&listing_id=${listing_id}`,
      cancel_url: `${appUrl}/listing/${listing_id}?cancelled=true`,
      metadata: {
        listing_id: listing_id,
        seller_email: listing.seller_email,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err: unknown) {
    console.error("Checkout error:", err);
    const message =
      err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
