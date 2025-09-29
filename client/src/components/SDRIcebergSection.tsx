import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Card } from "@/components/ui/card";
import { Eye, EyeOff, TrendingDown, Users, Database, Mic, Settings, FileText, Globe, Shield } from "lucide-react";

export default function SDRIcebergSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const costData = [
    // Visible costs (above water)
    { key: "salary", label: "Base Salary", value: "$50K", depthPercent: 10, visible: true, color: "primary" },
    { key: "commission", label: "Commission", value: "$30K", depthPercent: 15, visible: true, color: "primary" },
    
    // Hidden costs (below water)
    { key: "management", label: "Management & Operations", value: "$45K", depthPercent: 30, visible: false, color: "slate", icon: Users },
    { key: "data", label: "Data & Records (1000/mo)", value: "$28K", depthPercent: 45, visible: false, color: "slate", icon: Database },
    { key: "voice", label: "TCPA Compliant Technology", value: "$32K", depthPercent: 60, visible: false, color: "orange", icon: Mic },
    { key: "systems", label: "Tech Stack & Support", value: "$38K", depthPercent: 75, visible: false, color: "orange", icon: Settings },
    { key: "content", label: "Content & Templates", value: "$22K", depthPercent: 85, visible: false, color: "orange", icon: FileText },
    { key: "digital", label: "Email & LinkedIn Outreach", value: "$18K", depthPercent: 92, visible: false, color: "red", icon: Globe },
    { key: "backup", label: "Backup & Redundancy", value: "$27K", depthPercent: 98, visible: false, color: "red", icon: Shield },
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

          {/* Clean Iceberg Visualization */}
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
            {/* Left: SVG Iceberg */}
            <motion.div
              className="relative flex justify-center"
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <div className="relative w-96 h-96">
                {/* Subtle floating animation for the entire iceberg */}
                <motion.svg
                  width="100%"
                  height="100%"
                  viewBox="0 0 300 400"
                  className="drop-shadow-2xl"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  {/* Water background */}
                  <defs>
                    <linearGradient id="waterGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgb(103 232 249 / 0.3)" />
                      <stop offset="50%" stopColor="rgb(59 130 246 / 0.4)" />
                      <stop offset="100%" stopColor="rgb(30 64 175 / 0.5)" />
                    </linearGradient>
                    <linearGradient id="iceGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f8fafc" />
                      <stop offset="30%" stopColor="#e2e8f0" />
                      <stop offset="100%" stopColor="#cbd5e1" />
                    </linearGradient>
                  </defs>
                  
                  {/* Water area */}
                  <rect x="0" y="80" width="300" height="320" fill="url(#waterGradient)" rx="8" />
                  
                  {/* Water surface line with gentle animation */}
                  <motion.line
                    x1="0" y1="80" x2="300" y2="80"
                    stroke="rgb(34 197 94)"
                    strokeWidth="2"
                    opacity="0.8"
                    animate={{ 
                      strokeDashoffset: [0, 20, 0],
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    strokeDasharray="10 5"
                  />
                  
                  {/* Iceberg silhouette - realistic proportions */}
                  <path
                    d="M 120 80 L 180 80 L 200 90 L 220 110 L 240 140 L 250 180 L 260 220 L 270 260 L 275 300 L 270 340 L 260 370 L 240 390 L 150 395 L 60 390 L 40 370 L 30 340 L 25 300 L 30 260 L 40 220 L 50 180 L 60 140 L 80 110 L 100 90 Z"
                    fill="url(#iceGradient)"
                    stroke="rgb(148 163 184)"
                    strokeWidth="1"
                    opacity="0.95"
                  />
                  
                  {/* Ice surface highlights */}
                  <path
                    d="M 130 80 L 170 80 L 180 85 L 190 95 L 170 85 L 150 82 Z"
                    fill="white"
                    opacity="0.6"
                  />
                </motion.svg>

                {/* Depth markers for leader lines */}
                <div className="absolute inset-0 pointer-events-none">
                  {costData.map((item) => (
                    <div
                      key={item.key}
                      className="absolute w-2 h-2 bg-primary/60 rounded-full"
                      style={{
                        left: item.visible ? '60%' : '70%',
                        top: `${(item.depthPercent / 100) * 100}%`,
                        transform: 'translate(-50%, -50%)'
                      }}
                      data-testid={`iceberg-anchor-${item.key}`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Cost Legend */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              {/* Visible Costs */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xl font-bold text-foreground">
                  <Eye className="w-6 h-6 text-primary" />
                  <span>What You See</span>
                </div>
                <div className="space-y-2">
                  {costData.filter(item => item.visible).map((item, index) => (
                    <motion.div
                      key={item.key}
                      className="flex items-center justify-between p-3 bg-primary/5 border border-primary/20 rounded-lg"
                      data-testid={`cost-item-${item.key}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    >
                      <span className="font-medium text-foreground">{item.label}</span>
                      <span className="font-bold text-primary">{item.value}</span>
                    </motion.div>
                  ))}
                </div>
                <div className="flex justify-between items-center p-3 bg-primary/10 border-2 border-primary/30 rounded-lg font-bold">
                  <span>Visible Total</span>
                  <span className="text-primary text-xl">$80K</span>
                </div>
              </div>

              {/* Hidden Costs */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-xl font-bold text-foreground">
                  <EyeOff className="w-6 h-6 text-red-600" />
                  <span>What's Hidden</span>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {costData.filter(item => !item.visible).map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.div
                        key={item.key}
                        className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg hover-elevate transition-all duration-200"
                        data-testid={`cost-item-${item.key}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                        transition={{ duration: 0.6, delay: 1.2 + index * 0.1 }}
                      >
                        <div className="flex items-center gap-3">
                          {Icon && <Icon className="w-4 h-4 text-slate-600" />}
                          <span className="font-medium text-slate-800">{item.label}</span>
                        </div>
                        <span className="font-bold text-slate-700">{item.value}</span>
                      </motion.div>
                    );
                  })}
                </div>
                <div className="flex justify-between items-center p-4 bg-red-50 border-2 border-red-200 rounded-lg font-bold">
                  <span className="text-red-700">Hidden Total</span>
                  <span className="text-red-600 text-xl">$210K</span>
                </div>
              </div>

              {/* Grand Total */}
              <motion.div
                className="p-6 bg-slate-900 text-white rounded-lg border-2 border-slate-700"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.8, delay: 2.0 }}
              >
                <div className="flex justify-between items-center">
                  <span className="text-xl font-bold">True Total Cost</span>
                  <span className="text-3xl font-bold text-primary">$290K</span>
                </div>
                <p className="text-sm text-slate-300 mt-2 text-center">
                  Nearly 4x what meets the eye
                </p>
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