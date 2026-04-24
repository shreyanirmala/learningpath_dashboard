import React from 'react';
import { Calendar, CheckSquare, Target, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';

const UpcomingGoals: React.FC = () => {
  const { goals } = useApp();
  const navigate = useNavigate();

  // Get only active goals (not completed) and sort by date
  const activeGoals = goals
    .filter((goal) => !goal.completed)
    .sort((a, b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime());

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

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Upcoming Goals</h2>
        <button
          onClick={() => navigate('/goals')}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
        >
          View All <ArrowRight size={16} className="ml-1" />
        </button>
      </div>

      {activeGoals.length === 0 ? (
        <div className="text-center py-8">
          <Target size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-700 mb-2">No active goals</h3>
          <p className="text-gray-500 mb-4">Setting goals helps track your progress</p>
          <button
            onClick={() => navigate('/goals')}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Create a Goal
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {activeGoals.slice(0, 3).map((goal) => {
            const daysRemaining = getDaysRemaining(goal.targetDate);
            const isUrgent = daysRemaining <= 7;

            return (
              <div
                key={goal.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-all duration-300 cursor-pointer"
                onClick={() => navigate(`/goals/${goal.id}`)}
              >
                <div className="flex justify-between mb-2">
                  <h3 className="font-medium text-gray-900">{goal.title}</h3>
                  <div
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      isUrgent ? 'bg-error-50 text-error-700' : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {isUrgent ? `${daysRemaining} days left!` : `${daysRemaining} days remaining`}
                  </div>
                </div>

                <div className="mb-3">
                  <ProgressBar progress={goal.progress} showLabel height={6} />
                </div>

                <div className="flex justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <Calendar size={14} className="mr-1" />
                    <span>Due {formatDate(goal.targetDate)}</span>
                  </div>
                  <div className="flex items-center">
                    <CheckSquare size={14} className="mr-1" />
                    <span>
                      {goal.milestones.filter((m) => m.completed).length} of{' '}
                      {goal.milestones.length} milestones
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
};

export default UpcomingGoals;