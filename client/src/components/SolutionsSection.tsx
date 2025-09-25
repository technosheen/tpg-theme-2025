import { Eye, TrendingUp, Navigation } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function SolutionsSection() {
  const solutionsRef = useRef(null);
  const isInView = useInView(solutionsRef, { once: true, margin: "-100px" });

  const solutions = [
    {
      icon: Eye,
      title: "See It All",
      description: "Gain 100% visibility across your go-to-market efforts. Every lead dispositioned. Every action tracked."
    },
    {
      icon: TrendingUp,
      title: "Spot the Patterns",
      description: "Uncover the plays, behaviors, and disciplines that consistently convert or block progress."
    },
    {
      icon: Navigation,
      title: "Steer the GTM",
      description: "Direct people, processes, and investment where they matter most so pipeline turns into predictable revenue."
    }
  ];

  return (
    <section id="solutions" className="py-24 px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-16">
          <div className="space-y-6">
            <h2 className="text-4xl font-medium text-foreground" data-testid="text-solutions-headline">
              Get to Know TPG
            </h2>
            <div className="space-y-4">
              <h3 className="text-xl font-medium text-foreground" data-testid="text-solutions-subheading">
                The headaches we eliminate
              </h3>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-solutions-description">
                Missed forecasts. Leads with no owner. Marketing ROI you can't prove. Pipeline that looks healthy but leaks everywhere.
              </p>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                These are the issues that drive CROs, CMOs, and PE operating partners crazy—and they all stem from the same root cause: a go-to-market engine you can't fully see or steer.
              </p>
            </div>
          </div>

          <motion.div 
            ref={solutionsRef}
            className="space-y-8"
          >
            <motion.h3 
              className="text-2xl font-medium text-foreground" 
              data-testid="text-our-solutions"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              Our Solutions
            </motion.h3>
            <div className="grid md:grid-cols-3 gap-8">
              {solutions.map((solution, index) => {
                const Icon = solution.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                    animate={isInView ? { 
                      opacity: 1, 
                      y: 0, 
                      scale: 1 
                    } : { 
                      opacity: 0, 
                      y: 50, 
                      scale: 0.95 
                    }}
                    transition={{ 
                      duration: 0.6, 
                      delay: index * 0.2, 
                      ease: "easeOut" 
                    }}
                    whileHover={{ 
                      y: -5, 
                      scale: 1.02,
                      transition: { duration: 0.2 } 
                    }}
                    className="group"
                  >
                    <Card className="p-8 text-center space-y-6 hover-elevate h-full" data-testid={`card-solution-${index}`}>
                      <div className="flex justify-center">
                        <motion.div 
                          className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center relative overflow-hidden"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/30 opacity-0 group-hover:opacity-100"
                            transition={{ duration: 0.3 }}
                          />
                          <motion.div
                            initial={{ rotate: 0 }}
                            animate={{ rotate: isInView ? 360 : 0 }}
                            transition={{ 
                              duration: 0.8, 
                              delay: index * 0.2 + 0.3,
                              ease: "easeInOut"
                            }}
                          >
                            <Icon className="w-6 h-6 text-primary relative z-10" />
                          </motion.div>
                        </motion.div>
                      </div>
                      <div className="space-y-3">
                        <motion.h4 
                          className="text-xl font-medium text-foreground"
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                          transition={{ 
                            duration: 0.4, 
                            delay: index * 0.2 + 0.4 
                          }}
                        >
                          {solution.title}
                        </motion.h4>
                        <motion.p 
                          className="text-muted-foreground leading-relaxed"
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                          transition={{ 
                            duration: 0.4, 
                            delay: index * 0.2 + 0.6 
                          }}
                        >
                          {solution.description}
                        </motion.p>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}