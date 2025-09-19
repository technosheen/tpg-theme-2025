import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Phone, Users, Calendar, Building2, DollarSign, Mic, MousePointerClick } from "lucide-react";

export default function ProcessAnimation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [stageText, setStageText] = useState("Qualified Lead");
  const totalSteps = 5;

  const BOUNCE_S = 4.2;
  
  // Proper duration for each step to allow animations to complete
  const stepDurations = [4800, 5200, 3500, 7000, 6000]; // [AI Dialer, Conversation, Calendar, Meeting→CRM→ClosedWon, Sales Chart]

  useEffect(() => {
    const timeout = setTimeout(() => {
      setCurrentStep((prev) => (prev + 1) % totalSteps);
    }, stepDurations[currentStep]);

    return () => clearTimeout(timeout);
  }, [currentStep]);

  // Reset stage text when entering step 3, then transition to Closed Won at bounce
  useEffect(() => {
    if (currentStep === 3) {
      setStageText("Qualified Lead");
      
      // Switch to "Closed Won" exactly at bottom of bounce animation
      const bounceBottomTime = BOUNCE_S + (0.7 * 0.66); // 4.2s + 0.462s = 4.662s
      const timeout = setTimeout(() => {
        setStageText("Closed Won");
      }, bounceBottomTime * 1000); // Convert to milliseconds
      
      return () => clearTimeout(timeout);
    }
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
                              duration: index === 1 ? 2.8 : 1.8, 
                              delay: index * 0.4,  // Slightly faster progression
                              times: index === 1 ? [0, 0.3, 0.6, 0.75, 1] : [0, 0.4, 0.8, 1],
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
                              <motion.div
                                animate={{ 
                                  color: index === 1 ? [
                                    'hsl(25 95% 53%)',  // Start orange
                                    'hsl(25 95% 53%)',  // Stay orange
                                    'hsl(142 71% 45%)'  // Turn green on connect
                                  ] : 'hsl(25 95% 53%)'  // Others stay orange
                                }}
                                transition={{ 
                                  duration: index === 1 ? 2.8 : 0,
                                  delay: index === 1 ? index * 0.4 : 0,
                                  times: index === 1 ? [0, 0.75, 1] : undefined
                                }}
                              >
                                <Phone className="w-3 h-3" />
                              </motion.div>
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
                    transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  >
                    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-6 w-40 shadow-lg">
                      <div className="text-center">
                        <motion.div 
                          className="w-28 h-16 mx-auto rounded-2xl flex flex-col items-center justify-center mb-6 relative overflow-hidden" 
                          style={{ 
                            background: 'linear-gradient(135deg, hsl(220 100% 50%) 0%, hsl(260 100% 60%) 100%)', 
                            color: 'white'
                          }}
                          animate={{ 
                            boxShadow: [
                              '0 0 0 0 hsla(220, 100%, 50%, 0.3)',
                              '0 0 0 20px hsla(220, 100%, 50%, 0)',
                              '0 0 0 0 hsla(220, 100%, 50%, 0)'
                            ]
                          }}
                          transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
                        >
                          {/* Neural network pattern background */}
                          <motion.div 
                            className="absolute inset-0 opacity-20"
                            animate={{ 
                              backgroundPosition: ['0% 0%', '100% 100%'],
                            }}
                            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                            style={{
                              backgroundImage: `radial-gradient(circle at 20% 20%, rgba(255,255,255,0.3) 1px, transparent 1px),
                                              radial-gradient(circle at 80% 80%, rgba(255,255,255,0.3) 1px, transparent 1px),
                                              radial-gradient(circle at 40% 70%, rgba(255,255,255,0.2) 1px, transparent 1px)`,
                              backgroundSize: '20px 20px, 25px 25px, 15px 15px'
                            }}
                          />
                          
                          {/* Central AI text with phone icon */}
                          <motion.div 
                            className="flex items-center space-x-1 z-10"
                            animate={{ 
                              filter: [
                                'drop-shadow(0 0 5px rgba(255,255,255,0.5))',
                                'drop-shadow(0 0 15px rgba(255,255,255,0.8))',
                                'drop-shadow(0 0 5px rgba(255,255,255,0.5))'
                              ]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Phone className="w-4 h-4 opacity-80" />
                            <span className="font-bold text-3xl tracking-wider">AI</span>
                          </motion.div>
                          
                          {/* Animated data streams */}
                          <motion.div 
                            className="absolute top-2 right-2 w-1 h-1 rounded-full bg-cyan-300"
                            animate={{ 
                              scale: [0, 1.5, 0],
                              opacity: [0, 1, 0]
                            }}
                            transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                          />
                          <motion.div 
                            className="absolute bottom-2 left-2 w-1 h-1 rounded-full bg-green-300"
                            animate={{ 
                              scale: [0, 1.2, 0],
                              opacity: [0, 1, 0]
                            }}
                            transition={{ duration: 1.8, repeat: Infinity, delay: 0.6 }}
                          />
                          <motion.div 
                            className="absolute top-3 left-3 w-0.5 h-0.5 rounded-full bg-yellow-300"
                            animate={{ 
                              scale: [0, 1.8, 0],
                              opacity: [0, 1, 0]
                            }}
                            transition={{ duration: 2.2, repeat: Infinity, delay: 1.2 }}
                          />
                        </motion.div>
                        {/* Active call counter that transitions */}
                        <motion.div
                          className="relative h-5"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.8 }}
                        >
                          {/* Connecting text */}
                          <motion.div
                            className="absolute inset-0 flex items-center justify-center"
                            initial={{ opacity: 1 }}
                            animate={{ opacity: [0.7, 1, 0.7, 1, 0] }}
                            transition={{ duration: 4, times: [0, 0.3, 0.6, 0.8, 1] }}
                          >
                            <div className="bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-full">
                              <span className="text-xs font-medium text-blue-600 dark:text-blue-400">connecting...</span>
                            </div>
                          </motion.div>
                          
                          {/* "Live Call" text with green dot */}
                          <motion.div
                            className="absolute inset-0 flex items-center justify-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 4.2, duration: 0.05 }}
                          >
                            <div className="bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-full flex items-center space-x-1.5">
                              <motion.div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                                animate={{ opacity: [0.6, 1, 0.6] }}
                                transition={{ duration: 2, repeat: Infinity }}
                              />
                              <span className="text-xs font-medium text-green-600 dark:text-green-400">Live Call</span>
                            </div>
                          </motion.div>
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Live Conversation */}
          {currentStep === 1 && (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Clean conversation bubbles - no box */}
              <div className="space-y-3">
                {/* Live call indicator */}
                <motion.div
                  className="flex items-center justify-center mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="w-2 h-2 rounded-full mr-2" style={{ backgroundColor: 'hsl(142 71% 45%)' }} />
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400">Live Call</span>
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full ml-2"
                    style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </motion.div>

                {/* Sales rep message */}
                <motion.div
                  className="flex justify-end"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <div className="max-w-xs px-3 py-2 rounded-lg text-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700" style={{ backgroundColor: 'hsl(142 71% 95%)', color: 'hsl(142 71% 25%)' }}>
                    Hi Sarah! We help cybersecurity companies scale. How's sales going?
                  </div>
                </motion.div>

                {/* Prospect message */}
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.0, duration: 0.4 }}
                >
                  <div className="max-w-xs px-3 py-2 rounded-lg text-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700" style={{ backgroundColor: 'hsl(220 100% 95%)', color: 'hsl(220 100% 25%)' }}>
                    Struggling to reach CISOs and security directors.
                  </div>
                </motion.div>

                {/* Sales rep response */}
                <motion.div
                  className="flex justify-end"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.8, duration: 0.4 }}
                >
                  <div className="max-w-xs px-3 py-2 rounded-lg text-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700" style={{ backgroundColor: 'hsl(142 71% 95%)', color: 'hsl(142 71% 25%)' }}>
                    We 3x demo bookings. Quick demo next week?
                  </div>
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
                <div className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-lg p-4 w-64 h-52">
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
                        transition={{ delay: 1.2, duration: 0.8 }}
                      >
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 1.5 }}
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
                  transition={{ delay: 2.0, type: "spring", stiffness: 400, damping: 20 }}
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
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
              >
                {/* Calendar interface that expands */}
                <motion.div
                  className="bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 rounded-lg p-4 relative"
                  initial={{ width: '16rem', height: '12rem' }}
                  animate={{ 
                    width: '24rem',
                    height: '16rem',
                    borderColor: ['hsl(25 95% 53%)', 'hsl(25 95% 53%)', 'hsl(142 71% 45%)']
                  }}
                  transition={{ 
                    delay: 0.8,
                    duration: 0.8,
                    ease: [0.25, 0.46, 0.45, 0.94],
                    borderColor: { delay: 4.2, duration: 0.2, ease: "easeOut" }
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
                        style={{ color: 'hsl(25 95% 53%)' }}
                        initial={{ opacity: 1 }}
                        animate={{ opacity: 0 }}
                        transition={{ delay: 1.2, duration: 0.4 }}
                      >
                        Initial Meeting
                      </motion.div>
                      
                      {/* Sales Opportunity text fades in directly after Initial Meeting */}
                      <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ opacity: 0, color: 'hsl(25 95% 53%)' }}
                        animate={{ 
                          opacity: 1,
                          color: ['hsl(25 95% 53%)', 'hsl(25 95% 53%)', 'hsl(142 71% 45%)']
                        }}
                        transition={{ 
                          opacity: { delay: 1.8, duration: 0.6 },
                          color: { delay: 4.2, duration: 0.2, ease: "easeOut" }
                        }}
                      >
                        Sales Opportunity
                      </motion.div>
                    </div>

                    {/* Meeting details become opportunity fields */}
                    <div className="space-y-2 text-sm">
                      {/* Existing meeting fields that smoothly transition */}
                      <motion.div
                        className="flex justify-between items-center p-2 rounded transition-colors duration-1000"
                        initial={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        animate={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        transition={{ delay: 2.2, duration: 1 }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Date:</span>
                        <span className="font-medium">Dec 15, 2024</span>
                      </motion.div>

                      <motion.div
                        className="flex justify-between items-center p-2 rounded transition-colors duration-1000"
                        initial={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        animate={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        transition={{ delay: 2.4, duration: 1 }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Contact:</span>
                        <span className="font-medium">Sarah Johnson</span>
                      </motion.div>

                      {/* New CRM fields appear smoothly */}
                      <motion.div
                        className="flex justify-between items-center p-2 rounded"
                        style={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ delay: 2.2, duration: 0.4, ease: "easeOut" }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Value:</span>
                        <span className="font-bold" style={{ color: 'hsl(25 95% 53%)' }}>$50,000</span>
                      </motion.div>

                      {/* Stage field that starts as Qualified Lead, then transitions to Closed Won */}
                      <motion.div
                        className="flex justify-between items-center p-2 rounded relative cursor-pointer"
                        style={{ 
                          backgroundColor: 'hsl(25 95% 95%)',
                          transformOrigin: '100% 50%',
                          willChange: 'transform'
                        }}
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ 
                          opacity: 1, 
                          y: [0, 0, -4, 0], 
                          scale: [1, 1, 0.94, 1.03, 1],
                          backgroundColor: ['hsl(25 95% 95%)', 'hsl(25 95% 95%)', 'hsl(142 71% 95%)']
                        }}
                        transition={{ 
                          opacity: { delay: 2.0, duration: 0.4, ease: "easeOut" },
                          y: { delay: BOUNCE_S, duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
                          scale: { delay: BOUNCE_S, duration: 0.7, ease: [0.22, 0.61, 0.36, 1] },
                          backgroundColor: { delay: BOUNCE_S, duration: 0.1, ease: "easeOut" }
                        }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Stage:</span>
                        
                        {/* Single stage text with AnimatePresence for clean transitions */}
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={stageText}
                            className={`absolute right-2 ${stageText === 'Closed Won' ? 'font-bold' : 'font-medium'}`}
                            style={{ color: stageText === 'Closed Won' ? 'hsl(142 71% 45%)' : 'inherit' }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15, ease: "easeInOut" }}
                          >
                            {stageText}
                          </motion.span>
                        </AnimatePresence>
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* Salesforce CRM logo/indicator appears, then changes to success checkmark */}
                  <motion.div
                    className="absolute -top-3 -right-3 w-10 h-10 rounded-lg flex items-center justify-center"
                    initial={{ 
                      scale: 0, 
                      opacity: 0,
                      backgroundColor: 'hsl(25 95% 53%)'
                    }}
                    animate={{ 
                      scale: [0, 1, 1],
                      opacity: [0, 1, 1],
                      backgroundColor: ['hsl(25 95% 53%)', 'hsl(25 95% 53%)', 'hsl(142 71% 45%)']
                    }}
                    transition={{ 
                      scale: { delay: 1.4, type: "spring", stiffness: 800, damping: 12 },
                      opacity: { delay: 1.4, type: "spring", stiffness: 800, damping: 12 },
                      backgroundColor: { delay: 4.2, duration: 0.05 }
                    }}
                  >
                    {/* Building icon disappears instantly */}
                    <motion.div
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      transition={{ delay: 4.2, duration: 0.05 }}
                    >
                      <Building2 className="w-6 h-6 text-white" />
                    </motion.div>
                    
                    {/* Success checkmark appears instantly with closed won */}
                    <motion.div
                      className="absolute"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 4.2, duration: 0.05 }}
                    >
                      <span className="text-white font-bold">✓</span>
                    </motion.div>
                  </motion.div>
                </motion.div>

              </motion.div>
            </div>
          )}

          {/* Step 5: Sales Achievement */}
          {currentStep === 4 && (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Enhanced dashboard-style visualization */}
              <motion.div
                className="relative bg-white dark:bg-gray-900 rounded-2xl border-2 border-gray-200 dark:border-gray-700 p-8 shadow-lg"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
              >
                {/* Dashboard Header */}
                <motion.div
                  className="text-center mb-6"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <h3 className="text-lg font-bold text-gray-800 dark:text-gray-200">Q4 Sales Performance</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Target vs Achieved</p>
                </motion.div>

                {/* Enhanced bar chart with grid background */}
                <div className="relative">
                  {/* Grid lines */}
                  <motion.div
                    className="absolute inset-0 flex flex-col justify-between h-48"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                  >
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-full h-px bg-gray-200 dark:bg-gray-700 opacity-50" />
                    ))}
                  </motion.div>

                  {/* Bar chart container */}
                  <motion.div
                    className="relative flex items-end justify-center space-x-12 h-48"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.5 }}
                  >
                    {/* Target bar */}
                    <div className="flex flex-col items-center">
                      <div className="relative">
                        <motion.div
                          className="w-20 rounded-t-xl shadow-lg relative overflow-hidden"
                          style={{ 
                            background: 'linear-gradient(180deg, hsl(25 95% 63%) 0%, hsl(25 95% 43%) 100%)',
                            border: '2px solid hsl(25 95% 53%)'
                          }}
                          initial={{ height: 0 }}
                          animate={{ height: 120 }}
                          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
                        >
                          {/* Subtle glow effect */}
                          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20" />
                        </motion.div>
                        
                        {/* Value label on bar */}
                        <motion.div
                          className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1.2, duration: 0.4 }}
                        >
                          <div className="bg-white dark:bg-gray-800 px-2 py-1 rounded-lg border shadow-sm">
                            <span className="text-xs font-bold" style={{ color: 'hsl(25 95% 53%)' }}>$200K</span>
                          </div>
                        </motion.div>
                      </div>
                      
                      <div className="mt-4 text-center">
                        <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: 'hsl(25 95% 53%)' }} />
                        <div className="text-sm font-bold" style={{ color: 'hsl(25 95% 53%)' }}>Target</div>
                      </div>
                    </div>

                    {/* Achievement bar with success indicators */}
                    <div className="flex flex-col items-center">
                      <div className="relative">
                        <motion.div
                          className="w-20 rounded-t-xl shadow-lg relative overflow-hidden"
                          style={{ 
                            background: 'linear-gradient(180deg, hsl(142 71% 55%) 0%, hsl(142 71% 35%) 100%)',
                            border: '2px solid hsl(142 71% 45%)'
                          }}
                          initial={{ height: 0 }}
                          animate={{ height: 150 }}
                          transition={{ delay: 1.0, duration: 1.0, ease: "easeOut" }}
                        >
                          {/* Subtle glow effect */}
                          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20" />
                          
                          {/* Success sparkle effects */}
                          <motion.div
                            className="absolute top-2 right-2 w-2 h-2 bg-yellow-300 rounded-full"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ 
                              scale: [0, 1.2, 0], 
                              opacity: [0, 1, 0] 
                            }}
                            transition={{ 
                              delay: 2.0, 
                              duration: 0.8, 
                              repeat: Infinity, 
                              repeatDelay: 1.5 
                            }}
                          />
                          <motion.div
                            className="absolute top-6 left-2 w-1.5 h-1.5 bg-yellow-200 rounded-full"
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ 
                              scale: [0, 1, 0], 
                              opacity: [0, 0.8, 0] 
                            }}
                            transition={{ 
                              delay: 2.3, 
                              duration: 0.6, 
                              repeat: Infinity, 
                              repeatDelay: 1.8 
                            }}
                          />
                        </motion.div>
                        
                        {/* Value label on bar */}
                        <motion.div
                          className="absolute -top-8 left-1/2 transform -translate-x-1/2"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 1.4, duration: 0.4 }}
                        >
                          <div className="bg-white dark:bg-gray-800 px-2 py-1 rounded-lg border shadow-sm">
                            <span className="text-xs font-bold" style={{ color: 'hsl(142 71% 45%)' }}>$250K</span>
                          </div>
                        </motion.div>

                        {/* Success badge */}
                        <motion.div
                          className="absolute -top-4 -right-4 w-8 h-8 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 1.8, duration: 0.6, type: "spring", stiffness: 200 }}
                        >
                          <span className="text-white text-sm font-bold">✓</span>
                        </motion.div>
                      </div>
                      
                      <div className="mt-4 text-center">
                        <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: 'hsl(142 71% 45%)' }} />
                        <div className="text-sm font-bold" style={{ color: 'hsl(142 71% 45%)' }}>Achieved</div>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Success metrics footer */}
                <motion.div
                  className="mt-6 flex justify-center space-x-8 text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.0, duration: 0.5 }}
                >
                  <div>
                    <div className="text-lg font-bold" style={{ color: 'hsl(142 71% 45%)' }}>125%</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Target Achieved</div>
                  </div>
                  <div>
                    <div className="text-lg font-bold" style={{ color: 'hsl(142 71% 45%)' }}>+$50K</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Above Target</div>
                  </div>
                </motion.div>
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