import React from 'react';
import { motion } from 'framer-motion';
import { WelcomeLoopi, EmptyStateLoopi, SuccessLoopi, InfoLoopi, ThinkingLoopi } from '../assets/loopi';

const LoopiComponent = ({ 
  variant = 'welcome', 
  size = 120, 
  className = "",
  animated = true,
  message = "",
  showMessage = false
}) => {
  const getLoopiComponent = () => {
    switch (variant) {
      case 'welcome':
        return <WelcomeLoopi size={size} className={className} />;
      case 'empty':
        return <EmptyStateLoopi size={size} className={className} />;
      case 'success':
        return <SuccessLoopi size={size} className={className} />;
      case 'info':
        return <InfoLoopi size={size} className={className} />;
      case 'thinking':
        return <ThinkingLoopi size={size} className={className} />;
      default:
        return <WelcomeLoopi size={size} className={className} />;
    }
  };

  const animationProps = animated ? {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { 
      type: "spring", 
      stiffness: 300, 
      damping: 20,
      delay: 0.2 
    },
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 }
  } : {};

  return (
    <div className="flex flex-col items-center space-y-4">
      <motion.div {...animationProps}>
        {getLoopiComponent()}
      </motion.div>
      {showMessage && message && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-lg p-4 shadow-md max-w-sm text-center"
        >
          <p className="text-gray-700 text-sm">{message}</p>
        </motion.div>
      )}
    </div>
  );
};

// Specific Loopi components for common use cases
export const WelcomeLoopiComponent = ({ message, showMessage = true, ...props }) => (
  <LoopiComponent 
    variant="welcome" 
    message={message || "Welcome to CampusCart! Let's start trading!"}
    showMessage={showMessage}
    {...props} 
  />
);

export const EmptyStateLoopiComponent = ({ message, showMessage = true, ...props }) => (
  <LoopiComponent 
    variant="empty" 
    message={message || "Nothing here yet! Start by listing your first item."}
    showMessage={showMessage}
    {...props} 
  />
);

export const SuccessLoopiComponent = ({ message, showMessage = true, ...props }) => (
  <LoopiComponent 
    variant="success" 
    message={message || "Great job! You've earned CampusCoins!"}
    showMessage={showMessage}
    {...props} 
  />
);

export const InfoLoopiComponent = ({ message, showMessage = true, ...props }) => (
  <LoopiComponent 
    variant="info" 
    message={message || "Here's a helpful tip for you!"}
    showMessage={showMessage}
    {...props} 
  />
);

export const ThinkingLoopiComponent = ({ message, showMessage = true, ...props }) => (
  <LoopiComponent 
    variant="thinking" 
    message={message || "Let me think about that..."}
    showMessage={showMessage}
    {...props} 
  />
);

export default LoopiComponent;
