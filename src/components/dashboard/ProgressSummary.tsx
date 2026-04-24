import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import Card from '../ui/Card';

const ProgressSummary: React.FC = () => {
  const { paths, user } = useApp();

  // Calculate the overall progress for active paths
  const activePaths = paths.filter(path => user?.activePaths.includes(path.id));
  
  const getPathProgress = (pathId: string) => {
    const path = paths.find(p => p.id === pathId);
    if (!path) return 0;
    
    const totalModules = path.modules.length;
    if (totalModules === 0) return 0;
    
    const completedModules = path.modules.filter(m => m.completed).length;
    return (completedModules / totalModules) * 100;
  };

  const pathProgressData = activePaths.map(path => {
    const progress = getPathProgress(path.id);
    return {
      name: path.title,
      value: progress,
      color: progress < 25 ? '#EF4444' : progress < 50 ? '#F59E0B' : progress < 75 ? '#3B82F6' : '#22C55E',
    };
  });

  const overallProgress = activePaths.length > 0
    ? Math.round(
        activePaths.reduce((sum, path) => {
          const progress = getPathProgress(path.id);
          return sum + progress;
        }, 0) / activePaths.length
      )
    : 0;

  const completedPaths = user?.completedPaths.length || 0;
  const totalActivePaths = activePaths.length;

  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-6">Learning Progress</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-32 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[{ value: overallProgress }, { value: 100 - overallProgress }]}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={50}
                  startAngle={90}
                  endAngle={-270}
                  dataKey="value"
                >
                  <Cell fill="#3B82F6" />
                  <Cell fill="#E5E7EB" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span 
                className="text-2xl font-bold text-gray-800"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                {overallProgress}%
              </motion.span>
            </div>
          </div>
          <h3 className="mt-4 text-sm font-medium text-gray-500">Overall Progress</h3>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="text-3xl font-bold text-accent-600 mb-2">{totalActivePaths}</div>
          <h3 className="text-sm font-medium text-gray-500">Active Learning Paths</h3>
          <div className="flex items-center mt-2">
            {activePaths.slice(0, 3).map((path, index) => (
              <div
                key={path.id}
                className="w-8 h-8 rounded-full bg-accent-100 flex items-center justify-center -ml-2 first:ml-0 border-2 border-white"
                title={path.title}
              >
                <span className="text-xs font-medium text-accent-800">{path.title.charAt(0)}</span>
              </div>
            ))}
            {totalActivePaths > 3 && (
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center -ml-2 border-2 border-white">
                <span className="text-xs font-medium text-gray-800">+{totalActivePaths - 3}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center justify-center">
          <div className="text-3xl font-bold text-success-500 mb-2">{completedPaths}</div>
          <h3 className="text-sm font-medium text-gray-500">Completed Paths</h3>
          <div className="mt-2 text-sm text-gray-600">
            {completedPaths > 0 ? 'Great progress!' : 'Keep going!'}
          </div>
        </div>
      </div>

      {pathProgressData.length > 0 && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Path Progress</h3>
          <div className="space-y-4">
            {pathProgressData.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-600 truncate">{item.name}</span>
                  <span className="text-sm font-medium text-gray-700">{Math.round(item.value)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    className="h-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

export default ProgressSummary;