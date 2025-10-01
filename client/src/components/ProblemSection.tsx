import { Card } from "@/components/ui/card";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { MousePointer, ChevronRight } from "lucide-react";

export default function ProblemSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [currentView, setCurrentView] = useState("overview");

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
            {/* Modern Analytics Dashboard */}
            <Card className="p-6 overflow-hidden">
              <AnimatePresence mode="wait">
                {/* Pipeline Overview Dashboard */}
                {currentView === "overview" && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-foreground">Pipeline Overview</h3>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-sm text-muted-foreground">Live</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <motion.div 
                        className="bg-card border rounded-lg p-4 hover-elevate"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <div className="text-sm text-muted-foreground mb-1">Active Deals</div>
                        <div className="text-3xl font-bold text-foreground">847</div>
                        <div className="text-sm" style={{ color: 'hsl(25 95% 53%)' }}>↑ 23.4%</div>
                      </motion.div>
                      <motion.div 
                        className="bg-card border rounded-lg p-4 hover-elevate"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <div className="text-sm text-muted-foreground mb-1">Pipeline Value</div>
                        <div className="text-3xl font-bold text-foreground">$12.4M</div>
                        <div className="text-sm" style={{ color: 'hsl(25 95% 53%)' }}>↑ 41.2%</div>
                      </motion.div>
                    </div>
                    
                    {/* Conversion Funnel Chart */}
                    <div className="bg-card border rounded-lg p-4 mt-4">
                      <div className="text-sm font-medium text-foreground mb-3">Conversion Funnel</div>
                      <div className="space-y-3">
                        {[
                          { label: "Leads", value: 100, count: "2,847", color: "bg-blue-500" },
                          { label: "Qualified", value: 75, count: "2,135", color: "bg-purple-500" },
                          { label: "Proposals", value: 45, count: "1,281", color: "bg-indigo-500" },
                          { label: "Negotiations", value: 32, count: "911", color: "bg-violet-500" },
                          { label: "Closed Won", value: 18, count: "512", color: "bg-green-500" }
                        ].map((stage, i) => (
                          <div key={i} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{stage.label}</span>
                              <span className="text-foreground font-medium">{stage.count}</span>
                            </div>
                            <div className="bg-muted h-3 rounded-full overflow-hidden">
                              <motion.div
                                className={`h-full ${stage.color}`}
                                initial={{ width: 0 }}
                                animate={{ width: `${stage.value}%` }}
                                transition={{ delay: i * 0.15, duration: 0.8, ease: "easeOut" }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Pipeline Breakdown */}
                {currentView === "pipeline" && (
                  <motion.div
                    key="pipeline"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <ChevronRight className="w-5 h-5" style={{ color: 'hsl(25 95% 53%)' }} />
                      <h3 className="text-lg font-semibold text-foreground">Top Opportunities</h3>
                    </div>
                    
                    <div className="space-y-3">
                      {[
                        { company: "Fortinet Inc", value: "$2.4M", stage: "Proposal", prob: "85%", color: "bg-green-500" },
                        { company: "Palo Alto Networks", value: "$1.8M", stage: "Negotiation", prob: "75%", color: "bg-yellow-500" },
                        { company: "CrowdStrike", value: "$3.2M", stage: "Discovery", prob: "40%", color: "bg-blue-500" }
                      ].map((deal, i) => (
                        <motion.div
                          key={i}
                          className="bg-card border rounded-lg p-4 hover-elevate"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-semibold text-foreground">{deal.company}</div>
                              <div className="text-sm text-muted-foreground">{deal.stage}</div>
                            </div>
                            <div className="text-right">
                              <div className="font-bold" style={{ color: 'hsl(25 95% 53%)' }}>{deal.value}</div>
                              <div className="text-sm text-muted-foreground">Win Prob: {deal.prob}</div>
                            </div>
                          </div>
                          <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                            <motion.div
                              className={deal.color}
                              initial={{ width: 0 }}
                              animate={{ width: deal.prob }}
                              transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Activity Breakdown */}
                {currentView === "activity" && (
                  <motion.div
                    key="activity"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
                    
                    <div className="space-y-3">
                      {[
                        { time: "2:32 PM", action: "Email sent to CISO", company: "Fortinet", status: "Opened", statusColor: "bg-green-500" },
                        { time: "2:15 PM", action: "Demo call completed", company: "Palo Alto", status: "7m 23s", statusColor: "bg-blue-500" },
                        { time: "1:48 PM", action: "LinkedIn profile viewed", company: "CrowdStrike", status: "Engaged", statusColor: "bg-purple-500" }
                      ].map((activity, i) => (
                        <motion.div
                          key={i}
                          className="bg-card border rounded-lg p-4 hover-elevate"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 flex-1">
                              <div className={`w-2 h-2 ${activity.statusColor} rounded-full`} />
                              <div className="flex-1">
                                <div className="font-medium text-foreground">{activity.action}</div>
                                <div className="text-sm text-muted-foreground">{activity.company}</div>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-medium" style={{ color: 'hsl(25 95% 53%)' }}>{activity.status}</div>
                              <div className="text-xs text-muted-foreground">{activity.time}</div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Performance Analytics */}
                {currentView === "detailed" && (
                  <motion.div
                    key="detailed"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    className="space-y-4"
                  >
                    <h3 className="text-lg font-semibold text-foreground mb-4">Performance Metrics</h3>
                    
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { label: "Total Touchpoints", value: "847", color: "bg-blue-500" },
                        { label: "Active Channels", value: "12", color: "bg-purple-500" },
                        { label: "Conversion Rate", value: "23.4%", color: "bg-green-500" }
                      ].map((metric, i) => (
                        <motion.div
                          key={i}
                          className="bg-card border rounded-lg p-4 text-center hover-elevate"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <div className={`w-3 h-3 ${metric.color} rounded-full mx-auto mb-2`} />
                          <div className="text-2xl font-bold text-foreground mb-1">{metric.value}</div>
                          <div className="text-xs text-muted-foreground">{metric.label}</div>
                        </motion.div>
                      ))}
                    </div>
                    
                    {/* Channel Performance Chart */}
                    <div className="bg-card border rounded-lg p-4 mt-4">
                      <div className="text-sm font-medium text-foreground mb-3">Channel Performance</div>
                      <div className="space-y-3">
                        {[
                          { channel: "Email", performance: 87, color: "bg-blue-500" },
                          { channel: "Phone", performance: 73, color: "bg-green-500" },
                          { channel: "LinkedIn", performance: 94, color: "bg-purple-500" },
                          { channel: "Demos", performance: 56, color: "bg-orange-500" }
                        ].map((item, i) => (
                          <div key={i} className="space-y-1">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{item.channel}</span>
                              <span className="text-foreground font-medium">{item.performance}%</span>
                            </div>
                            <div className="bg-muted h-2 rounded-full overflow-hidden">
                              <motion.div
                                className={item.color}
                                initial={{ width: 0 }}
                                animate={{ width: `${item.performance}%` }}
                                transition={{ delay: 0.2 + i * 0.1, duration: 0.8 }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}