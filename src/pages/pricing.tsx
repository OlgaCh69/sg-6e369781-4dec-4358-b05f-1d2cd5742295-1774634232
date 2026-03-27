import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Check, ArrowRight, Zap } from "lucide-react";
import { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

export default function Pricing() {
  const [loading, setLoading] = useState<string | null>(null);

  const handleCheckout = async (tier: "starter" | "growth") => {
    setLoading(tier);
    
    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ tier }),
      });

      const { sessionId } = await response.json();
      const stripe = await stripePromise;

      if (stripe) {
        const { error } = await stripe.redirectToCheckout({ sessionId });
        if (error) {
          console.error("Stripe checkout error:", error);
          alert("Payment failed. Please try again.");
        }
      }
    } catch (error) {
      console.error("Checkout error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  const tiers = [
    {
      id: "starter" as const,
      name: "Starter",
      description: "Perfect for single workflow automation",
      price: "€2,500",
      period: "one-time + monthly maintenance",
      features: [
        "1 core automation workflow",
        "Up to 3 tool integrations",
        "Basic documentation & training",
        "1 month of optimization support",
        "Email support",
        "2-3 week delivery"
      ],
      cta: "Get Started",
      popular: false,
      stripeEnabled: true,
    },
    {
      id: "growth" as const,
      name: "Growth",
      description: "Multi-workflow automation with CRM integration",
      price: "€7,500",
      period: "one-time + monthly maintenance",
      features: [
        "3-5 automation workflows",
        "CRM + sales pipeline automation",
        "Up to 8 tool integrations",
        "Complete documentation & training",
        "3 months of optimization support",
        "Priority email & Slack support",
        "4-6 week delivery",
        "Monthly performance reports"
      ],
      cta: "Get Started",
      popular: true,
      stripeEnabled: true,
    },
    {
      id: "scale" as const,
      name: "Scale",
      description: "Enterprise automation with ongoing optimization",
      price: "Custom pricing",
      period: "based on scope",
      features: [
        "Unlimited automation workflows",
        "Full-stack integrations",
        "Custom API development if needed",
        "Dedicated automation consultant",
        "Ongoing optimization & updates",
        "24/7 priority support",
        "Custom delivery timeline",
        "Quarterly strategy sessions",
        "Advanced analytics & reporting"
      ],
      cta: "Contact Sales",
      popular: false,
      stripeEnabled: false,
    }
  ];

  return (
    <>
      <SEO
        title="Pricing - O.N.E.Tech Automation Solutions"
        description="Transparent pricing for business automation. From single workflow builds to enterprise-scale automation programs. Get ROI in weeks, not months."
        url="/pricing"
      />

      <section className="py-20 bg-gradient-to-br from-secondary via-secondary to-navy text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <div className="inline-block mb-4 px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
              Pricing
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Clear pricing. Fast ROI.
            </h1>
            <p className="text-xl text-gray-300">
              Choose the automation package that fits your needs. All plans include documentation, training, and support. Final pricing depends on complexity and integrations.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {tiers.map((tier, index) => (
              <Card key={index} className={`relative ${tier.popular ? "border-primary shadow-xl scale-105" : ""}`}>
                {tier.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <div className="bg-gradient-to-r from-primary to-accent text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </div>
                  </div>
                )}
                <CardHeader className="text-center pb-8">
                  <CardTitle className="text-2xl font-heading font-bold mb-2">{tier.name}</CardTitle>
                  <CardDescription className="text-base mb-4">{tier.description}</CardDescription>
                  <div className="mt-4">
                    <div className="text-3xl font-heading font-bold">{tier.price}</div>
                    <div className="text-sm text-muted-foreground mt-1">{tier.period}</div>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="h-5 w-5 text-neon-green mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  {tier.stripeEnabled ? (
                    <Button 
                      onClick={() => handleCheckout(tier.id as "starter" | "growth")}
                      disabled={loading === tier.id}
                      className="w-full" 
                      variant={tier.popular ? "default" : "outline"} 
                      size="lg"
                    >
                      {loading === tier.id ? "Processing..." : tier.cta} <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  ) : (
                    <Button asChild className="w-full" variant={tier.popular ? "default" : "outline"} size="lg">
                      <Link href="/contact">
                        {tier.cta} <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="max-w-4xl mx-auto mt-16">
            <Card className="p-6 bg-muted/50">
              <div className="flex items-start space-x-4">
                <Zap className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-heading font-semibold mb-2">What's included in all plans</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Discovery call to map your workflows and requirements</li>
                    <li>• Custom automation built to your specifications</li>
                    <li>• Integration with your existing tools and platforms</li>
                    <li>• Complete documentation and SOPs for your team</li>
                    <li>• Training sessions for your team members</li>
                    <li>• Post-launch optimization and bug fixes</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-card">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Why invest in automation?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                metric: "2-6 weeks",
                label: "Typical ROI timeline",
                description: "Most clients see positive ROI within the first 1-2 months"
              },
              {
                metric: "15-30 hrs",
                label: "Time saved per week",
                description: "Average time saved on manual admin and repetitive tasks"
              },
              {
                metric: "30-50%",
                label: "Cost reduction",
                description: "Through tool consolidation and process optimization"
              },
              {
                metric: "24/7",
                label: "Always working",
                description: "Automations run continuously without breaks or holidays"
              }
            ].map((stat, index) => (
              <Card key={index} className="text-center p-6">
                <div className="text-4xl font-heading font-bold text-primary mb-2">{stat.metric}</div>
                <div className="font-semibold mb-2">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.description}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 md:p-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                  Need a custom quote?
                </h2>
                <p className="text-xl text-muted-foreground">
                  Every business is different. Book a free audit call to get a tailored proposal based on your specific needs, tools, and goals.
                </p>
              </div>

              <div className="space-y-4">
                <Card className="p-6 bg-muted/50">
                  <h3 className="font-heading font-semibold mb-3">What to expect on the call:</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• 30-minute discovery conversation (no sales pressure)</li>
                    <li>• We'll review your current tools and workflows</li>
                    <li>• Identify 3-5 high-impact automation opportunities</li>
                    <li>• Provide a custom roadmap with estimated timeline and pricing</li>
                    <li>• Answer all your questions about implementation and ROI</li>
                  </ul>
                </Card>

                <div className="text-center pt-4">
                  <Button asChild size="lg">
                    <Link href="/contact">
                      Book Free Audit Call <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-heading font-bold text-center mb-12">Frequently Asked Questions</h2>
            
            <div className="space-y-6">
              {[
                {
                  q: "How long does implementation take?",
                  a: "Starter plans typically take 2-3 weeks. Growth plans take 4-6 weeks. Scale plans have custom timelines based on scope. We provide a detailed timeline during the discovery call."
                },
                {
                  q: "Do you offer monthly retainers for ongoing optimization?",
                  a: "Yes. After the initial build, we offer monthly retainer packages for ongoing optimization, updates, and new workflow additions. Pricing starts at €500/month depending on support level."
                },
                {
                  q: "What if I need changes after launch?",
                  a: "All plans include a defined optimization period (1-3 months depending on tier). During this time, we'll make adjustments based on real-world usage. After that, changes are billed hourly or via retainer."
                },
                {
                  q: "Can you integrate with tools you didn't list?",
                  a: "Yes. We work with virtually any tool that has an API or integration capability. If it has Zapier/Make support or a public API, we can connect it."
                },
                {
                  q: "Do I own the automations you build?",
                  a: "Yes. All automations, workflows, and documentation are fully owned by you. We provide complete handoff and training so you can maintain or modify them independently."
                },
                {
                  q: "What if I'm not technical—can I still manage this?",
                  a: "Absolutely. We build automations to be low-maintenance and provide complete documentation. For ongoing support, we offer retainer packages or can train your team to handle basic updates."
                }
              ].map((faq, index) => (
                <Card key={index} className="p-6">
                  <h3 className="font-heading font-semibold mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground">{faq.a}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}