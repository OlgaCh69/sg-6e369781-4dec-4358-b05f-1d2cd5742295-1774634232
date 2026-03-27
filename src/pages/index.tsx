import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, Zap, DollarSign, TrendingUp, CheckCircle2, Users, Clock, Target } from "lucide-react";

export default function Home() {
  return (
    <>
      <SEO
        title="O.N.E.Tech - Business Automation That Scales Without Adding Headcount"
        description="O.N.E.Tech builds lead-generation and cost-cutting automations that create efficiency through leverage. Book a free automation audit."
        url="/"
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-secondary to-navy py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="container relative z-10 animate-fade-in-up">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-block mb-4 px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
              Fast setup • Secure • ROI-focused
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-balance">
              Automation that scales your business—without adding headcount.
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 text-balance">
              O.N.E.Tech builds lead-generation and cost-cutting automations that create efficiency through leverage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg">
                <Link href="/contact">
                  Book a Free Automation Audit <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                <Link href="/solutions">See Solutions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-card">
        <div className="container">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">The O.N.E. Framework</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Three pillars that drive measurable business growth
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="relative overflow-hidden group hover:shadow-xl transition-shadow animate-fade-in-up">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent"></div>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-2xl font-heading">Optimized Lead Generation</CardTitle>
                <CardDescription className="text-base">Capture, qualify, and convert more leads automatically</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Lead capture & AI qualification</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Automated outreach & follow-ups</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>CRM pipeline automation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Multi-channel nurture sequences</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden group hover:shadow-xl transition-shadow animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-neon-green"></div>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <DollarSign className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-2xl font-heading">New Cost-Cutting Solutions</CardTitle>
                <CardDescription className="text-base">Eliminate manual work and reduce operational overhead</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Automated admin tasks & reporting</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Invoice & payment automation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Ticketing & support workflows</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Tool consolidation & integration</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="relative overflow-hidden group hover:shadow-xl transition-shadow animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-green to-primary"></div>
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-neon-green/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Zap className="h-6 w-6 text-neon-green" />
                </div>
                <CardTitle className="text-2xl font-heading">Efficiency Through Leverage</CardTitle>
                <CardDescription className="text-base">Systems that work 24/7 while you focus on growth</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Always-on automation systems</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Cross-platform integrations</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>SOP-driven workflows</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Scalable infrastructure</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Solutions That Drive Results</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Custom automation built for your specific business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Users, title: "AI Chat + Lead Qualification", desc: "Qualify leads 24/7 with intelligent chatbots" },
              { icon: Target, title: "CRM + Follow-up Automation", desc: "Never miss a follow-up or lose a deal" },
              { icon: Clock, title: "Appointment Booking Systems", desc: "Automated scheduling that fills your calendar" },
              { icon: Zap, title: "Email/SMS Nurture Sequences", desc: "Multi-channel engagement on autopilot" },
              { icon: DollarSign, title: "Internal Ops Automation", desc: "HR, finance, and support workflows automated" },
              { icon: TrendingUp, title: "Dashboards & Reporting", desc: "Real-time insights without manual data entry" }
            ].map((solution, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all hover:border-primary/50">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <solution.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{solution.title}</CardTitle>
                  <CardDescription>{solution.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild size="lg">
              <Link href="/solutions">
                View All Solutions <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent process from audit to launch
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Discovery + Audit", desc: "We analyze your current workflows, identify bottlenecks, and map automation opportunities" },
              { step: "02", title: "Build + Integrate", desc: "Custom automation built to your specifications, integrated with your existing tools" },
              { step: "03", title: "Launch + Optimize", desc: "Deploy with full documentation, training, and ongoing optimization support" }
            ].map((phase, index) => (
              <div key={index} className="relative">
                {index < 2 && (
                  <div className="hidden md:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary to-transparent -translate-x-1/2"></div>
                )}
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent text-white text-2xl font-heading font-bold mb-4">
                    {phase.step}
                  </div>
                  <h3 className="text-2xl font-heading font-semibold mb-3">{phase.title}</h3>
                  <p className="text-muted-foreground">{phase.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Results That Matter</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Example outcomes from automation implementations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { metric: "20-60%", label: "Reduction in admin time" },
              { metric: "<5 min", label: "Lead response speed" },
              { metric: "30-50%", label: "Tool cost savings" },
              { metric: "25-40%", label: "Improved conversion rates (example)" }
            ].map((stat, index) => (
              <Card key={index} className="text-center p-6">
                <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">{stat.metric}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-card">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                quote: "O.N.E.Tech cut our lead response time from 2 hours to under 5 minutes. Our conversion rate jumped 35% in the first month.",
                author: "Sarah Chen",
                role: "COO, TechGrowth Solutions"
              },
              {
                quote: "We eliminated 15 hours per week of manual admin work. The ROI was clear within 6 weeks, and the time savings keep compounding.",
                author: "Michael Rodriguez",
                role: "Founder, ScaleOps Agency"
              },
              {
                quote: "The automation roadmap gave us clarity on where to invest. Now our sales team focuses on closing, not data entry.",
                author: "Jennifer Park",
                role: "VP Sales, CloudFirst Inc"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="mb-4 text-4xl text-primary">"</div>
                <p className="text-muted-foreground mb-6 italic">{testimonial.quote}</p>
                <div>
                  <div className="font-semibold">{testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-accent text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
            Get your automation roadmap in 30 minutes.
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-white/90">
            Free audit call. No obligation. Clear next steps.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg">
            <Link href="/contact">
              Book Free Audit Call <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}