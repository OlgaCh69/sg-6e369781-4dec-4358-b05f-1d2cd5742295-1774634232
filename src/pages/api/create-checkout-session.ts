import type { NextApiRequest, NextApiResponse } from "next";
import { stripe, STRIPE_PRODUCTS } from "@/lib/stripe";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { tier } = req.body;

    if (!tier || !["starter", "growth"].includes(tier)) {
      return res.status(400).json({ error: "Invalid tier selected" });
    }

    const product = STRIPE_PRODUCTS[tier as "starter" | "growth"];

    // Create Checkout Session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.name,
              description: product.description,
            },
            unit_amount: product.price * 100, // Convert to cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      success_url: `${req.headers.origin}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin}/payment/cancel`,
      metadata: {
        tier,
      },
    });

    res.status(200).json({ sessionId: session.id });
  } catch (error: any) {
    console.error("Stripe checkout error:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
}