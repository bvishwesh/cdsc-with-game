import React from 'react';
import { motion } from 'framer-motion';
import { EmptyStateLoopiComponent, ThinkingLoopiComponent } from './LoopiComponents';

const EmptyState = ({ 
  title, 
  description, 
  actionText, 
  onAction, 
  variant = 'empty',
  showLoopi = true,
  size = 120
}) => {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { delay: 0.3, duration: 0.5 }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { delay: 0.5, duration: 0.4 }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center justify-center py-16 px-4 text-center"
    >
      {showLoopi && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {variant === 'thinking' ? (
            <ThinkingLoopiComponent size={size} showMessage={false} />
          ) : (
            <EmptyStateLoopiComponent size={size} showMessage={false} />
          )}
        </motion.div>
      )}
      
      <motion.div variants={textVariants} className="max-w-md space-y-4">
        <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
        <p className="text-gray-600 leading-relaxed">{description}</p>
      </motion.div>

      {actionText && onAction && (
        <motion.button
          variants={buttonVariants}
          onClick={onAction}
          className="mt-8 bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors shadow-md hover:shadow-lg transform hover:scale-105 transition-transform"
        >
          {actionText}
        </motion.button>
      )}
    </motion.div>
  );
};

// Predefined empty states for common scenarios
export const EmptyListingsState = ({ onAddListing }) => (
  <EmptyState
    title="No Listings Yet"
    description="Start your trading journey by listing your first item. It's easy and you'll earn CampusCoins!"
    actionText="List Your First Item"
    onAction={onAddListing}
    variant="empty"
  />
);

export const EmptyMessagesState = ({ onStartChat }) => (
  <EmptyState
    title="No Messages Yet"
    description="Start conversations with other students about their listings or trades."
    actionText="Explore Listings"
    onAction={onStartChat}
    variant="empty"
  />
);

export const EmptyTradesState = ({ onStartTrade }) => (
  <EmptyState
    title="No Trades Yet"
    description="Propose your first trade! Find items you want and offer something in return."
    actionText="Start Trading"
    onAction={onStartTrade}
    variant="empty"
  />
);

export const EmptySearchState = ({ onClearFilters }) => (
  <EmptyState
    title="No Results Found"
    description="We couldn't find any items matching your search. Try adjusting your filters or search terms."
    actionText="Clear Filters"
    onAction={onClearFilters}
    variant="thinking"
  />
);

export const LoadingState = ({ message = "Loading..." }) => (
  <EmptyState
    title={message}
    description="Please wait while we fetch the latest data for you."
    variant="thinking"
    showLoopi={true}
  />
);

export default EmptyState;
