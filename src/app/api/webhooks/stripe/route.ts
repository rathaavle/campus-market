import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabase } from "@/lib/supabase";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature");

  if (!sig) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret || webhookSecret === "whsec_placeholder") {
    // In development without webhook secret, process directly
    console.warn(
      "Webhook secret not configured — skipping signature verification",
    );
    return NextResponse.json({ received: true });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Webhook error";
    console.error("Webhook signature verification failed:", message);
    return NextResponse.json(
      { error: `Webhook Error: ${message}` },
      { status: 400 },
    );
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const listingId = session.metadata?.listing_id;

    if (!listingId) {
      return NextResponse.json(
        { error: "No listing_id in metadata" },
        { status: 400 },
      );
    }

    const amountTotal = session.amount_total ?? 0;
    const platformFee = Math.round(amountTotal * 0.1);

    // Insert order record
    await supabase.from("orders").insert({
      listing_id: listingId,
      stripe_session_id: session.id,
      stripe_payment_intent_id:
        typeof session.payment_intent === "string"
          ? session.payment_intent
          : null,
      amount_total: amountTotal,
      platform_fee: platformFee,
      buyer_email: session.customer_details?.email ?? null,
      status: "paid",
    });

    // Mark listing as sold
    await supabase
      .from("listings")
      .update({ is_sold: true })
      .eq("id", listingId);
  }

  return NextResponse.json({ received: true });
}

// Required: disable body parsing so we can verify Stripe signature
export const config = {
  api: { bodyParser: false },
};
