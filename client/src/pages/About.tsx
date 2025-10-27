import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "wouter";
import { 
  ArrowRight,
  Brain,
  Users,
  TrendingUp,
  Shield,
  Cloud,
  Cpu,
  HeartPulse,
  Building2,
  Award,
  Zap
} from "lucide-react";
import kenJisserPhoto from "@assets/67c9a3eae8d88f6dfb76d8d2_ken-jisser_1761568715977.webp";

function AboutHero() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-32 px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-background pointer-events-none" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Award className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">Inc. 5000 • 5 Consecutive Years</span>
            </div>
            <h1 className="text-5xl font-semibold text-foreground" data-testid="text-about-hero-headline">
              From 3 People in 2 Garages to 500-Person Revenue Engine in 8 Years
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed" data-testid="text-about-hero-description">
              The Pipeline Group is the premier SDR-as-a-Service partner for scaling B2B technology companies. We've built what others couldn't: an AI-augmented sales development operation that consistently delivers 3.5x ROI without the cost, complexity, or chaos of in-house SDR teams.
            </p>
            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-4xl font-bold text-primary" data-testid="metric-clients">125+</div>
                <div className="text-sm text-muted-foreground">Clients</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-4xl font-bold text-primary" data-testid="metric-team">500+</div>
                <div className="text-sm text-muted-foreground">Team Members</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-4xl font-bold text-primary" data-testid="metric-roi">3.5x</div>
                <div className="text-sm text-muted-foreground">Average ROI</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-orange-500/5">
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-2">2017</div>
                    <div className="text-3xl font-bold text-foreground">3 People</div>
                    <div className="text-base text-muted-foreground mt-1">2 Garages</div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </div>
            </Card>

            <div className="flex items-center justify-center py-4">
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>

            <Card className="p-8 bg-gradient-to-br from-primary/10 to-orange-500/10">
              <div className="space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-medium text-muted-foreground mb-2">2025</div>
                    <div className="text-3xl font-bold text-foreground">500+ Team</div>
                    <div className="text-base text-muted-foreground mt-1">125+ Clients</div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-primary/20">
              <div className="flex items-center gap-4">
                <Award className="w-8 h-8 text-primary" />
                <div>
                  <div className="text-sm font-semibold text-foreground">Inc. 5000</div>
                  <div className="text-sm text-muted-foreground">5 Consecutive Years</div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DifferentiatorsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const differentiators = [
    {
      icon: Brain,
      title: "AI That Amplifies Human Performance",
      description: "Our proprietary AI dialer and propensity models don't replace SDRs—they make them unstoppable. By analyzing 28+ data sources in real-time, we identify high-intent accounts and connect reps to decision-makers 9x faster than traditional methods.",
      highlight: "Less dialing. More conversations. Better results."
    },
    {
      icon: Users,
      title: "Elite SDRs, Zero Management Overhead",
      description: "Full-time, battle-tested reps aligned to your ICP and driving pipeline within 30 days.",
      highlight: "No hiring. No turnover. No ramp time."
    },
    {
      icon: TrendingUp,
      title: "Relentless Optimization",
      description: "Every interaction feeds our AI engine. Every campaign gets sharper. Every week, performance improves—automatically.",
      highlight: "Continuous improvement at scale."
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-4 mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-medium text-foreground" data-testid="text-differentiators-headline">
            What Makes Us Different
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {differentiators.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                data-testid={`differentiator-${index}`}
              >
                <Card className="p-8 h-full flex flex-col hover-elevate">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{item.title}</h3>
                  <p className="text-base text-muted-foreground leading-relaxed mb-6 flex-1">
                    {item.description}
                  </p>
                  <div className="pt-4 border-t">
                    <p className="text-sm text-foreground font-medium">
                      {item.highlight}
                    </p>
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

function IndustriesSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const industries = [
    { icon: Shield, name: "Cybersecurity & Data Protection" },
    { icon: Cloud, name: "IT Infrastructure & Cloud Services" },
    { icon: Cpu, name: "Industrial Software & IoT" },
    { icon: HeartPulse, name: "Healthcare Technology & Life Sciences" },
    { icon: Building2, name: "Specialty Consulting & Risk Management" },
    { icon: Award, name: "Public Sector (Federal, State, Local & K-12)" }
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
          <h2 className="text-5xl font-medium text-foreground" data-testid="text-industries-headline">
            Industries We Serve
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                data-testid={`industry-${index}`}
              >
                <Card className="p-6 flex items-center gap-4 hover-elevate">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="text-base font-medium text-foreground">
                    {industry.name}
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

function ResultsTestimonialSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-32 px-8 bg-gradient-to-br from-primary/5 to-background">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="text-center space-y-6 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-5xl font-medium text-foreground" data-testid="text-results-headline">
            The Results Speak
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Card className="bg-card p-12 max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="text-primary/20 text-6xl font-serif leading-none">"</div>
              <blockquote className="text-2xl text-foreground leading-relaxed -mt-4" data-testid="text-testimonial-quote">
                Every dollar we invest in The Pipeline Group turns into three. Finding the right people is the single biggest problem in business today.
              </blockquote>
              <div className="flex items-center gap-4 pt-6 border-t">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-xl font-bold text-primary">RD</span>
                </div>
                <div>
                  <div className="font-semibold text-foreground text-lg">Rhon Daguro</div>
                  <div className="text-muted-foreground">CEO, AuthID</div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        <motion.div
          className="flex items-center justify-center gap-12 mt-16"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="text-center">
            <div className="text-5xl font-bold bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">3.5x</div>
            <div className="text-sm text-muted-foreground mt-2">ROI</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">9x</div>
            <div className="text-sm text-muted-foreground mt-2">More Activity</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">Zero</div>
            <div className="text-sm text-muted-foreground mt-2">SDR Headaches</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FounderSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-32 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-medium text-foreground" data-testid="text-founder-headline">
            Our Founder
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
            className="space-y-8 text-base text-muted-foreground leading-relaxed"
          >
            <p>
              Ken Jisser didn't set out to build just another outsourced sales company. He set out to solve the most expensive, frustrating problem in B2B sales: why outbound prospecting fails most companies, most of the time.
            </p>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-foreground">The Breakthrough</h4>
              <p>
                In 2017, Ken had a contrarian insight: the future of sales development wasn't choosing between human reps or AI—it was building AI that makes human reps superhuman. While others debated automation versus personalization, Ken built both into a single engine.
              </p>
              <p>
                He developed TPG's proprietary AI dialer and propensity scoring platform—technology that analyzes firmographic, technographic, and behavioral signals across 28+ data sources to identify who's ready to buy and connects SDRs to those decision-makers at precisely the right moment.
              </p>
            </div>

            <Card className="bg-primary/5 border-l-4 border-primary p-6">
              <p className="text-foreground font-medium">
                The result? SDRs who spend less time dialing dead air and more time having conversations that convert.
              </p>
            </Card>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-foreground">From Garage to Growth Machine</h4>
              <p>
                Ken started TPG with 3 people working out of 2 garages. Eight years later, The Pipeline Group is a 500-person operation serving 125+ B2B technology clients and recognized on the Inc. 5000 fastest-growing companies list for five consecutive years.
              </p>
              <p>
                That growth wasn't luck. It was the compounding effect of a simple principle: invest relentlessly in technology that makes people better, not technology that replaces them.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-foreground">Why This Matters</h4>
              <p>
                Ken's vision for TPG has always been bigger than pipeline generation. It's about proving that AI and human intelligence can create something neither could achieve alone—a repeatable, scalable, predictable revenue engine that actually works.
              </p>
              <p>
                Today, that vision powers millions in pipeline for companies who bet on building revenue the right way: with precision, with people, and with technology that never stops learning.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:sticky lg:top-24"
          >
            <Card className="p-8 space-y-6">
              <img 
                src={kenJisserPhoto} 
                alt="Ken Jisser, Founder & CEO of The Pipeline Group"
                className="w-full aspect-square object-cover rounded-lg"
              />
              <div className="space-y-2">
                <h3 className="text-2xl font-semibold text-foreground">Ken Jisser</h3>
                <p className="text-base text-muted-foreground">Founder & CEO</p>
              </div>
              <div className="pt-6 border-t">
                <blockquote className="text-base text-foreground italic leading-relaxed">
                  "The future of sales development isn't choosing between human reps or AI—it's building AI that makes human reps superhuman."
                </blockquote>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function LeadershipSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const leaders = [
    {
      initials: "EL",
      name: "Eugene Larkin",
      title: "Chief Technology Officer",
      tagline: "Building the AI that makes SDRs unstoppable.",
      description: "Eugene brings 30+ years of technology leadership scaling PE-backed startups, and he's applying every lesson to TPG's AI infrastructure. He's the architect behind our proprietary AI dialer and propensity scoring platform that analyzes 28+ data sources in real-time to connect SDRs with ready-to-buy decision-makers.",
      insight: "While others talk about AI, Eugene ships it. His focus: building technology that doesn't replace human SDRs, it makes them superhuman. Under his leadership, TPG's tech stack is becoming the competitive moat that drives our 3.5x ROI and 9x performance advantage.",
      drive: "Proving that the best technology amplifies people, not replaces them.",
      color: "from-blue-600 to-blue-700"
    },
    {
      initials: "VS",
      name: "Vigan Sejdiu",
      title: "Chief Operating Officer",
      tagline: "Scaling excellence!",
      description: "Vigan is the reason TPG delivers consistent results whether you're working with SDRs in North America, EMEA, or APAC. As COO, he orchestrates global operations, quality control, and team performance across our organization.",
      insight: "Before TPG, Vigan built his reputation scaling outbound pipeline for high-growth SaaS, cybersecurity, and enterprise tech companies. He brought that expertise to TPG and turned it into a repeatable system, one that ensures every client engagement delivers the same world-class experience, regardless of geography or industry vertical.",
      drive: "Building systems that scale excellence, not mediocrity.",
      color: "from-orange-600 to-orange-700"
    },
    {
      initials: "MM",
      name: "Marko Marais",
      title: "Chief Product Officer",
      tagline: "Turning data into decisions that drive pipeline.",
      description: "As CPO, he transforms millions of data points from 28+ data sources, calls, emails, and meetings into intelligence that continuously refines messaging, targeting, and timing across every client campaign.",
      insight: "With over a decade in tech and data analytics, Marko built TPG's feedback loop: every interaction feeds our AI engine, every campaign gets sharper, every week performance improves. It's not magic, it's systematic optimization at scale.",
      drive: "Making every data point count. Every conversation better. Every campaign smarter. Every TPG SDR more productive.",
      color: "from-slate-700 to-slate-800"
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
          <h2 className="text-5xl font-medium text-foreground" data-testid="text-leadership-headline">
            Leadership Team
          </h2>
          <p className="text-xl text-muted-foreground">The operators behind the engine.</p>
        </motion.div>

        <div className="space-y-12">
          {leaders.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              data-testid={`leader-${index}`}
            >
              <Card className="overflow-hidden hover-elevate">
                <div className="grid md:grid-cols-4 gap-0">
                  <div className={`bg-gradient-to-br ${leader.color} text-white p-8 flex flex-col items-center justify-center text-center`}>
                    <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center mb-6">
                      <span className="text-5xl font-bold">{leader.initials}</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{leader.name}</h3>
                    <p className="text-sm opacity-90 mb-4">{leader.title}</p>
                    <div className="w-12 h-1 bg-white/30 rounded-full" />
                  </div>
                  
                  <div className="md:col-span-3 p-8 space-y-6">
                    <div className="flex items-start gap-3">
                      <Zap className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <p className="text-xl font-semibold text-foreground">{leader.tagline}</p>
                    </div>
                    
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {leader.description}
                    </p>
                    
                    <p className="text-base text-muted-foreground leading-relaxed">
                      {leader.insight}
                    </p>
                    
                    <div className="bg-primary/5 border-l-4 border-primary pl-4 py-3">
                      <p className="text-sm font-semibold text-foreground">
                        What drives {leader.name.split(' ')[0]}: <span className="font-normal text-muted-foreground">{leader.drive}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <p className="text-lg text-muted-foreground italic">
            This is the team that turned 3 people in 2 garages into a 500+ person revenue engine covering 30+ countries and languages in 8 years.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function AboutCTA() {
  return (
    <section className="py-32 px-8 bg-gradient-to-br from-primary/10 via-background to-background">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="text-5xl font-medium text-foreground" data-testid="text-about-cta-headline">
            Ready to see what AI-augmented SDRs can do for your pipeline?
          </h2>
          <Link href="/contact">
            <Button size="lg" data-testid="button-get-started">
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <AboutHero />
        <DifferentiatorsSection />
        <IndustriesSection />
        <ResultsTestimonialSection />
        <FounderSection />
        <LeadershipSection />
        <AboutCTA />
      </main>
    </div>
  );
}
