import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, Zap, Users, Target, Clock, DollarSign, BarChart3, MessageSquare, Mail, Phone, ShoppingCart, FileText } from "lucide-react";

export default function Solutions() {
  const solutions = [
    {
      id: "lead-gen",
      icon: Users,
      title: "Lead Generation Automation",
      description: "Capture, qualify, and convert leads 24/7 with intelligent automation",
      useCases: [
        "AI-powered chatbots for instant lead qualification",
        "Multi-channel lead capture (website, social, ads)",
        "Automated lead scoring and routing",
        "Smart follow-up sequences based on behavior",
        "Integration with marketing automation platforms"
      ],
      tools: ["HubSpot", "Salesforce", "ActiveCampaign", "Zapier", "Make", "Intercom", "Drift"],
      results: [
        "Respond to leads in under 5 minutes",
        "Qualify leads 24/7 without human intervention",
        "Increase lead-to-opportunity conversion by 30-40%",
        "Never miss a hot lead again"
      ]
    },
    {
      id: "sales-crm",
      icon: Target,
      title: "Sales & CRM Automation",
      description: "Keep your pipeline moving without manual data entry or missed follow-ups",
      useCases: [
        "Automated CRM data entry and enrichment",
        "Deal stage automation and notifications",
        "Follow-up reminders and email sequences",
        "Proposal generation and tracking",
        "Sales activity reporting and forecasting"
      ],
      tools: ["Salesforce", "HubSpot", "Pipedrive", "Close", "Monday.com", "Slack", "Google Workspace"],
      results: [
        "Save 10-15 hours per week on admin work",
        "Increase follow-up consistency to 95%+",
        "Reduce deal cycle time by 20-30%",
        "Get real-time pipeline visibility"
      ]
    },
    {
      id: "operations",
      icon: DollarSign,
      title: "Operations & Cost Reduction",
      description: "Eliminate manual processes and reduce operational overhead",
      useCases: [
        "Invoice generation and payment tracking",
        "Expense report automation",
        "Document generation and approval workflows",
        "Internal ticketing and request routing",
        "HR onboarding and offboarding automation"
      ],
      tools: ["Stripe", "QuickBooks", "Xero", "Google Workspace", "Notion", "Airtable", "DocuSign"],
      results: [
        "Reduce admin time by 20-60%",
        "Cut tool costs by 30-50% through consolidation",
        "Eliminate manual data entry errors",
        "Free up team for high-value work"
      ]
    },
    {
      id: "support",
      icon: MessageSquare,
      title: "Customer Support Automation",
      description: "Deliver faster, more consistent support while reducing ticket volume",
      useCases: [
        "AI-powered help desk and FAQ automation",
        "Ticket routing and escalation rules",
        "Automated status updates and notifications",
        "Self-service knowledge base integration",
        "Multi-channel support automation"
      ],
      tools: ["Zendesk", "Freshdesk", "Intercom", "Help Scout", "Slack", "Make", "Zapier"],
      results: [
        "Resolve 40-60% of tickets automatically",
        "Reduce first response time to under 2 minutes",
        "Improve CSAT scores by 15-25%",
        "Scale support without adding headcount"
      ]
    }
  ];

  return (
    <>
      <SEO
        title="Automation Solutions - O.N.E.Tech"
        description="Explore our comprehensive automation solutions for lead generation, sales, operations, and customer support. Built for ROI and scale."
        url="/solutions"
      />

      <section className="py-20 bg-gradient-to-br from-secondary via-secondary to-navy text-white">
        <div className="container">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="inline-block mb-4 px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
              Solutions
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Automation that drives measurable growth
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Custom-built automations for lead generation, sales efficiency, cost reduction, and customer support. Each solution is designed for fast ROI and long-term scalability.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="space-y-24">
            {solutions.map((solution, index) => (
              <div key={solution.id} id={solution.id} className="scroll-mt-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6">
                      <solution.icon className="h-8 w-8 text-white" />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">{solution.title}</h2>
                    <p className="text-xl text-muted-foreground mb-8">{solution.description}</p>

                    <div className="space-y-6">
                      <div>
                        <h3 className="text-lg font-heading font-semibold mb-3">Common Use Cases</h3>
                        <ul className="space-y-2">
                          {solution.useCases.map((useCase, i) => (
                            <li key={i} className="flex items-start">
                              <Zap className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                              <span>{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="text-lg font-heading font-semibold mb-3">Example Results</h3>
                        <ul className="space-y-2">
                          {solution.results.map((result, i) => (
                            <li key={i} className="flex items-start">
                              <ArrowRight className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                              <span>{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8">
                      <Button asChild size="lg">
                        <Link href="/contact">
                          Request This Solution <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                      </Button>
                    </div>
                  </div>

                  <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                    <Card className="p-8">
                      <h3 className="text-lg font-heading font-semibold mb-4">Common Integrations</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {solution.tools.map((tool, i) => (
                          <div key={i} className="flex items-center p-3 rounded-lg bg-muted/50 text-sm font-medium">
                            <div className="w-2 h-2 rounded-full bg-primary mr-2"></div>
                            {tool}
                          </div>
                        ))}
                      </div>
                      <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
                        <p className="text-sm text-muted-foreground">
                          <strong className="text-foreground">Note:</strong> We work with any tools you currently use. This is just a sample of common platforms we integrate.
                        </p>
                      </div>
                    </Card>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Not sure which solution fits your needs?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Book a free 30-minute audit call. We'll map your current workflows, identify automation opportunities, and create a custom roadmap.
              </p>
              <Button asChild size="lg">
                <Link href="/contact">
                  Book Free Audit Call <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Additional Capabilities</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Beyond core automations, we build custom solutions for specific business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: BarChart3, title: "Custom Dashboards & Reporting", desc: "Real-time insights without manual data entry" },
              { icon: Mail, title: "Email & SMS Campaigns", desc: "Multi-channel nurture and engagement automation" },
              { icon: Phone, title: "Appointment Booking", desc: "Automated scheduling that fills your calendar" },
              { icon: ShoppingCart, title: "E-commerce Automation", desc: "Order processing, inventory, fulfillment workflows" },
              { icon: FileText, title: "Document Generation", desc: "Contracts, proposals, reports created automatically" },
              { icon: Clock, title: "Time-Based Workflows", desc: "Scheduled tasks, reminders, recurring processes" }
            ].map((capability, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all hover:border-primary/50">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <capability.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{capability.title}</CardTitle>
                  <CardDescription>{capability.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}