import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { motion, useInView } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
import Header from "@/components/Header";
import { Link } from "wouter";
import {
  Users,
  Target,
  BarChart3,
  Zap,
  Eye,
  TrendingUp,
  Award,
  Brain,
  Shield,
  Gauge,
  Radio,
  ArrowRight,
  Lightbulb,
  Database,
  MessageSquare,
  GraduationCap,
  ChevronDown,
  Check,
  Waves,
  Activity,
  Globe,
  Clock,
  MessagesSquare,
  UserX,
  ThumbsDown,
  DollarSign,
  AlertTriangle,
  CheckCircle2
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function ProcessHero() {
  const { toast } = useToast();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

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
    <section ref={sectionRef} className="pt-24 pb-20 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h1 className="text-5xl font-bold text-foreground leading-tight" data-testid="text-process-headline">
              Our Process
            </h1>
            <p className="text-2xl text-foreground font-medium">
              Predictable pipeline is never an accident
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              What you—even now—see: meetings booked, opportunities created, growth accelerating. What you don't see is the full engine beneath the surface: a deep, always-on system powered by AI, rich data, and disciplined execution.
            </p>
            <p className="text-lg text-muted-foreground">
              At TPG we bring that engine to your go-to-market motion so your pipeline stops being guesswork and starts being predictable.
            </p>
            <div className="pt-4">
              <Badge variant="secondary" className="text-sm">
                Trusted by more than 125 growth-focused companies worldwide
              </Badge>
            </div>
          </motion.div>

          {/* RIGHT COLUMN - FORM */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:sticky lg:top-24"
          >
            <div className="bg-card border border-card-border rounded-lg p-8 shadow-lg">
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
                    <div className="mb-6">
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        See How It Works
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Schedule a call to see our full process in action
                      </p>
                    </div>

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
  );
}

function IcebergSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedLayer, setSelectedLayer] = useState<string>('surface');

  const layerContent = {
    surface: {
      title: 'Surface Level',
      subtitle: 'The results you see every day',
      description: 'These are the visible wins that demonstrate pipeline success—the outcomes that get reported in board meetings and celebrated across your team.',
      items: [
        { label: 'Dedicated SDR teams', detail: 'Fully immersed in your business, culture, and market. These reps don\'t "outsource" your message—they live it.' },
        { label: 'All-bound pipeline model', detail: 'Processing inbound leads and executing outbound at scale, qualifying and routing every lead so no opportunity slips.' },
        { label: 'Consistent qualified opportunities', detail: 'It\'s not about volume alone—it\'s about consistent, meaningful outcomes that fuel sustainable growth.' },
        { label: 'Real-time dashboards', detail: 'Full visibility into daily activity, metrics, and pipeline health. No surprises.' }
      ]
    },
    enablement: {
      title: 'Enablement Layer',
      subtitle: 'Tools and training that empower your team',
      description: 'Just below what clients see lies the training and technology that keeps SDR performance sharp and improving.',
      items: [
        { label: 'Smart Conversation Guides', detail: 'AI-driven assistants that adapt in real time to buyer role, industry signals, and objection patterns—so every call advances the deal.' },
        { label: 'TPG University', detail: 'Weekly coaching, role-plays, live reviews and continuous learning that keeps teams elite and messaging razor-sharp.' }
      ]
    },
    intelligence: {
      title: 'Intelligence Engine',
      subtitle: 'Data and execution frameworks',
      description: 'The middle layer powers decisions with data, ensuring every action is informed by intelligence and proven playbooks.',
      items: [
        { label: 'Persona Intelligence & Data Engine', detail: 'Integration of 28+ data sources, predictive modeling and live enrichment so SDRs know exactly who to engage and how.' },
        { label: 'Proven Sales Execution Framework', detail: 'Playbooks, QA, and experienced leadership embedded in your GTM team to keep execution consistent and tightly aligned with your goals.' }
      ]
    },
    control: {
      title: 'Control Center',
      subtitle: 'Always-on monitoring and optimization',
      description: 'At the foundation is continuous oversight—monitoring every interaction, tracking every metric, and ensuring nothing falls through the cracks.',
      items: [
        { label: 'Network Operations Center (NOC)', detail: 'Every conversation, follow-up and disposition is monitored. No lead falls through the cracks, standards stay high.' },
        { label: 'Bloomberg-style Pipeline Terminal', detail: 'Real-time funnel health, benchmark tracking and early-warning signals give you one source of truth for pipeline performance.' }
      ]
    }
  };

  const currentContent = layerContent[selectedLayer as keyof typeof layerContent];

  return (
    <section ref={sectionRef} className="py-20 px-8 bg-gradient-to-b from-primary/5 to-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">
            The Pipeline Group Iceberg
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl">
            Like an iceberg, what you see is only the beginning. Click each layer to explore the system that powers predictable revenue growth.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Dynamic Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.div
              key={selectedLayer}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-3 h-3 rounded-full ${
                  selectedLayer === 'surface' ? 'bg-primary' :
                  selectedLayer === 'enablement' ? 'bg-muted-foreground/60' :
                  selectedLayer === 'intelligence' ? 'bg-muted-foreground/80' :
                  'bg-foreground/80'
                }`} />
                <div>
                  <h3 className="text-2xl font-bold text-foreground">{currentContent.title}</h3>
                  <p className="text-sm text-muted-foreground">{currentContent.subtitle}</p>
                </div>
              </div>
              
              <p className="text-base text-muted-foreground leading-relaxed mb-6">
                {currentContent.description}
              </p>

              <div className="space-y-4">
                {currentContent.items.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="space-y-1"
                  >
                    <h4 className="text-base font-semibold text-foreground">{item.label}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.detail}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Interactive Funnel */}
          <div className="relative">
            <div className="space-y-4 flex flex-col items-center">
            {/* Surface Level - Orange */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="w-full max-w-4xl"
            >
              <Card 
                className={`p-6 cursor-pointer transition-all ${
                  selectedLayer === 'surface' 
                    ? 'bg-primary/20 border-l-4 border-l-primary ring-2 ring-primary/50' 
                    : 'bg-primary/10 border-l-4 border-l-primary hover:bg-primary/15'
                }`}
                onClick={() => setSelectedLayer('surface')}
                data-testid="layer-surface"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Eye className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Surface Level</h3>
                  <Badge variant="secondary" className="ml-auto">Visible Wins</Badge>
                </div>
              </Card>
            </motion.div>

            {/* Enablement Layer - Light Grey */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full max-w-3xl"
            >
              <Card 
                className={`p-6 cursor-pointer transition-all ${
                  selectedLayer === 'enablement' 
                    ? 'bg-muted/50 border-l-4 border-l-muted-foreground/50 ring-2 ring-muted-foreground/30' 
                    : 'bg-muted/30 border-l-4 border-l-muted-foreground/30 hover:bg-muted/40'
                }`}
                onClick={() => setSelectedLayer('enablement')}
                data-testid="layer-enablement"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-muted/50 flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Enablement Layer</h3>
                  <Badge variant="secondary" className="ml-auto">Training & Tools</Badge>
                </div>
              </Card>
            </motion.div>

            {/* Intelligence Engine - Darker Grey */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-2xl"
            >
              <Card 
                className={`p-6 cursor-pointer transition-all ${
                  selectedLayer === 'intelligence' 
                    ? 'bg-muted/70 border-l-4 border-l-muted-foreground/70 ring-2 ring-muted-foreground/50' 
                    : 'bg-muted/50 border-l-4 border-l-muted-foreground/50 hover:bg-muted/60'
                }`}
                onClick={() => setSelectedLayer('intelligence')}
                data-testid="layer-intelligence"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-muted/70 flex items-center justify-center">
                    <Database className="w-5 h-5 text-foreground/70" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Intelligence Engine</h3>
                  <Badge variant="secondary" className="ml-auto">Data & Execution</Badge>
                </div>
              </Card>
            </motion.div>

            {/* Control Center - Almost Black */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="w-full max-w-xl"
            >
              <Card 
                className={`p-6 cursor-pointer transition-all ${
                  selectedLayer === 'control' 
                    ? 'bg-foreground/20 dark:bg-foreground/10 border-l-4 border-l-foreground ring-2 ring-foreground/50' 
                    : 'bg-foreground/10 dark:bg-foreground/5 border-l-4 border-l-foreground/70 hover:bg-foreground/15 dark:hover:bg-foreground/8'
                }`}
                onClick={() => setSelectedLayer('control')}
                data-testid="layer-control"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-foreground/20 dark:bg-foreground/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">Control Center</h3>
                  <Badge variant="secondary" className="ml-auto">Always-On Monitoring</Badge>
                </div>
              </Card>
            </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// OPTION 3: Cleaner Content Layout (Grid Cards)
function Option3CleanerContent() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedLayer, setSelectedLayer] = useState<string>('surface');

  const layers = [
    { id: 'surface', title: 'Surface Level', icon: Eye, color: 'bg-primary/10', borderColor: 'border-l-primary' },
    { id: 'enablement', title: 'Enablement Layer', icon: Lightbulb, color: 'bg-muted/30', borderColor: 'border-l-muted-foreground/50' },
    { id: 'intelligence', title: 'Intelligence Engine', icon: Database, color: 'bg-muted/50', borderColor: 'border-l-muted-foreground/70' },
    { id: 'control', title: 'Control Center', icon: Shield, color: 'bg-foreground/10', borderColor: 'border-l-foreground/70' }
  ];

  const contentItems = {
    surface: [
      { icon: Users, title: 'Dedicated SDR teams', detail: 'Fully immersed in your business' },
      { icon: Target, title: 'All-bound pipeline', detail: 'Processing all leads at scale' },
      { icon: TrendingUp, title: 'Qualified opportunities', detail: 'Consistent, meaningful outcomes' },
      { icon: BarChart3, title: 'Real-time dashboards', detail: 'Full visibility into pipeline health' }
    ],
    enablement: [
      { icon: MessageSquare, title: 'Smart Conversation Guides', detail: 'AI-driven real-time assistance' },
      { icon: GraduationCap, title: 'TPG University', detail: 'Weekly coaching and training' }
    ],
    intelligence: [
      { icon: Database, title: 'Data Engine', detail: '28+ data sources integrated' },
      { icon: Brain, title: 'Execution Framework', detail: 'Proven playbooks and QA' }
    ],
    control: [
      { icon: Radio, title: 'Network Operations Center', detail: 'Monitoring every interaction' },
      { icon: Gauge, title: 'Pipeline Terminal', detail: 'Real-time funnel health tracking' }
    ]
  };

  return (
    <section ref={sectionRef} className="py-20 px-8 border-t-2 border-primary">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">OPTION 3: Cleaner Content Layout</h2>
        <p className="text-muted-foreground mb-12">Grid-based cards for better scannability</p>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="grid grid-cols-2 gap-4">
            {contentItems[selectedLayer as keyof typeof contentItems].map((item, idx) => (
              <Card key={idx} className="p-4 hover-elevate">
                <item.icon className="w-8 h-8 text-primary mb-3" />
                <h4 className="font-semibold mb-1 text-sm">{item.title}</h4>
                <p className="text-xs text-muted-foreground">{item.detail}</p>
              </Card>
            ))}
          </div>
          
          <div className="space-y-3">
            {layers.map((layer) => {
              const Icon = layer.icon;
              return (
                <div
                  key={layer.id}
                  className={`p-4 border-l-4 ${layer.borderColor} ${layer.color} cursor-pointer transition-all rounded-sm ${
                    selectedLayer === layer.id ? 'ring-2 ring-offset-2 ring-primary' : 'hover:bg-opacity-80'
                  }`}
                  onClick={() => setSelectedLayer(layer.id)}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-6 h-6" />
                    <span className="font-semibold">{layer.title}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// COMBINED VERSION: Best of 3, 5, and 6
function CombinedBestVersion() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedLayer, setSelectedLayer] = useState<string>('surface');

  const layers = [
    { id: 'surface', title: 'Surface Level', icon: Eye },
    { id: 'enablement', title: 'Enablement Layer', icon: Lightbulb },
    { id: 'intelligence', title: 'Intelligence Engine', icon: Database },
    { id: 'control', title: 'Control Center', icon: Shield }
  ];

  const contentItems = {
    surface: [
      { icon: Users, title: 'Dedicated, in-market SDR teams', detail: 'Dedicated FTEs who know your business inside out, live in the country they service, and act as a seamless extension of your sales team.' },
      { icon: Target, title: 'All-bound pipeline model', detail: 'We process inbound leads and execute outbound at scale, qualifying and routing every lead so no opportunity slips.' },
      { icon: Award, title: 'Consistent meetings & qualified opportunities', detail: 'It\'s not about volume alone—it\'s about consistent, meaningful outcomes that fuel growth.' },
      { icon: BarChart3, title: 'Full-funnel transparency', detail: 'Our Bloomberg Terminal style reporting gives your executive team full-funnel visibility in real time, allowing you to make faster and smarter GTM decisions.' },
      { icon: Shield, title: 'Built-in backup', detail: 'Fully trained & briefed SDR backup so you don\'t worry about missing pipeline targets. Vacations, sick leave, and staff turnover become a thing of the past.' },
      { icon: Zap, title: 'Agile market responsiveness', detail: 'When markets shift—new territories, message changes, competitive moves—we adapt fast so momentum never stalls.' }
    ],
    enablement: [
      { icon: GraduationCap, title: 'TPG University - First class training', detail: 'Weekly coaching sessions, roleplay workshops and industry learning sessions keep our team in the top percentile for conversion rates.' },
      { icon: MessageSquare, title: 'Smart Conversation Guides', detail: 'AI-driven assistants adapt in real time to buyer role, industry signals, even objection patterns—so every call advances the deal.' },
      { icon: Activity, title: 'AI-powered dialing', detail: 'Our proprietary technology leverages conversational intelligence, AI, and ML to detect voicemails, filter bad numbers, and navigate phone directories for more live conversations.' },
      { icon: Users, title: 'Recruit proven resources', detail: 'Our "Temp-to-Perm" model allows you to leverage our proven global talent pool when building your GTM team. Increased AE retention, lower ramp times, reduced hiring headaches.' }
    ],
    intelligence: [
      { icon: Database, title: 'Data that delivers', detail: '28+ data sources, AI data agents, propensity modeling and human verification drive TPG\'s precision targeting engine with thousands of fresh records each month.' },
      { icon: Brain, title: 'Proven Sales Execution Framework', detail: 'Playbooks, QA, and experienced leadership embedded in your GTM team keep execution consistent and tightly aligned with your goals.' }
    ],
    control: [
      { icon: Users, title: 'Management layers', detail: 'Program managers, QA analysts, GTM strategists and reporting specialists in an operating framework that gets the most out of every SDR.' },
      { icon: Radio, title: 'Network Operations Center (NOC)', detail: 'Every conversation, follow-up and disposition is monitored. No lead falls through the cracks, standards stay high. We spot pipeline problems before they affect your bottom line.' },
      { icon: Gauge, title: 'Bloomberg-style Pipeline Terminal', detail: 'Real-time funnel health, benchmark tracking and early-warning signals give you one source of truth for pipeline performance. TPG is your early warning system.' }
    ]
  };

  return (
    <section ref={sectionRef} className="py-20 px-8 bg-gradient-to-b from-primary/5 to-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-4">
          The Pipeline Group Iceberg
        </h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-3xl">
          Like an iceberg, what you see is only the beginning. Click each layer to explore the system that powers predictable revenue growth.
        </p>
        
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Left Sidebar - Clean Navigation (from Option 5) */}
          <div className="space-y-2">
            {layers.map((layer) => {
              const Icon = layer.icon;
              return (
                <div
                  key={layer.id}
                  className={`p-4 cursor-pointer transition-all border-l-4 rounded-sm flex items-center gap-3 ${
                    selectedLayer === layer.id
                      ? 'border-l-primary bg-primary/10 font-semibold'
                      : 'border-l-transparent hover:border-l-muted-foreground/30 hover:bg-muted/10'
                  }`}
                  onClick={() => setSelectedLayer(layer.id)}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{layer.title}</span>
                </div>
              );
            })}
          </div>
          
          {/* Center - Grid Icon Cards (from Option 3) */}
          <div className="grid grid-cols-2 gap-4 auto-rows-fr">
            {contentItems[selectedLayer as keyof typeof contentItems].map((item, idx) => (
              <Card key={idx} className="p-5 hover-elevate flex flex-col">
                <item.icon className="w-8 h-8 text-primary mb-3 flex-shrink-0" />
                <h4 className="font-semibold mb-2 text-sm leading-tight">{item.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{item.detail}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// OPTION 5: Side-by-side Minimalism
function Option5Minimalism() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedLayer, setSelectedLayer] = useState<string>('surface');

  const layers = [
    { id: 'surface', title: 'Surface Level' },
    { id: 'enablement', title: 'Enablement Layer' },
    { id: 'intelligence', title: 'Intelligence Engine' },
    { id: 'control', title: 'Control Center' }
  ];

  const content = {
    surface: {
      title: 'Surface Level',
      subtitle: 'The results you see every day',
      points: [
        'Dedicated SDR teams fully immersed in your business, culture, and market',
        'All-bound pipeline model processing inbound and executing outbound at scale',
        'Consistent qualified opportunities that fuel sustainable growth',
        'Real-time dashboards with full visibility into activity and pipeline health'
      ]
    },
    enablement: {
      title: 'Enablement Layer',
      subtitle: 'Tools and training that empower your team',
      points: [
        'Smart Conversation Guides with AI-driven real-time adaptation',
        'TPG University providing weekly coaching and continuous learning'
      ]
    },
    intelligence: {
      title: 'Intelligence Engine',
      subtitle: 'Data and execution frameworks',
      points: [
        'Persona Intelligence & Data Engine integrating 28+ data sources',
        'Proven Sales Execution Framework with playbooks and experienced leadership'
      ]
    },
    control: {
      title: 'Control Center',
      subtitle: 'Always-on monitoring and optimization',
      points: [
        'Network Operations Center monitoring every conversation and follow-up',
        'Bloomberg-style Pipeline Terminal for real-time funnel health'
      ]
    }
  };

  return (
    <section ref={sectionRef} className="py-20 px-8 border-t-2 border-primary">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">OPTION 5: Side-by-side Minimalism</h2>
        <p className="text-muted-foreground mb-12">Clean typography and simple interaction</p>
        
        <div className="grid lg:grid-cols-[300px_1fr] gap-12">
          <div className="space-y-2">
            {layers.map((layer) => (
              <div
                key={layer.id}
                className={`p-4 cursor-pointer transition-all border-l-4 ${
                  selectedLayer === layer.id
                    ? 'border-l-primary bg-primary/10 font-semibold'
                    : 'border-l-transparent hover:border-l-muted-foreground/50 hover:bg-muted/20'
                }`}
                onClick={() => setSelectedLayer(layer.id)}
              >
                {layer.title}
              </div>
            ))}
          </div>
          
          <div>
            <h3 className="text-3xl font-bold mb-2">{content[selectedLayer as keyof typeof content].title}</h3>
            <p className="text-muted-foreground mb-6">{content[selectedLayer as keyof typeof content].subtitle}</p>
            <ul className="space-y-4">
              {content[selectedLayer as keyof typeof content].points.map((point, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-foreground">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// OPTION 6: Accordion with Visual
function Option6Accordion() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [selectedLayer, setSelectedLayer] = useState<string>('surface');

  const layers = [
    { id: 'surface', title: 'Surface Level', icon: Eye, description: 'Visible wins that drive pipeline success', details: 'Dedicated SDR teams, all-bound pipeline model, consistent qualified opportunities, and real-time dashboards.' },
    { id: 'enablement', title: 'Enablement Layer', icon: Lightbulb, description: 'Training and technology', details: 'Smart Conversation Guides with AI-driven assistance and TPG University for continuous learning.' },
    { id: 'intelligence', title: 'Intelligence Engine', icon: Database, description: 'Data and execution frameworks', details: 'Persona Intelligence Engine with 28+ data sources and proven Sales Execution Framework.' },
    { id: 'control', title: 'Control Center', icon: Shield, description: 'Always-on monitoring', details: 'Network Operations Center and Bloomberg-style Pipeline Terminal for complete visibility.' }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-8 border-t-2 border-primary bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-2">OPTION 6: Accordion with Visual</h2>
        <p className="text-muted-foreground mb-12">Expandable sections with small funnel visual</p>
        
        <div className="grid lg:grid-cols-[1fr_300px] gap-12">
          <Accordion type="single" collapsible value={selectedLayer} onValueChange={setSelectedLayer}>
            {layers.map((layer) => {
              const Icon = layer.icon;
              return (
                <AccordionItem key={layer.id} value={layer.id}>
                  <AccordionTrigger className="text-left hover:no-underline">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-primary" />
                      <div>
                        <div className="font-semibold">{layer.title}</div>
                        <div className="text-sm text-muted-foreground">{layer.description}</div>
                      </div>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="text-muted-foreground pl-8">{layer.details}</p>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
          
          <div className="space-y-2">
            <div className={`h-16 bg-primary/20 border-l-4 border-l-primary rounded-sm cursor-pointer transition-all ${selectedLayer === 'surface' ? 'ring-2 ring-primary' : ''}`} onClick={() => setSelectedLayer('surface')} />
            <div className={`h-16 bg-muted/40 border-l-4 border-l-muted-foreground/50 rounded-sm cursor-pointer transition-all mx-4 ${selectedLayer === 'enablement' ? 'ring-2 ring-muted-foreground/50' : ''}`} onClick={() => setSelectedLayer('enablement')} />
            <div className={`h-16 bg-muted/60 border-l-4 border-l-muted-foreground/70 rounded-sm cursor-pointer transition-all mx-8 ${selectedLayer === 'intelligence' ? 'ring-2 ring-muted-foreground/70' : ''}`} onClick={() => setSelectedLayer('intelligence')} />
            <div className={`h-16 bg-foreground/20 border-l-4 border-l-foreground/70 rounded-sm cursor-pointer transition-all mx-12 ${selectedLayer === 'control' ? 'ring-2 ring-foreground/70' : ''}`} onClick={() => setSelectedLayer('control')} />
          </div>
        </div>
      </div>
    </section>
  );
}

function AboveSurfaceSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Users,
      title: "Dedicated, in-market SDR teams",
      description: "Fully immersed in your business, your culture, your market. These reps don't 'outsource' your message—they live it."
    },
    {
      icon: Target,
      title: "All-bound pipeline model",
      description: "We process inbound leads and execute outbound at scale, qualifying and routing every lead so no opportunity slips."
    },
    {
      icon: Award,
      title: "Consistent meetings & qualified opportunities",
      description: "It's not about volume alone—it's about consistent, meaningful outcomes that fuel growth."
    },
    {
      icon: BarChart3,
      title: "Clear, real-time dashboards",
      description: "You get full visibility into daily activity, metrics, and pipeline health. No surprises."
    },
    {
      icon: Zap,
      title: "Agile market responsiveness",
      description: "When markets shift—new territories, message changes, competitive moves—we adapt fast so momentum never stalls."
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Surface Level – Visible Wins
          </h2>
        </motion.div>

        <div className="space-y-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              data-testid={`surface-feature-${index}`}
            >
              <Card className="p-6 hover-elevate">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-base text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BelowSurfaceSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-20 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Enablement Layer
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 h-full hover-elevate">
              <MessageSquare className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-2xl font-semibold text-foreground mb-3">
                Smart Conversation Guides
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                AI-driven assistants adapt in real time to buyer role, industry signals, even objection patterns—so every call advances the deal.
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="p-8 h-full hover-elevate">
              <GraduationCap className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-2xl font-semibold text-foreground mb-3">
                TPG University
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Weekly coaching, role-plays, live reviews and continuous learning keep our teams elite and your messaging razor-sharp.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MiddleDepthSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Intelligence Engine
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 h-full hover-elevate">
              <Brain className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-2xl font-semibold text-foreground mb-3">
                Persona Intelligence & Data Engine
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                We integrate 28+ data sources, predictive modeling and live enrichment so your SDRs know exactly who to engage—and how.
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="p-8 h-full hover-elevate">
              <Target className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-2xl font-semibold text-foreground mb-3">
                Proven Sales Execution Framework
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Playbooks, QA, experienced leadership embedded in your GTM team keep execution consistent and tightly aligned with your goals.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DeepCoreSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-20 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Control Center
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 h-full hover-elevate">
              <Radio className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-2xl font-semibold text-foreground mb-3">
                Network Operations Center (NOC)
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Every conversation, follow-up and disposition is monitored. No lead falls through the cracks, standards stay high.
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <Card className="p-8 h-full hover-elevate">
              <Gauge className="w-10 h-10 text-primary mb-4" />
              <h3 className="text-2xl font-semibold text-foreground mb-3">
                Reporting & "Bloomberg-style" Pipeline Terminal
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">
                Real-time funnel health, benchmark tracking and early-warning signals give you one source of truth for pipeline performance.
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function PerilsOfOutsourcingSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const perils = [
    {
      icon: Globe,
      title: "Offshore Teams",
      description: "Reps calling into markets they don't understand. Low connect rates, awkward calls and brand reputation hits are commonplace."
    },
    {
      icon: Clock,
      title: "Non-Committed Resources",
      description: "Hourly contractors are spread thin across clients. No accountability to pipeline generation leaves clients in the dark."
    },
    {
      icon: MessagesSquare,
      title: "Knowledge Gap",
      description: "Resources aren't aligned with your team and don't get your value prop. Your message falls flat and you've lost trust before you've met your buyer."
    },
    {
      icon: UserX,
      title: "Inexperienced & Inconsistent",
      description: "High-churn junior reps keep you at square one. Good data gets wasted and GTM programs lose momentum."
    },
    {
      icon: ThumbsDown,
      title: "Poor-Quality Meetings",
      description: "Meetings are set to hit a quota, not to bring you business. AEs spend more time disqualifying than selling."
    },
    {
      icon: DollarSign,
      title: "Cost Inefficiencies",
      description: "You pay for dials and meetings but not revenue outcomes. You're left with no ROI to show."
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-start gap-3 mb-4">
            <AlertTriangle className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                The Perils of Outsourcing
              </h2>
              <p className="text-base text-muted-foreground max-w-3xl">
                <span className="font-semibold text-foreground">TPG was founded to solve a flawed model.</span> Our Founder, Ken Jisser, built our SDR-as-a-Service model to fix everything wrong with the classic SDR outsourced agency. He set out to fix the issues that were all too common for companies getting burned:
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {perils.map((peril, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              data-testid={`peril-${index}`}
            >
              <Card className="p-6 h-full hover-elevate">
                <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                  <peril.icon className="w-6 h-6 text-destructive" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {peril.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {peril.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorksSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const superpowers = [
    {
      icon: Eye,
      title: "See it all",
      description: "Full visibility into every touchpoint, lead and metric."
    },
    {
      icon: TrendingUp,
      title: "Spot the patterns",
      description: "Identify which plays, behaviors and processes are moving deals."
    },
    {
      icon: Target,
      title: "Steer the GTM",
      description: "Deploy resources, refine messages, and direct investments where they will have the most impact."
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="text-4xl font-bold text-foreground mb-6">
            How it all works together
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            With this layered system you gain three superpowers:
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {superpowers.map((power, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              data-testid={`superpower-${index}`}
            >
              <Card className="p-8 h-full text-center hover-elevate">
                <power.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-foreground mb-3">
                  {power.title}
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {power.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Card className="p-8 bg-muted/50">
            <p className="text-base text-muted-foreground leading-relaxed">
              Whether you're scaling fast, entering new markets or refocusing your revenue engine, TPG's all-bound model ensures inbound and outbound pipeline are treated equally and measured effectively. Live conversation guides, deep persona intelligence and rigorous QA create a closed-loop system. Coaching from TPG University and the constant oversight of our NOC keep performance sharp, aligned and scalable.
            </p>
            <p className="text-base text-foreground font-medium mt-4">
              This is how TPG delivers an always-on pipeline engine that keeps your growth predictable—and measured—across any market.
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

function ProcessCTA() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-20 px-8 bg-gradient-to-br from-primary/10 via-background to-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <Card className="p-12 text-center">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Ready to scale?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              If you want to see how we deliver 3.5× ROI for revenue engines just like yours, let's talk.
            </p>
            <Link href="/contact">
              <Button size="lg" data-testid="button-lets-talk">
                Let's Talk
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

export default function Process() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ProcessHero />
      <CombinedBestVersion />
      <HowItWorksSection />
      <PerilsOfOutsourcingSection />
      <ProcessCTA />
    </div>
  );
}
