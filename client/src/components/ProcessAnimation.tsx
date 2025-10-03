import { useState, useEffect, useRef } from 'react';
import Lottie, { LottieRefCurrentProps } from 'lottie-react';

import aiDialerAnimation from '@/../../hero-graphics-svg/hero-animation-1-ai-dialer.json';
import conversationAnimation from '@/../../hero-graphics-svg/hero-animation-2-conversation.json';
import calendarAnimation from '@/../../hero-graphics-svg/hero-animation-3-calendar.json';
import crmAnimation from '@/../../hero-graphics-svg/hero-animation-4-crm.json';
import pipelineAnimation from '@/../../hero-graphics-svg/hero-animation-5-pipeline.json';

const animations = [
  { data: aiDialerAnimation, name: 'AI Dialer' },
  { data: conversationAnimation, name: 'Conversation' },
  { data: calendarAnimation, name: 'Calendar' },
  { data: crmAnimation, name: 'CRM' },
  { data: pipelineAnimation, name: 'Pipeline' }
];

export default function ProcessAnimation() {
  const [currentStep, setCurrentStep] = useState(0);
  const lottieRef = useRef<LottieRefCurrentProps>(null);
  const totalSteps = animations.length;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % totalSteps);
    }, 4000);

    return () => clearInterval(interval);
  }, [totalSteps]);

  useEffect(() => {
    if (lottieRef.current) {
      lottieRef.current.stop();
      lottieRef.current.play();
    }
  }, [currentStep]);

  const handleIndicatorClick = (index: number) => {
    setCurrentStep(index);
  };

  return (
    <div className="relative w-full h-[400px] flex flex-col items-center justify-center">
      <div className="w-full h-full flex items-center justify-center">
        <Lottie
          lottieRef={lottieRef}
          animationData={animations[currentStep].data}
          loop={true}
          autoplay={true}
          style={{ width: '100%', height: '100%', maxWidth: '420px', maxHeight: '320px' }}
          data-testid={`animation-${animations[currentStep].name.toLowerCase().replace(' ', '-')}`}
        />
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2" data-testid="animation-indicators">
        {animations.map((animation, index) => (
          <button
            key={index}
            onClick={() => handleIndicatorClick(index)}
            className="w-2 h-2 rounded-full transition-all duration-300 hover:scale-125 focus:outline-none focus:ring-2 focus:ring-offset-2"
            style={{
              backgroundColor: index === currentStep ? 'hsl(25 95% 53%)' : 'hsl(220 8% 60%)',
              transform: index === currentStep ? 'scale(1.5)' : 'scale(1)'
            }}
            aria-label={`View ${animation.name} animation`}
            data-testid={`indicator-${index}`}
          />
        ))}
      </div>
    </div>
  );
}
