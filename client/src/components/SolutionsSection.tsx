import { Eye, TrendingUp, Navigation, Sparkles, Zap, Target } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function SolutionsSection() {
  const solutionsRef = useRef(null);
  const isInView = useInView(solutionsRef, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const solutions = [
    {
      icon: Eye,
      hoverIcon: Sparkles,
      title: "See It All",
      description: "Gain 100% visibility across your go-to-market efforts. Every lead dispositioned. Every action tracked.",
      color: "from-blue-500 to-cyan-500",
      particles: 8
    },
    {
      icon: TrendingUp,
      hoverIcon: Zap,
      title: "Spot the Patterns",
      description: "Uncover the plays, behaviors, and disciplines that consistently convert or block progress.",
      color: "from-green-500 to-emerald-500",
      particles: 6
    },
    {
      icon: Navigation,
      hoverIcon: Target,
      title: "Steer the GTM",
      description: "Direct people, processes, and investment where they matter most so pipeline turns into predictable revenue.",
      color: "from-orange-500 to-red-500",
      particles: 10
    }
  ];

  const handleMouseMove = (event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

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
            className="space-y-8 relative"
            onMouseMove={handleMouseMove}
          >
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-primary/20 rounded-full"
                  initial={{ 
                    x: Math.random() * 1000, 
                    y: Math.random() * 600,
                    scale: 0 
                  }}
                  animate={isInView ? {
                    y: [null, Math.random() * 600 - 50],
                    scale: [0, 1, 0],
                    opacity: [0, 0.6, 0]
                  } : {}}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>

            <motion.h3 
              className="text-2xl font-medium text-foreground relative z-10" 
              data-testid="text-our-solutions"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.span
                initial={{ backgroundSize: "0% 100%" }}
                animate={isInView ? { backgroundSize: "100% 100%" } : {}}
                transition={{ duration: 1.2, delay: 0.5 }}
                className="bg-gradient-to-r from-primary/20 to-primary/10 bg-no-repeat bg-left-bottom"
                style={{ backgroundImage: `linear-gradient(120deg, hsl(25 95% 53% / 0.3) 0%, transparent 100%)` }}
              >
                Our Solutions
              </motion.span>
            </motion.h3>
            
            <div className="grid md:grid-cols-3 gap-8 relative z-10">
              {solutions.map((solution, index) => {
                const Icon = solution.icon;
                const HoverIcon = solution.hoverIcon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 80, scale: 0.8 }}
                    animate={isInView ? { 
                      opacity: 1, 
                      y: 0, 
                      scale: 1 
                    } : { 
                      opacity: 0, 
                      y: 80, 
                      scale: 0.8 
                    }}
                    transition={{ 
                      duration: 0.8, 
                      delay: index * 0.2, 
                      ease: [0.22, 1, 0.36, 1]
                    }}
                    whileHover={{ 
                      y: -10, 
                      scale: 1.05,
                      rotateY: 5,
                      transition: { duration: 0.3, ease: "easeOut" } 
                    }}
                    onHoverStart={() => setHoveredCard(index)}
                    onHoverEnd={() => setHoveredCard(null)}
                    className="group cursor-pointer perspective-1000"
                  >
                    <Card className="p-8 text-center space-y-6 h-full relative overflow-hidden border-0 bg-gradient-to-br from-background to-background/50 backdrop-blur-sm" data-testid={`card-solution-${index}`}>
                      {/* Floating Particles */}
                      {hoveredCard === index && Array.from({ length: solution.particles }).map((_, i) => (
                        <motion.div
                          key={i}
                          className={`absolute w-1 h-1 bg-gradient-to-r ${solution.color} rounded-full`}
                          initial={{ 
                            x: Math.random() * 300, 
                            y: Math.random() * 400,
                            scale: 0,
                            opacity: 0
                          }}
                          animate={{
                            y: [null, Math.random() * 400 - 50],
                            x: [null, Math.random() * 300 - 50],
                            scale: [0, 1, 0],
                            opacity: [0, 1, 0]
                          }}
                          transition={{
                            duration: 2 + Math.random(),
                            repeat: Infinity,
                            delay: Math.random() * 0.5,
                            ease: "easeInOut"
                          }}
                        />
                      ))}

                      {/* Dynamic Background Gradient */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${solution.color} opacity-0 group-hover:opacity-5`}
                        transition={{ duration: 0.5 }}
                      />

                      {/* Animated Border */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-r ${solution.color} opacity-0 group-hover:opacity-30`}
                        style={{
                          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                          maskComposite: "xor",
                          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                          WebkitMaskComposite: "xor",
                          padding: "2px"
                        }}
                        transition={{ duration: 0.3 }}
                      />

                      <div className="flex justify-center relative z-10">
                        <motion.div 
                          className="w-16 h-16 rounded-2xl flex items-center justify-center relative overflow-hidden"
                          style={{
                            background: `linear-gradient(135deg, hsl(25 95% 53% / 0.1), hsl(25 95% 53% / 0.05))`
                          }}
                          whileHover={{ 
                            scale: 1.2,
                            rotate: 10,
                            transition: { duration: 0.3 }
                          }}
                          animate={{
                            boxShadow: hoveredCard === index 
                              ? "0 0 30px hsl(25 95% 53% / 0.3)" 
                              : "0 0 0px hsl(25 95% 53% / 0)"
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          {/* Icon Morphing Animation */}
                          <motion.div className="relative">
                            <motion.div
                              initial={{ scale: 1, opacity: 1 }}
                              animate={{ 
                                scale: hoveredCard === index ? 0 : 1,
                                opacity: hoveredCard === index ? 0 : 1,
                                rotate: hoveredCard === index ? 180 : 0
                              }}
                              transition={{ duration: 0.2 }}
                              className="absolute inset-0 flex items-center justify-center"
                            >
                              <Icon className="w-8 h-8 text-primary" />
                            </motion.div>
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ 
                                scale: hoveredCard === index ? 1 : 0,
                                opacity: hoveredCard === index ? 1 : 0,
                                rotate: hoveredCard === index ? 0 : -180
                              }}
                              transition={{ duration: 0.2, delay: 0.1 }}
                              className="flex items-center justify-center"
                            >
                              <HoverIcon className={`w-8 h-8 bg-gradient-to-r ${solution.color} bg-clip-text text-transparent`} />
                            </motion.div>
                          </motion.div>
                        </motion.div>
                      </div>

                      <div className="space-y-4 relative z-10">
                        <motion.h4 
                          className="text-xl font-semibold text-foreground"
                          initial={{ opacity: 0, y: 20 }}
                          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                          transition={{ 
                            duration: 0.5, 
                            delay: index * 0.2 + 0.4 
                          }}
                          whileHover={{ 
                            scale: 1.05,
                            transition: { duration: 0.2 }
                          }}
                        >
                          <motion.span
                            animate={{
                              backgroundSize: hoveredCard === index ? "100% 100%" : "0% 100%"
                            }}
                            transition={{ duration: 0.3 }}
                            className={`bg-gradient-to-r ${solution.color} bg-clip-text text-transparent bg-no-repeat bg-left-bottom`}
                            style={{ 
                              backgroundImage: hoveredCard === index 
                                ? `linear-gradient(120deg, transparent 0%, transparent 100%)`
                                : undefined
                            }}
                          >
                            {solution.title}
                          </motion.span>
                        </motion.h4>
                        
                        <motion.p 
                          className="text-muted-foreground leading-relaxed"
                          initial={{ opacity: 0, y: 20 }}
                          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                          transition={{ 
                            duration: 0.5, 
                            delay: index * 0.2 + 0.6 
                          }}
                        >
                          {solution.description}
                        </motion.p>
                      </div>

                      {/* Pulse Effect on Hover */}
                      {hoveredCard === index && (
                        <motion.div
                          className={`absolute inset-0 bg-gradient-to-r ${solution.color} rounded-lg opacity-20`}
                          initial={{ scale: 1, opacity: 0.2 }}
                          animate={{ 
                            scale: [1, 1.05, 1],
                            opacity: [0.2, 0.1, 0.2]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      )}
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