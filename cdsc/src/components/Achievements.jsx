import React from 'react';
import { motion } from 'framer-motion';
import { useGamification } from '../context/GamificationContext';

const AchievementBadge = ({ achievement, isUnlocked = false, progress = 0, size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-12 h-12',
    medium: 'w-16 h-16',
    large: 'w-20 h-20'
  };

  const iconSizeClasses = {
    small: 'text-lg',
    medium: 'text-2xl',
    large: 'text-3xl'
  };

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      className={`relative ${sizeClasses[size]} rounded-full flex items-center justify-center shadow-md transition-all duration-300 ${
        isUnlocked 
          ? 'bg-gradient-to-br from-primary to-primary-dark' 
          : 'bg-gray-200'
      }`}
    >
      {/* Achievement Icon */}
      <span className={`${iconSizeClasses[size]} ${isUnlocked ? 'text-white' : 'text-gray-400'}`}>
        {achievement.icon}
      </span>
      
      {/* Progress Ring for locked achievements */}
      {!isUnlocked && progress > 0 && (
        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            fill="none"
            stroke="#FFA630"
            strokeWidth="3"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
            className="transition-all duration-500"
          />
        </svg>
      )}
      
      {/* Unlocked indicator */}
      {isUnlocked && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
          className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full flex items-center justify-center"
        >
          <span className="text-xs text-white">✓</span>
        </motion.div>
      )}
    </motion.div>
  );
};

const AchievementCard = ({ achievement, isUnlocked = false, progress = 0, onClaim }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-xl p-6 shadow-md border-2 transition-all duration-300 ${
        isUnlocked ? 'border-primary' : 'border-gray-200'
      }`}
    >
      <div className="flex items-start space-x-4">
        <AchievementBadge achievement={achievement} isUnlocked={isUnlocked} progress={progress} />
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className={`font-bold text-lg ${isUnlocked ? 'text-primary' : 'text-gray-600'}`}>
              {achievement.name}
            </h3>
            {isUnlocked && (
              <span className="text-xs bg-secondary text-white px-2 py-1 rounded-full">
                Unlocked
              </span>
            )}
          </div>
          
          <p className="text-gray-600 text-sm mb-3">{achievement.description}</p>
          
          {/* Progress Bar */}
          {!isUnlocked && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-gray-500">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="bg-primary h-2 rounded-full"
                />
              </div>
            </div>
          )}
          
          {/* Rewards */}
          <div className="flex items-center space-x-4 mt-3 text-sm">
            {achievement.reward.coins > 0 && (
              <div className="flex items-center space-x-1 text-primary">
                <span>🪙</span>
                <span className="font-medium">+{achievement.reward.coins}</span>
              </div>
            )}
            {achievement.reward.experience > 0 && (
              <div className="flex items-center space-x-1 text-secondary">
                <span>⭐</span>
                <span className="font-medium">+{achievement.reward.experience} XP</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const AchievementsList = () => {
  const { ACHIEVEMENTS, achievements, getAchievementProgress } = useGamification();

  return (
    <div className="space-y-4">
      {Object.values(ACHIEVEMENTS).map((achievement) => {
        const isUnlocked = achievements.some(a => a.id === achievement.id);
        const progress = getAchievementProgress(achievement).percentage;
        
        return (
          <AchievementCard
            key={achievement.id}
            achievement={achievement}
            isUnlocked={isUnlocked}
            progress={progress}
          />
        );
      })}
    </div>
  );
};

const AchievementsGrid = ({ maxItems = 6 }) => {
  const { ACHIEVEMENTS, achievements, getAchievementProgress } = useGamification();
  const achievementList = Object.values(ACHIEVEMENTS).slice(0, maxItems);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {achievementList.map((achievement) => {
        const isUnlocked = achievements.some(a => a.id === achievement.id);
        const progress = getAchievementProgress(achievement).percentage;
        
        return (
          <div key={achievement.id} className="text-center">
            <AchievementBadge 
              achievement={achievement} 
              isUnlocked={isUnlocked} 
              progress={progress}
              size="medium"
            />
            <p className="text-xs text-gray-600 mt-2 font-medium">
              {achievement.name}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export { AchievementBadge, AchievementCard, AchievementsList, AchievementsGrid };
