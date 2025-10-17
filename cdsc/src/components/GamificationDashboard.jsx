import React from 'react';
import { motion } from 'framer-motion';
import { useGamification } from '../context/GamificationContext';
import { CampusCoinsSummary, LevelProgressBar, Leaderboard } from './CampusCoins';
import { AchievementsList, AchievementsGrid } from './Achievements';
import { WelcomeLoopiComponent } from './LoopiComponents';

const GamificationDashboard = () => {
  const { campusCoins, userLevel, achievements } = useGamification();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center">
            <WelcomeLoopiComponent 
              message={`Welcome back! You're doing great with ${campusCoins} CampusCoins!`}
              size={100}
            />
            <h1 className="text-4xl font-bold text-gray-800 mt-4">Your Progress</h1>
            <p className="text-gray-600 mt-2">Track your achievements and trading journey</p>
          </motion.div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CampusCoinsSummary />
            <LevelProgressBar />
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="font-bold text-lg text-gray-800 mb-4">Achievements</h3>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">
                  {achievements.length}
                </div>
                <p className="text-gray-600">Badges Unlocked</p>
              </div>
            </div>
          </motion.div>

          {/* Achievements Section */}
          <motion.div variants={itemVariants}>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Achievements</h2>
                <span className="text-sm text-gray-500">
                  {achievements.length} of 5 unlocked
                </span>
              </div>
              <AchievementsGrid maxItems={5} />
            </div>
          </motion.div>

          {/* Detailed Achievements */}
          <motion.div variants={itemVariants}>
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">All Achievements</h2>
              <AchievementsList />
            </div>
          </motion.div>

          {/* Leaderboard */}
          <motion.div variants={itemVariants}>
            <Leaderboard maxItems={5} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default GamificationDashboard;
