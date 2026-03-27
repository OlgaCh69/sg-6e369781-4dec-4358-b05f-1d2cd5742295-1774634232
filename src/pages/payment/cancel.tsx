import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { XCircle, ArrowLeft, MessageSquare } from "lucide-react";

export default function PaymentCancel() {
  return (
    <>
      <SEO
        title="Payment Cancelled - O.N.E.Tech"
        description="Your payment was cancelled. No charges have been made to your account."
      />

      <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="container max-w-3xl">
          <Card className="p-8 md:p-12 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 mb-6">
              <XCircle className="h-8 w-8 text-orange-600" />
            </div>

            <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Payment Cancelled
            </h1>

            <p className="text-lg text-muted-foreground mb-8">
              Your payment was cancelled and no charges were made to your account.
            </p>

            <div className="bg-muted/50 rounded-lg p-6 mb-8 text-left">
              <h3 className="font-heading font-semibold mb-4">
                Need help choosing the right package?
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <MessageSquare className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Book a free consultation to discuss your automation needs</span>
                </li>
                <li className="flex items-start gap-2">
                  <MessageSquare className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Get a custom quote tailored to your specific requirements</span>
                </li>
                <li className="flex items-start gap-2">
                  <MessageSquare className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>Ask questions about our packages and implementation process</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/pricing">
                  <ArrowLeft className="mr-2 h-5 w-5" /> Back to Pricing
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact">Schedule Consultation</Link>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-8">
              Questions? Contact us at{" "}
              <a href="mailto:info@onetech.com" className="text-primary hover:underline">
                info@onetech.com
              </a>
            </p>
          </Card>
        </div>
      </section>
    </>
  );
}