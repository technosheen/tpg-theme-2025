import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Eye, EyeOff, TrendingDown, Users, Database, Mic, Settings, FileText, Globe, Shield } from "lucide-react";

export default function SDRIcebergSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const visibleCosts = [
    { label: "Base Salary", amount: "$50K" },
    { label: "Commission", amount: "$30K" },
  ];

  const hiddenLayers = [
    { icon: Users, label: "MANAGEMENT", colorClasses: "bg-slate-100 border-slate-300 text-slate-700" },
    { icon: Database, label: "DATA", colorClasses: "bg-slate-200 border-slate-400 text-slate-800" },
    { icon: Mic, label: "VOICE", colorClasses: "bg-orange-100 border-orange-300 text-orange-700" },
    { icon: Settings, label: "SYSTEMS", colorClasses: "bg-orange-200 border-orange-400 text-orange-800" },
    { icon: FileText, label: "CONTENT", colorClasses: "bg-orange-300 border-orange-500 text-orange-900" },
    { icon: Globe, label: "DIGITAL", colorClasses: "bg-red-100 border-red-300 text-red-700" },
    { icon: Shield, label: "BACKUP", colorClasses: "bg-red-200 border-red-400 text-red-800" },
  ];

  return (
    <section className="py-20 px-8 bg-background relative overflow-hidden" ref={sectionRef}>
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center space-y-16">
          {/* Header */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-foreground">
              The True Cost of an{" "}
              <span className="text-primary bg-gradient-to-r from-primary to-primary/80 bg-clip-text">
                SDR
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              What you see is just the tip of the iceberg. Here's what's really hiding beneath the surface.
            </p>
          </motion.div>

          {/* Iceberg Visual */}
          <div className="relative flex justify-center">
            <motion.div
              className="relative w-full max-w-5xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              {/* Water Surface with Waves */}
              <div className="absolute top-[20%] left-0 right-0 z-20">
                <motion.div 
                  className="h-2 bg-gradient-to-r from-transparent via-cyan-400/80 to-transparent rounded-full"
                  animate={{ 
                    scaleX: [1, 1.05, 1],
                    opacity: [0.6, 0.8, 0.6]
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.div 
                  className="mt-1 h-1 bg-gradient-to-r from-transparent via-blue-300/60 to-transparent rounded-full"
                  animate={{ 
                    scaleX: [1.05, 1, 1.05],
                    opacity: [0.4, 0.6, 0.4]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                />
              </div>

              {/* Water Background */}
              <div className="absolute top-[20%] left-0 right-0 bottom-0 bg-gradient-to-b from-cyan-50/40 via-blue-100/60 to-blue-200/80 rounded-b-3xl z-10" />

              {/* Floating Water Particles */}
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-cyan-300/40 rounded-full z-15"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${25 + Math.random() * 50}%`,
                  }}
                  animate={{
                    y: [0, -10, 0],
                    x: [0, Math.random() * 20 - 10, 0],
                    opacity: [0.2, 0.6, 0.2],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}

              {/* Iceberg Tip (Above Water) - Much Smaller */}
              <motion.div
                className="relative z-30 flex justify-center"
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                {/* Iceberg Tip Shape */}
                <div 
                  className="relative bg-gradient-to-b from-slate-50 via-white to-slate-100 shadow-2xl border-2 border-slate-200"
                  style={{
                    width: '280px',
                    height: '140px',
                    clipPath: 'polygon(40% 0%, 60% 0%, 85% 100%, 15% 100%)',
                  }}
                >
                  {/* Ice Surface Reflections */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-br from-white/60 via-transparent to-slate-200/30"
                    style={{
                      clipPath: 'polygon(40% 0%, 60% 0%, 85% 100%, 15% 100%)',
                    }}
                  />
                </div>

                {/* Content Card Overlaid on Tip */}
                <Card className="absolute inset-0 mx-auto w-64 mt-2 p-4 bg-white/95 backdrop-blur border border-primary/30 shadow-xl rounded-lg">
                  <div className="text-center space-y-3">
                    <div className="flex items-center justify-center gap-2 text-lg font-bold text-foreground">
                      <Eye className="w-5 h-5 text-primary" />
                      <span>What You See</span>
                    </div>
                    <div className="text-sm font-semibold text-primary">Basic SDR Costs</div>
                    <div className="space-y-1 text-sm">
                      {visibleCosts.map((cost, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-muted-foreground">{cost.label}</span>
                          <span className="font-semibold">{cost.amount}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between items-center font-bold">
                        <span>Total Visible</span>
                        <span className="text-primary">$80K</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Massive Underwater Portion */}
              <motion.div
                className="relative mt-8 bg-gradient-to-b from-slate-200 via-slate-300 to-slate-400 shadow-2xl border-t-2 border-cyan-300/40"
                style={{
                  marginTop: '-60px',
                  paddingTop: '80px',
                  clipPath: 'polygon(35% 0%, 65% 0%, 95% 60%, 100% 100%, 0% 100%, 5% 60%)',
                  minHeight: '480px',
                }}
                initial={{ y: -20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                {/* Ice Crystal Effects */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-white/30 rounded-full"
                    style={{
                      left: `${15 + Math.random() * 70}%`,
                      top: `${20 + Math.random() * 60}%`,
                    }}
                    animate={{
                      opacity: [0.2, 0.8, 0.2],
                      scale: [0.8, 1.2, 0.8],
                    }}
                    transition={{
                      duration: 4 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2,
                    }}
                  />
                ))}

                {/* Deep Ice Gradient Overlay */}
                <div 
                  className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-400/20 to-slate-600/40"
                  style={{
                    clipPath: 'polygon(35% 0%, 65% 0%, 95% 60%, 100% 100%, 0% 100%, 5% 60%)',
                  }}
                />
                <div className="relative z-10 px-8 pt-12">
                  <div className="text-center mb-8">
                    <div className="flex items-center justify-center gap-2 text-2xl font-bold text-slate-100">
                      <EyeOff className="w-6 h-6 text-red-400" />
                      <span>What's Hidden Beneath</span>
                    </div>
                    <div className="text-red-300 font-semibold mt-2">The Real Infrastructure Depth</div>
                  </div>

                  {/* Hidden Cost Layers - Arranged Vertically Like Ice Layers */}
                  <div className="space-y-4 mb-8">
                    {hiddenLayers.map((layer, index) => {
                      const Icon = layer.icon;
                      return (
                        <motion.div
                          key={index}
                          className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur rounded-lg border border-white/20"
                          initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40, scale: 0.8 }}
                          animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: index % 2 === 0 ? -40 : 40, scale: 0.8 }}
                          transition={{ duration: 0.8, delay: 1.2 + index * 0.15 }}
                          style={{
                            marginLeft: `${index * 20}px`,
                            marginRight: `${(hiddenLayers.length - index - 1) * 20}px`,
                          }}
                        >
                          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1">
                            <span className="font-medium text-white text-sm">
                              {layer.label}
                            </span>
                            <div className="text-xs text-slate-200 mt-1">
                              {index === 0 && "xDR Manager & Operations Manager"}
                              {index === 1 && "1000 Records/Month per xDR"}
                              {index === 2 && "TCPA Compliant Technology"}
                              {index === 3 && "Tech Stack & Auto-Pilot Support"}
                              {index === 4 && "Conversation Guide Templates"}
                              {index === 5 && "Authentic Email & LinkedIn Messages"}
                              {index === 6 && "xDR backup & redundancy"}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Hidden Cost Total */}
                  <motion.div
                    className="bg-red-900/30 backdrop-blur border-2 border-red-400/40 rounded-lg p-6 mb-4"
                    initial={{ opacity: 0, scale: 0.9, y: 30 }}
                    animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 30 }}
                    transition={{ duration: 0.8, delay: 2.2 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-red-100">Hidden Infrastructure</span>
                      <div className="text-right">
                        <div className="text-3xl font-bold text-red-300">$180K+</div>
                        <div className="text-sm text-red-400">per SDR annually</div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Total Cost Reveal */}
                  <motion.div
                    className="bg-slate-900/60 backdrop-blur text-white rounded-lg p-6 border-2 border-slate-600/40"
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.95 }}
                    transition={{ duration: 0.8, delay: 2.5 }}
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-bold">True Total Cost</span>
                      <span className="text-4xl font-bold text-primary">$260K+</span>
                    </div>
                    <div className="text-center mt-2 text-sm text-slate-300">
                      The massive scale hidden beneath the surface
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* TPG Solution Preview */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            <Card className="p-6 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <div className="text-center space-y-4">
                <h3 className="text-2xl font-bold text-foreground">
                  With TPG, You Get the Complete Package
                </h3>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Every layer of infrastructure, management, and support included. 
                  No hidden costs, no surprises – just results.
                </p>
                
                {/* CTA Button */}
                <motion.button
                  className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-medium rounded-lg hover-elevate transition-all duration-300 shadow-lg hover:shadow-xl mt-6"
                  data-testid="button-see-full-iceberg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>See the complete breakdown</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <TrendingDown className="w-5 h-5" />
                  </motion.div>
                </motion.button>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}