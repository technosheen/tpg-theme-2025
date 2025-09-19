import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Phone, Users, Calendar, Building2, DollarSign } from "lucide-react";

export default function ProcessAnimation() {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 5;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % totalSteps);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full max-w-2xl mx-auto h-96 overflow-hidden" data-testid="process-animation">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          
          {/* Step 1: Multiple AI Calls */}
          {currentStep === 0 && (
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="text-center">
                {/* Multiple Phone Calls with AI hub */}
                <div className="relative flex items-center justify-center">
                  {/* Left side calls */}
                  <div className="relative mr-16">
                    {[0, 1, 2].map((index) => (
                      <motion.div
                        key={index}
                        className="absolute"
                        style={{ 
                          top: `${(index - 1) * 60}px`,
                          left: `${-30 + Math.cos(index * 45 * Math.PI / 180) * 40}px`
                        }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: index * 0.2, type: "spring" }}
                      >
                        <div className="relative">
                          <Phone className="w-10 h-10" style={{ color: 'hsl(220 100% 50%)' }} />
                          <motion.div
                            className="absolute inset-0 border-2 rounded-full"
                            style={{ borderColor: 'hsl(220 100% 50%)' }}
                            animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
                            transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* AI Center Hub */}
                  <motion.div
                    className="relative"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  >
                    <div className="w-20 h-20 rounded-full flex items-center justify-center border-3" 
                         style={{ 
                           backgroundColor: 'hsl(220 100% 95%)', 
                           borderColor: 'hsl(220 100% 50%)',
                           color: 'hsl(220 100% 50%)'
                         }}>
                      <span className="font-bold text-lg">AI</span>
                    </div>
                    <motion.div
                      className="absolute inset-0 border-3 rounded-full"
                      style={{ borderColor: 'hsl(220 100% 50%)' }}
                      animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.2, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  </motion.div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Connection Made */}
          {currentStep === 1 && (
            <div className="relative w-full h-full flex items-center justify-center">
              <motion.div
                className="relative"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 150, damping: 12 }}
              >
                <div className="w-24 h-24 rounded-full flex items-center justify-center border-4" 
                     style={{ 
                       backgroundColor: 'hsl(142 71% 95%)', 
                       borderColor: 'hsl(142 71% 45%)'
                     }}>
                  <Users className="w-12 h-12" style={{ color: 'hsl(142 71% 45%)' }} />
                </div>
                <motion.div
                  className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 300 }}
                >
                  <span className="text-white font-bold">✓</span>
                </motion.div>
                {/* Success particles */}
                {[...Array(8)].map((_, index) => (
                  <motion.div
                    key={index}
                    className="absolute w-3 h-3 rounded-full"
                    style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      scale: [0, 1, 0],
                      x: Math.cos(index * 45 * Math.PI / 180) * 40,
                      y: Math.sin(index * 45 * Math.PI / 180) * 40
                    }}
                    transition={{ delay: 0.8, duration: 1 }}
                  />
                ))}
              </motion.div>
            </div>
          )}

          {/* Step 3: Calendar Booking */}
          {currentStep === 2 && (
            <div className="relative w-full h-full flex items-center justify-center">
              <motion.div
                className="relative"
                initial={{ scale: 0, y: 50 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 120, damping: 15 }}
              >
                <Calendar className="w-20 h-20" style={{ color: 'hsl(262 83% 58%)' }} />
                {/* Calendar slots filling */}
                {[
                  { top: 16, left: 16, delay: 0.5 },
                  { top: 24, left: 16, delay: 0.7 },
                  { top: 32, left: 16, delay: 0.9 },
                ].map((slot, index) => (
                  <motion.div
                    key={index}
                    className="absolute rounded-sm"
                    style={{ 
                      top: `${slot.top}px`, 
                      left: `${slot.left}px`,
                      width: index === 1 ? '32px' : '8px',
                      height: '4px',
                      backgroundColor: 'hsl(262 83% 58%)'
                    }}
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ delay: slot.delay, duration: 0.6 }}
                  />
                ))}
                {/* Meeting confirmation pulse */}
                <motion.div
                  className="absolute inset-0 border-3 rounded-lg"
                  style={{ borderColor: 'hsl(262 83% 58%)' }}
                  animate={{ scale: [1, 1.1, 1], opacity: [0.8, 0.3, 0.8] }}
                  transition={{ delay: 1.2, duration: 1.5, repeat: Infinity }}
                />
              </motion.div>
            </div>
          )}

          {/* Step 4: Salesforce Opportunity */}
          {currentStep === 3 && (
            <div className="relative w-full h-full flex items-center justify-center">
              <motion.div
                className="relative"
                initial={{ scale: 0, x: -100, opacity: 0 }}
                animate={{ scale: 1, x: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 100, damping: 12 }}
              >
                <Building2 className="w-20 h-20" style={{ color: 'hsl(25 95% 53%)' }} />
                <motion.div
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-sm flex items-center justify-center"
                  style={{ backgroundColor: 'hsl(25 95% 53%)' }}
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                >
                  <span className="text-white text-xs font-bold">$</span>
                </motion.div>
                {/* Data flow lines */}
                <svg className="absolute -inset-8 w-32 h-32" viewBox="0 0 128 128">
                  <motion.circle
                    cx="64" cy="64" r="50"
                    stroke="hsl(25 95% 53%)"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="8 4"
                    initial={{ rotate: 0, opacity: 0 }}
                    animate={{ rotate: 360, opacity: 0.6 }}
                    transition={{ delay: 0.8, duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                </svg>
              </motion.div>
            </div>
          )}

          {/* Step 5: Money Generated */}
          {currentStep === 4 && (
            <div className="relative w-full h-full flex items-center justify-center">
              <motion.div
                className="relative"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 150, damping: 10 }}
              >
                <div className="flex space-x-2">
                  {[0, 1, 2].map((index) => (
                    <motion.div
                      key={index}
                      initial={{ scale: 0, y: 50, rotate: -180 }}
                      animate={{ scale: 1, y: 0, rotate: 0 }}
                      transition={{ 
                        delay: index * 0.15, 
                        type: "spring",
                        stiffness: 200,
                        damping: 8
                      }}
                    >
                      <DollarSign className="w-12 h-12" style={{ color: 'hsl(142 71% 45%)' }} />
                    </motion.div>
                  ))}
                </div>
                {/* Money burst animation */}
                {[...Array(12)].map((_, index) => (
                  <motion.div
                    key={index}
                    className="absolute w-2 h-2 rounded-full"
                    style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      scale: [0, 1.5, 0],
                      x: Math.cos(index * 30 * Math.PI / 180) * 60,
                      y: Math.sin(index * 30 * Math.PI / 180) * 60
                    }}
                    transition={{ delay: 0.8 + index * 0.05, duration: 1.2 }}
                  />
                ))}
              </motion.div>
            </div>
          )}

        </motion.div>
      </AnimatePresence>

      {/* Step indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {[...Array(totalSteps)].map((_, index) => (
          <motion.div
            key={index}
            className="w-2 h-2 rounded-full"
            style={{
              backgroundColor: index === currentStep ? 'hsl(220 100% 50%)' : 'hsl(220 8% 60%)'
            }}
            animate={{
              scale: index === currentStep ? 1.5 : 1,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </div>
  );
}