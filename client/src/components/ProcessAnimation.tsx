import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Phone, Users, Calendar, Building2, DollarSign } from "lucide-react";

export default function ProcessAnimation() {
  const [animationCycle, setAnimationCycle] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimationCycle((prev) => prev + 1);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-2xl mx-auto h-96 overflow-hidden" data-testid="process-animation">
      <AnimatePresence mode="wait">
        <motion.div
          key={animationCycle}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Multiple Calls Stage */}
          <div className="relative w-full h-full flex items-center justify-center">
            
            {/* Background Flow Lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 300">
              <defs>
                <linearGradient id="flowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{stopColor: "hsl(var(--primary))", stopOpacity: 0}} />
                  <stop offset="50%" style={{stopColor: "hsl(var(--primary))", stopOpacity: 0.6}} />
                  <stop offset="100%" style={{stopColor: "hsl(var(--primary))", stopOpacity: 0}} />
                </linearGradient>
              </defs>
              
              {/* Flowing path from calls to person */}
              <motion.path
                d="M 50 100 Q 150 80 250 150"
                stroke="url(#flowGradient)"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path
                d="M 50 150 Q 150 130 250 150"
                stroke="url(#flowGradient)"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.3, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.path
                d="M 50 200 Q 150 180 250 150"
                stroke="url(#flowGradient)"
                strokeWidth="3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
              />
              
              {/* Flow from person to calendar */}
              <motion.path
                d="M 250 150 Q 300 120 350 150"
                stroke="url(#flowGradient)"
                strokeWidth="4"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, delay: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </svg>

            {/* Multiple Phone Calls */}
            <div className="absolute left-8 top-1/2 transform -translate-y-1/2">
              {[0, 1, 2].map((index) => (
                <motion.div
                  key={index}
                  className="absolute"
                  style={{ top: `${index * 50 - 50}px` }}
                  initial={{ scale: 0, x: -20 }}
                  animate={{ 
                    scale: [0, 1, 1, 0.8],
                    x: [-20, 0, 0, 20],
                    opacity: [0, 1, 1, 0.6]
                  }}
                  transition={{
                    duration: 2,
                    delay: index * 0.3,
                    repeat: Infinity,
                    repeatDelay: 2
                  }}
                >
                  <div className="relative">
                    <Phone className="w-8 h-8 text-blue-500" />
                    {/* Ringing effect */}
                    <motion.div
                      className="absolute inset-0 border-2 border-blue-500 rounded-full"
                      initial={{ scale: 1, opacity: 0.8 }}
                      animate={{ scale: 2, opacity: 0 }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: index * 0.3
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* AI Dialer Center */}
            <motion.div
              className="absolute left-32 top-1/2 transform -translate-y-1/2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
            >
              <div className="relative">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center border-2 border-blue-500">
                  <span className="text-blue-500 font-bold text-sm">AI</span>
                </div>
                <motion.div
                  className="absolute inset-0 border-2 border-blue-500 rounded-full"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.8, 0.3, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
            </motion.div>

            {/* Connection Success - Person/xDR */}
            <motion.div
              className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 1.5, type: "spring" }}
            >
              <div className="relative">
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center border-3 border-green-500">
                  <Users className="w-10 h-10 text-green-500" />
                </div>
                <motion.div
                  className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 2, type: "spring" }}
                >
                  <span className="text-white text-xs">✓</span>
                </motion.div>
              </div>
            </motion.div>

            {/* Calendar Booking */}
            <motion.div
              className="absolute right-16 top-1/2 transform -translate-y-1/2"
              initial={{ scale: 0, x: 20 }}
              animate={{ scale: 1, x: 0 }}
              transition={{ delay: 2.5, type: "spring" }}
            >
              <div className="relative">
                <Calendar className="w-16 h-16 text-purple-500" />
                {/* Meeting slot filling animation */}
                <motion.div
                  className="absolute top-4 left-4 w-2 h-2 bg-purple-500 rounded-sm"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 3, type: "spring" }}
                />
                <motion.div
                  className="absolute top-6 left-4 w-4 h-1 bg-purple-500 rounded-sm"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ delay: 3.2, duration: 0.5 }}
                />
              </div>
            </motion.div>

            {/* Salesforce Opportunity (bottom flow) */}
            <motion.div
              className="absolute bottom-16 left-1/2 transform -translate-x-1/2"
              initial={{ scale: 0, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ delay: 3.2, type: "spring" }}
            >
              <div className="relative">
                <Building2 className="w-12 h-12 text-orange-500" />
                <motion.div
                  className="absolute -top-1 -right-1 w-4 h-4 bg-orange-500 rounded-sm"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 3.5, type: "spring" }}
                />
              </div>
            </motion.div>

            {/* Money/Deal Closed */}
            <motion.div
              className="absolute bottom-16 right-16"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 3.5, type: "spring" }}
            >
              <div className="flex space-x-1">
                {[0, 1, 2].map((index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, y: 10 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ 
                      delay: 3.7 + index * 0.1, 
                      type: "spring",
                      stiffness: 200 
                    }}
                  >
                    <DollarSign className="w-8 h-8 text-emerald-500" />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Particles/Success Burst */}
            <motion.div
              className="absolute bottom-16 right-16"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 1] }}
              transition={{ delay: 4, duration: 0.8 }}
            >
              {[...Array(6)].map((_, index) => (
                <motion.div
                  key={index}
                  className="absolute w-2 h-2 bg-emerald-400 rounded-full"
                  initial={{ scale: 0, x: 0, y: 0 }}
                  animate={{ 
                    scale: [0, 1, 0],
                    x: Math.cos(index * 60 * Math.PI / 180) * 20,
                    y: Math.sin(index * 60 * Math.PI / 180) * 20
                  }}
                  transition={{ delay: 4, duration: 0.8 }}
                />
              ))}
            </motion.div>

          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}