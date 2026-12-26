import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabase } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  try {
    const { seller_email, listing_id } = await req.json();

    if (!seller_email) {
      return NextResponse.json(
        { error: "seller_email is required" },
        { status: 400 },
      );
    }

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    // Accounts v2 — no `type` field, use `controller` instead
    const account = await stripe.accounts.create({
      email: seller_email,
      controller: {
        losses: { payments: "stripe" },
        fees: { payer: "application" },
        stripe_dashboard: { type: "express" },
      },
      capabilities: {
        card_payments: { requested: true },
        transfers: { requested: true },
      },
      country: "US",
    });

    // Save the account ID to Supabase for this seller's listings
    await supabase
      .from("listings")
      .update({ stripe_account_id: account.id })
      .eq("seller_email", seller_email);

    // Create the onboarding link
    const accountLink = await stripe.accountLinks.create({
      account: account.id,
      refresh_url: `${appUrl}/api/stripe/connect-return?account_id=${account.id}&seller_email=${encodeURIComponent(seller_email)}&refresh=true`,
      return_url: `${appUrl}/api/stripe/connect-return?account_id=${account.id}&seller_email=${encodeURIComponent(seller_email)}&listing_id=${listing_id || ""}`,
      type: "account_onboarding",
    });

    return NextResponse.json({ url: accountLink.url });
  } catch (err: unknown) {
    console.error("Stripe connect error:", err);
    const message =
      err instanceof Error ? err.message : "Internal server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
