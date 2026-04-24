import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  Target, 
  Calendar, 
  PlusCircle, 
  ChevronRight 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';

const Goals: React.FC = () => {
  const { goals, paths } = useApp();
  const navigate = useNavigate();

  const activeGoals = goals.filter((goal) => !goal.completed);
  const completedGoals = goals.filter((goal) => goal.completed);

  const getPathTitle = (pathId: string) => {
    const path = paths.find((p) => p.id === pathId);
    return path ? path.title : 'Unknown Path';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  };

  const getDaysRemaining = (targetDate: string) => {
    const target = new Date(targetDate);
    const today = new Date();
    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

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
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-gray-800">Your Goals</h2>
        <Button leftIcon={<PlusCircle size={16} />}>Create New Goal</Button>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Active Goals</h3>
          
          {activeGoals.length === 0 ? (
            <div className="text-center py-8">
              <Target size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">No active goals</h3>
              <p className="text-gray-500 mb-4">Create goals to track your learning progress</p>
              <Button>Create a Goal</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {activeGoals.map((goal) => {
                const daysRemaining = getDaysRemaining(goal.targetDate);
                const isUrgent = daysRemaining <= 7;

                return (
                  <div
                    key={goal.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-all duration-300 cursor-pointer"
                    onClick={() => navigate(`/goals/${goal.id}`)}
                  >
                    <div className="flex justify-between mb-2">
                      <h4 className="font-medium text-gray-900">{goal.title}</h4>
                      <div
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          isUrgent ? 'bg-error-50 text-error-700' : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {daysRemaining <= 0
                          ? 'Overdue!'
                          : isUrgent
                          ? `${daysRemaining} days left!`
                          : `${daysRemaining} days remaining`}
                      </div>
                    </div>

                    {goal.description && (
                      <p className="text-sm text-gray-600 mb-3">{goal.description}</p>
                    )}

                    <div className="mb-3">
                      <ProgressBar progress={goal.progress} showLabel height={6} />
                    </div>

                    {goal.relatedPaths.length > 0 && (
                      <div className="mb-3">
                        <h5 className="text-xs font-medium text-gray-500 mb-1">Related Paths:</h5>
                        <div className="flex flex-wrap gap-2">
                          {goal.relatedPaths.map((pathId) => (
                            <span
                              key={pathId}
                              className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded"
                            >
                              {getPathTitle(pathId)}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between text-sm text-gray-500">
                      <div className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        <span>Due {formatDate(goal.targetDate)}</span>
                      </div>
                      <div className="flex items-center">
                        <CheckCircle size={14} className="mr-1" />
                        <span>
                          {goal.milestones.filter((m) => m.completed).length} of{' '}
                          {goal.milestones.length} milestones
                        </span>
                        <ChevronRight size={16} className="ml-1" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </motion.div>

      {completedGoals.length > 0 && (
        <motion.div variants={itemVariants}>
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Completed Goals</h3>
            
            <div className="space-y-4">
              {completedGoals.map((goal) => (
                <div
                  key={goal.id}
                  className="border border-gray-200 bg-gray-50 rounded-lg p-4 hover:border-primary-300 transition-all duration-300 cursor-pointer"
                  onClick={() => navigate(`/goals/${goal.id}`)}
                >
                  <div className="flex justify-between mb-2">
                    <div className="flex items-center">
                      <CheckCircle size={16} className="text-success-500 mr-2" />
                      <h4 className="font-medium text-gray-900">{goal.title}</h4>
                    </div>
                    <div className="text-xs font-medium bg-success-50 text-success-700 px-2 py-1 rounded-full">
                      Completed
                    </div>
                  </div>

                  {goal.description && (
                    <p className="text-sm text-gray-600 mb-3">{goal.description}</p>
                  )}

                  <div className="flex justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-1" />
                      <span>Completed on {formatDate(goal.targetDate)}</span>
                    </div>
                    <ChevronRight size={16} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Goals;