import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, Target, Users, TrendingUp, BarChart3 } from "lucide-react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      phone: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      setIsSubmitted(true);
      toast({
        title: "Request received!",
        description: "We'll contact you within 24 hours.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    mutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="py-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* LEFT COLUMN */}
              <div className="space-y-12">
                <div className="space-y-6">
                  <div className="inline-block">
                    <span className="text-sm font-medium text-muted-foreground uppercase tracking-wide" data-testid="text-label">
                      Schedule a Call
                    </span>
                  </div>
                  <h1 className="text-5xl font-semibold text-foreground leading-tight" data-testid="text-contact-headline">
                    Join 125+ Companies Building Predictable Pipeline With TPG
                  </h1>
                  <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-contact-subheadline">
                    Schedule a strategy session with our team to see how The Pipeline Group can bring you results in just 30 days.
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-medium text-foreground uppercase tracking-wide">With The Pipeline Group You Get</p>
                  <div className="space-y-3">
                    <div className="flex gap-3" data-testid="benefit-1">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-base text-muted-foreground">AI-enabled SDR teams with 28+ data sources and full GTM tech stack</p>
                    </div>
                    <div className="flex gap-3" data-testid="benefit-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-base text-muted-foreground">Complete pipeline visibility—no more guessing where deals are stuck</p>
                    </div>
                    <div className="flex gap-3" data-testid="benefit-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-base text-muted-foreground">Predictable revenue engine with full transparency into your GTM operations</p>
                    </div>
                    <div className="flex gap-3" data-testid="benefit-4">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-base text-muted-foreground">Propensity model built using your CRM & TAM data</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {["Broadcom", "Island", "Seagate", "HID Global", "Hexagon ETQ", "LRN"].map((logo, index) => (
                    <div 
                      key={index}
                      className="bg-muted/30 border border-border rounded-md px-3 py-2 flex items-center justify-center min-h-[48px]"
                      data-testid={`logo-${index}`}
                    >
                      <span className="text-xs text-muted-foreground font-medium text-center">
                        {logo}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT COLUMN - FORM */}
              <div className="lg:sticky lg:top-24 lg:z-40">
                <div className="bg-card border border-card-border rounded-lg p-8">
                  {isSubmitted ? (
                    <div className="text-center py-12 space-y-4" data-testid="success-message">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">We'll Be In Touch!</h3>
                      <p className="text-muted-foreground">
                        Our team will contact you within 24 hours to schedule your call.
                      </p>
                      <Button 
                        onClick={() => setIsSubmitted(false)}
                        variant="outline"
                        className="mt-4"
                        data-testid="button-send-another"
                      >
                        Submit Another Request
                      </Button>
                    </div>
                  ) : (
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Full name *</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="John Smith" 
                                  {...field} 
                                  data-testid="input-name"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Work email *</FormLabel>
                              <FormControl>
                                <Input 
                                  type="email" 
                                  placeholder="john@company.com" 
                                  {...field} 
                                  data-testid="input-email"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="company"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Company name *</FormLabel>
                              <FormControl>
                                <Input 
                                  placeholder="Acme Inc." 
                                  {...field} 
                                  data-testid="input-company"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone number</FormLabel>
                              <FormControl>
                                <Input 
                                  type="tel" 
                                  placeholder="+1 (555) 000-0000" 
                                  {...field} 
                                  data-testid="input-phone"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Tell us about your pipeline challenges *</FormLabel>
                              <FormControl>
                                <Textarea 
                                  placeholder="What are your biggest pipeline challenges?"
                                  className="resize-none min-h-24"
                                  {...field} 
                                  data-testid="input-message"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <Button 
                          type="submit" 
                          className="w-full" 
                          size="lg"
                          disabled={mutation.isPending}
                          data-testid="button-submit-contact"
                        >
                          {mutation.isPending ? (
                            "Sending..."
                          ) : (
                            <>
                              Schedule Your Call
                              <ArrowRight className="ml-2 w-4 h-4" />
                            </>
                          )}
                        </Button>
                      </form>
                    </Form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 px-8 bg-muted/30 border-y">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-semibold text-foreground mb-4" data-testid="text-how-it-works">
                How It Works
              </h2>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center space-y-4" data-testid="step-align">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-medium text-foreground">Align</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We analyze your ICP, value prop, and revenue goals to build your custom strategy
                </p>
              </div>

              <div className="text-center space-y-4" data-testid="step-activate">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-medium text-foreground">Activate</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Our AI-enabled SDR teams deploy with full training on your segment and messaging
                </p>
              </div>

              <div className="text-center space-y-4" data-testid="step-engage">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <TrendingUp className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-medium text-foreground">Engage</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  We execute personalized outreach using insights from 28+ data sources
                </p>
              </div>

              <div className="text-center space-y-4" data-testid="step-deliver">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
                  <BarChart3 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-medium text-foreground">Deliver</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You get qualified pipeline—tracked daily and reported with full transparency
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Data-Driven Section */}
        <section className="py-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-semibold text-foreground" data-testid="text-data-driven">
                  We don't guess what works — we know.
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Every day, our system analyzes thousands of SDR activities across hundreds of companies.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  The result? Messaging, timing, and channel insights that make outreach smarter from day one.
                </p>
              </div>
              <div className="bg-card border border-card-border rounded-lg p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b">
                    <span className="text-sm font-medium text-foreground">Response Rate by Channel</span>
                  </div>
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Email + LinkedIn</span>
                        <span className="font-medium text-foreground">34%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[34%]"></div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Phone + Email</span>
                        <span className="font-medium text-foreground">28%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[28%]"></div>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Email Only</span>
                        <span className="font-medium text-foreground">12%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary w-[12%]"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-8 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-background border border-border rounded-lg p-8 space-y-4" data-testid="testimonial-1">
                <p className="text-lg text-foreground leading-relaxed">
                  "TPG ramped faster than any in-house team we've built — 3x pipeline in 90 days."
                </p>
                <div className="text-sm text-muted-foreground">
                  VP of Sales, SaaS Company
                </div>
              </div>

              <div className="bg-background border border-border rounded-lg p-8 space-y-4" data-testid="testimonial-2">
                <p className="text-lg text-foreground leading-relaxed">
                  "The visibility into performance is next-level. We see every touch, every conversation."
                </p>
                <div className="text-sm text-muted-foreground">
                  Head of Revenue Operations, B2B Tech
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Visibility Section */}
        <section className="py-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-semibold text-foreground" data-testid="text-visibility">
                  You see every touch, every conversation, every booked meeting.
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Get daily insight into rep activity, conversion rates, and meeting quality—all in one live dashboard.
                </p>
              </div>
              <div className="bg-card border border-card-border rounded-lg p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b">
                    <span className="text-sm font-medium text-foreground">Pipeline Activity</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-4">
                    <div className="text-center space-y-1">
                      <div className="text-2xl font-bold text-primary">847</div>
                      <div className="text-xs text-muted-foreground">Touches</div>
                    </div>
                    <div className="text-center space-y-1">
                      <div className="text-2xl font-bold text-primary">124</div>
                      <div className="text-xs text-muted-foreground">Conversations</div>
                    </div>
                    <div className="text-center space-y-1">
                      <div className="text-2xl font-bold text-primary">38</div>
                      <div className="text-xs text-muted-foreground">Meetings</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 px-8 bg-muted/30 border-t">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl font-semibold text-foreground" data-testid="text-final-cta">
              Ready to stop guessing and start growing?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Book a strategy call to see how TPG can build predictable pipeline for your team.
            </p>
            <Button 
              size="lg" 
              className="text-base"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              data-testid="button-scroll-to-form"
            >
              Schedule Your Call
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </section>
      </main>
    </div>
  );
}
