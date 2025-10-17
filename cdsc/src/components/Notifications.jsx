import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGamification } from '../context/GamificationContext';
import { SuccessLoopi, InfoLoopi } from '../assets/loopi';

const NotificationItem = ({ notification, onClose }) => {
  const getNotificationIcon = () => {
    switch (notification.type) {
      case 'coin_earned':
        return '🪙';
      case 'achievement':
        return '🏆';
      case 'level_up':
        return '⭐';
      case 'trade_update':
        return '🤝';
      case 'tip':
        return '💡';
      default:
        return '📢';
    }
  };

  const getNotificationColor = () => {
    switch (notification.type) {
      case 'coin_earned':
        return 'border-l-primary bg-primary/5';
      case 'achievement':
        return 'border-l-secondary bg-secondary/5';
      case 'level_up':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'trade_update':
        return 'border-l-blue-500 bg-blue-50';
      case 'tip':
        return 'border-l-purple-500 bg-purple-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 300, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 300, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`bg-white rounded-lg shadow-lg border-l-4 p-4 mb-3 ${getNotificationColor()}`}
    >
      <div className="flex items-start space-x-3">
        <div className="text-2xl">{getNotificationIcon()}</div>
        
        <div className="flex-1">
          <h4 className="font-bold text-gray-800 mb-1">{notification.title}</h4>
          <p className="text-gray-600 text-sm">{notification.message}</p>
          <p className="text-xs text-gray-400 mt-2">
            {new Date(notification.timestamp).toLocaleTimeString()}
          </p>
        </div>
        
        <button
          onClick={() => onClose(notification.id)}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </motion.div>
  );
};

const NotificationCenter = () => {
  const { notifications, removeNotification } = useGamification();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-600 hover:text-primary transition-colors"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-5 5v-5zM4 19h11v-1H4v1zM4 7h11V6H4v1zM4 13h11v-1H4v1z" />
        </svg>
        
        {notifications.length > 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs rounded-full flex items-center justify-center"
          >
            {notifications.length > 9 ? '9+' : notifications.length}
          </motion.div>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border z-50 max-h-96 overflow-y-auto"
          >
            <div className="p-4 border-b">
              <h3 className="font-bold text-gray-800">Notifications</h3>
            </div>
            
            <div className="p-4">
              {notifications.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="text-4xl mb-2">🔔</div>
                  <p>No notifications yet</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <NotificationItem
                    key={notification.id}
                    notification={notification}
                    onClose={removeNotification}
                  />
                ))
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LoopiNotification = ({ message, type = 'info', onClose, duration = 5000 }) => {
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(() => onClose(), 300);
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const getLoopiComponent = () => {
    switch (type) {
      case 'success':
        return <SuccessLoopi size={60} />;
      case 'info':
        return <InfoLoopi size={60} />;
      default:
        return <InfoLoopi size={60} />;
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-4 right-4 bg-white rounded-xl shadow-xl border p-4 max-w-sm z-50"
        >
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              {getLoopiComponent()}
            </div>
            
            <div className="flex-1">
              <p className="text-gray-800 text-sm font-medium">{message}</p>
            </div>
            
            <button
              onClick={() => {
                setShow(false);
                setTimeout(() => onClose(), 300);
              }}
              className="flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const SystemMessage = ({ message, type = 'tip', showLoopi = true }) => {
  const getMessageColor = () => {
    switch (type) {
      case 'tip':
        return 'bg-purple-50 border-purple-200 text-purple-800';
      case 'info':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-lg border p-4 ${getMessageColor()}`}
    >
      <div className="flex items-start space-x-3">
        {showLoopi && (
          <div className="flex-shrink-0">
            <InfoLoopi size={40} />
          </div>
        )}
        
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-medium">Loopi says:</span>
            <span className="text-sm opacity-75">
              {type === 'tip' && '💡'}
              {type === 'info' && 'ℹ️'}
              {type === 'success' && '✅'}
              {type === 'warning' && '⚠️'}
            </span>
          </div>
          <p className="text-sm">{message}</p>
        </div>
      </div>
    </motion.div>
  );
};

export { 
  NotificationItem, 
  NotificationCenter, 
  LoopiNotification, 
  SystemMessage 
};
