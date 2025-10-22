import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "wouter";
import { 
  Mail, 
  Phone, 
  Search, 
  Network, 
  UserCheck,
  GraduationCap,
  TrendingUp,
  Shield,
  Users,
  Target,
  Building2,
  Globe,
  DollarSign,
  FastForward,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

function ProcessHero() {
  return (
    <section className="py-32 px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/5 pointer-events-none" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block mb-4">
              <div className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                The TPG Difference
              </div>
            </div>
            <h1 className="text-6xl font-semibold text-foreground" data-testid="text-process-hero-headline">
              Our Process
            </h1>
          </motion.div>
          <motion.p 
            className="text-2xl text-muted-foreground leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            data-testid="text-process-hero-description"
          >
            From recruitment to results, discover how we deliver consistent, 
            measurable performance through our comprehensive approach.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function CompletePackageSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const layers = [
    { 
      label: "MANAGEMENT", 
      items: ["xDR Program Manager", "xDR Enablement Manager", "NOC | Hourly Monitoring & Automated KPI Alerting"],
      color: "from-slate-600 to-slate-700"
    },
    { 
      label: "DATA", 
      items: ["1000 Records/Month (per xDR)", "28+ Data Resources", "Enrich/Append/Verify + Custom List Builds"],
      color: "from-slate-500 to-slate-600"
    },
    { 
      label: "VOICE", 
      items: ["TCPA Compliant Technology", "4 Agent Assisted & Auto-Pilot", "Built-in Data Cleansing"],
      color: "from-orange-600 to-orange-700"
    },
    { 
      label: "SYSTEMS", 
      items: ["Automated Executive Reporting", "4 Agent Assisted & Auto-Pilot", "Campaign Performance Reporting"],
      color: "from-orange-500 to-orange-600"
    },
    { 
      label: "CONTENT", 
      items: ["Conversation Guide", "Email & LinkedIn Templates", "45-Day Content Refresh & Review"],
      color: "from-orange-400 to-orange-500"
    },
    { 
      label: "DIGITAL", 
      items: ["Authentic Email & LinkedIn", "Rifle Shot Executive Emails", "AI Content Co-Pilot"],
      color: "from-orange-500 to-orange-600"
    },
    { 
      label: "BACKUP", 
      items: ["xDR backup & redundancy", "Vacations & sick leave", "Performance management"],
      color: "from-orange-700 to-orange-800"
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-6 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-medium text-foreground" data-testid="text-complete-package-headline">
            With TPG you get the complete package
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Most providers give you surface-level support. We deliver comprehensive infrastructure across every layer—this is what's beneath the surface.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.div 
            className="relative mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 px-8 py-4 rounded-xl border border-blue-500/20">
                <span className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">xDR</span>
                <ArrowRight className="w-6 h-6 text-muted-foreground" />
                <span className="text-lg text-muted-foreground">What clients see</span>
              </div>
            </div>
            <div className="text-center text-sm text-muted-foreground mb-6">
              Everything below powers your success
            </div>
          </motion.div>

          <div className="space-y-3">
            {layers.map((layer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              >
                <div 
                  className={`bg-gradient-to-r ${layer.color} text-white rounded-xl p-6 hover-elevate`}
                  data-testid={`package-layer-${layer.label.toLowerCase()}`}
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="md:w-40 flex-shrink-0">
                      <div className="text-sm font-bold tracking-wider">{layer.label}</div>
                    </div>
                    <div className="flex-1 grid md:grid-cols-3 gap-3 text-sm">
                      {layer.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5 opacity-80" />
                          <span className="opacity-95">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="inline-block bg-slate-900 text-white px-6 py-3 rounded-lg text-sm">
              <span className="font-semibold">Plus:</span> Salary, Benefits, Taxes, Equipment & More
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProblemStatisticsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const stats = [
    {
      percentage: ">70%",
      icon: Mail,
      color: "bg-slate-900",
      title: "Email & Social Automation",
      problem: "Of SDR activity is email & social automation which converts to meetings at .2%"
    },
    {
      percentage: "<30%",
      icon: Phone,
      color: "bg-orange-500",
      title: "Inbound Calling",
      problem: "Calling inbound primarily and rarely focus on cold outbound prospecting. Live conversations convert to meetings at 2.7% on first time connections."
    },
    {
      percentage: "0%",
      icon: Search,
      color: "bg-orange-400",
      title: "Follow-Up Process",
      problem: "Follow-up conversations convert at 7.68%, and companies with a consistent closed-loop process see better results."
    },
    {
      percentage: "1.5%",
      icon: Network,
      color: "bg-slate-500",
      title: "Connect Rates",
      problem: "Conversation convert better, but the dials to connect rates are 1.5% on average."
    },
    {
      percentage: "50%",
      icon: UserCheck,
      color: "bg-slate-400",
      title: "Research Time",
      problem: "Of an SDR's time is spent researching who to call & what to say."
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-6 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-medium text-foreground" data-testid="text-sdr-problem-headline">
            SDRs: What we typically see
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The industry has a problem. Traditional SDR activities are inefficient and deliver poor results.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                data-testid={`stat-card-${index}`}
              >
                <Card className={`${stat.color} text-white p-6 h-full flex flex-col hover-elevate`}>
                  <div className="text-4xl font-bold mb-4">{stat.percentage}</div>
                  <div className="mb-6">
                    <Icon className="w-12 h-12 opacity-90" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold mb-2 text-lg">{stat.title}</h3>
                    <p className="text-sm opacity-90 leading-relaxed">{stat.problem}</p>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ResultsWaterfallSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-32 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-6 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-medium text-foreground" data-testid="text-results-headline">
            Results we deliver to our clients
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-primary to-primary/80 text-white p-8 rounded-2xl">
                <div className="text-6xl font-bold mb-2" data-testid="metric-improvement">10.5x</div>
                <div className="text-xl opacity-95">improvement in conversions to meetings</div>
              </div>
              
              <div className="space-y-4 text-lg">
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div className="text-muted-foreground">
                    AI dialer combined with verified records and reachability analytics led to{' '}
                    <span className="font-semibold text-foreground">10 to 20x+ improvement</span> in connection rates over cadence tools
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div className="text-muted-foreground">
                    Meaningful insights at the sales manager level on bottlenecks in pipeline
                  </div>
                </div>
                <div className="flex gap-4">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div className="text-muted-foreground">
                    Providing coaching to maintain opportunity progression
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-slate-900 border-slate-700 p-8">
              <div className="mb-8">
                <div className="text-sm text-slate-400 mb-2">Case Study</div>
                <h3 className="text-3xl font-bold text-white mb-1">Waterfall Analysis</h3>
                <div className="text-slate-400">2021-2024 Performance</div>
              </div>

              <div className="space-y-3">
                {[
                  { label: "Dials", value: "35,021,947", conversion: "8.3%", width: 100 },
                  { label: "Connection", value: "2,891,986", conversion: "43%", width: 85 },
                  { label: "Live Conversations", value: "1,245,249", conversion: "17%", width: 70 },
                  { label: "Follow-Up", value: "212,390", conversion: "17%", width: 55 },
                  { label: "Scheduled Meetings", value: "35,675", conversion: "", width: 40 }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-white font-medium">{item.label}</span>
                      {item.conversion && (
                        <span className="text-primary font-bold bg-primary/10 px-3 py-1 rounded">
                          {item.conversion}
                        </span>
                      )}
                    </div>
                    <div className="bg-slate-800 rounded-lg overflow-hidden">
                      <motion.div
                        className="bg-gradient-to-r from-cyan-600 to-blue-600 px-4 py-3 flex justify-between items-center"
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${item.width}%` } : { width: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 + index * 0.1 }}
                      >
                        <span className="text-white text-sm font-medium">{item.value}</span>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TalentRetentionSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const stages = [
    {
      number: "01",
      icon: Target,
      title: "RECRUITING",
      color: "from-slate-900 to-slate-800",
      description: "We have established a specific profile of a person and are always-on recruiting globally",
      label: "Best Practices"
    },
    {
      number: "02", 
      icon: Building2,
      title: "ONBOARDING",
      color: "from-orange-600 to-orange-700",
      description: "Intensive multistage process to teach and test for skills, attitude, execution and prospecting techniques",
      label: "Enablement"
    },
    {
      number: "03",
      icon: GraduationCap,
      title: "TPG UNIVERSITY",
      color: "from-orange-500 to-orange-600",
      description: "Intense / ongoing training on tech markets, customer payload, messaging and advanced prospecting",
      label: "Insights"
    },
    {
      number: "04",
      icon: TrendingUp,
      title: "CAREER PATHING",
      color: "from-slate-600 to-slate-700",
      description: "Extensive career pathing options incl. leadership, senior xDR's, future customer AE's",
      label: "Reporting"
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-6 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-medium text-foreground" data-testid="text-talent-headline">
            Our Talent & Retention is Unmatched
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We don't just hire SDRs—we build careers. Our comprehensive development program ensures consistent quality and long-term retention.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                data-testid={`talent-stage-${index}`}
              >
                <Card className={`bg-gradient-to-br ${stage.color} text-white p-8 h-full flex flex-col hover-elevate`}>
                  <div className="flex items-start justify-between mb-6">
                    <Icon className="w-12 h-12 opacity-90" />
                    <span className="text-5xl font-bold opacity-30">{stage.number}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-4">{stage.title}</h3>
                  
                  <p className="text-sm opacity-90 leading-relaxed flex-1 mb-6">
                    {stage.description}
                  </p>

                  <div className="border-2 border-white/30 rounded-lg px-4 py-3 text-center font-semibold text-sm">
                    {stage.label}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TempToPermSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const benefits = [
    {
      icon: Users,
      color: "from-slate-900 to-slate-800",
      title: "Leverage the outsourced model and build an elite bench with TPG."
    },
    {
      icon: Globe,
      color: "from-orange-600 to-orange-700",
      title: "Global access to top-tier sales talent in every continent."
    },
    {
      icon: DollarSign,
      color: "from-orange-500 to-orange-600",
      title: "Flat rate hiring fee and lower recruiting costs.",
      subtitle: "(upon acceptance of the full-time offer)"
    },
    {
      icon: FastForward,
      color: "from-slate-600 to-slate-700",
      title: '"Try before you buy" leads to increased AE success rates.'
    },
    {
      icon: Shield,
      color: "from-slate-500 to-slate-600",
      title: "Optimize your defense against natural sales attrition."
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-8 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-medium text-foreground" data-testid="text-temp-to-perm-headline">
            Temp-to-Perm
          </h2>
          <div className="inline-flex items-center gap-3 bg-primary/10 text-primary px-8 py-4 rounded-xl border border-primary/20">
            <span className="text-lg font-medium">xDR transition to SDR or AE</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                data-testid={`temp-to-perm-benefit-${index}`}
              >
                <Card className={`bg-gradient-to-br ${benefit.color} text-white p-8 h-full flex flex-col items-center text-center hover-elevate`}>
                  <div className="mb-6">
                    <Icon className="w-16 h-16 opacity-90" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className="text-base leading-relaxed font-medium">{benefit.title}</p>
                    {benefit.subtitle && (
                      <p className="text-sm opacity-75 italic">{benefit.subtitle}</p>
                    )}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProcessCTA() {
  return (
    <section className="py-32 px-8">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="text-5xl font-medium text-foreground" data-testid="text-cta-headline">
            Ready to transform your sales development?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Let's discuss how our proven process can deliver measurable results for your organization.
          </p>
          <Link href="/contact">
            <Button size="lg" data-testid="button-schedule-consultation">
              Schedule a Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function Process() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <ProcessHero />
        <CompletePackageSection />
        <ProblemStatisticsSection />
        <ResultsWaterfallSection />
        <TalentRetentionSection />
        <TempToPermSection />
        <ProcessCTA />
      </main>
    </div>
  );
}
