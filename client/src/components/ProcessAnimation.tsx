import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Phone, Users, Calendar, Building2, DollarSign, Mic } from "lucide-react";

export default function ProcessAnimation() {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 6;
  
  // Proper duration for each step to allow animations to complete
  const stepDurations = [5200, 5500, 5500, 4500, 4500, 6000]; // [AI Dialer, Conversation, Calendar, Flow to CRM, Deal Close, Sales Chart]

  useEffect(() => {
    const timeout = setTimeout(() => {
      setCurrentStep((prev) => (prev + 1) % totalSteps);
    }, stepDurations[currentStep]);

    return () => clearTimeout(timeout);
  }, [currentStep]);

  return (
    <div className="relative w-full max-w-4xl mx-auto h-96 overflow-hidden" data-testid="process-animation">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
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
                              backgroundColor: index === 1 ? [
                                'hsl(0 0% 100% / 0)', 
                                'hsl(220 100% 95%)', 
                                'hsl(25 95% 90%)',  // Orange for dialing
                                'hsl(25 95% 90%)',  // Stay orange briefly
                                'hsl(142 71% 95%)'  // Then green for connected
                              ] : [
                                'hsl(0 0% 100% / 0)', 
                                'hsl(220 100% 95%)', 
                                'hsl(25 95% 90%)',   // All others turn orange for dialing
                                'hsl(25 95% 90%)'    // Stay orange
                              ]
                            }}
                            transition={{ 
                              duration: index === 1 ? 3 : 2, 
                              delay: index * 0.5,  // Faster progression to fit in 3 seconds
                              times: index === 1 ? [0, 0.3, 0.6, 0.85, 1] : [0, 0.4, 0.8, 1],
                              repeat: 0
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
                                scale: [0, 1, 1],
                                opacity: [0, 1, 1]
                              }}
                              transition={{ 
                                duration: 2, 
                                delay: index * 0.5 + 0.8,  // Faster timing to match background colors
                                repeat: 0
                              }}
                            >
                              <Phone className="w-3 h-3" style={{ color: 'hsl(25 95% 53%)' }} />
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
              <div className="flex items-center space-x-24">
                {/* Seller (xDR) */}
                <motion.div
                  className="relative"
                  initial={{ scale: 0, x: -100 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ delay: 0.5, type: "spring", stiffness: 150, damping: 12 }}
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
                    transition={{ delay: 0.8 }}
                  >
                    xDR
                  </motion.div>
                  
                  {/* xDR's Microphone - always visible */}
                  <motion.div
                    className="absolute -right-8 top-4"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
                  >
                    <div className="relative">
                      <Mic className="w-6 h-6" style={{ color: 'hsl(142 71% 45%)' }} />
                      
                      {/* Sound waves from xDR's microphone - only when xDR is speaking */}
                      {[0, 1, 2].map((index) => (
                        <motion.div
                          key={`xdr-wave-${index}`}
                          className="absolute rounded-full"
                          style={{ 
                            width: '4px',
                            height: `${8 + index * 2}px`,
                            backgroundColor: 'hsl(142 71% 45%)',
                            left: `${25 + index * 8}px`,
                            top: '50%',
                            transformOrigin: 'center',
                            transform: 'translateY(-50%)'
                          }}
                          initial={{ scaleY: 0.1, opacity: 0 }}
                          animate={{ 
                            scaleY: [0.1, 1.8, 0.4, 1.5, 0.8, 1.2, 0.1],
                            opacity: [0, 1, 0.7, 1, 0.8, 1, 0]
                          }}
                          transition={{ 
                            duration: 2.2,
                            delay: 1.3 + index * 0.08,
                            times: [0, 0.2, 0.4, 0.6, 0.75, 0.9, 1],
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </motion.div>

                {/* Conversation Flow Indicator */}
                <motion.div
                  className="flex flex-col items-center space-y-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                >
                  <motion.div
                    className="text-xs font-medium text-gray-600 dark:text-gray-300"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    Live Conversation
                  </motion.div>
                  <motion.div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                    animate={{ 
                      scale: [1, 1.5, 1],
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>

                {/* Prospect */}
                <motion.div
                  className="relative"
                  initial={{ scale: 0, x: 100 }}
                  animate={{ scale: 1, x: 0 }}
                  transition={{ delay: 0.8, type: "spring", stiffness: 150, damping: 12 }}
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
                    transition={{ delay: 1.1 }}
                  >
                    Prospect
                  </motion.div>
                  
                  {/* Prospect's Microphone - always visible */}
                  <motion.div
                    className="absolute -left-8 top-4"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
                  >
                    <div className="relative">
                      <Mic className="w-6 h-6" style={{ color: 'hsl(220 100% 50%)' }} />
                      
                      {/* Sound waves from prospect's microphone - only when prospect is speaking */}
                      {[0, 1, 2].map((index) => (
                        <motion.div
                          key={`prospect-wave-${index}`}
                          className="absolute rounded-full"
                          style={{ 
                            width: '4px',
                            height: `${6 + index * 2}px`,
                            backgroundColor: 'hsl(220 100% 50%)',
                            right: `${25 + index * 8}px`,
                            top: '50%',
                            transformOrigin: 'center',
                            transform: 'translateY(-50%)'
                          }}
                          initial={{ scaleY: 0.1, opacity: 0 }}
                          animate={{ 
                            scaleY: [0.1, 1.2, 0.6, 1.4, 0.5, 1.1, 0.1],
                            opacity: [0, 1, 0.8, 1, 0.7, 1, 0]
                          }}
                          transition={{ 
                            duration: 1.8,
                            delay: 3.8 + index * 0.06,
                            times: [0, 0.15, 0.35, 0.55, 0.7, 0.85, 1],
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          )}

          {/* Step 3: Calendar Booking */}
          {currentStep === 2 && (
            <div className="relative w-full h-full flex items-center justify-center">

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
                  transition={{ delay: 3.5, type: "spring", stiffness: 200 }}
                >
                  <span className="text-white font-bold text-sm">✓</span>
                </motion.div>
              </motion.div>
            </div>
          )}

          {/* Step 4: Meeting Expands into Salesforce CRM Opportunity */}
          {currentStep === 3 && (
            <div className="relative w-full h-full flex items-center justify-center">
              
              {/* Start with the calendar meeting (from previous step) */}
              <motion.div
                className="relative"
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ delay: 0.5, duration: 1, ease: "easeInOut" }}
              >
                {/* Calendar interface that expands */}
                <motion.div
                  className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-lg p-4"
                  initial={{ width: '16rem', height: '12rem' }}
                  animate={{ 
                    width: ['16rem', '20rem', '24rem'],
                    height: ['12rem', '14rem', '16rem'],
                    borderColor: ['hsl(142 71% 45%)', 'hsl(142 71% 45%)', 'hsl(25 95% 53%)']
                  }}
                  transition={{ 
                    delay: 1,
                    duration: 2,
                    times: [0, 0.6, 1],
                    ease: "easeInOut"
                  }}
                >
                  {/* Meeting details that expand into opportunity fields */}
                  <motion.div
                    className="space-y-3"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: [1, 0.8, 1] }}
                    transition={{ delay: 1.5, duration: 1.5 }}
                  >
                    {/* Meeting title transforms to opportunity name */}
                    <div className="font-bold text-center border-b pb-2 relative h-8">
                      {/* Initial Meeting text fades out */}
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ color: 'hsl(142 71% 45%)' }}
                        initial={{ opacity: 1 }}
                        animate={{ opacity: 0 }}
                        transition={{ delay: 1.8, duration: 0.8 }}
                      >
                        Initial Meeting
                      </motion.div>
                      
                      {/* Create Opportunity text fades in */}
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ color: 'hsl(25 95% 53%)' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.6, duration: 0.8 }}
                      >
                        Create Opportunity
                      </motion.div>
                    </div>

                    {/* Meeting details become opportunity fields */}
                    <div className="space-y-2 text-sm">
                      {/* Existing meeting fields that smoothly transition */}
                      <motion.div
                        className="flex justify-between items-center p-2 rounded transition-colors duration-1000"
                        initial={{ backgroundColor: 'hsl(142 71% 95%)' }}
                        animate={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        transition={{ delay: 2.2, duration: 1 }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Date:</span>
                        <span className="font-medium">Dec 15, 2024</span>
                      </motion.div>

                      <motion.div
                        className="flex justify-between items-center p-2 rounded transition-colors duration-1000"
                        initial={{ backgroundColor: 'hsl(142 71% 95%)' }}
                        animate={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        transition={{ delay: 2.4, duration: 1 }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Contact:</span>
                        <span className="font-medium">John Smith</span>
                      </motion.div>

                      {/* New CRM fields appear smoothly */}
                      <motion.div
                        className="flex justify-between items-center p-2 rounded"
                        style={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 2.8, duration: 0.6, ease: "easeOut" }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Value:</span>
                        <span className="font-bold" style={{ color: 'hsl(25 95% 53%)' }}>$50,000</span>
                      </motion.div>

                      <motion.div
                        className="flex justify-between items-center p-2 rounded"
                        style={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 3.1, duration: 0.6, ease: "easeOut" }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Stage:</span>
                        <span className="font-medium">Qualified Lead</span>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Salesforce CRM logo/indicator appears */}
                  <motion.div
                    className="absolute -top-3 -right-3 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: 'hsl(25 95% 53%)' }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 3.2, type: "spring", stiffness: 200 }}
                  >
                    <Building2 className="w-6 h-6 text-white" />
                  </motion.div>
                </motion.div>

                {/* "Opportunity Created" badge */}
                <motion.div
                  className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full text-sm font-bold text-white"
                  style={{ backgroundColor: 'hsl(25 95% 53%)' }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 3.5, type: "spring", stiffness: 200 }}
                >
                  Opportunity Created in CRM
                </motion.div>
              </motion.div>
            </div>
          )}

          {/* Step 5: Deal Closing */}
          {currentStep === 4 && (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* CRM Interface showing deal closing */}
              <motion.div
                className="relative"
                initial={{ scale: 1, opacity: 1 }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ delay: 0.5, duration: 1 }}
              >
                {/* CRM interface showing stage update */}
                <motion.div
                  className="bg-white dark:bg-gray-900 border-2 rounded-lg p-4 w-80"
                  initial={{ borderColor: 'hsl(25 95% 53%)' }}
                  animate={{ borderColor: 'hsl(142 71% 45%)' }}
                  transition={{ delay: 2, duration: 1 }}
                >
                  <div className="space-y-3">
                    <div className="font-bold text-center border-b pb-2" style={{ color: 'hsl(25 95% 53%)' }}>
                      Sales Opportunity
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center p-2 rounded" style={{ backgroundColor: 'hsl(25 95% 95%)' }}>
                        <span className="text-gray-600 dark:text-gray-400">Contact:</span>
                        <span className="font-medium">John Smith</span>
                      </div>
                      
                      <div className="flex justify-between items-center p-2 rounded" style={{ backgroundColor: 'hsl(25 95% 95%)' }}>
                        <span className="text-gray-600 dark:text-gray-400">Value:</span>
                        <span className="font-bold" style={{ color: 'hsl(25 95% 53%)' }}>$50,000</span>
                      </div>

                      {/* Stage field that updates */}
                      <motion.div
                        className="flex justify-between items-center p-2 rounded relative"
                        initial={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        animate={{ backgroundColor: 'hsl(142 71% 95%)' }}
                        transition={{ delay: 1.5, duration: 1 }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Stage:</span>
                        
                        {/* Qualified Lead fades out */}
                        <motion.span
                          className="font-medium absolute right-2"
                          initial={{ opacity: 1 }}
                          animate={{ opacity: 0 }}
                          transition={{ delay: 1.2, duration: 0.6 }}
                        >
                          Qualified Lead
                        </motion.span>
                        
                        {/* Closed Won fades in */}
                        <motion.span
                          className="font-bold absolute right-2"
                          style={{ color: 'hsl(142 71% 45%)' }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.8, duration: 0.6 }}
                        >
                          Closed Won
                        </motion.span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Success checkmark */}
                  <motion.div
                    className="absolute -top-3 -right-3 w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 2.5, type: "spring", stiffness: 200 }}
                  >
                    <span className="text-white font-bold">✓</span>
                  </motion.div>
                </motion.div>

              </motion.div>
            </div>
          )}

          {/* Step 6: Sales Performance Chart */}
          {currentStep === 5 && (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Sales Performance Chart */}
              <motion.div
                className="relative"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
              >
                <div className="bg-white dark:bg-gray-900 rounded-lg border-2 p-6 w-80" style={{ borderColor: 'hsl(142 71% 45%)' }}>
                  {/* Sales rep avatar */}
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: 'hsl(142 71% 95%)' }}>
                      <Users className="w-8 h-8" style={{ color: 'hsl(142 71% 45%)' }} />
                    </div>
                  </div>

                  {/* Visual progress gauge */}
                  <div className="relative">
                    {/* Circular progress indicator */}
                    <div className="relative w-32 h-32 mx-auto">
                      {/* Background circle */}
                      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 128 128">
                        <circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="hsl(220 8% 80%)"
                          strokeWidth="8"
                          fill="none"
                        />
                        {/* Target indicator at 80% */}
                        <motion.circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="hsl(25 95% 53%)"
                          strokeWidth="3"
                          fill="none"
                          strokeDasharray="281 281"
                          strokeDashoffset="56"
                          initial={{ strokeDashoffset: 281 }}
                          animate={{ strokeDashoffset: 56 }}
                          transition={{ delay: 0.5, duration: 1 }}
                        />
                        {/* Achievement progress */}
                        <motion.circle
                          cx="64"
                          cy="64"
                          r="56"
                          stroke="hsl(142 71% 45%)"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray="281 281"
                          strokeLinecap="round"
                          initial={{ strokeDashoffset: 281 }}
                          animate={{ strokeDashoffset: -70 }}
                          transition={{ delay: 1, duration: 2.5, ease: "easeOut" }}
                        />
                      </svg>
                      
                      {/* Center indicator */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                          initial={{ scale: 0 }}
                          animate={{ scale: [0, 1.2, 1] }}
                          transition={{ delay: 3, duration: 0.6 }}
                        />
                      </div>
                    </div>

                    {/* Revenue indicators */}
                    <div className="flex justify-center space-x-4 mt-6">
                      {/* Target marker */}
                      <motion.div
                        className="flex flex-col items-center"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5 }}
                      >
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(25 95% 53%)' }} />
                        <div className="text-xs font-bold mt-1" style={{ color: 'hsl(25 95% 53%)' }}>$200K</div>
                      </motion.div>

                      {/* Achievement marker */}
                      <motion.div
                        className="flex flex-col items-center"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 3.5 }}
                      >
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(142 71% 45%)' }} />
                        <div className="text-xs font-bold mt-1" style={{ color: 'hsl(142 71% 45%)' }}>$250K</div>
                      </motion.div>
                    </div>
                  </div>
                </div>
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