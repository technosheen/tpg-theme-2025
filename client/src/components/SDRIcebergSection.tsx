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

  const hiddenCosts = [
    { 
      icon: Users, 
      label: "MANAGEMENT", 
      description: "Dedicated Manager + Ops Support",
      details: ["$80K+ manager salary", "Operations overhead", "Performance tracking"],
      cost: "$95K/year",
      colorClasses: "bg-red-50 border-2 border-red-300 text-red-900"
    },
    { 
      icon: Database, 
      label: "DATA & TOOLS", 
      description: "Lead databases + enrichment tools",
      details: ["Multiple data subscriptions", "Contact verification", "CRM licensing"],
      cost: "$25K/year",
      colorClasses: "bg-red-100 border-2 border-red-400 text-red-900"
    },
    { 
      icon: Mic, 
      label: "VOICE SYSTEMS", 
      description: "Dialer + phone infrastructure",
      details: ["Auto-dialer licensing", "Phone lines", "Call recording"],
      cost: "$15K/year",
      colorClasses: "bg-orange-100 border-2 border-orange-400 text-orange-900"
    },
    { 
      icon: Settings, 
      label: "TECH STACK", 
      description: "Integration + automation tools",
      details: ["CRM integration", "Workflow automation", "Reporting systems"],
      cost: "$20K/year",
      colorClasses: "bg-red-200 border-2 border-red-500 text-red-900"
    },
    { 
      icon: FileText, 
      label: "CONTENT CREATION", 
      description: "Messaging + script development",
      details: ["Email template creation", "Call script writing", "A/B testing"],
      cost: "$18K/year",
      colorClasses: "bg-purple-100 border-2 border-purple-400 text-purple-900"
    },
    { 
      icon: Globe, 
      label: "COMPLIANCE", 
      description: "Legal + regulatory requirements",
      details: ["TCPA compliance", "Legal review", "Training programs"],
      cost: "$12K/year",
      colorClasses: "bg-red-300 border-2 border-red-600 text-red-900"
    },
    { 
      icon: Shield, 
      label: "BACKUP & RISK", 
      description: "Coverage for sick days, turnover",
      details: ["Replacement costs", "Training new hires", "Performance gaps"],
      cost: "$35K/year",
      colorClasses: "bg-red-400 border-2 border-red-700 text-white"
    },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-slate-50 to-blue-50 relative overflow-hidden" ref={sectionRef}>
      {/* Animated Ocean Waves Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-blue-200/30 to-transparent" />
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={i}
            className={`absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-blue-300/20 to-transparent`}
            animate={{
              x: ['-100%', '100%'],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 2,
            }}
            style={{
              transform: `translateY(${i * 8}px)`,
            }}
          />
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center space-y-16">
          {/* Enhanced Header */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="text-5xl md:text-6xl font-bold text-slate-800 leading-tight"
              initial={{ scale: 0.9 }}
              animate={isInView ? { scale: 1 } : { scale: 0.9 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              The True Cost of an{" "}
              <motion.span 
                className="text-primary bg-gradient-to-r from-primary via-orange-500 to-red-500 bg-clip-text text-transparent"
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] 
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                SDR
              </motion.span>
            </motion.h2>
            <motion.p 
              className="text-2xl text-slate-600 max-w-4xl mx-auto font-medium"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              What you see is just the tip of the iceberg. Here's what's really hiding beneath the surface.
            </motion.p>
          </motion.div>

          {/* Enhanced Iceberg Visual */}
          <div className="relative flex justify-center">
            <motion.div
              className="relative w-full max-w-6xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              {/* Dramatic Water Line with Ripples */}
              <div className="absolute top-1/3 left-0 right-0 z-30">
                <motion.div 
                  className="h-2 bg-gradient-to-r from-transparent via-blue-400 to-transparent"
                  animate={{ 
                    scaleY: [1, 1.2, 1],
                    opacity: [0.6, 1, 0.6] 
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="absolute -top-4 left-0 right-0 h-8 bg-gradient-to-b from-blue-100/40 to-blue-200/60" />
                {/* Water Ripples */}
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute top-0 w-32 h-1 bg-blue-300/30 rounded-full"
                    style={{ left: `${20 + i * 15}%` }}
                    animate={{
                      scaleX: [1, 1.5, 1],
                      opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.3,
                    }}
                  />
                ))}
              </div>

              {/* Floating Iceberg Tip (Above Water) */}
              <motion.div
                className="relative z-40 mb-12"
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <motion.div
                  className="mx-auto w-96 relative"
                  animate={{ 
                    y: [0, -8, 0],
                    rotate: [0, 1, 0, -1, 0]
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  {/* Iceberg Shape */}
                  <div className="relative bg-gradient-to-b from-slate-100 to-slate-200 rounded-t-full border-4 border-slate-300 shadow-2xl overflow-hidden">
                    {/* Ice Texture */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-blue-100/20" />
                    
                    <Card className="p-8 bg-white/95 backdrop-blur-sm border-0 shadow-none">
                      <div className="text-center space-y-6">
                        <motion.div 
                          className="flex items-center justify-center gap-3 text-3xl font-bold text-slate-800"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Eye className="w-8 h-8 text-primary" />
                          <span>What You See</span>
                        </motion.div>
                        
                        <div className="text-xl font-bold text-primary bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">
                          Basic SDR Costs
                        </div>
                        
                        <div className="space-y-4">
                          {visibleCosts.map((cost, index) => (
                            <motion.div 
                              key={index} 
                              className="flex justify-between items-center p-3 bg-slate-50 rounded-lg"
                              initial={{ opacity: 0, x: -20 }}
                              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                              transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                            >
                              <span className="text-slate-600 font-medium">{cost.label}</span>
                              <span className="font-bold text-lg text-slate-800">{cost.amount}</span>
                            </motion.div>
                          ))}
                        </div>
                        
                        <motion.div 
                          className="border-t-2 border-primary/20 pt-4"
                          initial={{ scale: 0.9 }}
                          animate={isInView ? { scale: 1 } : { scale: 0.9 }}
                          transition={{ duration: 0.6, delay: 1 }}
                        >
                          <div className="flex justify-between items-center text-2xl font-bold">
                            <span className="text-slate-800">Total Visible</span>
                            <motion.span 
                              className="text-primary text-3xl"
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              $80K
                            </motion.span>
                          </div>
                        </motion.div>
                      </div>
                    </Card>
                  </div>
                  
                  {/* Floating Particles Around Tip */}
                  {Array.from({ length: 6 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-blue-300 rounded-full"
                      style={{
                        top: `${20 + Math.random() * 60}%`,
                        left: `${-10 + Math.random() * 120}%`,
                      }}
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0.3, 0.8, 0.3],
                        scale: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 2 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                </motion.div>
              </motion.div>

              {/* Massive Hidden Portion (Below Water) */}
              <motion.div
                className="relative rounded-b-full overflow-hidden shadow-2xl"
                initial={{ y: -20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                {/* Underwater Background with Depth Effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-slate-600 via-slate-700 to-slate-900" />
                <div className="absolute inset-0 bg-gradient-to-b from-blue-400/20 via-blue-600/30 to-blue-900/40" />
                
                {/* Underwater Current Effects */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-full h-8 bg-gradient-to-r from-transparent via-blue-300/10 to-transparent"
                    style={{ top: `${20 + i * 10}%` }}
                    animate={{
                      x: ['-100%', '100%'],
                      opacity: [0, 0.6, 0],
                    }}
                    transition={{
                      duration: 6 + i,
                      repeat: Infinity,
                      delay: i * 0.8,
                      ease: 'easeInOut',
                    }}
                  />
                ))}

                <div className="relative z-10 p-8 md:p-12">
                  <div className="text-center mb-12">
                    <motion.div 
                      className="flex items-center justify-center gap-4 text-4xl md:text-5xl font-bold text-white mb-4"
                      animate={{ 
                        textShadow: [
                          '0 0 20px rgba(239, 68, 68, 0.5)',
                          '0 0 40px rgba(239, 68, 68, 0.8)',
                          '0 0 20px rgba(239, 68, 68, 0.5)'
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <EyeOff className="w-12 h-12 text-red-300" />
                      <span>What's Hidden</span>
                    </motion.div>
                    <motion.div 
                      className="text-red-200 font-bold text-2xl"
                      initial={{ opacity: 0 }}
                      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ duration: 0.8, delay: 1 }}
                    >
                      The REAL Infrastructure
                    </motion.div>
                  </div>

                {/* Dramatic Hidden Cost Modules */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
                  {hiddenCosts.map((cost, index) => {
                    const Icon = cost.icon;
                    return (
                      <motion.div
                        key={index}
                        className="group relative"
                        initial={{ opacity: 0, y: 30, scale: 0.9 }}
                        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.9 }}
                        transition={{ 
                          duration: 0.8, 
                          delay: 1.2 + index * 0.15,
                          type: "spring",
                          stiffness: 200
                        }}
                      >
                        {/* Glowing Border Effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-red-400/50 via-orange-400/50 to-red-400/50 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        <div className="relative bg-gradient-to-br from-white via-red-50/50 to-orange-50/30 backdrop-blur-sm rounded-2xl p-6 border border-red-200/60 shadow-xl hover:shadow-2xl transition-all duration-500 group-hover:transform group-hover:scale-105">
                          {/* Corner Cost Badge */}
                          <motion.div 
                            className="absolute -top-3 -right-3 bg-gradient-to-r from-red-600 to-red-700 text-white px-4 py-2 rounded-xl font-bold text-lg shadow-lg"
                            animate={{ 
                              rotate: [0, 3, -3, 0],
                              scale: [1, 1.05, 1]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            {cost.cost}
                          </motion.div>

                          <div className="flex items-start gap-4 mb-4">
                            {/* Icon with Pulse Effect */}
                            <motion.div 
                              className="flex-shrink-0 p-3 bg-gradient-to-br from-red-100 to-orange-100 rounded-xl"
                              animate={{ 
                                boxShadow: [
                                  '0 0 0 0 rgba(239, 68, 68, 0.4)',
                                  '0 0 0 8px rgba(239, 68, 68, 0)',
                                  '0 0 0 0 rgba(239, 68, 68, 0)'
                                ]
                              }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              <Icon className="w-8 h-8 text-red-700" />
                            </motion.div>

                            <div className="flex-1">
                              <h4 className="font-bold text-2xl text-slate-800 mb-2 group-hover:text-red-700 transition-colors duration-300">
                                {cost.label}
                              </h4>
                              <p className="text-slate-600 font-medium leading-relaxed">
                                {cost.description}
                              </p>
                            </div>
                          </div>

                          {/* Enhanced Details List */}
                          <div className="space-y-3">
                            <div className="text-sm font-semibold text-red-700 mb-2">What this includes:</div>
                            <ul className="space-y-2">
                              {cost.details.map((detail, detailIndex) => (
                                <motion.li 
                                  key={detailIndex} 
                                  className="flex items-start gap-3 text-sm text-slate-700"
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                                  transition={{ 
                                    duration: 0.5, 
                                    delay: 1.5 + index * 0.15 + detailIndex * 0.1 
                                  }}
                                >
                                  <div className="w-2 h-2 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex-shrink-0 mt-1.5" />
                                  <span className="leading-relaxed">{detail}</span>
                                </motion.li>
                              ))}
                            </ul>
                          </div>

                          {/* Bottom Gradient Bar */}
                          <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-red-500 via-orange-500 to-red-500 rounded-b-2xl opacity-60" />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Hidden Cost Total */}
                <motion.div
                  className="bg-red-50 border-2 border-red-200 rounded-lg p-4"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6, delay: 1.5 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-red-700">Hidden Infrastructure Costs</span>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-red-600">$220K</div>
                      <div className="text-sm text-red-500">per SDR annually</div>
                    </div>
                  </div>
                </motion.div>

                {/* Total Cost Reveal */}
                <motion.div
                  className="mt-4 bg-slate-800 text-white rounded-lg p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 1.8 }}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">True Total Cost</span>
                    <span className="text-3xl font-bold text-primary">$300K</span>
                  </div>
                  <div className="text-center mt-2 text-sm text-slate-300">
                    $80K visible + $220K hidden infrastructure
                  </div>
                </motion.div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Enhanced TPG Solution Preview */}
          <motion.div
            className="space-y-12"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 3.5 }}
          >
            {/* Dramatic Solution Card */}
            <div className="relative">
              {/* Background Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-orange-500/20 to-primary/20 rounded-3xl blur-xl" />
              
              <Card className="relative p-12 bg-gradient-to-br from-primary/5 via-white to-orange-50/30 border-2 border-primary/30 shadow-2xl overflow-hidden">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-4 h-4 bg-primary rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        scale: [0, 1, 0],
                        opacity: [0, 0.3, 0],
                      }}
                      transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 3,
                      }}
                    />
                  ))}
                </div>

                <div className="relative z-10 text-center space-y-8">
                  <motion.h3 
                    className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-slate-800 via-primary to-orange-600 bg-clip-text text-transparent leading-tight"
                    animate={{ 
                      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                    }}
                    transition={{ duration: 5, repeat: Infinity }}
                  >
                    With TPG, You Get the Complete Package
                  </motion.h3>
                  
                  <motion.p 
                    className="text-2xl text-slate-600 max-w-4xl mx-auto font-medium leading-relaxed"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.8, delay: 4 }}
                  >
                    Every layer of infrastructure, management, and support included. No hidden costs, no surprises.
                  </motion.p>
                  
                  {/* Enhanced TPG Value Props */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <motion.div
                      className="group relative p-8 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-primary/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:scale-105"
                      initial={{ opacity: 0, y: 30 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                      transition={{ duration: 0.8, delay: 4.2 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-orange-50/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10 text-center">
                        <div className="text-3xl font-bold text-primary mb-4">All-Inclusive</div>
                        <p className="text-slate-600 leading-relaxed">Management, data, systems, content – everything covered under one roof</p>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-orange-500 rounded-b-2xl" />
                    </motion.div>
                    
                    <motion.div
                      className="group relative p-8 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-primary/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:scale-105"
                      initial={{ opacity: 0, y: 30 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                      transition={{ duration: 0.8, delay: 4.4 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-orange-50/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10 text-center">
                        <div className="text-3xl font-bold text-primary mb-4">Transparent</div>
                        <p className="text-slate-600 leading-relaxed">One price, no hidden fees or surprise costs ever</p>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-orange-500 rounded-b-2xl" />
                    </motion.div>
                    
                    <motion.div
                      className="group relative p-8 bg-white/80 backdrop-blur-sm rounded-2xl border-2 border-primary/20 shadow-lg hover:shadow-2xl transition-all duration-500 hover:transform hover:scale-105"
                      initial={{ opacity: 0, y: 30 }}
                      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                      transition={{ duration: 0.8, delay: 4.6 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-orange-50/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative z-10 text-center">
                        <div className="text-3xl font-bold text-primary mb-4">Proven</div>
                        <p className="text-slate-600 leading-relaxed">Dedicated team with built-in redundancy and backup systems</p>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-orange-500 rounded-b-2xl" />
                    </motion.div>
                  </div>
                  
                  {/* Enhanced CTA Button */}
                  <motion.button
                    className="relative inline-flex items-center gap-4 px-12 py-6 bg-gradient-to-r from-primary to-orange-500 text-white font-bold text-xl rounded-2xl shadow-2xl hover:shadow-primary/50 transition-all duration-500 mt-12 group overflow-hidden"
                    data-testid="button-see-full-iceberg"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.8, delay: 4.8 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* Button Background Animation */}
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <span className="relative z-10">See the complete breakdown</span>
                    <motion.div
                      className="relative z-10"
                      animate={{ 
                        x: [0, 8, 0],
                        rotate: [0, 15, 0]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <TrendingDown className="w-6 h-6" />
                    </motion.div>
                    
                    {/* Sparkle Effects */}
                    {Array.from({ length: 3 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-2 h-2 bg-white rounded-full"
                        style={{
                          left: `${20 + i * 30}%`,
                          top: `${30 + Math.random() * 40}%`,
                        }}
                        animate={{
                          scale: [0, 1, 0],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          delay: i * 0.5,
                        }}
                      />
                    ))}
                  </motion.button>
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}