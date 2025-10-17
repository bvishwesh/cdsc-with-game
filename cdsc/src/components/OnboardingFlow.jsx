import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { WelcomeLoopiComponent, InfoLoopiComponent, SuccessLoopiComponent } from './LoopiComponents';
import { CampusCoinsDisplay } from './CampusCoins';

const OnboardingStep = ({ children, isActive }) => (
  <AnimatePresence>
    {isActive && (
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.5 }}
        className="w-full"
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

const OnboardingFlow = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const steps = [
    {
      title: "Welcome to CampusCart!",
      description: "Your hyperlocal student marketplace where trading meets fun!",
      component: <WelcomeLoopiComponent message="Hi! I'm Loopi, your trading companion!" size={120} />,
      buttonText: "Let's Get Started"
    },
    {
      title: "Earn CampusCoins",
      description: "List items, complete trades, and earn CampusCoins that you can use to buy more items!",
      component: (
        <div className="flex flex-col items-center space-y-4">
          <InfoLoopiComponent message="Every action earns you CampusCoins!" size={120} />
          <div className="bg-white rounded-lg p-4 shadow-md">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="text-center">
                <div className="text-primary font-bold">+50</div>
                <div className="text-gray-600">List Item</div>
              </div>
              <div className="text-center">
                <div className="text-primary font-bold">+150</div>
                <div className="text-gray-600">Complete Trade</div>
              </div>
              <div className="text-center">
                <div className="text-primary font-bold">+100</div>
                <div className="text-gray-600">Buy Item</div>
              </div>
              <div className="text-center">
                <div className="text-primary font-bold">+200</div>
                <div className="text-gray-600">Refer Friend</div>
              </div>
            </div>
          </div>
        </div>
      ),
      buttonText: "Sounds Great!"
    },
    {
      title: "Unlock Achievements",
      description: "Complete challenges and unlock badges to show off your trading skills!",
      component: (
        <div className="flex flex-col items-center space-y-4">
          <SuccessLoopiComponent message="Achievements make trading more fun!" size={120} />
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-2">
                🌱
              </div>
              <div className="text-sm font-medium">EcoBadge</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-2">
                🎯
              </div>
              <div className="text-sm font-medium">First Trade</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-2">
                ⭐
              </div>
              <div className="text-sm font-medium">Super Seller</div>
            </div>
          </div>
        </div>
      ),
      buttonText: "Awesome!"
    },
    {
      title: "Start Your Journey",
      description: "You're all set! Start exploring listings and make your first trade.",
      component: (
        <div className="flex flex-col items-center space-y-4">
          <SuccessLoopiComponent message="You're ready to start trading!" size={120} />
          <div className="bg-gradient-to-r from-primary to-secondary rounded-lg p-4 text-white text-center">
            <div className="text-2xl font-bold mb-2">100 CampusCoins</div>
            <div className="text-sm opacity-90">Starting bonus!</div>
          </div>
        </div>
      ),
      buttonText: "Start Trading!"
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/explore');
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>Step {currentStep + 1} of {steps.length}</span>
              <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
              />
            </div>
          </div>

          {/* Step Content */}
          <div className="min-h-[400px] flex flex-col items-center justify-center">
            <OnboardingStep isActive={true}>
              <div className="text-center space-y-6">
                {steps[currentStep].component}
                <div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-4">
                    {steps[currentStep].title}
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    {steps[currentStep].description}
                  </p>
                </div>
              </div>
            </OnboardingStep>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center mt-8">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className={`px-6 py-2 rounded-lg font-medium transition-colors ${
                currentStep === 0
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Previous
            </button>

            <button
              onClick={nextStep}
              className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors shadow-md hover:shadow-lg transform hover:scale-105 transition-transform"
            >
              {steps[currentStep].buttonText}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;
