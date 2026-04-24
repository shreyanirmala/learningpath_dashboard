import React from 'react';
import { ArrowRight, Book, CheckCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
import Badge from '../ui/Badge';
import { useNavigate } from 'react-router-dom';

const ActivePaths: React.FC = () => {
  const { paths, user } = useApp();
  const navigate = useNavigate();

  const activePaths = paths.filter(path => user?.activePaths.includes(path.id));

  const getPathProgress = (pathId: string) => {
    const path = paths.find(p => p.id === pathId);
    if (!path) return 0;
    
    const totalModules = path.modules.length;
    if (totalModules === 0) return 0;
    
    const totalProgress = path.modules.reduce((sum, module) => sum + module.progress, 0);
    return totalProgress / totalModules;
  };

  const handlePathClick = (pathId: string) => {
    navigate(`/learning-paths/${pathId}`);
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Active Learning Paths</h2>
        <button
          onClick={() => navigate('/learning-paths')}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
        >
          View All <ArrowRight size={16} className="ml-1" />
        </button>
      </div>

      {activePaths.length === 0 ? (
        <div className="text-center py-8">
          <Book size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-medium text-gray-700 mb-2">No active learning paths</h3>
          <p className="text-gray-500 mb-4">Start a new learning journey to enhance your skills</p>
          <button
            onClick={() => navigate('/learning-paths')}
            className="text-primary-600 hover:text-primary-700 font-medium"
          >
            Browse Learning Paths
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {activePaths.map(path => {
            const progress = getPathProgress(path.id);
            const completedModules = path.modules.filter(m => m.completed).length;
            
            return (
              <div
                key={path.id}
                className="border border-gray-200 rounded-lg hover:border-primary-300 transition-all duration-300 cursor-pointer"
                onClick={() => handlePathClick(path.id)}
              >
                <div className="p-4">
                  <div className="flex items-start">
                    <div className="flex-1">
                      <div className="flex items-center">
                        <h3 className="text-lg font-semibold text-gray-900 mr-2">{path.title}</h3>
                        <Badge variant={path.difficulty === 'beginner' ? 'success' : path.difficulty === 'intermediate' ? 'warning' : 'error'}>
                          {path.difficulty}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-1 mb-3">{path.description}</p>
                      
                      <ProgressBar progress={progress} showLabel={true} />
                      
                      <div className="flex justify-between items-center mt-4 text-sm">
                        <div className="flex items-center text-gray-600">
                          <CheckCircle size={16} className="text-success-500 mr-1" />
                          <span>{completedModules} of {path.modules.length} modules completed</span>
                        </div>
                        <div className="text-gray-500">
                          Est. {path.estimatedHours} hours
                        </div>
                      </div>
                    </div>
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

export default ActivePaths;