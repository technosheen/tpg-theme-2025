import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Phone, Users, Calendar, Building2, DollarSign, Mic, MousePointerClick } from "lucide-react";

export default function ProcessAnimation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [stageText, setStageText] = useState("Qualified Lead");
  const totalSteps = 5;

  const BOUNCE_S = 4.2;
  const CLOSED_WON_T = 4.662; // When everything turns green (bounce bottom time)
  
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
      
      // Switch to "Closed Won" exactly when everything turns green
      const timeout = setTimeout(() => {
        setStageText("Closed Won");
      }, CLOSED_WON_T * 1000); // Convert to milliseconds
      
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
                              duration: index === 1 ? 2.5 : 1.2, 
                              delay: index * 0.3,  // All follow sequence initially
                              times: index === 1 ? [0, 0.2, 0.4, 0.7, 1] : [0, 0.3, 0.7, 1],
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
                                duration: 1.5, 
                                delay: index * 0.3 + 0.5,  // Match background color timing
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
                                  duration: index === 1 ? 0.3 : 0,
                                  delay: index === 1 ? 2.05 : 0,  // Match when Sarah goes green (70% of her timeline)
                                  times: index === 1 ? [0, 1] : undefined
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
                            transition={{ duration: 2.5, times: [0, 0.2, 0.5, 0.7, 1] }}
                          >
                            <div className="bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-full flex items-center space-x-1.5">
                              <motion.div
                                className="w-2 h-2 rounded-full"
                                style={{ backgroundColor: 'hsl(220 100% 60%)' }}
                                animate={{ opacity: [0.6, 1, 0.6] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                              />
                              <span className="text-xs font-medium text-blue-600 dark:text-blue-400">connecting...</span>
                            </div>
                          </motion.div>
                          
                          {/* "Live Call" text with green dot */}
                          <motion.div
                            className="absolute inset-0 flex items-center justify-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 2.05, duration: 0.02 }}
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
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
              >
                {/* Modern Calendar Interface */}
                <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-6 w-80">
                  
                  {/* Calendar Header */}
                  <motion.div 
                    className="flex items-center justify-between mb-4"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.4 }}
                  >
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-5 h-5" style={{ color: 'hsl(25 95% 53%)' }} />
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200">October 2025</h3>
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Book Meeting</div>
                  </motion.div>

                  {/* Date Header */}
                  <motion.div 
                    className="mb-4 pb-3 border-b border-gray-100 dark:border-gray-700"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.4 }}
                  >
                    <div className="text-lg font-medium text-gray-800 dark:text-gray-200">Wednesday, Oct 15</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Available times</div>
                  </motion.div>
                  
                  {/* Time Slots */}
                  <div className="space-y-3">
                    {/* 10am slot - Busy */}
                    <motion.div
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7, duration: 0.4 }}
                    >
                      <div className="w-16 text-sm font-medium text-gray-600 dark:text-gray-400">10:00</div>
                      <div className="flex-1 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-500 dark:text-gray-400">
                        Unavailable
                      </div>
                    </motion.div>

                    {/* 11am slot - Busy */}
                    <motion.div
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8, duration: 0.4 }}
                    >
                      <div className="w-16 text-sm font-medium text-gray-600 dark:text-gray-400">11:00</div>
                      <div className="flex-1 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-500 dark:text-gray-400">
                        Unavailable
                      </div>
                    </motion.div>

                    {/* 12pm slot - Available, then gets booked */}
                    <motion.div
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9, duration: 0.4 }}
                    >
                      <div className="w-16 text-sm font-medium text-gray-600 dark:text-gray-400">12:00</div>
                      <motion.button
                        className="flex-1 border-2 border-dashed rounded-lg px-3 py-3 text-sm font-medium cursor-pointer hover-elevate"
                        initial={{ 
                          borderColor: 'hsl(25 95% 53%)', 
                          color: 'hsl(25 95% 53%)',
                          backgroundColor: 'hsl(25 95% 98%)'
                        }}
                        animate={{ 
                          borderColor: ['hsl(25 95% 53%)', 'hsl(25 95% 53%)', 'hsl(142 71% 45%)'],
                          color: ['hsl(25 95% 53%)', 'hsl(25 95% 53%)', 'hsl(142 71% 45%)'],
                          backgroundColor: ['hsl(25 95% 98%)', 'hsl(25 95% 98%)', 'hsl(142 71% 95%)'],
                          borderStyle: ['dashed', 'dashed', 'solid']
                        }}
                        transition={{ delay: 1.4, duration: 0.6, ease: "easeOut" }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <motion.span
                          initial={{ opacity: 1 }}
                          animate={{ opacity: [1, 1, 0] }}
                          transition={{ delay: 1.4, duration: 0.3 }}
                        >
                          Available - Click to book
                        </motion.span>
                        <motion.div
                          className="flex items-center justify-center space-x-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0, 0, 1] }}
                          transition={{ delay: 1.7, duration: 0.3 }}
                        >
                          <span>✓ Meeting Booked</span>
                        </motion.div>
                      </motion.button>
                    </motion.div>

                    {/* 1pm slot - Available */}
                    <motion.div
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.0, duration: 0.4 }}
                    >
                      <div className="w-16 text-sm font-medium text-gray-600 dark:text-gray-400">13:00</div>
                      <button className="flex-1 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg px-3 py-3 text-sm text-gray-400 dark:text-gray-500 hover-elevate">
                        Available
                      </button>
                    </motion.div>

                    {/* 2pm slot - Available */}
                    <motion.div
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.1, duration: 0.4 }}
                    >
                      <div className="w-16 text-sm font-medium text-gray-600 dark:text-gray-400">14:00</div>
                      <button className="flex-1 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg px-3 py-3 text-sm text-gray-400 dark:text-gray-500 hover-elevate">
                        Available
                      </button>
                    </motion.div>
                  </div>

                  {/* Meeting details appear after booking */}
                  <motion.div
                    className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ delay: 2.0, duration: 0.5, ease: "easeOut" }}
                  >
                    <div className="flex items-center space-x-2 text-sm">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(142 71% 45%)' }} />
                      <span className="font-medium text-gray-800 dark:text-gray-200">Initial Meeting</span>
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Oct 15, 12:00 PM - 12:30 PM PST
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      with Sarah Johnson
                    </div>
                  </motion.div>
                </div>

                {/* Success badge */}
                <motion.div
                  className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                  initial={{ scale: 0, opacity: 0, rotate: -180 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ delay: 2.2, type: "spring", stiffness: 400, damping: 15 }}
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
                        transition={{ delay: 0.6, duration: 0.2 }}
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
                          opacity: { delay: 0.9, duration: 0.3 },
                          color: { delay: CLOSED_WON_T, duration: 0.12, ease: "easeOut" }
                        }}
                      >
                        Sales Opportunity
                      </motion.div>
                    </div>

                    {/* Meeting details become opportunity fields */}
                    <div className="space-y-2 text-sm">
                      {/* Existing meeting fields that smoothly transition */}
                      <motion.div
                        className="flex justify-between items-center p-2 rounded"
                        initial={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        animate={{ backgroundColor: ['hsl(25 95% 95%)', 'hsl(25 95% 95%)', 'hsl(142 71% 95%)'] }}
                        transition={{ 
                          delay: 2.2, 
                          duration: 1,
                          backgroundColor: { delay: CLOSED_WON_T, duration: 0.12, ease: "easeOut" }
                        }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Date:</span>
                        <span className="font-medium">Oct 15, 2025</span>
                      </motion.div>

                      <motion.div
                        className="flex justify-between items-center p-2 rounded"
                        initial={{ backgroundColor: 'hsl(25 95% 95%)' }}
                        animate={{ backgroundColor: ['hsl(25 95% 95%)', 'hsl(25 95% 95%)', 'hsl(142 71% 95%)'] }}
                        transition={{ 
                          delay: 2.4, 
                          duration: 1,
                          backgroundColor: { delay: CLOSED_WON_T, duration: 0.12, ease: "easeOut" }
                        }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Contact:</span>
                        <span className="font-medium">Sarah Johnson</span>
                      </motion.div>

                      {/* New CRM fields appear smoothly */}
                      <motion.div
                        className="flex justify-between items-center p-2 rounded"
                        initial={{ 
                          opacity: 0, 
                          y: 8, 
                          scale: 0.95,
                          backgroundColor: 'hsl(25 95% 95%)'
                        }}
                        animate={{ 
                          opacity: 1, 
                          y: 0, 
                          scale: 1,
                          backgroundColor: ['hsl(25 95% 95%)', 'hsl(25 95% 95%)', 'hsl(142 71% 95%)']
                        }}
                        transition={{ 
                          opacity: { delay: 2.2, duration: 0.4, ease: "easeOut" },
                          y: { delay: 2.2, duration: 0.4, ease: "easeOut" },
                          scale: { delay: 2.2, duration: 0.4, ease: "easeOut" },
                          backgroundColor: { delay: CLOSED_WON_T, duration: 0.12, ease: "easeOut" }
                        }}
                      >
                        <span className="text-gray-600 dark:text-gray-400">Value:</span>
                        <motion.span 
                          className="font-medium"
                          initial={{ color: 'hsl(25 95% 53%)' }}
                          animate={{ color: ['hsl(25 95% 53%)', 'hsl(25 95% 53%)', 'hsl(142 71% 45%)'] }}
                          transition={{ delay: CLOSED_WON_T, duration: 0.12, ease: "easeOut" }}
                        >
                          $50,000
                        </motion.span>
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
                          backgroundColor: { delay: CLOSED_WON_T, duration: 0.12, ease: "easeOut" }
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
                      backgroundColor: { delay: CLOSED_WON_T, duration: 0.12, ease: "easeOut" }
                    }}
                  >
                    {/* Building icon disappears instantly */}
                    <motion.div
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      transition={{ delay: CLOSED_WON_T, duration: 0.12, ease: "easeOut" }}
                    >
                      <Building2 className="w-6 h-6 text-white" />
                    </motion.div>
                    
                    {/* Success checkmark appears instantly with closed won */}
                    <motion.div
                      className="absolute"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: CLOSED_WON_T, duration: 0.12, ease: "easeOut" }}
                    >
                      <span className="text-white font-bold">✓</span>
                    </motion.div>
                  </motion.div>
                </motion.div>

              </motion.div>
            </div>
          )}

          {/* Step 5: Sales Achievement - 3 Months of Pipeline Success */}
          {currentStep === 4 && (
            <div className="relative w-full h-full flex items-center justify-center">
              {/* 3-Month pipeline performance chart */}
              <motion.div
                className="relative flex items-end space-x-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                {/* Month 1 - October */}
                <div className="flex flex-col items-center">
                  <div className="flex items-end space-x-2">
                    {/* Target bar */}
                    <motion.div
                      className="w-8 rounded-t-lg"
                      style={{ backgroundColor: 'hsl(25 95% 53%)' }}
                      initial={{ height: 0 }}
                      animate={{ height: 80 }}
                      transition={{ delay: 0.3, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                    />
                    {/* Achievement bar */}
                    <motion.div
                      className="w-8 rounded-t-lg"
                      style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                      initial={{ height: 0 }}
                      animate={{ height: 95 }}
                      transition={{ delay: 0.5, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                    />
                  </div>
                  <div className="mt-2 text-center">
                    <div className="text-xs font-bold text-gray-600 dark:text-gray-400">Oct</div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">$190K</div>
                  </div>
                </div>

                {/* Month 2 - November */}
                <div className="flex flex-col items-center">
                  <div className="flex items-end space-x-2">
                    {/* Target bar */}
                    <motion.div
                      className="w-8 rounded-t-lg"
                      style={{ backgroundColor: 'hsl(25 95% 53%)' }}
                      initial={{ height: 0 }}
                      animate={{ height: 90 }}
                      transition={{ delay: 0.6, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                    />
                    {/* Achievement bar */}
                    <motion.div
                      className="w-8 rounded-t-lg"
                      style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                      initial={{ height: 0 }}
                      animate={{ height: 110 }}
                      transition={{ delay: 0.8, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
                    />
                  </div>
                  <div className="mt-2 text-center">
                    <div className="text-xs font-bold text-gray-600 dark:text-gray-400">Nov</div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">$220K</div>
                  </div>
                </div>

                {/* Month 3 - December (Current month with animation) */}
                <div className="flex flex-col items-center">
                  <div className="flex items-end space-x-2">
                    {/* Target bar */}
                    <motion.div
                      className="w-8 rounded-t-lg"
                      style={{ backgroundColor: 'hsl(25 95% 53%)' }}
                      initial={{ height: 0 }}
                      animate={{ height: 100 }}
                      transition={{ delay: 0.9, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                    />
                    {/* Achievement bar - with growth animation */}
                    <motion.div
                      className="w-8 rounded-t-lg"
                      style={{ backgroundColor: 'hsl(142 71% 45%)' }}
                      initial={{ height: 0 }}
                      animate={{ height: 130 }}
                      transition={{ delay: 1.2, duration: 1.2, ease: [0.23, 1, 0.32, 1] }}
                    />
                  </div>
                  <div className="mt-2 text-center">
                    <div className="text-xs font-bold text-gray-600 dark:text-gray-400">Dec</div>
                    <div className="text-xs text-gray-500 dark:text-gray-500">$260K</div>
                  </div>
                </div>

                {/* Legend */}
                <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(25 95% 53%)' }} />
                    <div className="text-xs font-bold" style={{ color: 'hsl(25 95% 53%)' }}>Target</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: 'hsl(142 71% 45%)' }} />
                    <div className="text-xs font-bold" style={{ color: 'hsl(142 71% 45%)' }}>Achieved</div>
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