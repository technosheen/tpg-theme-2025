import { Eye, TrendingUp, Navigation, Sparkles, Zap, Target, ArrowRight, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

export default function SolutionsSection() {
  const solutionsRef = useRef(null);
  const isInView = useInView(solutionsRef, { once: true, margin: "-100px" });
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [showDataFlow, setShowDataFlow] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Auto-cycle through steps with creative animations
  useEffect(() => {
    if (!isInView) return;
    
    const sequence = async () => {
      // Initial delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Step 1: Data Collection
      setActiveStep(1);
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Show data flowing to step 2
      setShowDataFlow(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Step 2: Pattern Recognition
      setActiveStep(2);
      setShowDataFlow(false);
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Show insights flowing to step 3
      setShowDataFlow(true);
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Step 3: GTM Steering
      setActiveStep(3);
      setShowDataFlow(false);
      await new Promise(resolve => setTimeout(resolve, 2500));
      
      // Reset and loop
      setActiveStep(0);
      await new Promise(resolve => setTimeout(resolve, 1500));
    };
    
    const runSequence = () => {
      sequence().then(() => {
        runSequence(); // Loop
      });
    };
    
    runSequence();
  }, [isInView]);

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
            
            {/* Creative Animated Process Flow */}
            <div className="relative z-10 min-h-[600px] flex items-center justify-center">
              {/* Process Flow Container */}
              <div className="relative w-full max-w-5xl">
                {/* Timeline Base */}
                <motion.div 
                  className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-muted to-muted/50 rounded-full transform -translate-y-1/2"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 1, delay: 0.5 }}
                />

                {/* Progress Indicator */}
                <motion.div 
                  className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-primary to-primary/80 rounded-full transform -translate-y-1/2 z-10"
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { 
                    scaleX: activeStep === 0 ? 0 : 
                           activeStep === 1 ? 0.33 : 
                           activeStep === 2 ? 0.66 : 1 
                  } : { scaleX: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />

                {/* Process Steps */}
                <div className="flex justify-between items-center relative z-20">
                  {processSteps.map((step, index) => {
                    const stepNumber = index + 1;
                    const Icon = step.icon;
                    const HoverIcon = step.hoverIcon;
                    const isActive = activeStep === stepNumber;
                    const isCompleted = activeStep > stepNumber;
                    const isUpcoming = activeStep < stepNumber;

                    return (
                      <div key={index} className="flex flex-col items-center relative">
                        {/* Step Node */}
                        <motion.div
                          className="relative mb-8"
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={isInView ? { 
                            scale: isActive ? 1.2 : 1, 
                            opacity: 1 
                          } : { scale: 0.8, opacity: 0 }}
                          transition={{ 
                            duration: 0.6, 
                            delay: index * 0.2,
                            type: "spring",
                            stiffness: 200
                          }}
                        >
                          {/* Pulsing Ring for Active Step */}
                          {isActive && (
                            <motion.div
                              className="absolute inset-0 rounded-full"
                              style={{ 
                                background: `linear-gradient(135deg, ${step.color.replace('from-', '').replace(' to-', ', ')})`,
                                filter: 'blur(8px)'
                              }}
                              animate={{
                                scale: [1, 1.3, 1],
                                opacity: [0.3, 0.7, 0.3]
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut"
                              }}
                            />
                          )}

                          {/* Step Circle */}
                          <motion.div
                            className="w-24 h-24 rounded-full flex items-center justify-center relative z-10 border-4"
                            style={{
                              background: isActive ? 
                                `linear-gradient(135deg, ${step.color.replace('from-', '').replace(' to-', ', ')})` :
                                isCompleted ? 
                                `linear-gradient(135deg, hsl(25 95% 53%), hsl(25 95% 43%))` :
                                'hsl(var(--muted))',
                              borderColor: isActive ? 'white' : isCompleted ? 'hsl(25 95% 53%)' : 'hsl(var(--border))'
                            }}
                            animate={{
                              boxShadow: isActive ? 
                                '0 0 40px hsl(25 95% 53% / 0.5)' : 
                                '0 0 0px hsl(25 95% 53% / 0)'
                            }}
                            transition={{ duration: 0.4 }}
                          >
                            {/* Step Number Badge */}
                            <motion.div 
                              className="absolute -top-2 -right-2 w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm z-20"
                              style={{ 
                                background: `linear-gradient(135deg, hsl(25 95% 53%), hsl(25 95% 43%))`,
                                boxShadow: isActive ? '0 0 20px hsl(25 95% 53% / 0.6)' : 'none'
                              }}
                              animate={{
                                scale: isActive ? 1.1 : 1,
                                rotate: isActive ? 360 : 0
                              }}
                              transition={{ duration: 0.6 }}
                            >
                              {step.step}
                            </motion.div>

                            {/* Icon */}
                            <motion.div
                              animate={{
                                scale: isActive ? 1.1 : 1,
                                rotate: isActive ? [0, 10, -10, 0] : 0
                              }}
                              transition={{ 
                                scale: { duration: 0.3 },
                                rotate: { duration: 1, repeat: isActive ? Infinity : 0 }
                              }}
                            >
                              <Icon 
                                className="w-10 h-10"
                                style={{ 
                                  color: isActive || isCompleted ? 'white' : 'hsl(var(--muted-foreground))'
                                }}
                              />
                            </motion.div>
                          </motion.div>

                          {/* Floating Particles for Active Step */}
                          {isActive && Array.from({ length: 12 }).map((_, i) => (
                            <motion.div
                              key={i}
                              className={`absolute w-2 h-2 bg-gradient-to-r ${step.color} rounded-full`}
                              initial={{ 
                                x: 0, 
                                y: 0,
                                scale: 0,
                                opacity: 0
                              }}
                              animate={{
                                x: Math.cos(i * 30 * Math.PI / 180) * (60 + Math.random() * 40),
                                y: Math.sin(i * 30 * Math.PI / 180) * (60 + Math.random() * 40),
                                scale: [0, 1, 0],
                                opacity: [0, 1, 0]
                              }}
                              transition={{
                                duration: 2 + Math.random(),
                                repeat: Infinity,
                                delay: Math.random() * 2,
                                ease: "easeInOut"
                              }}
                            />
                          ))}
                        </motion.div>

                        {/* Step Card */}
                        <motion.div
                          initial={{ opacity: 0, y: 30, scale: 0.9 }}
                          animate={{
                            opacity: isActive ? 1 : 0.4,
                            y: isActive ? 0 : 30,
                            scale: isActive ? 1 : 0.9
                          }}
                          transition={{ duration: 0.6, ease: "easeOut" }}
                          className="relative"
                        >
                          <Card className={`w-72 p-6 text-center space-y-4 relative overflow-hidden ${
                            isActive ? 'border-primary shadow-2xl' : 'border-muted'
                          }`} style={{
                            background: isActive ? 
                              `linear-gradient(135deg, ${step.color.replace('from-', '').replace(' to-', ', ')} / 0.05)` :
                              'hsl(var(--card))'
                          }}>
                            {/* Spotlight Effect for Active Step */}
                            {isActive && (
                              <motion.div
                                className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.5 }}
                              />
                            )}

                            <div className="relative z-10">
                              <motion.h4 
                                className="text-lg font-semibold"
                                style={{ 
                                  color: isActive ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))'
                                }}
                                animate={{
                                  scale: isActive ? 1.05 : 1
                                }}
                                transition={{ duration: 0.3 }}
                              >
                                {step.title}
                              </motion.h4>
                              
                              <motion.p 
                                className="text-sm leading-relaxed"
                                style={{ 
                                  color: isActive ? 'hsl(var(--muted-foreground))' : 'hsl(var(--muted-foreground))'
                                }}
                                animate={{
                                  opacity: isActive ? 1 : 0.6
                                }}
                                transition={{ duration: 0.3 }}
                              >
                                {step.description}
                              </motion.p>

                              <motion.div
                                className={`text-xs font-medium bg-gradient-to-r ${step.color} bg-clip-text text-transparent`}
                                animate={{
                                  opacity: isActive ? 1 : 0.4,
                                  scale: isActive ? 1 : 0.95
                                }}
                                transition={{ duration: 0.3 }}
                              >
                                {step.detail}
                              </motion.div>
                            </div>
                          </Card>
                        </motion.div>

                        {/* Data Flow Animation */}
                        {showDataFlow && index < processSteps.length - 1 && activeStep === stepNumber && (
                          <motion.div
                            className="absolute top-12 left-full w-32 h-1 overflow-hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.2 }}
                          >
                            {Array.from({ length: 8 }).map((_, i) => (
                              <motion.div
                                key={i}
                                className="absolute w-2 h-2 bg-primary rounded-full"
                                initial={{ x: -10, scale: 0 }}
                                animate={{ 
                                  x: 140,
                                  scale: [0, 1, 0]
                                }}
                                transition={{
                                  duration: 0.8,
                                  delay: i * 0.1,
                                  ease: "easeInOut"
                                }}
                              />
                            ))}
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Current Step Status */}
                <motion.div
                  className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 1 }}
                >
                  <motion.div 
                    className="text-sm text-muted-foreground mb-2"
                    key={activeStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {activeStep === 0 && "Watch our process unfold..."}
                    {activeStep === 1 && "🔍 Capturing every data point across your GTM"}
                    {activeStep === 2 && "🧠 AI analyzing patterns and identifying opportunities"}
                    {activeStep === 3 && "🎯 Optimizing and steering your revenue engine"}
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}