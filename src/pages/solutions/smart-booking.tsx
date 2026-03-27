import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageSquare, Calendar, Clock, Users, Zap, Bell, BarChart3, Shield, Globe, Smartphone, TrendingUp } from "lucide-react";

export default function SmartBooking() {
  return (
    <>
      <SEO
        title="Smart Booking + Automated Chat | Turn DMs into Appointments 24/7"
        description="Connect WhatsApp, Instagram, Facebook Messenger, and website chat to your booking system. Automate appointment scheduling, reduce no-shows, and capture every lead."
        url="/solutions/smart-booking"
      />

      <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-secondary to-navy py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center text-white">
            <div className="inline-block mb-4 px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
              Smart Booking + Automated Chat
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 text-balance">
              Turn DMs into bookings—automatically.
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 text-balance">
              Connect WhatsApp + social media chat to your scheduling system so customers can book in minutes, 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-lg">
                <Link href="#get-started">
                  Book Free Automation Audit <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20">
                <Link href="#how-it-works">See How It Works</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From first message to confirmed appointment in under 2 minutes
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {[
              {
                step: "01",
                icon: MessageSquare,
                title: "Customer Messages You",
                desc: "Inquiry arrives via Instagram DM, Facebook Messenger, WhatsApp, or website chat",
                details: "All channels connected to one unified inbox with instant routing"
              },
              {
                step: "02",
                icon: Users,
                title: "Automated Chat Qualifies Request",
                desc: "AI-powered chat flow asks key questions, answers FAQs, and collects requirements",
                details: "Service type, preferred dates, budget, location, special requests—all captured automatically"
              },
              {
                step: "03",
                icon: Calendar,
                title: "System Checks Availability & Books",
                desc: "Real-time calendar integration shows available slots and confirms booking instantly",
                details: "Handles conflicts, buffer times, staff schedules, and capacity limits automatically"
              },
              {
                step: "04",
                icon: Bell,
                title: "Confirmations + Reminders Sent",
                desc: "Automated confirmation email/SMS/WhatsApp with booking details and calendar invite",
                details: "Reminder sequences reduce no-shows by 30-50% (example outcome)"
              },
              {
                step: "05",
                icon: BarChart3,
                title: "Lead Saved + Team Notified",
                desc: "Contact auto-created in CRM with full conversation history and booking details",
                details: "Instant Slack/email alerts for high-priority bookings or escalation requests"
              }
            ].map((phase, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl font-heading font-bold">
                        {phase.step}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <phase.icon className="h-6 w-6 text-primary" />
                        <CardTitle className="text-2xl">{phase.title}</CardTitle>
                      </div>
                      <CardDescription className="text-base">{phase.desc}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground">{phase.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Key Benefits</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Measurable improvements from day one
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: "Instant Response Time",
                desc: "Reply to inquiries in seconds, not hours. Never lose a lead to slow response times.",
                metric: "24/7 availability"
              },
              {
                icon: TrendingUp,
                title: "More Bookings from Same Traffic",
                desc: "Convert 40-60% more inquiries into confirmed appointments (example outcome).",
                metric: "40-60% increase (example)"
              },
              {
                icon: Clock,
                title: "Less Staff Time on Admin",
                desc: "Eliminate 15-25 hours per week answering repetitive questions and manual scheduling.",
                metric: "15-25 hrs saved/week"
              },
              {
                icon: Bell,
                title: "Reduce No-Shows",
                desc: "Automated reminder sequences cut no-shows by 30-50% (example outcome).",
                metric: "30-50% reduction (example)"
              },
              {
                icon: Users,
                title: "Consistent Experience",
                desc: "Every customer gets the same professional, helpful response—no matter the time or channel.",
                metric: "100% consistency"
              },
              {
                icon: BarChart3,
                title: "Better Lead Intelligence",
                desc: "Full conversation history and booking data captured automatically for insights and follow-up.",
                metric: "Complete data capture"
              }
            ].map((benefit, index) => (
              <Card key={index} className="relative overflow-hidden group hover:shadow-lg transition-shadow">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent"></div>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                  <CardDescription>{benefit.desc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm font-semibold text-neon-green">{benefit.metric}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">What's Included</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Complete automation system from setup to ongoing optimization
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Custom Chat Flow Design",
                items: [
                  "Conversation script tailored to your business",
                  "FAQ automation and response templates",
                  "Qualification questions and service routing",
                  "Human escalation triggers and handoff protocols"
                ]
              },
              {
                title: "Booking Calendar Integration",
                items: [
                  "Connect to your existing scheduling tool",
                  "Real-time availability checks",
                  "Buffer times and capacity management",
                  "Multi-staff and multi-location support"
                ]
              },
              {
                title: "CRM & Lead Capture",
                items: [
                  "Auto-create contacts with full conversation history",
                  "Tag by service type, urgency, and source",
                  "Integration with your CRM or Google Sheets",
                  "Lead scoring and segmentation rules"
                ]
              },
              {
                title: "Automated Reminders & Follow-ups",
                items: [
                  "Confirmation messages with booking details",
                  "Pre-appointment reminders (24hr, 1hr before)",
                  "Reschedule and cancellation handling",
                  "Post-visit review requests and rebooking prompts"
                ]
              },
              {
                title: "Team Notifications & Alerts",
                items: [
                  "Instant alerts for high-priority bookings",
                  "Daily/weekly booking summaries",
                  "Escalation notifications for manual intervention",
                  "Slack, email, or SMS delivery options"
                ]
              },
              {
                title: "Training & Documentation",
                items: [
                  "Admin panel walkthrough and training",
                  "Complete documentation and SOPs",
                  "Staff training on handoff procedures",
                  "30-day optimization support included"
                ]
              }
            ].map((section, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-heading font-semibold mb-4 text-primary">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-card">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Supported Integrations</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Works with the tools you already use
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: MessageSquare, name: "WhatsApp Business", cat: "Chat" },
              { icon: Smartphone, name: "Instagram + Facebook", cat: "Social DMs" },
              { icon: Globe, name: "Website Chat Widget", cat: "Web" },
              { icon: Calendar, name: "Google Calendar", cat: "Scheduling" },
              { icon: Calendar, name: "Calendly / Acuity", cat: "Booking Tools" },
              { icon: Users, name: "HubSpot / Salesforce", cat: "CRM" },
              { icon: Bell, name: "Twilio / SendGrid", cat: "Notifications" },
              { icon: Zap, name: "Zapier / Make", cat: "Automation" }
            ].map((tool, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow group">
                <tool.icon className="h-8 w-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="font-semibold text-sm mb-1">{tool.name}</div>
                <div className="text-xs text-muted-foreground">{tool.cat}</div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              Don't see your tool? We can integrate with most scheduling, CRM, and communication platforms.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Industry Examples</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real use cases across different business types
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                industry: "Property Companies",
                problem: "Lost 40% of viewing requests due to slow response times and missed calls",
                solution: "Automated WhatsApp + Instagram chat captures viewing requests 24/7, qualifies leads (budget, location, bedrooms), syncs with agent calendars, and sends property links automatically",
                tools: "WhatsApp API, Google Calendar, HubSpot CRM",
                results: [
                  "60% more viewing bookings (example)",
                  "Response time: 2 hours → under 2 minutes",
                  "Every lead captured with full details"
                ]
              },
              {
                industry: "Medical Clinics",
                problem: "Front desk overwhelmed with appointment calls, long hold times, frequent no-shows",
                solution: "Automated chat on website + WhatsApp collects symptoms/insurance basics, routes by specialty, books visits, sends pre-visit forms and reminders",
                tools: "Website chat widget, WhatsApp, Practice management system",
                results: [
                  "15 hours/week admin time saved",
                  "45% reduction in no-shows (example)",
                  "Better patient experience and data privacy"
                ]
              },
              {
                industry: "Restaurants",
                problem: "Instagram DM reservations getting lost, no waitlist management, high no-show rate",
                solution: "Instagram + Facebook + website chat flow captures reservations (party size, date/time, dietary notes), manages waitlist, sends automated confirmations + reminders",
                tools: "Instagram API, Facebook Messenger, OpenTable/Resy",
                results: [
                  "40% more reservations from social (example)",
                  "30% fewer no-shows via reminders (example)",
                  "Waitlist automation = higher table turnover"
                ]
              },
              {
                industry: "Service Businesses (Cleaning, HVAC, Restoration)",
                problem: "Emergency requests missed after hours, long quote process delays bookings",
                solution: "WhatsApp + website chat captures address + urgency, asks estimate questions, books site visit (or routes emergency to on-call), auto-quotes simple jobs",
                tools: "WhatsApp, Google Calendar, Jobber/ServiceTitan",
                results: [
                  "24/7 emergency routing = more high-value jobs",
                  "Site visit booking time cut by 70%",
                  "Automated quotes for standard services"
                ]
              }
            ].map((example, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b">
                  <CardTitle className="text-2xl">{example.industry}</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div>
                    <h4 className="font-semibold text-destructive mb-2">❌ Before</h4>
                    <p className="text-muted-foreground">{example.problem}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-neon-green mb-2">✓ After</h4>
                    <p className="text-muted-foreground mb-3">{example.solution}</p>
                    <div className="text-sm text-muted-foreground mb-3">
                      <strong>Tools:</strong> {example.tools}
                    </div>
                    <div className="bg-muted p-4 rounded-lg">
                      <div className="font-semibold mb-2 text-sm">Results (examples):</div>
                      <ul className="space-y-1">
                        {example.results.map((result, i) => (
                          <li key={i} className="flex items-start text-sm">
                            <CheckCircle2 className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                            <span>{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground italic">
              Results are examples and vary by business, traffic volume, and implementation. Actual outcomes depend on your specific use case.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Frequently Asked Questions</h2>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                How long does setup take?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Most implementations are live within 2-4 weeks, depending on complexity and integrations. Simple setups (single channel + basic booking flow) can be ready in under a week. We handle all technical setup—you just review the chat flow and provide calendar/CRM access.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                What booking tools do you support?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                We integrate with Google Calendar, Calendly, Acuity, Setmore, and most industry-specific booking platforms (practice management systems, restaurant reservation tools, service business software). If you have a custom system, we can usually build an API integration.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                What happens when a customer needs to speak to a human?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                The chat flow includes escalation triggers (complex questions, complaints, urgent issues) that route to your team via Slack/email/SMS. You can set business hours for instant human handoff or configure out-of-hours escalation rules. The system logs the entire conversation so your team has full context.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                Can it handle multiple languages?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Yes. We can configure multi-language support with auto-detection or language selection prompts. The chat flow and reminder messages adapt based on the customer's language preference.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                How do you handle data privacy and security?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                All data is encrypted in transit and at rest. We follow industry best practices for HIPAA (medical), GDPR (EU), and other compliance requirements. For sensitive industries, we can implement additional security measures like PII masking, consent collection, and restricted data access. Full documentation provided.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6">
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                What kind of ongoing support do you provide?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Every project includes 30 days of optimization support (chat flow tweaks, response adjustments, performance monitoring). After that, you can choose ongoing support packages or run the system independently—it's yours. We provide full documentation and admin training so you're never dependent on us.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-7">
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                What if my booking volume is low right now?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                That's fine! The system scales with you. Even low-volume businesses benefit from faster response times, better lead capture, and eliminated manual work. Plus, as your marketing improves and traffic grows, you'll already have the infrastructure to handle it without adding staff.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-8">
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary">
                Can I customize the chat flow after launch?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Absolutely. You'll have access to the admin panel where you can update responses, add/remove questions, adjust booking rules, and modify notification settings. We provide training and documentation. For major changes (new integrations, complex flow redesigns), we offer hourly support packages.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      <section id="get-started" className="py-20 bg-gradient-card">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">
                Want more bookings without more staff?
              </h2>
              <p className="text-xl text-muted-foreground">
                Get your free booking automation plan. We'll analyze your current process and show you exactly how automation can help.
              </p>
            </div>

            <Card className="p-8 md:p-12">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input id="name" placeholder="John Smith" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" type="email" placeholder="john@company.com" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 123-4567" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City / Region</Label>
                    <Input id="city" placeholder="Los Angeles, CA" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="business-type">Business Type *</Label>
                  <Select required>
                    <SelectTrigger id="business-type">
                      <SelectValue placeholder="Select your business type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="property">Property Company / Real Estate</SelectItem>
                      <SelectItem value="medical">Medical Clinic / Healthcare</SelectItem>
                      <SelectItem value="restaurant">Restaurant / Hospitality</SelectItem>
                      <SelectItem value="salon">Salon / Spa / Wellness</SelectItem>
                      <SelectItem value="gym">Gym / Fitness Studio</SelectItem>
                      <SelectItem value="home-services">Home Services (Cleaning, HVAC, Plumbing, etc.)</SelectItem>
                      <SelectItem value="professional">Professional Services (Law, Accounting, etc.)</SelectItem>
                      <SelectItem value="other">Other (specify in message)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="channels">Which channels do you use for customer inquiries? *</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {["WhatsApp", "Instagram DMs", "Facebook Messenger", "Website Chat", "Email", "Phone Calls", "SMS/Text", "Other"].map((channel) => (
                      <label key={channel} className="flex items-center space-x-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary" />
                        <span className="text-sm">{channel}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="booking-tool">Current Booking Tool (if any)</Label>
                  <Input id="booking-tool" placeholder="Calendly, Google Calendar, Acuity, custom system, etc." />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="volume">Monthly Appointment / Booking Volume</Label>
                  <Select>
                    <SelectTrigger id="volume">
                      <SelectValue placeholder="Select approximate monthly volume" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-50">0-50 appointments/month</SelectItem>
                      <SelectItem value="50-150">50-150 appointments/month</SelectItem>
                      <SelectItem value="150-300">150-300 appointments/month</SelectItem>
                      <SelectItem value="300-500">300-500 appointments/month</SelectItem>
                      <SelectItem value="500+">500+ appointments/month</SelectItem>
                      <SelectItem value="not-sure">Not sure / Just starting</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="biggest-issue">What's your biggest booking/scheduling issue? *</Label>
                  <Textarea
                    id="biggest-issue"
                    placeholder="e.g., Slow response times lose leads, too many no-shows, staff spends too much time on scheduling, Instagram DMs get lost, etc."
                    rows={4}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Monthly Budget Range (optional)</Label>
                  <Select>
                    <SelectTrigger id="budget">
                      <SelectValue placeholder="Select budget range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-500">Under $500/month</SelectItem>
                      <SelectItem value="500-1000">$500-$1,000/month</SelectItem>
                      <SelectItem value="1000-2500">$1,000-$2,500/month</SelectItem>
                      <SelectItem value="2500-5000">$2,500-$5,000/month</SelectItem>
                      <SelectItem value="5000+">$5,000+/month</SelectItem>
                      <SelectItem value="not-sure">Not sure / Depends on ROI</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="pt-4">
                  <Button type="submit" size="lg" className="w-full text-lg">
                    Request Free Automation Audit <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <p className="text-sm text-muted-foreground text-center mt-4">
                    We'll review your info and send you a customized booking automation plan within 1 business day.
                  </p>
                </div>
              </form>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
              Ready to automate your bookings?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join businesses that are capturing more leads, reducing no-shows, and freeing up staff time with smart booking automation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="#get-started">
                  Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/solutions">View Other Solutions</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}