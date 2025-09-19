import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Phone, PhoneCall, Calendar, Building2, DollarSign, Users } from "lucide-react";

export default function ProcessAnimation() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const steps = [
    {
      icon: Phone,
      title: "AI Dialer",
      subtitle: "Making multiple calls",
      description: "AI-powered dialer reaching out to prospects",
      color: "text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-900/20"
    },
    {
      icon: PhoneCall,
      title: "Connection Made",
      subtitle: "Transferring to xDR",
      description: "Call connects and transfers to real sales rep",
      color: "text-green-500",
      bgColor: "bg-green-100 dark:bg-green-900/20"
    },
    {
      icon: Calendar,
      title: "Meeting Booked",
      subtitle: "Google Calendar",
      description: "Meeting scheduled and added to calendar",
      color: "text-purple-500",
      bgColor: "bg-purple-100 dark:bg-purple-900/20"
    },
    {
      icon: Building2,
      title: "Opportunity Created",
      subtitle: "Salesforce",
      description: "Meeting converts to sales opportunity",
      color: "text-orange-500",
      bgColor: "bg-orange-100 dark:bg-orange-900/20"
    },
    {
      icon: DollarSign,
      title: "Deal Closed",
      subtitle: "Revenue Generated",
      description: "Opportunity closes - money made!",
      color: "text-emerald-500",
      bgColor: "bg-emerald-100 dark:bg-emerald-900/20"
    }
  ];

  useEffect(() => {
    if (!isPlaying) return;
    
    const timer = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const handleStepClick = (index: number) => {
    setCurrentStep(index);
    setIsPlaying(false);
    setTimeout(() => setIsPlaying(true), 3000);
  };

  return (
    <div className="relative w-full max-w-lg mx-auto" data-testid="process-animation">
      {/* Main Animation Area */}
      <div className="relative h-80 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -20 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className={`text-center p-8 rounded-xl ${steps[currentStep].bgColor} border-2 border-border`}
            data-testid={`step-${currentStep}`}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-4"
            >
              {(() => {
                const Icon = steps[currentStep].icon;
                return <Icon className={`w-16 h-16 mx-auto ${steps[currentStep].color}`} />;
              })()}
            </motion.div>
            
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl font-semibold text-foreground mb-2"
            >
              {steps[currentStep].title}
            </motion.h3>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className={`text-sm font-medium mb-2 ${steps[currentStep].color}`}
            >
              {steps[currentStep].subtitle}
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-sm text-muted-foreground"
            >
              {steps[currentStep].description}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Step Indicators */}
      <div className="flex justify-center space-x-3 mt-6">
        {steps.map((step, index) => (
          <button
            key={index}
            onClick={() => handleStepClick(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentStep 
                ? 'bg-primary scale-125' 
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
            data-testid={`indicator-${index}`}
          />
        ))}
      </div>

      {/* Progress Flow Visualization */}
      <div className="mt-8 flex justify-between items-center">
        {steps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={index} className="flex flex-col items-center relative">
              <motion.div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  index <= currentStep
                    ? `${step.bgColor} border-current ${step.color}`
                    : 'bg-muted border-muted-foreground/30'
                }`}
                animate={{
                  scale: index === currentStep ? 1.2 : 1,
                }}
                transition={{ duration: 0.3 }}
              >
                <Icon className={`w-4 h-4 ${
                  index <= currentStep ? step.color : 'text-muted-foreground'
                }`} />
              </motion.div>
              
              {index < steps.length - 1 && (
                <motion.div
                  className="absolute top-4 left-6 w-8 h-0.5 bg-border"
                  initial={{ scaleX: 0 }}
                  animate={{ 
                    scaleX: index < currentStep ? 1 : 0,
                    backgroundColor: index < currentStep ? steps[index].color.replace('text-', '') : undefined
                  }}
                  transition={{ duration: 0.5 }}
                  style={{ transformOrigin: 'left' }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Play/Pause Control */}
      <div className="flex justify-center mt-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
          data-testid="play-pause-button"
        >
          {isPlaying ? 'Pause Animation' : 'Play Animation'}
        </button>
      </div>
    </div>
  );
}