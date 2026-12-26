import { NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { supabase } from "@/lib/supabase"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const accountId = searchParams.get("account_id")
  const sellerEmail = searchParams.get("seller_email")
  const listingId = searchParams.get("listing_id")
  const isRefresh = searchParams.get("refresh") === "true"
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"

  if (!accountId || !sellerEmail) {
    return NextResponse.redirect(`${appUrl}/?stripe_error=missing_params`)
  }

  // If refresh, re-generate the onboarding link
  if (isRefresh) {
    try {
      const accountLink = await stripe.accountLinks.create({
        account: accountId,
        refresh_url: `${appUrl}/api/stripe/connect-return?account_id=${accountId}&seller_email=${encodeURIComponent(sellerEmail)}&refresh=true`,
        return_url: `${appUrl}/api/stripe/connect-return?account_id=${accountId}&seller_email=${encodeURIComponent(sellerEmail)}`,
        type: "account_onboarding",
      })
      return NextResponse.redirect(accountLink.url)
    } catch {
      return NextResponse.redirect(`${appUrl}/?stripe_error=refresh_failed`)
    }
  }

  // Check if onboarding is complete
  try {
    const account = await stripe.accounts.retrieve(accountId)
    if (account.details_submitted) {
      // Update all listings by this seller with the account ID
      await supabase
        .from("listings")
        .update({ stripe_account_id: accountId })
        .eq("seller_email", sellerEmail)

      const redirectTo = listingId
        ? `${appUrl}/listing/${listingId}?stripe_connected=true`
        : `${appUrl}/?stripe_connected=true`
      return NextResponse.redirect(redirectTo)
    } else {
      return NextResponse.redirect(`${appUrl}/?stripe_incomplete=true`)
    }
  } catch {
    return NextResponse.redirect(`${appUrl}/?stripe_error=verify_failed`)
  }
}
