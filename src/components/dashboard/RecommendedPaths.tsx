import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const RecommendedPaths: React.FC = () => {
  const { recommended } = useApp();
  const navigate = useNavigate();

  const handleViewPath = (pathId: string) => {
    navigate(`/learning-paths/${pathId}`);
  };

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Recommended For You</h2>
        <button
          onClick={() => navigate('/learning-paths')}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
        >
          View All <ArrowRight size={16} className="ml-1" />
        </button>
      </div>

      <div className="space-y-4">
        {recommended.map((path) => (
          <div
            key={path.id}
            className="flex border border-gray-200 rounded-lg overflow-hidden hover:border-primary-300 transition-all duration-300 cursor-pointer"
            onClick={() => handleViewPath(path.id)}
          >
            <div className="w-16 h-16 bg-gray-100 flex-shrink-0 flex items-center justify-center">
              <img 
                src={path.imageUrl || 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=600'} 
                alt={path.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-3 flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-medium text-gray-900">{path.title}</h3>
                  <div className="flex items-center mt-1">
                    <Badge variant={path.difficulty === 'beginner' ? 'success' : path.difficulty === 'intermediate' ? 'warning' : 'error'} className="mr-2">
                      {path.difficulty}
                    </Badge>
                    <span className="text-xs text-gray-500">{path.estimatedHours} hours</span>
                  </div>
                </div>
                <div className="flex items-center">
                  <Star size={14} className="text-warning-500 mr-1" fill="#F59E0B" />
                  <span className="text-xs text-gray-600">{path.popularity > 1000 ? `${(path.popularity / 1000).toFixed(1)}k` : path.popularity}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default RecommendedPaths;