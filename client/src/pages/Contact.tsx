import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Sparkles, Users, TrendingUp } from "lucide-react";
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
        description: "We'll contact you within 24 hours to schedule your call.",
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
        <section className="py-16 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-[1.2fr,1fr] gap-20 items-start">
              {/* LEFT COLUMN - PERSUASIVE COPY */}
              <div className="space-y-10 lg:pt-8">
                <div className="space-y-6">
                  <h1 className="text-6xl font-semibold text-foreground leading-tight tracking-tight" data-testid="text-contact-headline">
                    Achieve Predictable Pipeline in 30 Days
                  </h1>
                  <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-contact-subheadline">
                    Schedule a call with our team to see how The Pipeline Group eliminates your pipeline leaks and delivers full visibility into your revenue engine.
                  </p>
                </div>

                <div className="space-y-8 pt-4">
                  <div className="space-y-6">
                    <div className="flex gap-5" data-testid="advantage-ai-sdr">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Sparkles className="w-6 h-6 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-medium text-foreground">AI-Enabled SDR Teams</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          Our SDR-as-a-Service model combines expert teams with proprietary AI tooling. You get the full power of 10+ support functions, 28+ data sources, and a complete GTM tech stack—without the overhead.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-5" data-testid="advantage-full-visibility">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-medium text-foreground">Full Pipeline Visibility</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          See exactly what's working and what's not. We handle the hidden 90% of SDR work—data research, quality assurance, tech stack management, training, and reporting—so you can focus on closing deals.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-5" data-testid="advantage-predictable-results">
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Users className="w-6 h-6 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-medium text-foreground">Predictable Revenue Engine</h3>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                          Stop guessing. Our proven process turns your pipeline into a predictable revenue machine. You'll know exactly how many conversations lead to qualified opportunities, and how many opportunities close.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t space-y-6">
                  <p className="text-lg font-medium text-foreground" data-testid="text-cta-message">
                    Ready to eliminate pipeline leaks and achieve predictable revenue?
                  </p>
                  <div className="flex flex-wrap gap-8">
                    <div className="space-y-1">
                      <div className="text-4xl font-bold text-primary" data-testid="stat-companies">500+</div>
                      <div className="text-sm text-muted-foreground">Companies Accelerated</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-4xl font-bold text-primary" data-testid="stat-response">24h</div>
                      <div className="text-sm text-muted-foreground">Response Time</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-4xl font-bold text-primary" data-testid="stat-sources">28+</div>
                      <div className="text-sm text-muted-foreground">Data Sources</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN - CONTACT FORM */}
              <div className="lg:sticky lg:top-24 lg:z-40">
                <div className="bg-card border border-card-border rounded-lg p-8 space-y-6 shadow-md">
                  {isSubmitted ? (
                    <div className="text-center py-8 space-y-5" data-testid="success-message">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                        <ArrowRight className="w-8 h-8 text-primary" />
                      </div>
                      <div className="space-y-3">
                        <h3 className="text-2xl font-semibold text-foreground">We'll Be In Touch Soon!</h3>
                        <p className="text-muted-foreground text-lg">
                          Our team will contact you within 24 hours to schedule your strategy call.
                        </p>
                      </div>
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
                    <>
                      <div className="space-y-2">
                        <h2 className="text-2xl font-semibold text-foreground" data-testid="text-form-title">
                          Schedule Your Strategy Call
                        </h2>
                        <p className="text-muted-foreground" data-testid="text-form-subtitle">
                          Let's discuss how we can transform your pipeline
                        </p>
                      </div>

                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Full Name</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder="Your name" 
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
                                <FormLabel>Work Email</FormLabel>
                                <FormControl>
                                  <Input 
                                    type="email" 
                                    placeholder="you@company.com" 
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
                                <FormLabel>Company</FormLabel>
                                <FormControl>
                                  <Input 
                                    placeholder="Your company" 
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
                                <FormLabel>Phone (Optional)</FormLabel>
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
                                <FormLabel>What are your pipeline challenges?</FormLabel>
                                <FormControl>
                                  <Textarea 
                                    placeholder="Tell us about your current pipeline situation and goals..."
                                    className="resize-none min-h-28"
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
                                Book Your Call
                                <ArrowRight className="ml-2 w-4 h-4" />
                              </>
                            )}
                          </Button>
                        </form>
                      </Form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
