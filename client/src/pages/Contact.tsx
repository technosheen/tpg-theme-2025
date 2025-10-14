import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Check, ArrowRight } from "lucide-react";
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
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or email us directly.",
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
        <section className="py-24 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left Column - Persuasive Copy */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-5xl font-semibold text-foreground leading-tight" data-testid="text-contact-headline">
                    Stop Losing Deals to Pipeline Leaks
                  </h1>
                  <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-contact-subheadline">
                    Get a free pipeline audit and discover exactly where you're losing revenue—and how to fix it in under 30 days.
                  </p>
                </div>

                <div className="space-y-6 pt-4">
                  <h2 className="text-2xl font-medium text-foreground" data-testid="text-when-you-contact">
                    When you contact us, you'll get:
                  </h2>
                  
                  <div className="space-y-4">
                    <div className="flex gap-4" data-testid="benefit-pipeline-audit">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground text-lg">Free Pipeline Leak Analysis</h3>
                        <p className="text-muted-foreground">We'll identify the exact bottlenecks costing you deals using 28+ data sources</p>
                      </div>
                    </div>

                    <div className="flex gap-4" data-testid="benefit-custom-strategy">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground text-lg">Custom GTM Strategy Session</h3>
                        <p className="text-muted-foreground">45-minute consultation with our SDR experts to map your path to predictable revenue</p>
                      </div>
                    </div>

                    <div className="flex gap-4" data-testid="benefit-roi-projection">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground text-lg">ROI Projection & Timeline</h3>
                        <p className="text-muted-foreground">Clear forecast of pipeline growth and revenue impact within 30-90 days</p>
                      </div>
                    </div>

                    <div className="flex gap-4" data-testid="benefit-tech-stack">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center mt-1">
                        <Check className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground text-lg">Tech Stack Assessment</h3>
                        <p className="text-muted-foreground">Evaluation of your current tools and how our AI-enabled SDR teams integrate seamlessly</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t space-y-4">
                  <div className="flex items-center gap-3" data-testid="stat-response-time">
                    <div className="text-3xl font-bold text-primary">24h</div>
                    <div className="text-sm text-muted-foreground">Average response time</div>
                  </div>
                  <div className="flex items-center gap-3" data-testid="stat-companies">
                    <div className="text-3xl font-bold text-primary">500+</div>
                    <div className="text-sm text-muted-foreground">Companies trust us with their pipeline</div>
                  </div>
                </div>
              </div>

              {/* Right Column - Contact Form */}
              <div className="lg:sticky lg:top-24">
                <div className="bg-card border border-card-border rounded-lg p-8 space-y-6">
                  {isSubmitted ? (
                    <div className="text-center py-12 space-y-4" data-testid="success-message">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                        <Check className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-2xl font-semibold text-foreground">Thanks for reaching out!</h3>
                      <p className="text-muted-foreground">
                        We've received your message and will contact you within 24 hours to schedule your free pipeline audit.
                      </p>
                      <Button 
                        onClick={() => setIsSubmitted(false)}
                        variant="outline"
                        data-testid="button-send-another"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <h2 className="text-2xl font-semibold text-foreground" data-testid="text-form-title">
                          Get Your Free Pipeline Audit
                        </h2>
                        <p className="text-sm text-muted-foreground" data-testid="text-form-subtitle">
                          Fill out the form below and we'll contact you within 24 hours
                        </p>
                      </div>

                      <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Full Name *</FormLabel>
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
                                <FormLabel>Work Email *</FormLabel>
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
                                <FormLabel>Company Name *</FormLabel>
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
                                <FormLabel>Phone Number (Optional)</FormLabel>
                                <FormControl>
                                  <Input 
                                    type="tel" 
                                    placeholder="+1 (555) 123-4567" 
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
                                    placeholder="What are your biggest challenges with pipeline generation and revenue predictability?"
                                    className="resize-none min-h-32"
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
                                Get My Free Pipeline Audit
                                <ArrowRight className="ml-2 w-4 h-4" />
                              </>
                            )}
                          </Button>

                          <p className="text-xs text-muted-foreground text-center" data-testid="text-privacy">
                            We respect your privacy. Your information is secure and will never be shared.
                          </p>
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
