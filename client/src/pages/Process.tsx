import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  ChevronDown
} from "lucide-react";

function ProcessHero() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="pt-24 pb-20 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto space-y-6"
        >
          <h1 className="text-5xl font-bold text-foreground leading-tight">
            Our Process
          </h1>
          <p className="text-2xl text-foreground font-medium">
            Predictable pipeline is never an accident
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto">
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
      <IcebergSection />
      <AboveSurfaceSection />
      <BelowSurfaceSection />
      <MiddleDepthSection />
      <DeepCoreSection />
      <HowItWorksSection />
      <ProcessCTA />
    </div>
  );
}
