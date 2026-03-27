import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function PaymentSuccess() {
  const router = useRouter();
  const { session_id } = router.query;
  const [email, setEmail] = useState<string>("");

  useEffect(() => {
    // In a real implementation, you would verify the session with Stripe
    // and retrieve customer details
    if (session_id) {
      // Placeholder - replace with actual session verification
      setEmail("customer@example.com");
    }
  }, [session_id]);

  return (
    <>
      <SEO
        title="Payment Successful - O.N.E.Tech"
        description="Your payment has been processed successfully. We'll be in touch soon to start your automation project."
      />

      <section className="py-20 bg-gradient-to-br from-background via-accent/5 to-background">
        <div className="container max-w-3xl">
          <Card className="p-8 md:p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-6">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>

            <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Payment Successful!
            </h1>

            <p className="text-lg text-muted-foreground mb-8">
              Thank you for choosing O.N.E.Tech. Your payment has been processed successfully.
            </p>

            {session_id && (
              <div className="bg-muted/50 rounded-lg p-4 mb-8 text-sm">
                <p className="font-medium mb-1">Order Reference:</p>
                <p className="font-mono text-xs text-muted-foreground break-all">
                  {session_id}
                </p>
              </div>
            )}

            <div className="space-y-4 mb-8 text-left">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Confirmation Email Sent</p>
                  <p className="text-sm text-muted-foreground">
                    We've sent a confirmation email to {email || "your email address"} with your receipt and next steps.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">Team Notified</p>
                  <p className="text-sm text-muted-foreground">
                    Our automation specialists have been notified and will reach out within 1 business day to schedule your discovery call.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold">What's Next?</p>
                  <p className="text-sm text-muted-foreground">
                    We'll schedule a kickoff meeting to discuss your workflows, gather requirements, and create your custom automation roadmap.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/">
                  Return Home <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-8">
              Have questions? Email us at{" "}
              <a href="mailto:info@onetech.com" className="text-primary hover:underline">
                info@onetech.com
              </a>{" "}
              or call{" "}
              <a href="tel:+1234567890" className="text-primary hover:underline">
                +1 (234) 567-890
              </a>
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}