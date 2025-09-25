import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { TrendingUp, Activity, Target } from "lucide-react";

export default function ProofBar() {
  // todo: remove mock functionality - replace with real client logos
  const clientLogos = [
    "Broadcom", "Island", "Seagate", "HID Global", "Hexagon ETQ", 
    "Threat Modeler", "LRN", "AuthID", "Carasoft", "TD Synnex",
    "Westcon", "Invictus Capital", "Taleo Capital", "Falfurrias Capital Partners"
  ];

  const metricsRef = useRef(null);
  const isInView = useInView(metricsRef, { once: true });

  const metrics = [
    { 
      value: "3.5x", 
      label: "average ROI",
      targetNumber: 3.5,
      suffix: "x",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-600"
    },
    { 
      value: "9x", 
      label: "more activity",
      targetNumber: 9,
      suffix: "x", 
      icon: Activity,
      color: "from-blue-500 to-cyan-600"
    },
    { 
      value: "100%", 
      label: "leads dispositioned",
      targetNumber: 100,
      suffix: "%",
      icon: Target,
      color: "from-orange-500 to-red-500"
    }
  ];

  // Create animated counters for each metric (fixed number of hooks)
  const counter1 = useAnimatedCounter(3.5, 2000);
  const counter2 = useAnimatedCounter(9, 2200);
  const counter3 = useAnimatedCounter(100, 2400);
  
  const counters = [counter1, counter2, counter3];

  // Animated counter hook
  function useAnimatedCounter(target: number, duration: number = 2000) {
    const [count, setCount] = useState(0);
    
    useEffect(() => {
      if (!isInView) return;
      
      let startTime: number;
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime;
        const progress = Math.min((currentTime - startTime) / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        setCount(target * easeOutQuart);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }, [target, duration, isInView]);
    
    return count;
  }

  return (
    <section className="py-16 px-8 border-b">
      <div className="max-w-6xl mx-auto">
        <div className="text-center space-y-12">
          <div className="space-y-8">
            <p className="text-sm text-muted-foreground font-medium" data-testid="text-trusted-by">
              Trusted by over 125 companies
            </p>
            <div className="relative h-40 overflow-hidden">
              <motion.div
                className="space-y-4"
                animate={{ y: [0, -200] }}
                transition={{
                  duration: 15,
                  ease: "linear",
                  repeat: Infinity
                }}
              >
                {/* First set of logos in rows */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                  {clientLogos.map((logo, index) => (
                    <div 
                      key={`first-${index}`}
                      className="bg-muted/30 border border-border rounded-lg p-3 flex items-center justify-center min-h-[60px] hover-elevate transition-all duration-300 opacity-60 hover:opacity-100"
                      data-testid={`text-client-logo-${index}`}
                    >
                      <span className="text-xs text-muted-foreground font-medium text-center leading-tight">
                        {logo}
                      </span>
                    </div>
                  ))}
                </div>
                
                {/* Duplicate set for seamless scrolling */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                  {clientLogos.map((logo, index) => (
                    <div 
                      key={`second-${index}`}
                      className="bg-muted/30 border border-border rounded-lg p-3 flex items-center justify-center min-h-[60px] hover-elevate transition-all duration-300 opacity-60 hover:opacity-100"
                      data-testid={`text-client-logo-duplicate-${index}`}
                    >
                      <span className="text-xs text-muted-foreground font-medium text-center leading-tight">
                        {logo}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
              
              {/* Gradient fade effects */}
              <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-background to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-background to-transparent pointer-events-none" />
            </div>
          </div>
          
          <div className="border-t pt-12" ref={metricsRef}>
            <motion.p 
              className="text-sm text-muted-foreground font-medium mb-12" 
              data-testid="text-impact-header"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
            >
              Impact at a glance
            </motion.p>
            
            <div className="grid md:grid-cols-3 gap-8">
              {metrics.map((metric, index) => {
                const currentCount = counters[index];
                const Icon = metric.icon;
                
                return (
                  <motion.div
                    key={index}
                    className="relative group"
                    data-testid={`metric-${index}`}
                    initial={{ opacity: 0, y: 40, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.8 }}
                    transition={{ 
                      duration: 0.8, 
                      delay: 0.3 + index * 0.2,
                      ease: "easeOut"
                    }}
                    whileHover={{ 
                      scale: 1.05, 
                      y: -5,
                      transition: { duration: 0.3 }
                    }}
                  >
                    {/* Background gradient glow effect */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${metric.color} rounded-2xl opacity-0 blur-xl group-hover:opacity-20 transition-opacity duration-500`}
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.2 }}
                    />
                    
                    {/* Card content */}
                    <div className="relative bg-card border border-border rounded-2xl p-8 text-center hover-elevate transition-all duration-300">
                      {/* Icon */}
                      <motion.div
                        className={`w-12 h-12 mx-auto mb-4 rounded-xl bg-gradient-to-br ${metric.color} flex items-center justify-center`}
                        initial={{ scale: 0, rotate: -180 }}
                        animate={isInView ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
                        transition={{ 
                          duration: 0.6, 
                          delay: 0.6 + index * 0.2,
                          type: "spring",
                          stiffness: 200
                        }}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                      
                      {/* Animated number */}
                      <motion.div 
                        className="text-4xl font-bold mb-3"
                        style={{
                          background: `linear-gradient(135deg, hsl(25 95% 53%), hsl(30 85% 45%))`,
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text'
                        }}
                      >
                        {metric.suffix === '%' 
                          ? `${Math.round(currentCount)}${metric.suffix}`
                          : `${currentCount.toFixed(1)}${metric.suffix}`
                        }
                      </motion.div>
                      
                      {/* Label */}
                      <motion.div 
                        className="text-sm text-muted-foreground font-medium"
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                        transition={{ delay: 1 + index * 0.2 }}
                      >
                        {metric.label}
                      </motion.div>
                      
                      {/* Subtle pulse effect */}
                      <motion.div
                        className={`absolute inset-0 bg-gradient-to-br ${metric.color} rounded-2xl opacity-0`}
                        animate={{
                          opacity: [0, 0.1, 0],
                          scale: [1, 1.02, 1]
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: 2 + index * 0.5
                        }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}