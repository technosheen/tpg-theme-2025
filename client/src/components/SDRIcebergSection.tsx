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
              className="relative w-full max-w-4xl"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              {/* Water Line */}
              <div className="absolute top-1/3 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-400/60 to-transparent z-20" />
              <div className="absolute top-1/3 left-0 right-0 h-8 bg-gradient-to-b from-blue-50/30 to-blue-100/50 z-10" />

              {/* Visible Portion (Above Water) */}
              <motion.div
                className="relative z-30 mb-8"
                initial={{ y: 20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <Card className="mx-auto w-80 p-6 bg-white/90 backdrop-blur border-2 border-primary/20 shadow-xl">
                  <div className="text-center space-y-4">
                    <div className="flex items-center justify-center gap-2 text-2xl font-bold text-foreground">
                      <Eye className="w-6 h-6 text-primary" />
                      <span>What You See</span>
                    </div>
                    <div className="text-lg font-semibold text-primary">Basic SDR Costs</div>
                    <div className="space-y-2">
                      {visibleCosts.map((cost, index) => (
                        <div key={index} className="flex justify-between items-center">
                          <span className="text-muted-foreground">{cost.label}</span>
                          <span className="font-semibold">{cost.amount}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t pt-2">
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span>Total Visible</span>
                        <span className="text-primary">$80K</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Hidden Portion (Below Water) */}
              <motion.div
                className="relative bg-gradient-to-b from-slate-300 via-slate-400 to-slate-500 rounded-b-full p-8 shadow-2xl"
                initial={{ y: -20, opacity: 0 }}
                animate={isInView ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
              >
                <div className="text-center mb-8">
                  <div className="flex items-center justify-center gap-2 text-3xl font-bold text-white">
                    <EyeOff className="w-8 h-8 text-red-200" />
                    <span>What's Hidden</span>
                  </div>
                  <div className="text-red-200 font-semibold mt-2 text-lg">The Real Infrastructure</div>
                </div>

                {/* Hidden Cost Layers */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  {hiddenCosts.map((cost, index) => {
                    const Icon = cost.icon;
                    return (
                      <motion.div
                        key={index}
                        className={`p-5 rounded-xl ${cost.colorClasses} shadow-lg hover:shadow-xl transition-all duration-300`}
                        initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                        transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <div className="flex-shrink-0">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <div className="flex justify-between items-start mb-1">
                              <h4 className="font-bold text-lg">{cost.label}</h4>
                              <span className="text-lg font-bold text-red-700 bg-white/80 px-2 py-1 rounded">{cost.cost}</span>
                            </div>
                            <p className="text-sm font-medium opacity-80 mb-2">{cost.description}</p>
                          </div>
                        </div>
                        <ul className="space-y-1">
                          {cost.details.map((detail, detailIndex) => (
                            <li key={detailIndex} className="text-xs flex items-center gap-2">
                              <div className="w-1 h-1 bg-current rounded-full flex-shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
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
              </motion.div>
            </motion.div>
          </div>

          {/* TPG Solution Preview */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8, delay: 2.2 }}
          >
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
              <div className="text-center space-y-6">
                <h3 className="text-3xl font-bold text-foreground">
                  With TPG, You Get the Complete Package
                </h3>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Every layer of infrastructure, management, and support included. No hidden costs, no surprises.
                </p>
                
                {/* Brief TPG Offerings */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                  <motion.div
                    className="p-4 bg-white rounded-lg border-2 border-primary/20 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 2.5 }}
                  >
                    <div className="text-2xl font-bold text-primary mb-2">All-Inclusive</div>
                    <p className="text-sm text-muted-foreground">Management, data, systems, content – everything covered</p>
                  </motion.div>
                  
                  <motion.div
                    className="p-4 bg-white rounded-lg border-2 border-primary/20 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 2.7 }}
                  >
                    <div className="text-2xl font-bold text-primary mb-2">Transparent</div>
                    <p className="text-sm text-muted-foreground">One price, no hidden fees or surprise costs</p>
                  </motion.div>
                  
                  <motion.div
                    className="p-4 bg-white rounded-lg border-2 border-primary/20 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 2.9 }}
                  >
                    <div className="text-2xl font-bold text-primary mb-2">Proven</div>
                    <p className="text-sm text-muted-foreground">Dedicated team with built-in redundancy and backup</p>
                  </motion.div>
                </div>
                
                {/* CTA Button */}
                <motion.button
                  className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-white font-medium rounded-lg hover-elevate transition-all duration-300 shadow-lg hover:shadow-xl mt-8"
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