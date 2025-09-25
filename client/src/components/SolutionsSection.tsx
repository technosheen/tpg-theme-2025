import { Eye, TrendingUp, Navigation, Sparkles, Zap, Target, ArrowRight, ChevronRight } from "lucide-react";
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

  const processSteps = [
    {
      step: "01",
      icon: Eye,
      hoverIcon: Sparkles,
      title: "See It All",
      description: "Gain 100% visibility across your go-to-market efforts. Every lead dispositioned. Every action tracked.",
      detail: "Complete data capture across all touchpoints",
      color: "from-blue-500 to-cyan-500",
      particles: 8
    },
    {
      step: "02",
      icon: TrendingUp,
      hoverIcon: Zap,
      title: "Spot the Patterns",
      description: "Uncover the plays, behaviors, and disciplines that consistently convert or block progress.",
      detail: "AI-powered pattern recognition and insights",
      color: "from-green-500 to-emerald-500",
      particles: 6
    },
    {
      step: "03",
      icon: Navigation,
      hoverIcon: Target,
      title: "Steer the GTM",
      description: "Direct people, processes, and investment where they matter most so pipeline turns into predictable revenue.",
      detail: "Data-driven optimization and resource allocation",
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
                Our Process
              </motion.span>
            </motion.h3>
            
            {/* Process Flow Subtitle */}
            <motion.p 
              className="text-muted-foreground text-center max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            >
              A systematic approach to transforming your go-to-market engine into a predictable revenue machine
            </motion.p>
            
            {/* Process Flow Layout */}
            <div className="relative z-10">
              {/* Desktop Process Flow */}
              <div className="hidden md:flex items-center justify-center space-x-8 lg:space-x-16">
                {processSteps.map((step, index) => {
                  const Icon = step.icon;
                  const HoverIcon = step.hoverIcon;
                  const isLastStep = index === processSteps.length - 1;
                  
                  return (
                    <div key={index} className="flex items-center">
                      {/* Process Step Card */}
                      <motion.div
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
                          delay: index * 0.3, 
                          ease: [0.22, 1, 0.36, 1]
                        }}
                        whileHover={{ 
                          y: -10, 
                          scale: 1.05,
                          transition: { duration: 0.3, ease: "easeOut" } 
                        }}
                        onHoverStart={() => setHoveredCard(index)}
                        onHoverEnd={() => setHoveredCard(null)}
                        className="group cursor-pointer relative"
                      >
                        <Card className="w-80 p-8 text-center space-y-6 relative overflow-hidden border-0 bg-gradient-to-br from-background to-background/50 backdrop-blur-sm" data-testid={`card-solution-${index}`}>
                          {/* Step Number Badge */}
                          <motion.div 
                            className="absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg z-10"
                            style={{ background: `linear-gradient(135deg, hsl(25 95% 53%), hsl(25 95% 43%))` }}
                            initial={{ scale: 0, rotate: -180 }}
                            animate={isInView ? { 
                              scale: 1, 
                              rotate: 0 
                            } : { 
                              scale: 0, 
                              rotate: -180 
                            }}
                            transition={{ 
                              duration: 0.6, 
                              delay: index * 0.3 + 0.2,
                              ease: "easeOut"
                            }}
                            whileHover={{ 
                              scale: 1.1,
                              boxShadow: "0 0 20px hsl(25 95% 53% / 0.5)"
                            }}
                          >
                            {step.step}
                          </motion.div>

                          {/* Floating Particles */}
                          {hoveredCard === index && Array.from({ length: step.particles }).map((_, i) => (
                            <motion.div
                              key={i}
                              className={`absolute w-1 h-1 bg-gradient-to-r ${step.color} rounded-full`}
                              initial={{ 
                                x: Math.random() * 320, 
                                y: Math.random() * 400,
                                scale: 0,
                                opacity: 0
                              }}
                              animate={{
                                y: [null, Math.random() * 400 - 50],
                                x: [null, Math.random() * 320 - 50],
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

                          {/* Dynamic Background */}
                          <motion.div
                            className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5`}
                            transition={{ duration: 0.5 }}
                          />

                          {/* Icon Container */}
                          <div className="flex justify-center relative z-10">
                            <motion.div 
                              className="w-20 h-20 rounded-2xl flex items-center justify-center relative overflow-hidden"
                              style={{
                                background: `linear-gradient(135deg, hsl(25 95% 53% / 0.1), hsl(25 95% 53% / 0.05))`
                              }}
                              whileHover={{ 
                                scale: 1.1,
                                rotate: 5,
                                transition: { duration: 0.3 }
                              }}
                              animate={{
                                boxShadow: hoveredCard === index 
                                  ? "0 0 30px hsl(25 95% 53% / 0.3)" 
                                  : "0 0 0px hsl(25 95% 53% / 0)"
                              }}
                              transition={{ duration: 0.3 }}
                            >
                              {/* Icon Morphing */}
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
                                  <Icon className="w-10 h-10 text-primary" />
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
                                  <HoverIcon className={`w-10 h-10 bg-gradient-to-r ${step.color} bg-clip-text text-transparent`} />
                                </motion.div>
                              </motion.div>
                            </motion.div>
                          </div>

                          {/* Content */}
                          <div className="space-y-4 relative z-10">
                            <motion.h4 
                              className="text-xl font-semibold text-foreground"
                              initial={{ opacity: 0, y: 20 }}
                              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                              transition={{ 
                                duration: 0.5, 
                                delay: index * 0.3 + 0.4 
                              }}
                            >
                              {step.title}
                            </motion.h4>
                            
                            <motion.p 
                              className="text-muted-foreground leading-relaxed text-sm"
                              initial={{ opacity: 0, y: 20 }}
                              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                              transition={{ 
                                duration: 0.5, 
                                delay: index * 0.3 + 0.6 
                              }}
                            >
                              {step.description}
                            </motion.p>

                            <motion.div
                              className={`text-xs font-medium bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}
                              initial={{ opacity: 0 }}
                              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                              transition={{ 
                                duration: 0.4, 
                                delay: index * 0.3 + 0.8 
                              }}
                            >
                              {step.detail}
                            </motion.div>
                          </div>
                        </Card>
                      </motion.div>

                      {/* Connecting Arrow (not for last step) */}
                      {!isLastStep && (
                        <motion.div 
                          className="flex items-center mx-4 lg:mx-8"
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={isInView ? { 
                            opacity: 1, 
                            scale: 1 
                          } : { 
                            opacity: 0, 
                            scale: 0.5 
                          }}
                          transition={{ 
                            duration: 0.6, 
                            delay: index * 0.3 + 0.5,
                            ease: "easeOut"
                          }}
                        >
                          <motion.div
                            animate={{
                              x: [0, 5, 0],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "easeInOut"
                            }}
                          >
                            <ArrowRight 
                              className="w-8 h-8 text-primary" 
                              style={{ color: 'hsl(25 95% 53%)' }}
                            />
                          </motion.div>
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Mobile Process Flow (Vertical) */}
              <div className="md:hidden space-y-8">
                {processSteps.map((step, index) => {
                  const Icon = step.icon;
                  const HoverIcon = step.hoverIcon;
                  const isLastStep = index === processSteps.length - 1;
                  
                  return (
                    <div key={index} className="relative">
                      {/* Process Step Card */}
                      <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={isInView ? { 
                          opacity: 1, 
                          y: 0, 
                          scale: 1 
                        } : { 
                          opacity: 0, 
                          y: 50, 
                          scale: 0.9 
                        }}
                        transition={{ 
                          duration: 0.8, 
                          delay: index * 0.2, 
                          ease: [0.22, 1, 0.36, 1]
                        }}
                        onHoverStart={() => setHoveredCard(index)}
                        onHoverEnd={() => setHoveredCard(null)}
                        className="group cursor-pointer relative"
                      >
                        <Card className="p-6 text-center space-y-4 relative overflow-hidden border-0 bg-gradient-to-br from-background to-background/50 backdrop-blur-sm" data-testid={`card-solution-mobile-${index}`}>
                          {/* Step Number Badge */}
                          <motion.div 
                            className="absolute -top-3 -left-3 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm z-10"
                            style={{ background: `linear-gradient(135deg, hsl(25 95% 53%), hsl(25 95% 43%))` }}
                            initial={{ scale: 0 }}
                            animate={isInView ? { scale: 1 } : { scale: 0 }}
                            transition={{ 
                              duration: 0.5, 
                              delay: index * 0.2 + 0.2 
                            }}
                          >
                            {step.step}
                          </motion.div>

                          <div className="flex justify-center">
                            <motion.div 
                              className="w-16 h-16 rounded-xl flex items-center justify-center"
                              style={{
                                background: `linear-gradient(135deg, hsl(25 95% 53% / 0.1), hsl(25 95% 53% / 0.05))`
                              }}
                            >
                              <Icon className="w-8 h-8 text-primary" />
                            </motion.div>
                          </div>

                          <div className="space-y-3">
                            <h4 className="text-lg font-semibold text-foreground">
                              {step.title}
                            </h4>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </Card>
                      </motion.div>

                      {/* Connecting Line (not for last step) */}
                      {!isLastStep && (
                        <motion.div 
                          className="flex justify-center py-4"
                          initial={{ opacity: 0, scaleY: 0 }}
                          animate={isInView ? { 
                            opacity: 1, 
                            scaleY: 1 
                          } : { 
                            opacity: 0, 
                            scaleY: 0 
                          }}
                          transition={{ 
                            duration: 0.5, 
                            delay: index * 0.2 + 0.3 
                          }}
                        >
                          <ChevronRight 
                            className="w-6 h-6 text-primary rotate-90" 
                            style={{ color: 'hsl(25 95% 53%)' }}
                          />
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}