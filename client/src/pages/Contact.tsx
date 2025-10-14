import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, CheckCircle2, Target, Users, TrendingUp, BarChart3, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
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
        <section className="relative py-20 px-8 overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background pointer-events-none" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-6xl mx-auto relative">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* LEFT COLUMN */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-12"
              >
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                    <Sparkles className="w-3 h-3 text-primary" />
                    <span className="text-xs font-medium text-primary">Trusted by 125+ Companies</span>
                  </div>
                  <h1 className="text-4xl lg:text-5xl font-semibold text-foreground leading-tight tracking-tight" data-testid="text-contact-headline">
                    High-Growth Companies Choose TPG For Predictable Pipeline
                  </h1>
                  <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-contact-subheadline">
                    Schedule a strategy session with our team to see how The Pipeline Group can bring you results in just 30 days.
                  </p>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-medium text-foreground uppercase tracking-wide">With The Pipeline Group You Get:</p>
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
              </motion.div>

              {/* RIGHT COLUMN - FORM */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="lg:sticky lg:top-24 lg:z-40"
              >
                <div className="bg-card/80 backdrop-blur-sm border border-card-border rounded-lg p-8 shadow-xl">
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
              </motion.div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="relative py-20 px-8 bg-muted/30 border-y overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
          <div className="max-w-6xl mx-auto relative">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-semibold text-foreground mb-4" data-testid="text-how-it-works">
                How It Works
              </h2>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { icon: Target, title: "Align", description: "We analyze your ICP, value prop, and revenue goals to build your custom strategy", testid: "step-align" },
                { icon: Users, title: "Activate", description: "Our AI-enabled SDR teams deploy with full training on your segment and messaging", testid: "step-activate" },
                { icon: TrendingUp, title: "Engage", description: "We execute personalized outreach using insights from 28+ data sources", testid: "step-engage" },
                { icon: BarChart3, title: "Deliver", description: "You get qualified pipeline—tracked daily and reported with full transparency", testid: "step-deliver" }
              ].map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center space-y-4 group"
                  data-testid={step.testid}
                >
                  <div className="w-16 h-16 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto transition-all group-hover:bg-primary/20 group-hover:scale-110">
                    <step.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-medium text-foreground">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Data-Driven Section */}
        <section className="py-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="text-3xl lg:text-4xl font-semibold text-foreground" data-testid="text-data-driven">
                  We don't guess what works — we know.
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Every day, our system analyzes thousands of SDR activities across hundreds of companies.
                </p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  The result? Messaging, timing, and channel insights that make outreach smarter from day one.
                </p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-card to-card/50 border border-card-border rounded-lg p-6 shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-border/50">
                    <span className="text-sm font-medium text-foreground">Response Rate by Channel</span>
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: "Email + Phone + LinkedIn", value: 23, benchmark: 12 },
                      { label: "Phone + Email", value: 19, benchmark: 10 },
                      { label: "Email + LinkedIn", value: 16, benchmark: 8 },
                      { label: "Phone Only", value: 11, benchmark: 6 },
                      { label: "Email Only", value: 7, benchmark: 4 }
                    ].map((item) => {
                      const maxScale = 30; // Chart scales to 30% max
                      const scaledValue = (item.value / maxScale) * 100;
                      const scaledBenchmark = (item.benchmark / maxScale) * 100;
                      
                      return (
                        <div key={item.label} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">{item.label}</span>
                            <div className="flex items-center gap-2">
                              <span className="text-muted-foreground/60 line-through text-[10px]">{item.benchmark}%</span>
                              <span className="font-medium text-primary">{item.value}%</span>
                            </div>
                          </div>
                          <div className="relative h-2 bg-muted/50 rounded-full overflow-hidden">
                            {/* Benchmark line */}
                            <div 
                              className="absolute top-0 bottom-0 w-[2px] bg-muted-foreground/30 border-l-2 border-dashed border-muted-foreground/40"
                              style={{ left: `${scaledBenchmark}%` }}
                            />
                            {/* Actual value bar */}
                            <motion.div 
                              initial={{ width: 0 }}
                              whileInView={{ width: `${scaledValue}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              viewport={{ once: true }}
                              className="h-full bg-gradient-to-r from-primary to-primary/70"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="pt-2 flex items-center gap-4 text-[10px] text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-2 bg-gradient-to-r from-primary to-primary/70 rounded-sm" />
                      <span>TPG Results</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-[2px] border-t-2 border-dashed border-muted-foreground/40" />
                      <span>Industry Avg</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="relative py-20 px-8 bg-muted/30 overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-6xl mx-auto relative">
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { quote: "TPG ramped faster than any in-house team we've built — 3x pipeline in 90 days.", author: "VP of Sales, SaaS Company", testid: "testimonial-1" },
                { quote: "The visibility into performance is next-level. We see every touch, every conversation.", author: "Head of Revenue Operations, B2B Tech", testid: "testimonial-2" }
              ].map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-background/50 backdrop-blur-sm border border-border rounded-lg p-8 space-y-4 hover:shadow-lg transition-shadow"
                  data-testid={testimonial.testid}
                >
                  <div className="text-primary/20 text-4xl font-serif">"</div>
                  <p className="text-lg text-foreground leading-relaxed -mt-4">
                    {testimonial.quote}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-xs font-medium text-primary">{testimonial.author.charAt(0)}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.author}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Visibility Section */}
        <section className="py-20 px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                <h2 className="text-3xl lg:text-4xl font-semibold text-foreground" data-testid="text-visibility">
                  You see every touch, every conversation, every booked meeting.
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  Get daily insight into rep activity, conversion rates, and meeting quality—all in one live dashboard.
                </p>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 rounded-lg p-5 shadow-2xl"
              >
                <div className="space-y-4">
                  {/* Terminal Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-700/50">
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                      </div>
                      <span className="text-xs font-mono text-slate-400 ml-2">TPG_PIPELINE_METRICS</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-[10px] font-mono text-green-500">LIVE</span>
                    </div>
                  </div>

                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: "847", label: "TOUCHES", trend: "+12.3%" },
                      { value: "124", label: "CONV", trend: "+8.1%" },
                      { value: "38", label: "MEETINGS", trend: "+15.7%" }
                    ].map((stat, index) => (
                      <motion.div 
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-slate-800/40 rounded border border-slate-700/50 p-2.5"
                      >
                        <div className="text-[10px] font-mono text-slate-500 mb-1">{stat.label}</div>
                        <div className="text-xl font-bold font-mono text-green-400">{stat.value}</div>
                        <div className="text-[9px] font-mono text-green-500/70">{stat.trend}</div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Mini Activity Chart */}
                  <div className="space-y-2">
                    <div className="text-[10px] font-mono text-slate-500">7D ACTIVITY</div>
                    <div className="flex items-end justify-between gap-1 h-12">
                      {[45, 62, 38, 71, 55, 82, 67].map((height, i) => (
                        <motion.div
                          key={i}
                          initial={{ height: 0 }}
                          whileInView={{ height: `${height}%` }}
                          transition={{ duration: 0.5, delay: i * 0.05 }}
                          viewport={{ once: true }}
                          className="flex-1 bg-gradient-to-t from-primary/80 to-primary/40 rounded-sm min-w-0"
                          style={{ height: `${height}%` }}
                        />
                      ))}
                    </div>
                    <div className="flex justify-between text-[8px] font-mono text-slate-600">
                      <span>MON</span>
                      <span>TUE</span>
                      <span>WED</span>
                      <span>THU</span>
                      <span>FRI</span>
                      <span>SAT</span>
                      <span>SUN</span>
                    </div>
                  </div>

                  {/* Bottom Status Bar */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-700/50">
                    <span className="text-[9px] font-mono text-slate-600">LAST_UPDATE: 2.3s ago</span>
                    <span className="text-[9px] font-mono text-primary">RTM: 23.4%</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="relative py-20 px-8 bg-gradient-to-br from-muted/50 to-muted/30 border-t overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center space-y-8 relative"
          >
            <h2 className="text-3xl lg:text-4xl font-semibold text-foreground" data-testid="text-final-cta">
              Ready to stop guessing and start growing?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Book a strategy call to see how TPG can build predictable pipeline for your team.
            </p>
            <Button 
              size="lg" 
              className="text-base shadow-lg hover:shadow-xl transition-shadow"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              data-testid="button-scroll-to-form"
            >
              Schedule Your Call
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </section>
      </main>
    </div>
  );
}
