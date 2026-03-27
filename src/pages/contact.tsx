import { SEO } from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, Calendar, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function Contact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    role: "",
    tools: "",
    automation: "",
    budget: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to your backend or form service
    console.log("Form submitted:", formData);
    setFormSubmitted(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (formSubmitted) {
    return (
      <>
        <SEO
          title="Thank You - O.N.E.Tech"
          description="Thank you for your interest in O.N.E.Tech automation solutions. We'll be in touch shortly."
          url="/contact"
        />
        <section className="py-20 min-h-screen flex items-center">
          <div className="container">
            <div className="max-w-2xl mx-auto text-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-green to-primary mx-auto mb-6 flex items-center justify-center">
                <CheckCircle2 className="h-10 w-10 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                Thanks for reaching out!
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                We've received your automation audit request. Our team will review your information and get back to you within 24 hours to schedule your free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild variant="outline" size="lg">
                  <Link href="/">Back to Home</Link>
                </Button>
                <Button asChild size="lg">
                  <Link href="/solutions">Browse Solutions</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Contact Us - Book Your Free Automation Audit"
        description="Schedule a free 30-minute automation audit with O.N.E.Tech. We'll analyze your workflows and create a custom automation roadmap."
        url="/contact"
      />

      <section className="py-20 bg-gradient-to-br from-secondary via-secondary to-navy text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center animate-fade-in-up">
            <div className="inline-block mb-4 px-4 py-1 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium">
              Free Automation Audit
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
              Let's map your automation roadmap.
            </h1>
            <p className="text-xl text-gray-300">
              30-minute discovery call • No obligation • Clear next steps
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            <div className="lg:col-span-2">
              <Card className="p-8">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="text-2xl font-heading">Request Your Free Audit</CardTitle>
                  <CardDescription>
                    Fill out this form and we'll schedule a call to discuss your automation needs.
                  </CardDescription>
                </CardHeader>
                <CardContent className="px-0 pb-0">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="company">Company Name *</Label>
                        <Input
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          required
                          placeholder="Your Company Inc."
                        />
                      </div>
                      <div>
                        <Label htmlFor="role">Your Role *</Label>
                        <Input
                          id="role"
                          name="role"
                          value={formData.role}
                          onChange={handleInputChange}
                          required
                          placeholder="Founder, COO, Sales Manager, etc."
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="tools">Current Tools & Platforms</Label>
                      <Input
                        id="tools"
                        name="tools"
                        value={formData.tools}
                        onChange={handleInputChange}
                        placeholder="e.g., HubSpot, Salesforce, Slack, QuickBooks"
                      />
                    </div>

                    <div>
                      <Label htmlFor="automation">What do you want to automate? *</Label>
                      <Textarea
                        id="automation"
                        name="automation"
                        value={formData.automation}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        placeholder="Describe your biggest pain points: manual processes, slow follow-ups, data entry, reporting, etc."
                      />
                    </div>

                    <div>
                      <Label htmlFor="budget">Estimated Monthly Budget *</Label>
                      <Select
                        value={formData.budget}
                        onValueChange={(value) => setFormData({ ...formData, budget: value })}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select a range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under-2k">Under $2,000</SelectItem>
                          <SelectItem value="2k-5k">$2,000 - $5,000</SelectItem>
                          <SelectItem value="5k-10k">$5,000 - $10,000</SelectItem>
                          <SelectItem value="10k-plus">$10,000+</SelectItem>
                          <SelectItem value="not-sure">Not sure yet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Request Free Audit
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                      By submitting this form, you agree to our{" "}
                      <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="p-6">
                <h3 className="font-heading font-semibold mb-4 flex items-center">
                  <Calendar className="h-5 w-5 text-primary mr-2" />
                  What Happens Next?
                </h3>
                <ol className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold mr-3 flex-shrink-0">1</span>
                    <span>We'll review your submission within 24 hours</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold mr-3 flex-shrink-0">2</span>
                    <span>Schedule a 30-minute discovery call at your convenience</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold mr-3 flex-shrink-0">3</span>
                    <span>We'll map your workflows and identify automation opportunities</span>
                  </li>
                  <li className="flex items-start">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold mr-3 flex-shrink-0">4</span>
                    <span>Receive a custom roadmap with estimated timeline and pricing</span>
                  </li>
                </ol>
              </Card>

              <Card className="p-6 bg-gradient-card">
                <h3 className="font-heading font-semibold mb-4">Prefer to Talk First?</h3>
                <div className="space-y-4">
                  <a href="mailto:hello@onetech.com" className="flex items-center text-sm hover:text-primary transition-colors">
                    <Mail className="h-4 w-4 mr-2" />
                    hello@onetech.com
                  </a>
                  <a href="tel:+1234567890" className="flex items-center text-sm hover:text-primary transition-colors">
                    <Phone className="h-4 w-4 mr-2" />
                    +1 (234) 567-890
                  </a>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="font-heading font-semibold mb-3">What to Prepare</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start">
                    <CheckCircle2 className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>List of current tools and platforms</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Key pain points and manual processes</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Rough idea of desired outcomes</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="h-4 w-4 text-neon-green mr-2 mt-0.5 flex-shrink-0" />
                    <span>Budget range (even approximate)</span>
                  </li>
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-heading font-bold mb-4">Not Ready to Book Yet?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Browse our solutions, case studies, and pricing to learn more about how automation can transform your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="outline" size="lg">
                <Link href="/solutions">View Solutions</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/case-studies">See Case Studies</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}