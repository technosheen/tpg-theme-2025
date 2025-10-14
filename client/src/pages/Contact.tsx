import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
                    Achieve Predictable Pipeline in 30 Days
                  </h1>
                  <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-contact-subheadline">
                    Schedule a strategy session with our team to see how The Pipeline Group delivers full visibility into your revenue engine.
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide" data-testid="text-trusted-by">
                    Trusted by 125+ Companies Including:
                  </p>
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

                <div className="space-y-4 pt-4">
                  <p className="text-sm font-medium text-foreground uppercase tracking-wide">What You'll Get:</p>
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
                      <p className="text-base text-muted-foreground">Custom strategy for eliminating pipeline leaks in your business</p>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t">
                  <div className="flex flex-wrap gap-12">
                    <div>
                      <div className="text-3xl font-bold text-foreground" data-testid="stat-companies">500+</div>
                      <div className="text-sm text-muted-foreground mt-1">Companies Accelerated</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-foreground" data-testid="stat-response">24h</div>
                      <div className="text-sm text-muted-foreground mt-1">Response Time</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-foreground" data-testid="stat-sources">28+</div>
                      <div className="text-sm text-muted-foreground mt-1">Data Sources</div>
                    </div>
                  </div>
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
      </main>
    </div>
  );
}
