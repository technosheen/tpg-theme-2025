import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, TrendingUp, Users, Target } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative py-20 px-8 overflow-hidden">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50/30 via-white to-blue-50/20 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800" />
      
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div 
            className="space-y-8 z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                <h1 className="font-bold text-[#262626] dark:text-white leading-tight" data-testid="text-hero-headline">
                  <div className="text-5xl lg:text-6xl mb-3">Build a</div>
                  <div className="text-6xl lg:text-7xl mb-3" style={{ color: 'hsl(25 95% 53%)' }}>
                    Predictable Pipeline
                  </div>
                  <div className="text-4xl lg:text-5xl text-[#262626] dark:text-white">with TPG</div>
                </h1>
              </motion.div>
              
              <motion.p 
                className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl" 
                data-testid="text-hero-subhead"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                Our SDR-as-a-Service model combines AI-enabled SDR teams with 10+ layers of support functions, 28+ data sources and a full GTM tech stack.
              </motion.p>

              {/* Key benefits */}
              <motion.div
                className="space-y-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
              >
                {[
                  "3x more qualified meetings",
                  "87% reduction in cost per lead",
                  "Full executive reporting dashboards"
                ].map((benefit, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 + i * 0.1, duration: 0.4 }}
                  >
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: 'hsl(25 95% 53%)' }} />
                    <span className="text-gray-700 dark:text-gray-200 font-medium">{benefit}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* CTAs */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <Button 
                size="lg" 
                className="group"
                data-testid="button-talk-to-tpg-hero"
              >
                Talk to TPG
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                data-testid="button-see-how-it-works"
              >
                See How It Works
              </Button>
            </motion.div>
          </motion.div>

          {/* Right: Graphics */}
          <div className="relative h-[500px] lg:h-[600px]">
            {/* Main gradient circle */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
              style={{
                background: 'linear-gradient(135deg, hsl(25 95% 53%) 0%, hsl(220 100% 60%) 100%)',
                filter: 'blur(80px)',
                opacity: 0.3
              }}
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.4, 0.3]
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />

            {/* Floating cards with icons */}
            <motion.div
              className="absolute top-12 left-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-slate-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'hsl(25 95% 53%)' }}>
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">3.2x</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">More Meetings</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute top-32 right-12 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-slate-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">87%</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Cost Reduction</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-24 left-16 bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-slate-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">500+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Active SDRs</div>
                </div>
              </div>
            </motion.div>

            {/* Central illustration - Pipeline visual */}
            <motion.div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              <div className="relative w-full h-full">
                {/* Pipeline funnel graphic */}
                <motion.div
                  className="absolute inset-0"
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                >
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full border-2"
                      style={{
                        top: '50%',
                        left: '50%',
                        width: `${100 + i * 60}%`,
                        height: `${100 + i * 60}%`,
                        transform: 'translate(-50%, -50%)',
                        borderColor: i === 0 ? 'hsl(25 95% 53%)' : i === 1 ? 'hsl(220 100% 60%)' : 'hsl(142 71% 60%)',
                        opacity: 0.2
                      }}
                      animate={{
                        scale: [1, 1.05, 1],
                        opacity: [0.2, 0.3, 0.2]
                      }}
                      transition={{
                        duration: 4 + i,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.5
                      }}
                    />
                  ))}
                </motion.div>

                {/* Center AI badge */}
                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full flex items-center justify-center shadow-2xl"
                  style={{
                    background: 'linear-gradient(135deg, hsl(25 95% 53%) 0%, hsl(30 90% 45%) 100%)'
                  }}
                  animate={{
                    scale: [1, 1.1, 1],
                    boxShadow: [
                      '0 10px 40px rgba(251, 146, 60, 0.3)',
                      '0 10px 60px rgba(251, 146, 60, 0.5)',
                      '0 10px 40px rgba(251, 146, 60, 0.3)'
                    ]
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <span className="text-white font-bold text-xl">AI</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Decorative dots */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  backgroundColor: i % 2 === 0 ? 'hsl(25 95% 53%)' : 'hsl(220 100% 60%)',
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  opacity: 0.4
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.4, 0.8, 0.4]
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
