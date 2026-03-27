import { buffer } from "micro";
import type { NextApiRequest, NextApiResponse } from "next";
import { stripe } from "@/lib/stripe";

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const buf = await buffer(req);
  const sig = req.headers["stripe-signature"];

  if (!sig) {
    return res.status(400).json({ error: "Missing stripe-signature header" });
  }

  let event;

  try {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    if (!webhookSecret) {
      throw new Error("STRIPE_WEBHOOK_SECRET is not defined");
    }

    event = stripe.webhooks.constructEvent(buf, sig, webhookSecret);
  } catch (err: any) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).json({ error: `Webhook Error: ${err.message}` });
  }

  // Handle the event
  switch (event.type) {
    case "checkout.session.completed":
      const session = event.data.object;
      console.log("Payment successful:", {
        sessionId: session.id,
        customerEmail: session.customer_details?.email,
        amount: session.amount_total,
        tier: session.metadata?.tier,
      });

      // TODO: Add your business logic here
      // - Send confirmation email
      // - Create customer record in database
      // - Trigger onboarding workflow
      // - Notify team via Slack/email

      break;

    case "checkout.session.expired":
      console.log("Checkout session expired:", event.data.object.id);
      break;

    case "payment_intent.succeeded":
      console.log("Payment intent succeeded:", event.data.object.id);
      break;

    case "payment_intent.payment_failed":
      console.log("Payment intent failed:", event.data.object.id);
      break;

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  res.status(200).json({ received: true });
}