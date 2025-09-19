import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Phone, Users, Calendar, Building2, DollarSign } from "lucide-react";

export default function ProcessAnimation() {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 5;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % totalSteps);
    }, currentStep === 4 ? 8000 : 6000); // Much longer timing for comprehension

    return () => clearInterval(timer);
  }, [currentStep]);

  return (
    <div className="relative w-full max-w-4xl mx-auto h-96 overflow-hidden" data-testid="process-animation">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        >
          
          {/* Step 1: Multiple AI Calls */}
          {currentStep === 0 && (
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="text-center">
                {/* Multiple Phone Calls with AI hub */}
                <div className="relative flex items-center justify-center">
                  {/* Prospect List */}
                  <div className="relative mr-12">
                    <div className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-lg p-3 w-48">
                      <div className="text-xs font-bold text-gray-600 dark:text-gray-300 mb-2 text-center">
                        Prospect List
                      </div>
                      <div className="space-y-1">
                        {[
                          { name: "John Smith", company: "TechCorp" },
                          { name: "Sarah Johnson", company: "InnovateCo" },
                          { name: "Mike Wilson", company: "DataFlow" },
                          { name: "Lisa Chen", company: "CloudTech" },
                          { name: "David Brown", company: "StartupX" }
                        ].map((prospect, index) => (
                          <motion.div
                            key={index}
                            className="flex items-center justify-between p-1 rounded text-xs"
                            initial={{ backgroundColor: 'hsl(0 0% 100% / 0)' }}
                            animate={{ 
                              backgroundColor: index === 0 ? [
                                'hsl(0 0% 100% / 0)', 
                                'hsl(220 100% 95%)', 
                                'hsl(142 71% 95%)'
                              ] : index === 1 ? [
                                'hsl(0 0% 100% / 0)', 
                                'hsl(220 100% 95%)', 
                                'hsl(25 95% 90%)'  // Orange for connected
                              ] : [
                                'hsl(0 0% 100% / 0)', 
                                'hsl(220 100% 95%)', 
                                'hsl(0 0% 100% / 0)'
                              ]
                            }}
                            transition={{ 
                              duration: index === 0 ? 8 : index === 1 ? 6 : 5, 
                              delay: index * 0.8,
                              repeat: index <= 1 ? 0 : Infinity,
                              repeatDelay: 4
                            }}
                          >
                            <div className="flex-1">
                              <div className="font-medium text-gray-800 dark:text-gray-200">
                                {prospect.name}
                              </div>
                              <div className="text-gray-500 dark:text-gray-400 text-xs">
                                {prospect.company}
                              </div>
                            </div>
                            <motion.div
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ 
                                scale: index === 0 ? [0, 1, 1] : index === 1 ? [0, 1, 1] : [0, 1, 1, 0],
                                opacity: index === 0 ? [0, 1, 1] : index === 1 ? [0, 1, 1] : [0, 1, 1, 0]
                              }}
                              transition={{ 
                                duration: index === 0 ? 8 : index === 1 ? 6 : 4, 
                                delay: index * 0.8 + 1,
                                repeat: index <= 1 ? 0 : Infinity,
                                repeatDelay: 5
                              }}
                            >
                              <Phone className="w-3 h-3" style={{ color: index === 1 ? 'hsl(25 95% 53%)' : 'hsl(220 100% 50%)' }} />
                            </motion.div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* AI Dialer Center */}
                  <motion.div
                    className="relative"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
                  >
                    <div className="bg-white dark:bg-gray-900 border-2 border-blue-500 rounded-lg p-4 w-32">
                      <div className="text-center">
                        <motion.div 
                          className="w-16 h-16 mx-auto rounded-full flex items-center justify-center border-2 mb-2" 
                          style={{ 
                            backgroundColor: 'hsl(220 100% 95%)', 
                            borderColor: 'hsl(220 100% 50%)',
                            color: 'hsl(220 100% 50%)'
                          }}
                          animate={{ 
                            boxShadow: [
                              '0 0 0 0 hsla(220, 100%, 50%, 0.7)',
                              '0 0 0 10px hsla(220, 100%, 50%, 0)',
                              '0 0 0 0 hsla(220, 100%, 50%, 0)'
                            ]
                          }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          <span className="font-bold text-sm">AI</span>
                        </motion.div>
                        <div className="text-xs font-bold text-gray-600 dark:text-gray-300">
                          Dialer
                        </div>
                        {/* Active call counter */}
                        <motion.div
                          className="text-xs mt-1"
                          style={{ color: 'hsl(220 100% 50%)' }}
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2.5, repeat: Infinity }}
                        >
                          5 Active Calls
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Human Conversation Flow */}
          {currentStep === 1 && (
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="flex items-center space-x-20">
                {/* Seller (xDR) */}
                <motion.div
                  className="relative"
                  initial={{ scale: 0, x: -100 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ delay: 1, type: "spring", stiffness: 150, damping: 12 }}
                >
                  <div className="w-20 h-20 rounded-full flex items-center justify-center border-4" 
                       style={{ 
                         backgroundColor: 'hsl(142 71% 95%)', 
                         borderColor: 'hsl(142 71% 45%)'
                       }}>
                    <Users className="w-10 h-10" style={{ color: 'hsl(142 71% 45%)' }} />
                  </div>
                  <motion.div
                    className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-sm font-bold"
                    style={{ color: 'hsl(142 71% 45%)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    xDR
                  </motion.div>
                </motion.div>

                {/* Connection Animation */}
                <div className="relative flex-1 max-w-40 flex items-center justify-center">
                  {/* Audio/Voice waves flowing between them */}
                  <motion.div
                    className="relative w-full h-16 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                  >
                    {/* Multiple voice wave lines flowing left to right */}
                    {[0, 1, 2, 3].map((index) => (
                      <motion.div
                        key={`wave-${index}`}
                        className="absolute rounded-full"
                        style={{ 
                          width: '8px',
                          height: `${12 + index * 4}px`,
                          backgroundColor: 'hsl(142 71% 45%)',
                          left: `${index * 20 + 10}px`,
                          top: '50%',
                          transformOrigin: 'center'
                        }}
                        initial={{ scaleY: 0.2, opacity: 0.3 }}
                        animate={{ 
                          scaleY: [0.2, 1.5, 0.8, 1.2, 0.2],
                          opacity: [0.3, 1, 0.7, 1, 0.3],
                          y: [-20, 0, -10, 5, -20]
                        }}
                        transition={{ 
                          duration: 2.5,
                          delay: 2.5 + index * 0.2,
                          repeat: Infinity,
                          repeatDelay: 1,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                    
                    {/* Return voice waves (prospect talking back) */}
                    {[0, 1, 2].map((index) => (
                      <motion.div
                        key={`return-wave-${index}`}
                        className="absolute rounded-full"
                        style={{ 
                          width: '6px',
                          height: `${8 + index * 3}px`,
                          backgroundColor: 'hsl(220 100% 50%)',
                          right: `${index * 15 + 15}px`,
                          top: '50%',
                          transformOrigin: 'center'
                        }}
                        initial={{ scaleY: 0.2, opacity: 0.3 }}
                        animate={{ 
                          scaleY: [0.2, 1.2, 0.6, 1, 0.2],
                          opacity: [0.3, 0.9, 0.6, 0.9, 0.3],
                          y: [15, -5, 10, -2, 15]
                        }}
                        transition={{ 
                          duration: 2,
                          delay: 3.5 + index * 0.15,
                          repeat: Infinity,
                          repeatDelay: 1.5,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </motion.div>
                </div>

                {/* Prospect */}
                <motion.div
                  className="relative"
                  initial={{ scale: 0, x: 100 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ delay: 1.5, type: "spring", stiffness: 150, damping: 12 }}
                >
                  <div className="w-20 h-20 rounded-full flex items-center justify-center border-4" 
                       style={{ 
                         backgroundColor: 'hsl(220 100% 95%)', 
                         borderColor: 'hsl(220 100% 50%)'
                       }}>
                    <Users className="w-10 h-10" style={{ color: 'hsl(220 100% 50%)' }} />
                  </div>
                  <motion.div
                    className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-sm font-bold"
                    style={{ color: 'hsl(220 100% 50%)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    Prospect
                  </motion.div>
                </motion.div>
              </div>
            </div>
          )}

          {/* Step 3: Calendar Booking */}
          {currentStep === 2 && (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Conversation flowing out to the left */}
              <motion.div
                className="absolute left-0"
                initial={{ opacity: 1, x: 0, scale: 1 }}
                animate={{ opacity: 0.3, x: -150, scale: 0.6 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center border-2" 
                       style={{ 
                         backgroundColor: 'hsl(142 71% 95%)', 
                         borderColor: 'hsl(142 71% 45%)'
                       }}>
                    <Users className="w-6 h-6" style={{ color: 'hsl(142 71% 45%)' }} />
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">Connected</div>
                </div>
              </motion.div>

              <motion.div
                className="relative"
                initial={{ scale: 0, x: 100 }}
                animate={{ scale: 1, x: 0 }}
                transition={{ delay: 1, type: "spring", stiffness: 120, damping: 15 }}
              >
                {/* Calendar Grid Layout */}
                <div className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-lg p-4 w-64 h-48">
                  {/* Calendar Header */}
                  <div className="text-center mb-3 text-sm font-medium text-gray-600 dark:text-gray-300">
                    Calendar
                  </div>
                  
                  {/* Time Slots */}
                  <div className="space-y-1">
                    {/* 10am slot - Busy */}
                    <motion.div
                      className="flex items-center h-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="w-12 text-xs text-gray-500 dark:text-gray-400">10am</div>
                      <div className="flex-1 bg-orange-500 rounded text-white text-xs px-2 py-1 font-medium">
                        Busy
                      </div>
                    </motion.div>

                    {/* 11am slot - Busy */}
                    <motion.div
                      className="flex items-center h-8"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      <div className="w-12 text-xs text-gray-500 dark:text-gray-400">11am</div>
                      <div className="flex-1 bg-orange-500 rounded text-white text-xs px-2 py-1 font-medium">
                        Busy<br/>11 - 11:45am
                      </div>
                    </motion.div>

                    {/* 12pm slot - Available, then fills with meeting */}
                    <motion.div
                      className="flex items-center h-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      <div className="w-12 text-xs text-gray-500 dark:text-gray-400">12pm</div>
                      <motion.div
                        className="flex-1 rounded text-white text-xs px-2 py-1 font-medium"
                        initial={{ backgroundColor: 'hsl(0 0% 100% / 0)', border: '1px dashed #d1d5db' }}
                        animate={{ backgroundColor: 'hsl(142 71% 45%)' }}
                        transition={{ delay: 2, duration: 1.5 }}
                      >
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 3 }}
                        >
                          Initial Meeting
                        </motion.span>
                      </motion.div>
                    </motion.div>

                    {/* 1pm slot - Available */}
                    <motion.div
                      className="flex items-center h-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      <div className="w-12 text-xs text-gray-500 dark:text-gray-400">1pm</div>
                      <div className="flex-1 border border-dashed border-gray-300 dark:border-gray-600 rounded h-full"></div>
                    </motion.div>

                    {/* 2pm slot - Available */}
                    <motion.div
                      className="flex items-center h-6"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 }}
                    >
                      <div className="w-12 text-xs text-gray-500 dark:text-gray-400">2pm</div>
                      <div className="flex-1 border border-dashed border-gray-300 dark:border-gray-600 rounded h-full"></div>
                    </motion.div>
                  </div>
                </div>

                {/* Booking confirmation animation */}
                <motion.div
                  className="absolute -top-4 -right-4 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 4, type: "spring", stiffness: 200 }}
                >
                  <span className="text-white font-bold text-sm">✓</span>
                </motion.div>
              </motion.div>
            </div>
          )}

          {/* Step 4: Meeting Flows to CRM Opportunity */}
          {currentStep === 3 && (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Calendar fading out on the left */}
              <motion.div
                className="absolute left-0"
                initial={{ opacity: 1, x: 0, scale: 1 }}
                animate={{ opacity: 0.3, x: -100, scale: 0.7 }}
                transition={{ duration: 2, ease: "easeInOut" }}
              >
                <Calendar className="w-12 h-12" style={{ color: 'hsl(142 71% 45%)' }} />
                <div className="text-xs text-center mt-1 text-gray-600 dark:text-gray-300">Booked</div>
              </motion.div>

              <div className="flex items-center space-x-16">
                {/* Calendar/Meeting */}
                <motion.div
                  className="relative"
                  initial={{ scale: 0, x: -100 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ delay: 1, type: "spring", stiffness: 150, damping: 12 }}
                >
                  <Calendar className="w-16 h-16" style={{ color: 'hsl(142 71% 45%)' }} />
                  <motion.div
                    className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-sm font-bold whitespace-nowrap"
                    style={{ color: 'hsl(142 71% 45%)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    Initial Meeting
                  </motion.div>
                </motion.div>

                {/* Flow Arrow */}
                <motion.div
                  className="relative"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ delay: 1.5, duration: 1.5 }}
                >
                  <svg width="80" height="20" viewBox="0 0 80 20">
                    <defs>
                      <linearGradient id="flowArrowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{stopColor: "hsl(142 71% 45%)", stopOpacity: 0.3}} />
                        <stop offset="70%" style={{stopColor: "hsl(25 95% 53%)", stopOpacity: 0.8}} />
                        <stop offset="100%" style={{stopColor: "hsl(25 95% 53%)", stopOpacity: 1}} />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M 5 10 L 65 10 L 60 5 M 65 10 L 60 15"
                      stroke="url(#flowArrowGradient)"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 1, duration: 0.8 }}
                    />
                  </svg>
                </motion.div>

                {/* CRM/Salesforce */}
                <motion.div
                  className="relative"
                  initial={{ scale: 0, x: 50 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ delay: 1.2, type: "spring", stiffness: 150, damping: 12 }}
                >
                  <Building2 className="w-20 h-20" style={{ color: 'hsl(25 95% 53%)' }} />
                  <motion.div
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-sm flex items-center justify-center"
                    style={{ backgroundColor: 'hsl(25 95% 53%)' }}
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
                  >
                    <span className="text-white text-xs font-bold">$</span>
                  </motion.div>
                  <motion.div
                    className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-sm font-bold"
                    style={{ color: 'hsl(25 95% 53%)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.7 }}
                  >
                    Opportunity
                  </motion.div>
                </motion.div>
              </div>
            </div>
          )}

          {/* Step 5: Opportunity Explodes to Money */}
          {currentStep === 4 && (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Center Stage */}
              <div className="relative">
                {/* CRM Opportunity appears and then explodes */}
                <motion.div
                  className="relative"
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 0] }}
                  transition={{ delay: 1, duration: 2, ease: "easeInOut" }}
                >
                  <Building2 className="w-24 h-24" style={{ color: 'hsl(25 95% 53%)' }} />
                  <motion.div
                    className="absolute -top-3 -right-3 w-8 h-8 rounded-sm flex items-center justify-center"
                    style={{ backgroundColor: 'hsl(25 95% 53%)' }}
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1, 2, 0] }}
                    transition={{ delay: 1.5, duration: 1.5 }}
                  >
                    <span className="text-white text-sm font-bold">$</span>
                  </motion.div>
                  <motion.div
                    className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-lg font-bold whitespace-nowrap"
                    style={{ color: 'hsl(25 95% 53%)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ delay: 1.2, duration: 1.8 }}
                  >
                    Deal&nbsp;Closed!
                  </motion.div>
                </motion.div>

                {/* Dollars exploding outward and then gathering at center */}
                {[...Array(16)].map((_, index) => (
                  <motion.div
                    key={index}
                    className="absolute"
                    initial={{ 
                      scale: 0, 
                      x: 0, 
                      y: 0,
                      rotate: 0 
                    }}
                    animate={{ 
                      scale: [0, 0, 1.5, 1],
                      x: [
                        0, 
                        Math.cos(index * 22.5 * Math.PI / 180) * 150,
                        Math.cos(index * 22.5 * Math.PI / 180) * 120,
                        Math.cos(index * 22.5 * Math.PI / 180) * 30
                      ],
                      y: [
                        0,
                        Math.sin(index * 22.5 * Math.PI / 180) * 150,
                        Math.sin(index * 22.5 * Math.PI / 180) * 120,
                        Math.sin(index * 22.5 * Math.PI / 180) * 30
                      ],
                      rotate: [0, 180, 360, 720]
                    }}
                    transition={{ 
                      delay: 2.5 + index * 0.05, 
                      duration: 3,
                      ease: "easeInOut"
                    }}
                  >
                    <DollarSign 
                      className="w-8 h-8" 
                      style={{ color: 'hsl(142 71% 45%)' }} 
                    />
                  </motion.div>
                ))}

                {/* Final celebration - big dollars at center */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 5, duration: 1.5, type: "spring", stiffness: 100 }}
                >
                  <div className="flex space-x-4">
                    {[0, 1, 2, 3].map((index) => (
                      <motion.div
                        key={index}
                        initial={{ scale: 0, y: 100 }}
                        animate={{ scale: 1, y: 0 }}
                        transition={{ 
                          delay: 5.5 + index * 0.15, 
                          type: "spring",
                          stiffness: 200,
                          damping: 8
                        }}
                      >
                        <DollarSign className="w-16 h-16" style={{ color: 'hsl(142 71% 45%)' }} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Revenue Generated Text */}
                <motion.div
                  className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-xl font-bold whitespace-nowrap"
                  style={{ color: 'hsl(142 71% 45%)' }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 6.5, duration: 1 }}
                >
                  Revenue Generated!
                </motion.div>
              </div>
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