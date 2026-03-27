import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY is not defined in environment variables");
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2025-02-24.acacia",
  typescript: true,
});

export const STRIPE_PRICE_IDS = {
  starter: process.env.NEXT_PUBLIC_STRIPE_STARTER_PRICE_ID || "",
  growth: process.env.NEXT_PUBLIC_STRIPE_GROWTH_PRICE_ID || "",
  scale: process.env.NEXT_PUBLIC_STRIPE_SCALE_PRICE_ID || "",
};

export const STRIPE_PRODUCTS = {
  starter: {
    name: "Starter Package",
    description: "Perfect for single workflow automation",
    price: 2500,
    currency: "eur",
    features: [
      "1 automated workflow",
      "2 tool integrations",
      "Basic CRM setup",
      "Email/SMS notifications",
      "Documentation + training",
      "30-day optimization support",
    ],
  },
  growth: {
    name: "Growth Package",
    description: "Multi-workflow automation + CRM",
    price: 7500,
    currency: "eur",
    features: [
      "3-5 automated workflows",
      "5+ tool integrations",
      "Full CRM pipeline automation",
      "Advanced reporting dashboards",
      "Team training",
      "60-day optimization + priority support",
    ],
  },
  scale: {
    name: "Scale Package",
    description: "Enterprise automation + ongoing optimization",
    price: 0, // Custom pricing
    currency: "eur",
    features: [
      "Unlimited workflows",
      "Custom integrations + API development",
      "Dedicated automation specialist",
      "Monthly optimization reviews",
      "Priority support + SLA",
      "Custom analytics + reporting",
    ],
  },
};