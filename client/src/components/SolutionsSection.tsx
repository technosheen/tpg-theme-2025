import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function SolutionsSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const timelineSteps = [
    {
      label: "Step 1",
      title: "See It All",
      description: "Gain 100% visibility across your go-to-market efforts. Every lead dispositioned. Every action tracked.",
      items: [
        "Complete data capture across all touchpoints",
        "Real-time tracking of every interaction",
        "Full attribution across the customer journey"
      ]
    },
    {
      label: "Step 2",
      title: "Spot the Patterns",
      description: "Uncover the plays, behaviors, and disciplines that consistently convert or block progress.",
      items: [
        "AI-powered pattern recognition",
        "Identify what's working and what's not",
        "Surface hidden opportunities and blockers"
      ]
    },
    {
      label: "Step 3",
      title: "Steer the GTM",
      description: "Direct people, processes, and investment where they matter most so pipeline turns into predictable revenue.",
      items: [
        "Data-driven optimization",
        "Strategic resource allocation",
        "Predictable revenue outcomes"
      ]
    }
  ];


  return (
    <section ref={sectionRef} className="py-24 px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-medium text-foreground max-w-3xl mx-auto mb-4" data-testid="text-timeline-headline">
            Our Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A systematic approach to transforming your go-to-market engine into a predictable revenue machine
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="mt-16 mb-20">
          {/* Timeline Labels */}
          <div className="flex justify-between items-center mb-8 px-12">
            {timelineSteps.map((step, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: -10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="text-sm font-medium text-foreground px-4 py-2 bg-background border border-border rounded-full inline-block">
                  {step.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Timeline Line with Dots */}
          <div className="relative mb-16">
            {/* Line */}
            <motion.div
              className="absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2"
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              style={{ transformOrigin: 'left' }}
            />

            {/* Dots */}
            <div className="relative flex justify-between px-12">
              {timelineSteps.map((_, index) => (
                <motion.div
                  key={index}
                  className="w-3 h-3 bg-muted-foreground rounded-full relative z-10"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                />
              ))}
            </div>
          </div>

          {/* Timeline Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {timelineSteps.map((step, index) => (
              <motion.div
                key={index}
                className="bg-card border border-border rounded-lg p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                data-testid={`timeline-card-${index}`}
              >
                <h3 className="text-xl font-medium text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{step.description}</p>
                <div className="space-y-3">
                  {step.items.map((item, itemIndex) => (
                    <motion.div
                      key={itemIndex}
                      className="flex items-start gap-3"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                      transition={{ duration: 0.3, delay: 0.8 + index * 0.1 + itemIndex * 0.05 }}
                    >
                      <Check className="w-5 h-5 text-muted-foreground mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground leading-relaxed">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}