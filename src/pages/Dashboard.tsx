import React from 'react';
import { motion } from 'framer-motion';
import ProgressSummary from '../components/dashboard/ProgressSummary';
import ActivePaths from '../components/dashboard/ActivePaths';
import RecommendedPaths from '../components/dashboard/RecommendedPaths';
import SkillsOverview from '../components/dashboard/SkillsOverview';
import UpcomingGoals from '../components/dashboard/UpcomingGoals';

const Dashboard: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      className="space-y-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants}>
        <ProgressSummary />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={itemVariants}>
          <ActivePaths />
        </motion.div>
        <motion.div variants={itemVariants}>
          <UpcomingGoals />
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <SkillsOverview />
        </motion.div>
        <motion.div variants={itemVariants}>
          <RecommendedPaths />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;