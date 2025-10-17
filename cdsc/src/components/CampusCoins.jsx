import React from 'react';
import { motion } from 'framer-motion';
import { useGamification } from '../context/GamificationContext';

const CampusCoinsDisplay = ({ size = 'medium', showLabel = true, animated = true }) => {
  const { campusCoins, getLevelProgress } = useGamification();
  const levelProgress = getLevelProgress();

  const sizeClasses = {
    small: 'text-lg',
    medium: 'text-2xl',
    large: 'text-3xl'
  };

  const containerClasses = {
    small: 'px-3 py-1',
    medium: 'px-4 py-2',
    large: 'px-6 py-3'
  };

  return (
    <motion.div
      initial={animated ? { scale: 0.8, opacity: 0 } : {}}
      animate={{ scale: 1, opacity: 1 }}
      className={`bg-gradient-to-r from-primary to-primary-dark text-white rounded-full flex items-center space-x-2 shadow-md ${containerClasses[size]}`}
    >
      <motion.span
        animate={animated ? { rotate: [0, 10, -10, 0] } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-xl"
      >
        🪙
      </motion.span>
      <span className={`font-bold ${sizeClasses[size]}`}>
        {campusCoins.toLocaleString()}
      </span>
      {showLabel && (
        <span className="text-sm opacity-90">CampusCoins</span>
      )}
    </motion.div>
  );
};

const LevelProgressBar = ({ showDetails = true }) => {
  const { userLevel, getLevelProgress } = useGamification();
  const progress = getLevelProgress();

  return (
    <div className="bg-white rounded-lg p-4 shadow-md">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-lg text-gray-800">Level Progress</h3>
        <span className="text-primary font-bold text-lg">Level {userLevel}</span>
      </div>
      
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Experience Points</span>
          <span>{progress.current} / {progress.required}</span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress.percentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full relative"
          >
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-white opacity-30 rounded-full"
            />
          </motion.div>
        </div>
        
        {showDetails && (
          <div className="flex justify-between text-xs text-gray-500">
            <span>{progress.required - progress.current} XP to next level</span>
            <span>{Math.round(progress.percentage)}% complete</span>
          </div>
        )}
      </div>
    </div>
  );
};

const LeaderboardCard = ({ user, rank, isCurrentUser = false }) => {
  const rankColors = {
    1: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    2: 'bg-gray-100 text-gray-800 border-gray-300',
    3: 'bg-orange-100 text-orange-800 border-orange-300'
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: rank * 0.1 }}
      className={`bg-white rounded-lg p-4 shadow-md border-2 transition-all duration-300 ${
        isCurrentUser 
          ? 'border-primary bg-primary/5' 
          : rank <= 3 
            ? rankColors[rank] 
            : 'border-gray-200'
      }`}
    >
      <div className="flex items-center space-x-4">
        {/* Rank */}
        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
          rank <= 3 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'
        }`}>
          {rank}
        </div>
        
        {/* Avatar */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
          isCurrentUser ? 'bg-primary' : 'bg-gray-400'
        }`}>
          {user.avatar}
        </div>
        
        {/* User Info */}
        <div className="flex-1">
          <h4 className={`font-bold ${isCurrentUser ? 'text-primary' : 'text-gray-800'}`}>
            {isCurrentUser ? 'You' : user.name}
          </h4>
          <p className="text-sm text-gray-600">Level {user.level}</p>
        </div>
        
        {/* Coins */}
        <div className="text-right">
          <div className="flex items-center space-x-1">
            <span className="text-lg">🪙</span>
            <span className="font-bold text-primary">{user.coins.toLocaleString()}</span>
          </div>
          <p className="text-xs text-gray-500">CampusCoins</p>
        </div>
      </div>
    </motion.div>
  );
};

const Leaderboard = ({ maxItems = 10 }) => {
  const { leaderboard } = useGamification();
  const displayLeaderboard = leaderboard.slice(0, maxItems);

  return (
    <div className="bg-white rounded-xl p-6 shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Leaderboard</h2>
        <div className="flex items-center space-x-2 text-primary">
          <span className="text-lg">🏆</span>
          <span className="text-sm font-medium">Top Traders</span>
        </div>
      </div>
      
      <div className="space-y-3">
        {displayLeaderboard.map((user, index) => (
          <LeaderboardCard
            key={user.rank}
            user={user}
            rank={user.rank}
            isCurrentUser={user.isCurrentUser}
          />
        ))}
      </div>
      
      {leaderboard.length > maxItems && (
        <div className="mt-4 text-center">
          <button className="text-primary text-sm font-medium hover:text-primary-dark transition-colors">
            View Full Leaderboard →
          </button>
        </div>
      )}
    </div>
  );
};

const CampusCoinsSummary = () => {
  const { campusCoins, userLevel, getLevelProgress } = useGamification();
  const progress = getLevelProgress();

  return (
    <div className="bg-gradient-to-br from-primary to-primary-dark rounded-xl p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">Your Progress</h2>
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-3xl"
        >
          🪙
        </motion.div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-lg font-medium">CampusCoins</span>
          <span className="text-2xl font-bold">{campusCoins.toLocaleString()}</span>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Level {userLevel}</span>
            <span>{progress.current} / {progress.required} XP</span>
          </div>
          
          <div className="w-full bg-white/20 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress.percentage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="bg-white h-2 rounded-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export { 
  CampusCoinsDisplay, 
  LevelProgressBar, 
  LeaderboardCard, 
  Leaderboard, 
  CampusCoinsSummary 
};
