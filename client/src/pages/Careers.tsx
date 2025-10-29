import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import {
  TrendingUp,
  Rocket,
  Users,
  Laptop,
  Heart,
  Target,
  Lightbulb,
  Handshake,
  CheckCircle2
} from "lucide-react";

function CareersHero() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="pt-24 pb-20 px-8 bg-gradient-to-br from-primary/5 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Rocket className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">100% Remote • Fast-Track Growth • Elite Talent & Technology</span>
            </div>
            <h1 className="text-5xl font-bold text-foreground leading-tight">
              Build Revenue.<br />Build Your Future.
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Join the team revolutionizing B2B pipeline generation with AI-powered strategies and proven processes. At The Pipeline Group (TPG), we help PE-backed and high-growth companies build scalable, predictable pipeline through our SDR-as-a-Service model—and create extraordinary careers for ambitious revenue professionals.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" asChild data-testid="button-view-positions">
                <a href="#positions">View Open Positions</a>
              </Button>
              <Button size="lg" variant="outline" asChild data-testid="button-meet-team">
                <a href="#team">Meet Our Team</a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <Card className="p-8 bg-card/50 backdrop-blur">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">10+ years</h3>
                    <p className="text-sm text-muted-foreground">Process enhancements</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">100+ partnerships</h3>
                    <p className="text-sm text-muted-foreground">Active client relationships</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground">3.5X ROI</h3>
                    <p className="text-sm text-muted-foreground">Average client return</p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function WhyTPGSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const benefits = [
    {
      icon: Target,
      title: "Drive Real Impact",
      description: "Your work directly generates millions in pipeline for leading PE-backed companies and B2B innovators. See your strategies translate into revenue through our data-driven SDR-as-a-Service model that delivers 3.5X ROI for our clients."
    },
    {
      icon: Rocket,
      title: "Accelerate Your Career",
      description: "Promoted on impact, not tenure. High performers advance in 12-18 months vs. the industry average of 2-3 years. Through TPG University, you'll fast-track your learning with structured onboarding, industry-specific training, and continuous skill development that cuts ramp time drastically."
    },
    {
      icon: Users,
      title: "Work With the Best",
      description: "Join a team that combines elite SDR talent with cutting-edge technology. Access proven methodologies, data partnerships, and real-time analytics that give you an unfair advantage in the market."
    },
    {
      icon: Laptop,
      title: "Live Your Life",
      description: "Remote-first with true flexibility. Work from anywhere in the US with a culture that values sustainable performance, continuous learning, and work-life balance."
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
            Why The Pipeline Group?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl">
            We're not another sales outsourcing firm. With 10+ years of process enhancements, 25+ data partners, and 100+ active partnerships, we've built the proven system for predictable revenue growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              data-testid={`benefit-${index}`}
            >
              <Card className="p-8 h-full hover-elevate">
                <benefit.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-2xl font-semibold text-foreground mb-3">
                  {benefit.title}
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CultureSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const values = [
    {
      icon: Lightbulb,
      title: "Curious",
      description: "We question assumptions, dig into data, and experiment constantly. Your ideas aren't just welcome, they're expected."
    },
    {
      icon: Handshake,
      title: "Collaborative",
      description: "Zero silos. Zero egos. The best idea wins, regardless of title. We succeed as a team."
    },
    {
      icon: Heart,
      title: "Client-Obsessed",
      description: "Every decision starts with client impact. Their pipeline goals become our mission."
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
          <h2 className="text-4xl font-bold text-foreground mb-4">Our Culture</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              data-testid={`value-${index}`}
            >
              <Card className="p-8 h-full text-center">
                <value.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-foreground mb-3">
                  {value.title}
                </h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function OpenPositionsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} id="positions" className="py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-4xl font-bold text-foreground mb-4">Open Positions</h2>
          <p className="text-lg text-muted-foreground">
            All roles are remote-first with competitive compensation, performance bonuses, and equity opportunities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="p-8 hover-elevate">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-semibold text-foreground">
                    Sales Development Representative (SDR)
                  </h3>
                  <Badge variant="secondary">Remote</Badge>
                </div>
                <p className="text-base text-muted-foreground">
                  Drive qualified pipeline using AI-powered targeting and proven methodologies. Perfect for launching or accelerating your sales career.
                </p>
              </div>
              <Button size="lg" className="md:self-start" asChild data-testid="button-apply-sdr">
                <a href="https://app.trinethire.com/companies/39658-the-pipeline-group-inc/jobs" target="_blank" rel="noopener noreferrer">
                  Apply for SDR Role
                </a>
              </Button>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="text-base text-muted-foreground mb-4">
            Don't see your perfect fit? We're always looking for exceptional talent.
          </p>
          <Button variant="outline" size="lg" asChild data-testid="button-submit-resume">
            <a href="https://app.trinethire.com/companies/39658-the-pipeline-group-inc/jobs" target="_blank" rel="noopener noreferrer">
              View All Openings
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const benefits = [
    "Comprehensive healthcare from day one",
    "Flexible time off to recharge and maintain peak performance",
    "Professional development support and continuous learning opportunities",
    "Remote-first culture with the tools and technology you need to succeed",
    "Performance-based incentives that reward your impact",
    "Team connection through regular offsites and celebrations"
  ];

  const qualifications = [
    "Results-driven - Measure success in outcomes, not activities",
    "Curious & coachable - Love data, welcome feedback, pivot quickly",
    "Tech-savvy - Comfortable with CRMs and excited about AI tools",
    "Strong communicator - Build relationships and write emails that get responses",
    "Self-motivated - Thrive in remote environments without micromanagement"
  ];

  return (
    <section ref={sectionRef} className="py-20 px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-8">Benefits</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We offer competitive compensation and a comprehensive benefits package designed to support high performers:
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3" data-testid={`benefit-item-${index}`}>
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-base text-foreground">{benefit}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-foreground mb-8">What We're Looking For</h2>
            <div className="space-y-4">
              {qualifications.map((qual, index) => (
                <div key={index} className="flex items-start gap-3" data-testid={`qualification-${index}`}>
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-base text-foreground">{qual}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} id="team" className="py-20 px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
        >
          <Card className="p-12 text-center bg-gradient-to-br from-primary/5 to-background">
            <h2 className="text-4xl font-bold text-foreground mb-6">
              Ready to Join Us?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              We make decisions fast. Submit your application and our team will review it within 48 hours. For the right candidates, you could be in conversations with our leadership team within days.
            </p>
            <div className="flex justify-center">
              <Button size="lg" asChild data-testid="button-apply-now">
                <a href="https://app.trinethire.com/companies/39658-the-pipeline-group-inc/jobs" target="_blank" rel="noopener noreferrer">
                  View Open Positions
                </a>
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-8">
              The Pipeline Group | Building Predictable Revenue | Equal Opportunity Employer
            </p>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

export default function Careers() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <CareersHero />
      <WhyTPGSection />
      <CultureSection />
      <OpenPositionsSection />
      <BenefitsSection />
      <CTASection />
    </div>
  );
}
