import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, TrendingUp, Clock, DollarSign, Users, Zap, CheckCircle2 } from "lucide-react";

export default function CaseStudies() {
  const caseStudies = [
    {
      id: "techgrowth-lead-gen",
      company: "TechGrowth Solutions",
      industry: "B2B SaaS",
      problem: "Sales team was overwhelmed with unqualified leads. Response times averaged 2+ hours, and many hot leads went cold before anyone could follow up.",
      solution: "AI Chat + CRM Automation",
      description: "Built an AI-powered lead qualification chatbot integrated with HubSpot CRM. Automated lead scoring, routing, and instant Slack notifications for hot leads. Created multi-channel follow-up sequences.",
      toolsUsed: ["HubSpot CRM", "Intercom", "Slack", "Make.com", "Calendly"],
      results: [
        { metric: "<5 min", label: "Lead response time", icon: Clock },
        { metric: "35%", label: "Increase in conversion rate", icon: TrendingUp },
        { metric: "15 hrs/week", label: "Saved on manual lead qualification", icon: Users },
        { metric: "2.5x", label: "More qualified demos booked", icon: Zap }
      ],
      timeline: "4 weeks from kickoff to launch",
      testimonial: {
        quote: "O.N.E.Tech cut our lead response time from 2 hours to under 5 minutes. Our conversion rate jumped 35% in the first month.",
        author: "Sarah Chen, COO"
      }
    },
    {
      id: "scaleops-cost-reduction",
      company: "ScaleOps Agency",
      industry: "Digital Marketing Agency",
      problem: "Agency was drowning in admin work—manual invoicing, client reporting, project tracking across 8 different tools. Team spending 20+ hours per week on non-billable tasks.",
      solution: "Operations Automation Suite",
      description: "Automated invoice generation from project completion triggers, client reporting dashboards with auto-refresh, time tracking integration with billing, and unified project management workflows.",
      toolsUsed: ["Stripe", "QuickBooks", "Notion", "Airtable", "Google Workspace", "Zapier"],
      results: [
        { metric: "15 hrs/week", label: "Saved on admin work", icon: Clock },
        { metric: "$4,500", label: "Monthly tool cost reduction", icon: DollarSign },
        { metric: "100%", label: "Invoice accuracy (from 87%)", icon: CheckCircle2 },
        { metric: "48 hrs", label: "Faster client reporting", icon: TrendingUp }
      ],
      timeline: "5 weeks from discovery to full deployment",
      testimonial: {
        quote: "We eliminated 15 hours per week of manual admin work. The ROI was clear within 6 weeks, and the time savings keep compounding.",
        author: "Michael Rodriguez, Founder"
      }
    },
    {
      id: "cloudfirst-sales-pipeline",
      company: "CloudFirst Inc",
      industry: "Enterprise Software",
      problem: "Sales reps spent 40% of their time on data entry and follow-up scheduling. Pipeline visibility was poor, and deals were slipping through the cracks.",
      solution: "Sales Pipeline + Follow-up Automation",
      description: "Built end-to-end CRM automation: contact enrichment, automated deal stage updates, smart follow-up reminders, proposal generation, and real-time pipeline dashboards.",
      toolsUsed: ["Salesforce", "LinkedIn Sales Navigator", "DocuSign", "Slack", "Make.com"],
      results: [
        { metric: "12 hrs/week", label: "Saved per sales rep", icon: Clock },
        { metric: "28%", label: "Increase in closed deals", icon: TrendingUp },
        { metric: "100%", label: "Follow-up consistency", icon: CheckCircle2 },
        { metric: "3 days", label: "Faster deal cycle time", icon: Zap }
      ],
      timeline: "6 weeks including training and optimization",
      testimonial: {
        quote: "The automation roadmap gave us clarity on where to invest. Now our sales team focuses on closing, not data entry.",
        author: "Jennifer Park, VP Sales"
      }
    }
  ];

  return (
    <>
      <SEO
        title="Case Studies - O.N.E.Tech Automation Success Stories"
        description="Real examples of businesses that scaled with automation. See how lead generation, CRM, and operations automation delivered measurable ROI."
        url="/case-studies"
      />

      <section className="py-20 bg-gradient-to-br from-secondary via-secondary to-navy text-white">
        <div className="container">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="inline-block mb-4 px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
              Case Studies
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Real automation. Real results.
            </h1>
            <p className="text-xl text-gray-300">
              See how businesses like yours are using automation to save time, reduce costs, and generate more revenue.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="space-y-24">
            {caseStudies.map((study, index) => (
              <div key={study.id} className="max-w-6xl mx-auto">
                <Card className="overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 p-8">
                      <div className="mb-6">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
                            {study.industry}
                          </div>
                        </div>
                        <h2 className="text-3xl font-heading font-bold mb-2">{study.company}</h2>
                        <p className="text-lg text-primary font-semibold">{study.solution}</p>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <h3 className="text-lg font-heading font-semibold mb-2 flex items-center">
                            <div className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center mr-3">
                              <span className="text-destructive font-bold">!</span>
                            </div>
                            The Problem
                          </h3>
                          <p className="text-muted-foreground ml-11">{study.problem}</p>
                        </div>

                        <div>
                          <h3 className="text-lg font-heading font-semibold mb-2 flex items-center">
                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                              <Zap className="h-4 w-4 text-primary" />
                            </div>
                            The Solution
                          </h3>
                          <p className="text-muted-foreground ml-11 mb-4">{study.description}</p>
                          <div className="ml-11 flex flex-wrap gap-2">
                            {study.toolsUsed.map((tool, i) => (
                              <span key={i} className="px-3 py-1 bg-muted text-sm rounded-full">
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-heading font-semibold mb-2 flex items-center">
                            <div className="w-8 h-8 rounded-full bg-neon-green/10 flex items-center justify-center mr-3">
                              <TrendingUp className="h-4 w-4 text-neon-green" />
                            </div>
                            The Results
                          </h3>
                          <div className="ml-11 grid grid-cols-2 gap-4">
                            {study.results.map((result, i) => (
                              <div key={i} className="flex items-start">
                                <result.icon className="h-5 w-5 text-primary mr-2 mt-1 flex-shrink-0" />
                                <div>
                                  <div className="text-2xl font-heading font-bold text-primary">{result.metric}</div>
                                  <div className="text-sm text-muted-foreground">{result.label}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                          <p className="ml-11 mt-4 text-sm text-muted-foreground">
                            <strong>Timeline:</strong> {study.timeline}
                          </p>
                        </div>

                        <div className="ml-11 p-6 bg-muted/50 rounded-lg border-l-4 border-primary">
                          <p className="text-muted-foreground italic mb-3">"{study.testimonial.quote}"</p>
                          <p className="font-semibold">— {study.testimonial.author}</p>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-card p-8 flex flex-col justify-center">
                      <h3 className="text-xl font-heading font-bold mb-4">Want similar results?</h3>
                      <p className="text-muted-foreground mb-6">
                        Book a free audit call to discuss your automation needs and get a custom roadmap.
                      </p>
                      <Button asChild size="lg" className="w-full">
                        <Link href="/contact">
                          Request Similar Build <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>

                      <div className="mt-8 pt-8 border-t">
                        <h4 className="text-sm font-heading font-semibold mb-3">Key Deliverables</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start">
                            <CheckCircle2 className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                            <span>Custom automation workflows</span>
                          </li>
                          <li className="flex items-start">
                            <CheckCircle2 className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                            <span>Tool integrations & setup</span>
                          </li>
                          <li className="flex items-start">
                            <CheckCircle2 className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                            <span>Complete documentation</span>
                          </li>
                          <li className="flex items-start">
                            <CheckCircle2 className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                            <span>Team training sessions</span>
                          </li>
                          <li className="flex items-start">
                            <CheckCircle2 className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                            <span>Post-launch optimization</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-accent text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            Ready to see what's possible for your business?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Every automation project starts with a free discovery call. We'll map your workflows, identify opportunities, and create a custom roadmap.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg">
            <Link href="/contact">
              Book Your Free Audit <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}