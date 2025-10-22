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
  Award,
  Building2,
  BarChart3,
  CheckCircle2,
  Globe,
  DollarSign,
  FastForward
} from "lucide-react";

function ProcessHero() {
  return (
    <section className="py-20 px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background pointer-events-none" />
      <div className="max-w-6xl mx-auto relative">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <motion.h1 
            className="text-5xl font-semibold text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            data-testid="text-process-hero-headline"
          >
            Our Process
          </motion.h1>
          <motion.p 
            className="text-xl text-muted-foreground leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            data-testid="text-process-hero-description"
          >
            From recruitment to results, discover how TPG delivers consistent, measurable performance through our comprehensive approach to sales development.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function CompletePackageSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const packages = [
    {
      category: "FOUNDATION",
      color: "bg-slate-800",
      textColor: "text-white",
      items: [
        { label: "Salary & Commissions", secondary: "Benefits (Healthcare, Dental, Vision)", tertiary: "Laptop & Secure Browser", quaternary: "BT Headphone & Keyboard" },
        { label: "Taxes (Federal & State)", secondary: "Workers Comp", tertiary: "External Monitor (x2)", quaternary: "Docking Station & Mouse" }
      ]
    },
    {
      category: "MANAGEMENT",
      color: "bg-slate-600",
      textColor: "text-white",
      items: [
        { label: "xDR Program Manager", secondary: "xDR Enablement Manager", tertiary: "NOC | Hourly Monitoring & Inspection & Automated Proactive KPI Alerting" }
      ]
    },
    {
      category: "DATA",
      color: "bg-slate-500",
      textColor: "text-white",
      items: [
        { label: "1000 Records/Month (per xDR)", secondary: "28+ Data Resources", tertiary: "Enrich/Append/Verify + Custom List Builds" }
      ]
    },
    {
      category: "VOICE",
      color: "bg-orange-600",
      textColor: "text-white",
      items: [
        { label: "TCPA Compliant Technology", secondary: "4 Agent Assisted & Auto-Pilot", tertiary: "Built in Data Cleansing | No Waterfall Enrichment Needed" }
      ]
    },
    {
      category: "SYSTEMS",
      color: "bg-orange-500",
      textColor: "text-white",
      items: [
        { label: "Automated Executive Reporting via Control Book", secondary: "4 Agent Assisted & Auto-Pilot", tertiary: "Campaign and Persona-Level Performance Reporting" }
      ]
    },
    {
      category: "CONTENT",
      color: "bg-orange-400",
      textColor: "text-white",
      items: [
        { label: "Conversation Guide", secondary: "Email & LinkedIn Templates", tertiary: "Ongoing Administration | Content Refresh & Review (45-Day Check)" }
      ]
    },
    {
      category: "DIGITAL",
      color: "bg-orange-500",
      textColor: "text-white",
      items: [
        { label: "Authentic Email & LinkedIn Messages", secondary: "Rifle Shot Executive Emails & Social", tertiary: "AI Content Co-Pilot" }
      ]
    },
    {
      category: "BACKUP",
      color: "bg-orange-700",
      textColor: "text-white",
      items: [
        { label: "xDR backup & redundancy", secondary: "Vacations & sick leave", tertiary: "Performance management" }
      ]
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-medium text-foreground" data-testid="text-complete-package-headline">
            With TPG you get the complete package
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Most providers give you surface-level support. We go deep with comprehensive infrastructure across every layer.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div 
            className="flex flex-col items-center"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-full max-w-md">
              <div className="text-center mb-8">
                <div className="inline-block bg-gradient-to-br from-blue-500/20 to-cyan-500/20 px-8 py-4 rounded-xl">
                  <span className="text-4xl font-bold text-foreground">xDR</span>
                </div>
              </div>
              <div className="relative">
                <svg viewBox="0 0 400 500" className="w-full">
                  <defs>
                    <linearGradient id="icebergGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
                      <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 200 50 L 100 200 L 80 350 Q 80 450 150 480 L 250 480 Q 320 450 320 350 L 300 200 Z"
                    fill="url(#icebergGradient)"
                    stroke="hsl(220 10% 80%)"
                    strokeWidth="2"
                  />
                  <line x1="50" y1="200" x2="350" y2="200" stroke="hsl(220 10% 70%)" strokeWidth="2" strokeDasharray="5,5" opacity="0.5" />
                  <text x="200" y="230" fontSize="14" fill="hsl(220 8% 60%)" textAnchor="middle" fontStyle="italic">
                    What clients see
                  </text>
                </svg>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="space-y-3"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {packages.map((pkg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              >
                <div className={`${pkg.color} ${pkg.textColor} p-4 rounded-lg`}>
                  <div className="font-semibold text-sm mb-2">{pkg.category}</div>
                  <div className="grid gap-2">
                    {pkg.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="grid grid-cols-2 gap-2 text-xs">
                        <div className="opacity-90">{item.label}</div>
                        {item.secondary && <div className="opacity-90">{item.secondary}</div>}
                        {item.tertiary && <div className="opacity-90 col-span-2">{item.tertiary}</div>}
                        {'quaternary' in item && item.quaternary && <div className="opacity-90 col-span-2">{item.quaternary}</div>}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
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
      textColor: "text-white",
      title: "Of SDR activity is",
      highlight: "email & social automation",
      subtitle: "which converts to meetings at",
      metric: ".2%"
    },
    {
      percentage: "<30%",
      icon: Phone,
      color: "bg-orange-400",
      textColor: "text-white",
      title: "Calling",
      highlight: "inbound primarily",
      subtitle: "and rarely focus on",
      highlight2: "cold outbound prospecting.",
      detail: "Live conversations",
      metric: "convert to meetings at 2.7%",
      detail2: "on first time connections."
    },
    {
      percentage: "0%",
      icon: Search,
      color: "bg-orange-300",
      textColor: "text-slate-900",
      title: "Follow-up conversations",
      highlight: "convert at 7.68%,",
      subtitle: "and companies with a consistent closed-loop process see better results."
    },
    {
      percentage: "1.5%",
      icon: Network,
      color: "bg-slate-400",
      textColor: "text-white",
      title: "Conversation convert better, but",
      highlight: "the dials to connect rates are 1.5% on average."
    },
    {
      percentage: "50%",
      icon: UserCheck,
      color: "bg-slate-300",
      textColor: "text-slate-900",
      title: "Of an SDRs time is",
      highlight: "spent researching",
      subtitle: "who to call & what to say."
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-medium text-foreground" data-testid="text-sdr-problem-headline">
            SDRs: What we typically see...
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The industry has a problem. Traditional SDR activities are inefficient and deliver poor results.
          </p>
        </motion.div>

        <div className="grid grid-cols-5 gap-0 rounded-xl overflow-hidden border border-border">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                className={`${stat.color} ${stat.textColor} p-6 border-r border-border last:border-r-0 flex flex-col`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                data-testid={`stat-card-${index}`}
              >
                <div className="text-4xl font-bold mb-4">{stat.percentage}</div>
                <div className="mb-6">
                  <Icon className="w-12 h-12 opacity-80" />
                </div>
                <div className="flex-1 space-y-2 text-sm">
                  <div className="opacity-90">{stat.title}</div>
                  {stat.highlight && <div className="font-semibold">{stat.highlight}</div>}
                  {stat.subtitle && <div className="opacity-90">{stat.subtitle}</div>}
                  {stat.highlight2 && <div className="font-semibold">{stat.highlight2}</div>}
                  {stat.metric && <div className="font-semibold">{stat.metric}</div>}
                  {stat.detail && <div className="opacity-90">{stat.detail}</div>}
                  {stat.detail2 && <div className="opacity-90">{stat.detail2}</div>}
                </div>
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

  const waterfallData = [
    { label: "Dials", value: "35,021,947", conversion: "8.3%", color: "bg-cyan-600" },
    { label: "Connection", value: "2,891,986", conversion: "43%", color: "bg-cyan-600" },
    { label: "Live Conversations", value: "1,245,249", conversion: "17%", color: "bg-cyan-700" },
    { label: "Follow-Up", value: "212,390", conversion: "17%", color: "bg-orange-500" },
    { label: "Scheduled Meetings", value: "35,675", conversion: "", color: "bg-orange-500" }
  ];

  const improvements = [
    "AI dialer combined with verified records and reachability analytics led to",
    "10 to 20x+ improvement in connection rates over cadence tools",
    "Meaningful insights at the sales manager level on bottlenecks in pipeline",
    "Providing coaching to maintain opportunity progression"
  ];

  return (
    <section ref={sectionRef} className="py-24 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-medium text-foreground" data-testid="text-results-headline">
            Results we have been able to bring to our clients
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-4">
              <div className="inline-block bg-primary/10 text-primary px-6 py-3 rounded-lg">
                <span className="text-3xl font-bold">10.5x</span>
                <span className="text-lg ml-2">improvement in conversions to meetings</span>
              </div>
              
              <div className="space-y-3 text-muted-foreground">
                {improvements.map((improvement, index) => (
                  <div key={index} className="flex gap-3">
                    {index === 1 ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="font-semibold text-foreground">10 to 20x+ improvement</span>
                          <span> in connection rates over cadence tools</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span>{improvement}</span>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="bg-slate-900 border-slate-700 p-8">
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-white mb-2">Example:</h3>
                <div className="text-2xl font-bold text-white">Waterfall analysis 2021-2024</div>
                <div className="text-sm text-slate-400 mt-2">Conversion (%)</div>
              </div>

              <div className="space-y-3">
                {waterfallData.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  >
                    <div className={`${item.color} text-white px-4 py-3 rounded flex-1 flex items-center justify-between`}>
                      <span className="font-medium">{item.label}</span>
                      <span className="font-semibold">{item.value}</span>
                    </div>
                    {index < waterfallData.length - 1 && (
                      <>
                        <div className="text-white font-bold text-2xl">{'}'}</div>
                        <div className="bg-primary text-white px-3 py-2 rounded font-bold min-w-[60px] text-center">
                          {item.conversion}
                        </div>
                      </>
                    )}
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
      color: "bg-slate-900",
      textColor: "text-white",
      description: "We have established a specific profile of a person and are always-on recruiting globally",
      label: "Best Practices"
    },
    {
      number: "02", 
      icon: Building2,
      title: "ONBOARDING",
      color: "bg-orange-500",
      textColor: "text-white",
      description: "Intensive multistage process to teach and test for skills, attitude, execution and prospecting techniques",
      label: "Enablement"
    },
    {
      number: "03",
      icon: GraduationCap,
      title: "TPG UNIVERSITY",
      color: "bg-orange-400",
      textColor: "text-white",
      description: "Intense / ongoing training on tech markets, customer payload, messaging and advanced prospecting",
      label: "Insights"
    },
    {
      number: "04",
      icon: TrendingUp,
      title: "CAREER PATHING",
      color: "bg-slate-500",
      textColor: "text-white",
      description: "Extensive career pathing options incl. leadership, senior xDR's, future customer AE's",
      label: "Reporting"
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-medium text-foreground" data-testid="text-talent-headline">
            Our Talent & Retention is Unmatched
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We don't just hire SDRs—we build careers. Our comprehensive development program ensures consistent quality and long-term retention.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-0 rounded-xl overflow-hidden border border-border">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={index}
                className={`${stage.color} ${stage.textColor} p-8 border-r border-border last:border-r-0 flex flex-col`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                data-testid={`talent-stage-${index}`}
              >
                <div className="flex items-start justify-between mb-6">
                  <Icon className="w-12 h-12 opacity-90" />
                  <span className="text-4xl font-bold opacity-50">{stage.number}</span>
                </div>
                
                <h3 className="text-xl font-bold mb-4">{stage.title}</h3>
                
                <p className="text-sm opacity-90 leading-relaxed flex-1 mb-6">
                  {stage.description}
                </p>

                <div className="border-2 border-current rounded-lg px-4 py-2 text-center font-medium">
                  {stage.label}
                </div>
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
      color: "bg-slate-900",
      textColor: "text-white",
      title: "Leverage the outsourced model and build an elite bench with TPG."
    },
    {
      icon: Globe,
      color: "bg-orange-500",
      textColor: "text-white",
      title: "Global access to top-tier sales talent in every continent."
    },
    {
      icon: DollarSign,
      color: "bg-orange-400",
      textColor: "text-white",
      title: "Flat rate hiring fee and lower recruiting costs.",
      subtitle: "(upon acceptance of the full-time offer)."
    },
    {
      icon: FastForward,
      color: "bg-slate-500",
      textColor: "text-white",
      title: '"Try before you buy" leads to increased AE success rates.'
    },
    {
      icon: Shield,
      color: "bg-slate-400",
      textColor: "text-white",
      title: "Optimize your defense against natural sales attrition."
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-medium text-foreground" data-testid="text-temp-to-perm-headline">
            Temp-to-Perm
          </h2>
          <div className="inline-block bg-primary/10 text-primary px-6 py-3 rounded-lg">
            <span className="text-lg font-medium">xDR transition to SDR or AE...</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-5 gap-0 rounded-xl overflow-hidden border border-border">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                className={`${benefit.color} ${benefit.textColor} p-8 border-r border-border last:border-r-0 flex flex-col items-center text-center`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                data-testid={`temp-to-perm-benefit-${index}`}
              >
                <div className="mb-6">
                  <Icon className="w-16 h-16 opacity-90" />
                </div>
                <div className="flex-1 space-y-2">
                  <p className="text-sm leading-relaxed font-medium">{benefit.title}</p>
                  {benefit.subtitle && (
                    <p className="text-xs opacity-75 italic">{benefit.subtitle}</p>
                  )}
                </div>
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
    <section className="py-20 px-8">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-medium text-foreground mb-4" data-testid="text-cta-headline">
            Ready to transform your sales development?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let's discuss how our proven process can deliver results for your organization.
          </p>
          <Link href="/contact">
            <Button size="lg" data-testid="button-schedule-consultation">
              Schedule a Consultation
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
