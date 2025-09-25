import { Card } from "@/components/ui/card";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { BarChart3, TrendingUp, Users, DollarSign, Eye, MousePointer, ChevronRight, Activity, Database } from "lucide-react";

export default function ProblemSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [currentView, setCurrentView] = useState("overview");
  const [selectedMetric, setSelectedMetric] = useState(null);

  // Auto-cycle through drill down demo
  useEffect(() => {
    const sequence = [
      { view: "overview", delay: 2000 },
      { view: "pipeline", delay: 3000 },
      { view: "activity", delay: 3000 },
      { view: "detailed", delay: 4000 }
    ];
    
    let timeoutId: NodeJS.Timeout;
    let currentIndex = 0;
    
    const runSequence = () => {
      const current = sequence[currentIndex];
      setCurrentView(current.view);
      
      timeoutId = setTimeout(() => {
        currentIndex = (currentIndex + 1) % sequence.length;
        runSequence();
      }, current.delay);
    };
    
    runSequence();
    
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl font-medium text-foreground" data-testid="text-reporting-headline">
                Bloomberg Terminal-Style Reporting
              </h2>
              <div className="space-y-4">
                <h3 className="text-xl font-medium text-foreground" data-testid="text-reporting-subheading">
                  Visibility You've Never Seen Before
                </h3>
                <div className="space-y-3 text-muted-foreground leading-relaxed">
                  <p data-testid="text-reporting-description-1">
                    Real-time dashboards with infinite drill-down capabilities. Every interaction, every touchpoint, every conversion tracked and visualized with institutional-grade precision.
                  </p>
                  <p data-testid="text-reporting-description-2">
                    From 30,000-foot pipeline overviews to granular activity tracking—click any metric to expose the underlying data streams, attribution models, and performance indicators.
                  </p>
                  <p className="font-medium text-foreground" data-testid="text-reporting-conclusion">
                    <span style={{ color: 'hsl(25 95% 53%)' }}>Complete transparency.</span> Every dollar tracked. Every decision data-driven.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            {/* Visual Charts Section - For Visual Audience */}
            <div className="space-y-6 mb-8">
              {/* Live Metrics Header */}
              <motion.div 
                className="flex items-center justify-between p-4 bg-slate-900 border border-slate-700 rounded-lg"
                initial={{ opacity: 0, y: -20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-400 font-mono text-sm">LIVE GTM ANALYTICS</span>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono">
                  <span className="text-green-300">Pipeline: $12.4M</span>
                  <span className="text-blue-300">Active: 847</span>
                  <span className="text-yellow-300">Conv: 23.4%</span>
                </div>
              </motion.div>

              {/* Interactive Chart Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Pipeline Value Chart */}
                <motion.div
                  className="bg-slate-900 border border-slate-700 rounded-lg p-6"
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-green-400 font-mono text-sm">PIPELINE PROGRESSION</h3>
                    <TrendingUp className="w-4 h-4 text-green-400" />
                  </div>
                  
                  {/* Animated Bar Chart */}
                  <div className="space-y-3">
                    {[
                      { label: "Discovery", value: 85, amount: "$8.2M", color: "bg-blue-500" },
                      { label: "Proposal", value: 65, amount: "$2.4M", color: "bg-green-500" },
                      { label: "Negotiation", value: 45, amount: "$1.8M", color: "bg-yellow-500" },
                      { label: "Closed Won", value: 25, amount: "$1.2M", color: "bg-emerald-500" }
                    ].map((stage, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-300 font-mono">{stage.label}</span>
                          <span className="text-green-400 font-mono">{stage.amount}</span>
                        </div>
                        <div className="bg-slate-800 h-3 rounded-full overflow-hidden">
                          <motion.div
                            className={`h-full ${stage.color} rounded-full`}
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${stage.value}%` } : { width: 0 }}
                            transition={{ duration: 1.2, delay: 0.5 + i * 0.2 }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>

                {/* Activity Heat Map */}
                <motion.div
                  className="bg-slate-900 border border-slate-700 rounded-lg p-6"
                  initial={{ opacity: 0, x: 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-green-400 font-mono text-sm">ENGAGEMENT HEATMAP</h3>
                    <Activity className="w-4 h-4 text-green-400" />
                  </div>
                  
                  {/* Circular Progress Indicators */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: "Email", value: 87, color: "text-blue-400" },
                      { label: "Calls", value: 73, color: "text-green-400" },
                      { label: "LinkedIn", value: 94, color: "text-purple-400" },
                      { label: "Demos", value: 56, color: "text-yellow-400" }
                    ].map((metric, i) => (
                      <div key={i} className="text-center">
                        <div className="relative w-16 h-16 mx-auto mb-2">
                          <svg className="w-16 h-16 transform -rotate-90">
                            <circle
                              cx="32"
                              cy="32"
                              r="28"
                              stroke="rgb(30 41 59)"
                              strokeWidth="4"
                              fill="none"
                            />
                            <motion.circle
                              cx="32"
                              cy="32"
                              r="28"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                              strokeLinecap="round"
                              className={metric.color}
                              initial={{ strokeDasharray: "0 175.929" }}
                              animate={isInView ? { 
                                strokeDasharray: `${metric.value * 1.76} 175.929` 
                              } : { strokeDasharray: "0 175.929" }}
                              transition={{ duration: 1.5, delay: 0.8 + i * 0.2 }}
                            />
                          </svg>
                          <div className={`absolute inset-0 flex items-center justify-center text-sm font-mono ${metric.color}`}>
                            {metric.value}%
                          </div>
                        </div>
                        <div className="text-gray-300 text-xs font-mono">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Real-time Deal Flow */}
              <motion.div
                className="bg-slate-900 border border-slate-700 rounded-lg p-6"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-green-400 font-mono text-sm">REAL-TIME DEAL FLOW</h3>
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-green-400" />
                    <span className="text-green-300 font-mono text-xs">847 Active</span>
                  </div>
                </div>
                
                {/* Flowing Timeline */}
                <div className="space-y-2 max-h-32 overflow-hidden">
                  {[
                    { time: "14:47", company: "Fortinet", action: "Moved to Proposal", value: "$2.4M", status: "hot" },
                    { time: "14:45", company: "Palo Alto", action: "Demo Scheduled", value: "$1.8M", status: "warm" },
                    { time: "14:42", company: "CrowdStrike", action: "Initial Contact", value: "$3.2M", status: "cold" },
                    { time: "14:39", company: "Zscaler", action: "Contract Signed", value: "$1.1M", status: "won" },
                    { time: "14:36", company: "SentinelOne", action: "Follow-up Email", value: "$890K", status: "warm" }
                  ].map((activity, i) => (
                    <motion.div
                      key={i}
                      className="flex items-center justify-between bg-slate-800 p-3 rounded border-l-2 border-green-500"
                      initial={{ opacity: 0, x: -50 }}
                      animate={isInView ? { 
                        opacity: [0, 1, 1, 0.7], 
                        x: 0 
                      } : { opacity: 0, x: -50 }}
                      transition={{ 
                        duration: 0.8, 
                        delay: 0.8 + i * 0.15,
                        opacity: { duration: 2, repeat: Infinity }
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-green-300 font-mono text-xs">{activity.time}</div>
                        <div className="text-white text-sm font-medium">{activity.company}</div>
                        <div className="text-gray-400 text-xs">{activity.action}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          activity.status === 'hot' ? 'bg-red-500' :
                          activity.status === 'warm' ? 'bg-yellow-500' :
                          activity.status === 'won' ? 'bg-green-500' : 'bg-blue-500'
                        } animate-pulse`} />
                        <div className="text-green-400 font-mono text-sm">{activity.value}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Terminal Section - For Technical Audience */}
            <Card className="p-6 bg-slate-900 border-slate-700 overflow-hidden">
              {/* Terminal Header */}
              <div className="flex items-center justify-between mb-4 text-green-400 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="ml-4">TPG-ANALYTICS-TERMINAL</span>
                </div>
                <div className="text-green-300">LIVE</div>
              </div>

              <AnimatePresence mode="wait">
                {/* Overview Dashboard */}
                {currentView === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    className="space-y-4"
                  >
                    <div className="text-green-400 text-sm font-mono mb-3">PIPELINE OVERVIEW</div>
                    <div className="grid grid-cols-2 gap-3">
                      <motion.div 
                        className="bg-slate-800 p-3 rounded cursor-pointer hover:bg-slate-700"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="text-green-300 text-xs">ACTIVE DEALS</div>
                        <div className="text-white text-lg font-bold">847</div>
                        <div className="text-green-400 text-xs">↑ 23.4%</div>
                      </motion.div>
                      <motion.div 
                        className="bg-slate-800 p-3 rounded cursor-pointer hover:bg-slate-700"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="text-green-300 text-xs">PIPELINE VALUE</div>
                        <div className="text-white text-lg font-bold">$12.4M</div>
                        <div className="text-green-400 text-xs">↑ 41.2%</div>
                      </motion.div>
                    </div>
                    
                    {/* Simulated Chart */}
                    <div className="bg-slate-800 p-3 rounded mt-4">
                      <div className="text-green-300 text-xs mb-2">CONVERSION FUNNEL</div>
                      <div className="space-y-1">
                        {[100, 75, 45, 32, 18].map((width, i) => (
                          <motion.div
                            key={i}
                            className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded"
                            style={{ width: `${width}%` }}
                            initial={{ width: 0 }}
                            animate={{ width: `${width}%` }}
                            transition={{ delay: i * 0.2, duration: 0.8 }}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Pipeline Drill Down */}
                {currentView === "pipeline" && (
                  <motion.div
                    key="pipeline"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center text-green-400 text-sm font-mono">
                      <ChevronRight className="w-4 h-4" />
                      DRILLING INTO: PIPELINE VALUE
                    </div>
                    
                    <div className="space-y-2">
                      {[
                        { company: "Fortinet Inc", value: "$2.4M", stage: "Proposal", prob: "85%" },
                        { company: "Palo Alto Networks", value: "$1.8M", stage: "Negotiation", prob: "75%" },
                        { company: "CrowdStrike", value: "$3.2M", stage: "Discovery", prob: "40%" }
                      ].map((deal, i) => (
                        <motion.div
                          key={i}
                          className="bg-slate-800 p-2 rounded text-xs"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.15 }}
                        >
                          <div className="flex justify-between items-center">
                            <div className="text-white font-medium">{deal.company}</div>
                            <div className="text-green-400">{deal.value}</div>
                          </div>
                          <div className="flex justify-between text-gray-400 mt-1">
                            <span>{deal.stage}</span>
                            <span>{deal.prob}</span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Activity Drill Down */}
                {currentView === "activity" && (
                  <motion.div
                    key="activity"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center text-green-400 text-sm font-mono">
                      <ChevronRight className="w-4 h-4" />
                      <ChevronRight className="w-4 h-4" />
                      ACTIVITY STREAMS
                    </div>
                    
                    <div className="space-y-1 text-xs">
                      {[
                        { time: "14:32", action: "Email sent", contact: "CISO@fortinet.com", status: "OPENED" },
                        { time: "14:15", action: "Call completed", contact: "Director Security", status: "7m 23s" },
                        { time: "13:48", action: "LinkedIn viewed", contact: "VP Infrastructure", status: "ENGAGED" }
                      ].map((activity, i) => (
                        <motion.div
                          key={i}
                          className="flex items-center justify-between bg-slate-800 p-2 rounded"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <div className="text-green-300">{activity.time}</div>
                          <div className="text-white flex-1 mx-2">{activity.action}</div>
                          <div className="text-blue-400 text-xs">{activity.status}</div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Detailed Analytics */}
                {currentView === "detailed" && (
                  <motion.div
                    key="detailed"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    className="space-y-3"
                  >
                    <div className="flex items-center text-green-400 text-sm font-mono">
                      <ChevronRight className="w-4 h-4" />
                      <ChevronRight className="w-4 h-4" />
                      <ChevronRight className="w-4 h-4" />
                      ATTRIBUTION ANALYSIS
                    </div>
                    
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="bg-slate-800 p-2 rounded text-center">
                        <div className="text-green-300">TOUCHES</div>
                        <div className="text-white font-bold">847</div>
                      </div>
                      <div className="bg-slate-800 p-2 rounded text-center">
                        <div className="text-blue-300">CHANNELS</div>
                        <div className="text-white font-bold">12</div>
                      </div>
                      <div className="bg-slate-800 p-2 rounded text-center">
                        <div className="text-yellow-300">CONV %</div>
                        <div className="text-white font-bold">23.4%</div>
                      </div>
                    </div>
                    
                    {/* Real-time data stream effect */}
                    <div className="bg-slate-800 p-2 rounded">
                      <div className="text-green-300 text-xs mb-1">LIVE DATA STREAM</div>
                      <div className="font-mono text-xs">
                        {Array.from({ length: 4 }, (_, i) => (
                          <motion.div
                            key={i}
                            className="text-green-400 opacity-80"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ 
                              duration: 1.5, 
                              repeat: Infinity, 
                              delay: i * 0.3 
                            }}
                          >
                            [{new Date().toLocaleTimeString()}] Pipeline update: +$2.4M
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Cursor simulation */}
              <motion.div
                className="absolute w-4 h-4 pointer-events-none"
                animate={{
                  x: [100, 200, 150, 180],
                  y: [100, 150, 180, 120]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <MousePointer className="w-4 h-4 text-white opacity-75" />
              </motion.div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}