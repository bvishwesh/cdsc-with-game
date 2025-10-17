import React, { createContext, useContext, useState, useEffect } from 'react';

const GamificationContext = createContext();

export const useGamification = () => {
  const context = useContext(GamificationContext);
  if (!context) {
    throw new Error('useGamification must be used within a GamificationProvider');
  }
  return context;
};

export const GamificationProvider = ({ children }) => {
  const [campusCoins, setCampusCoins] = useState(100); // Starting coins
  const [achievements, setAchievements] = useState([]);
  const [userLevel, setUserLevel] = useState(1);
  const [experience, setExperience] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  // Achievement definitions
  const ACHIEVEMENTS = {
    ECO_BADGE: {
      id: 'eco_badge',
      name: 'EcoBadge',
      description: 'Reuse items or trade sustainably',
      icon: '🌱',
      color: '#A7F2B4',
      requirement: { type: 'sustainable_trades', count: 3 },
      reward: { coins: 50, experience: 100 }
    },
    FIRST_TRADE: {
      id: 'first_trade',
      name: 'First Trade',
      description: 'Complete your first listing successfully',
      icon: '🎯',
      color: '#FFA630',
      requirement: { type: 'completed_trades', count: 1 },
      reward: { coins: 100, experience: 150 }
    },
    SUPER_SELLER: {
      id: 'super_seller',
      name: 'Super Seller',
      description: 'Complete multiple successful trades',
      icon: '⭐',
      color: '#FFA630',
      requirement: { type: 'completed_trades', count: 10 },
      reward: { coins: 200, experience: 300 }
    },
    COIN_COLLECTOR: {
      id: 'coin_collector',
      name: 'Coin Collector',
      description: 'Accumulate 1000 CampusCoins',
      icon: '🪙',
      color: '#FFA630',
      requirement: { type: 'total_coins', count: 1000 },
      reward: { coins: 0, experience: 200 }
    },
    SOCIAL_TRADER: {
      id: 'social_trader',
      name: 'Social Trader',
      description: 'Trade with 5 different users',
      icon: '🤝',
      color: '#A7F2B4',
      requirement: { type: 'unique_traders', count: 5 },
      reward: { coins: 150, experience: 250 }
    }
  };

  // CampusCoins earning rates
  const COIN_RATES = {
    LISTING: 50,
    PURCHASE: 100,
    TRADE_PROPOSAL: 25,
    SUCCESSFUL_TRADE: 150,
    REFERRAL: 200,
    DAILY_LOGIN: 10,
    REVIEW: 30
  };

  // Experience points for leveling
  const EXPERIENCE_RATES = {
    LISTING: 25,
    PURCHASE: 50,
    TRADE_PROPOSAL: 15,
    SUCCESSFUL_TRADE: 75,
    REFERRAL: 100,
    DAILY_LOGIN: 5,
    REVIEW: 20
  };

  // Level requirements (experience needed for each level)
  const LEVEL_REQUIREMENTS = [
    0, 100, 250, 500, 800, 1200, 1700, 2300, 3000, 3800, 4700
  ];

  // Add CampusCoins
  const addCampusCoins = (amount, source, description) => {
    setCampusCoins(prev => prev + amount);
    addExperience(EXPERIENCE_RATES[source] || 0);
    
    // Add notification
    addNotification({
      id: Date.now(),
      type: 'coin_earned',
      title: `+${amount} CampusCoins!`,
      message: description || `Earned ${amount} CampusCoins`,
      icon: '🪙',
      timestamp: new Date()
    });

    // Check for coin-related achievements
    checkAchievements();
  };

  // Spend CampusCoins
  const spendCampusCoins = (amount, description) => {
    if (campusCoins >= amount) {
      setCampusCoins(prev => prev - amount);
      return true;
    }
    return false;
  };

  // Add experience points
  const addExperience = (amount) => {
    setExperience(prev => {
      const newExp = prev + amount;
      const newLevel = calculateLevel(newExp);
      if (newLevel > userLevel) {
        setUserLevel(newLevel);
        addNotification({
          id: Date.now(),
          type: 'level_up',
          title: `Level Up! 🎉`,
          message: `You've reached level ${newLevel}!`,
          icon: '⭐',
          timestamp: new Date()
        });
      }
      return newExp;
    });
  };

  // Calculate level based on experience
  const calculateLevel = (exp) => {
    for (let i = LEVEL_REQUIREMENTS.length - 1; i >= 0; i--) {
      if (exp >= LEVEL_REQUIREMENTS[i]) {
        return i + 1;
      }
    }
    return 1;
  };

  // Check and unlock achievements
  const checkAchievements = () => {
    Object.values(ACHIEVEMENTS).forEach(achievement => {
      if (!achievements.find(a => a.id === achievement.id)) {
        if (isAchievementUnlocked(achievement)) {
          unlockAchievement(achievement);
        }
      }
    });
  };

  // Check if achievement is unlocked
  const isAchievementUnlocked = (achievement) => {
    // This would integrate with actual user data
    // For now, we'll use mock logic
    switch (achievement.requirement.type) {
      case 'sustainable_trades':
        return false; // Would check actual sustainable trade count
      case 'completed_trades':
        return false; // Would check actual completed trade count
      case 'total_coins':
        return campusCoins >= achievement.requirement.count;
      case 'unique_traders':
        return false; // Would check actual unique trader count
      default:
        return false;
    }
  };

  // Unlock achievement
  const unlockAchievement = (achievement) => {
    const newAchievement = {
      ...achievement,
      unlockedAt: new Date(),
      progress: 100
    };
    
    setAchievements(prev => [...prev, newAchievement]);
    
    // Add coins and experience reward
    if (achievement.reward.coins > 0) {
      addCampusCoins(achievement.reward.coins, 'ACHIEVEMENT', `Achievement unlocked: ${achievement.name}`);
    }
    if (achievement.reward.experience > 0) {
      addExperience(achievement.reward.experience);
    }

    // Add achievement notification
    addNotification({
      id: Date.now(),
      type: 'achievement',
      title: `Achievement Unlocked! 🏆`,
      message: `${achievement.name}: ${achievement.description}`,
      icon: achievement.icon,
      timestamp: new Date()
    });
  };

  // Add notification
  const addNotification = (notification) => {
    setNotifications(prev => [notification, ...prev.slice(0, 9)]); // Keep last 10 notifications
  };

  // Remove notification
  const removeNotification = (notificationId) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  // Get progress towards next level
  const getLevelProgress = () => {
    const currentLevelExp = LEVEL_REQUIREMENTS[userLevel - 1] || 0;
    const nextLevelExp = LEVEL_REQUIREMENTS[userLevel] || LEVEL_REQUIREMENTS[LEVEL_REQUIREMENTS.length - 1];
    const progressExp = experience - currentLevelExp;
    const requiredExp = nextLevelExp - currentLevelExp;
    
    return {
      current: progressExp,
      required: requiredExp,
      percentage: Math.min((progressExp / requiredExp) * 100, 100)
    };
  };

  // Get achievement progress
  const getAchievementProgress = (achievement) => {
    // This would calculate actual progress based on user data
    return {
      current: 0,
      required: achievement.requirement.count,
      percentage: 0
    };
  };

  // Simulate leaderboard data (in real app, this would come from API)
  useEffect(() => {
    const mockLeaderboard = [
      { rank: 1, name: 'Alex Chen', coins: 2500, level: 8, avatar: 'AC' },
      { rank: 2, name: 'Sarah Kim', coins: 2200, level: 7, avatar: 'SK' },
      { rank: 3, name: 'Mike Johnson', coins: 1900, level: 6, avatar: 'MJ' },
      { rank: 4, name: 'Emma Davis', coins: 1650, level: 6, avatar: 'ED' },
      { rank: 5, name: 'You', coins: campusCoins, level: userLevel, avatar: 'U', isCurrentUser: true }
    ];
    setLeaderboard(mockLeaderboard);
  }, [campusCoins, userLevel]);

  const value = {
    // State
    campusCoins,
    achievements,
    userLevel,
    experience,
    notifications,
    leaderboard,
    
    // Actions
    addCampusCoins,
    spendCampusCoins,
    addExperience,
    addNotification,
    removeNotification,
    checkAchievements,
    
    // Data
    ACHIEVEMENTS,
    COIN_RATES,
    EXPERIENCE_RATES,
    LEVEL_REQUIREMENTS,
    
    // Helpers
    getLevelProgress,
    getAchievementProgress,
    calculateLevel
  };

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  );
};
