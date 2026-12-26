import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabase } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const accountId = searchParams.get("account_id");
  const sellerEmail = searchParams.get("seller_email");
  const listingId = searchParams.get("listing_id");
  const isRefresh = searchParams.get("refresh") === "true";
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  if (!accountId || !sellerEmail) {
    return NextResponse.redirect(`${appUrl}/?stripe_error=missing_params`);
  }

  // If refresh, re-generate the onboarding link
  if (isRefresh) {
    try {
      const accountLink = await stripe.accountLinks.create({
        account: accountId,
        refresh_url: `${appUrl}/api/stripe/connect-return?account_id=${accountId}&seller_email=${encodeURIComponent(sellerEmail)}&refresh=true`,
        return_url: `${appUrl}/api/stripe/connect-return?account_id=${accountId}&seller_email=${encodeURIComponent(sellerEmail)}`,
        type: "account_onboarding",
      });
      return NextResponse.redirect(accountLink.url);
    } catch {
      return NextResponse.redirect(`${appUrl}/?stripe_error=refresh_failed`);
    }
  }

  // Check onboarding status — try v2 first, fall back to v1
  try {
    const secretKey = process.env.STRIPE_SECRET_KEY!;
    let detailsSubmitted = false;

    try {
      // Try Stripe v2 account retrieval
      const v2Res = await fetch(
        `https://api.stripe.com/v2/core/accounts/${accountId}`,
        {
          headers: {
            Authorization: `Bearer ${secretKey}`,
            "Stripe-Version": "2027-01-27.preview",
          },
        },
      );
      if (v2Res.ok) {
        const v2Account = await v2Res.json();
        // v2 uses requirements.onboarding_state instead of details_submitted
        detailsSubmitted =
          v2Account?.requirements?.onboarding_state === "completed" ||
          v2Account?.details_submitted === true;
      }
    } catch {
      // Fall back to v1
      const account = await stripe.accounts.retrieve(accountId);
      detailsSubmitted = account.details_submitted ?? false;
    }

    if (detailsSubmitted) {
      await supabase
        .from("listings")
        .update({ stripe_account_id: accountId })
        .eq("seller_email", sellerEmail);

      const redirectTo = listingId
        ? `${appUrl}/listing/${listingId}?stripe_connected=true`
        : `${appUrl}/?stripe_connected=true`;
      return NextResponse.redirect(redirectTo);
    } else {
      // Onboarding not complete — still save account ID and redirect back
      // Seller can complete onboarding by clicking Connect again
      await supabase
        .from("listings")
        .update({ stripe_account_id: accountId })
        .eq("seller_email", sellerEmail);

      const redirectTo = listingId
        ? `${appUrl}/listing/${listingId}?stripe_pending=true`
        : `${appUrl}/?stripe_pending=true`;
      return NextResponse.redirect(redirectTo);
    }
  } catch {
    return NextResponse.redirect(`${appUrl}/?stripe_error=verify_failed`);
  }
}
