import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { InfoLoopi, SuccessLoopi, ThinkingLoopi } from '../assets/loopi';

const LoopiChatMessage = ({ message, type = 'info', timestamp, onClose }) => {
  const getLoopiComponent = () => {
    switch (type) {
      case 'success':
        return <SuccessLoopi size={40} />;
      case 'thinking':
        return <ThinkingLoopi size={40} />;
      case 'info':
      default:
        return <InfoLoopi size={40} />;
    }
  };

  const getMessageColor = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'thinking':
        return 'bg-blue-50 border-blue-200';
      case 'info':
      default:
        return 'bg-purple-50 border-purple-200';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -20, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`rounded-lg border p-4 mb-3 ${getMessageColor()}`}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          {getLoopiComponent()}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-medium text-gray-800">Loopi</span>
            <span className="text-xs text-gray-500">
              {timestamp ? new Date(timestamp).toLocaleTimeString() : 'now'}
            </span>
            {onClose && (
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors ml-auto"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <p className="text-gray-700 text-sm">{message}</p>
        </div>
      </div>
    </motion.div>
  );
};

const LoopiChatBot = ({ isOpen, onClose, onSendMessage }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      // Add welcome message when chat opens
      const welcomeMessage = {
        id: Date.now(),
        message: "Hi! I'm Loopi, your CampusCart assistant. How can I help you today?",
        type: 'info',
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      message: inputMessage,
      type: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate Loopi response
    setTimeout(() => {
      const responses = [
        "That's a great question! Let me help you with that.",
        "I can definitely help you with trading tips!",
        "Have you tried checking the leaderboard for inspiration?",
        "Remember, you earn CampusCoins for every successful trade!",
        "Don't forget to check your achievements - you might be close to unlocking a new badge!",
        "Pro tip: List items with clear photos to get more interest!",
        "Trading is more fun when you're sustainable - try the EcoBadge challenge!"
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const loopiResponse = {
        id: Date.now() + 1,
        message: randomResponse,
        type: 'info',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, loopiResponse]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  const quickTips = [
    "How do I earn CampusCoins?",
    "What achievements can I unlock?",
    "How do I start trading?",
    "Tell me about EcoBadge"
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="fixed bottom-4 right-4 w-80 h-96 bg-white rounded-xl shadow-xl border z-50 flex flex-col"
        >
          {/* Header */}
          <div className="bg-primary text-white p-4 rounded-t-xl flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <InfoLoopi size={32} />
              <div>
                <h3 className="font-bold">Loopi Assistant</h3>
                <p className="text-xs opacity-90">Your trading companion</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((msg) => (
              msg.type === 'user' ? (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, x: 20, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  className="bg-primary text-white rounded-lg p-3 ml-8"
                >
                  <p className="text-sm">{msg.message}</p>
                </motion.div>
              ) : (
                <LoopiChatMessage
                  key={msg.id}
                  message={msg.message}
                  type={msg.type}
                  timestamp={msg.timestamp}
                />
              )
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Tips */}
          {messages.length === 1 && (
            <div className="px-4 pb-2">
              <p className="text-xs text-gray-500 mb-2">Quick tips:</p>
              <div className="flex flex-wrap gap-1">
                {quickTips.map((tip, index) => (
                  <button
                    key={index}
                    onClick={() => setInputMessage(tip)}
                    className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded transition-colors"
                  >
                    {tip}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask Loopi anything..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button
                onClick={handleSendMessage}
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const LoopiFloatingButton = ({ onClick }) => {
  return (
    <motion.button
      onClick={onClick}
      className="fixed bottom-4 right-4 w-14 h-14 bg-primary text-white rounded-full shadow-lg hover:shadow-xl transition-shadow z-40"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{ 
        y: [0, -5, 0],
        rotate: [0, 5, -5, 0]
      }}
      transition={{ 
        y: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 3, repeat: Infinity, ease: "easeInOut" }
      }}
    >
      <InfoLoopi size={32} />
    </motion.button>
  );
};

export { LoopiChatMessage, LoopiChatBot, LoopiFloatingButton };
