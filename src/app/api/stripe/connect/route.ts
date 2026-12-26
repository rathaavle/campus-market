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
    const secretKey = process.env.STRIPE_SECRET_KEY!;

    // Stripe Accounts v2 API (required by new Stripe accounts)
    const accountRes = await fetch("https://api.stripe.com/v2/core/accounts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secretKey}`,
        "Stripe-Version": "2027-01-27.preview",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contact_email: seller_email,
        identity: { country: "US" },
        dashboard: "express",
        defaults: {
          responsibilities: {
            fees_collector: "application",
            losses_collector: "stripe",
          },
        },
        configuration: {
          merchant: {
            capabilities: {
              card_payments: { requested: true },
            },
          },
          recipient: {
            capabilities: {
              stripe_balance: {
                stripe_transfers: { requested: true },
              },
            },
          },
        },
      }),
    });

    if (!accountRes.ok) {
      const errData = await accountRes.json();
      console.error("Stripe v2 account creation error:", errData);
      throw new Error(
        errData?.error?.message || "Failed to create Stripe account",
      );
    }

    const account = await accountRes.json();
    const accountId: string = account.id;

    // Save the account ID to Supabase for all this seller's listings
    await supabase
      .from("listings")
      .update({ stripe_account_id: accountId })
      .eq("seller_email", seller_email);

    // Create onboarding link (v1 accountLinks still works with v2 accounts)
    const accountLink = await stripe.accountLinks.create({
      account: accountId,
      refresh_url: `${appUrl}/api/stripe/connect-return?account_id=${accountId}&seller_email=${encodeURIComponent(seller_email)}&refresh=true`,
      return_url: `${appUrl}/api/stripe/connect-return?account_id=${accountId}&seller_email=${encodeURIComponent(seller_email)}&listing_id=${listing_id || ""}`,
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
