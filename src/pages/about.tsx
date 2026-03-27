import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, Target, Zap, Shield, Users, TrendingUp, CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <>
      <SEO
        title="About O.N.E.Tech - Business Automation Experts"
        description="O.N.E.Tech builds practical automation that delivers measurable ROI. Learn about our approach, mission, and commitment to helping businesses scale efficiently."
        url="/about"
      />

      <section className="py-20 bg-gradient-to-br from-secondary via-secondary to-navy text-white">
        <div className="container">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="inline-block mb-4 px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
              About Us
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              We help businesses grow through leverage.
            </h1>
            <p className="text-xl text-gray-300">
              O.N.E.Tech specializes in building practical automation that creates real business value—more leads, less overhead, and systems that scale without adding headcount.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">What O.N.E.Tech Stands For</h2>
              <p className="text-xl text-muted-foreground">
                Our name represents our core methodology for business growth
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="text-center p-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-heading mb-3">Optimized</CardTitle>
                <CardContent className="p-0">
                  <p className="text-muted-foreground">Lead Generation systems that capture, qualify, and convert prospects automatically</p>
                </CardContent>
              </Card>

              <Card className="text-center p-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-neon-green mx-auto mb-4 flex items-center justify-center">
                  <Zap className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-heading mb-3">New</CardTitle>
                <CardContent className="p-0">
                  <p className="text-muted-foreground">Cost-Cutting Solutions that eliminate manual work and reduce operational overhead</p>
                </CardContent>
              </Card>

              <Card className="text-center p-8">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-neon-green to-primary mx-auto mb-4 flex items-center justify-center">
                  <Target className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-heading mb-3">Efficiency</CardTitle>
                <CardContent className="p-0">
                  <p className="text-muted-foreground">Through Leverage—systems that work 24/7 while you focus on strategic growth</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-card">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-center">Our Approach</h2>
            <p className="text-xl text-muted-foreground text-center mb-12">
              Practical automation built for real business outcomes
            </p>

            <div className="space-y-8">
              <Card className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold mb-2">ROI-First Mindset</h3>
                    <p className="text-muted-foreground">
                      Every automation we build is designed to deliver measurable value—whether that's time saved, costs reduced, or revenue increased. We focus on high-impact workflows that pay for themselves quickly.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold mb-2">Speed + Clarity</h3>
                    <p className="text-muted-foreground">
                      We move fast without sacrificing quality. Our discovery process quickly identifies your biggest opportunities, and we deliver working automations in weeks, not months. Clear communication, transparent timelines, and no technical jargon.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-neon-green/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-neon-green" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold mb-2">Secure + Documented</h3>
                    <p className="text-muted-foreground">
                      All automations are built with security best practices, proper error handling, and complete documentation. You own everything we build, and we provide training so your team can maintain and scale independently.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                    <Users className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold mb-2">Long-Term Partnership</h3>
                    <p className="text-muted-foreground">
                      Automation isn't "set it and forget it"—it evolves with your business. We offer ongoing optimization, updates, and support packages so your systems continue to deliver value as you scale.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12 text-center">Why Choose O.N.E.Tech?</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "Technical Expertise",
                  description: "Deep experience with all major automation platforms, CRMs, and business tools. We know what works and what doesn't."
                },
                {
                  title: "Business-First Thinking",
                  description: "We're not just technicians—we understand business operations, sales processes, and growth metrics."
                },
                {
                  title: "Transparent Pricing",
                  description: "No hidden fees or surprises. Clear scopes, fixed pricing, and honest timelines from day one."
                },
                {
                  title: "Fast Delivery",
                  description: "Most projects launch in 2-6 weeks. We prioritize getting you to ROI quickly while maintaining quality."
                },
                {
                  title: "Complete Handoff",
                  description: "Full documentation, training, and transfer of ownership. You're never locked in or dependent on us."
                },
                {
                  title: "Proven Results",
                  description: "Real case studies with measurable outcomes. We track what matters and optimize for actual business impact."
                }
              ].map((benefit, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <h3 className="font-heading font-semibold mb-2 flex items-center">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2" />
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground text-sm ml-7">{benefit.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Who We Work With</h2>
            <p className="text-xl text-muted-foreground mb-8">
              We specialize in helping small-to-mid sized businesses scale efficiently
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { title: "Founders & CEOs", desc: "Looking to scale operations without adding headcount" },
                { title: "Operations Leaders", desc: "Tasked with improving efficiency and reducing costs" },
                { title: "Sales Managers", desc: "Need better pipeline visibility and follow-up consistency" }
              ].map((persona, index) => (
                <Card key={index} className="p-6 text-center">
                  <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h3 className="font-heading font-semibold mb-2">{persona.title}</h3>
                  <p className="text-sm text-muted-foreground">{persona.desc}</p>
                </Card>
              ))}
            </div>

            <p className="text-muted-foreground mb-8">
              Industries we've worked with: SaaS companies, digital agencies, professional services, e-commerce businesses, local service providers, real estate teams, and more.
            </p>

            <Button asChild size="lg">
              <Link href="/contact">
                Book a Free Audit Call <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-accent text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            Ready to automate and scale?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Book a 30-minute discovery call. We'll review your workflows, identify automation opportunities, and create a custom roadmap—all at no cost.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg">
            <Link href="/contact">
              Get Your Free Roadmap <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}