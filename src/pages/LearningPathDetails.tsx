import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Clock, 
  CheckCircle, 
  BookOpen,
  Globe,
  Video,
  File,
  BookOpen as Book,
  Code
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import SkillBadge from '../components/ui/SkillBadge';

const LearningPathDetails: React.FC = () => {
  const { pathId } = useParams<{ pathId: string }>();
  const { paths, togglePathProgress, toggleResourceCompletion, skills } = useApp();
  const navigate = useNavigate();
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  const path = paths.find((p) => p.id === pathId);

  if (!path) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Learning Path Not Found</h2>
        <p className="text-gray-600 mb-6">The learning path you're looking for doesn't exist.</p>
        <Button onClick={() => navigate('/learning-paths')}>Back to Learning Paths</Button>
      </div>
    );
  }

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [moduleId]: !prev[moduleId],
    }));
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video size={16} className="text-red-500" />;
      case 'article':
        return <File size={16} className="text-blue-500" />;
      case 'course':
        return <BookOpen size={16} className="text-purple-500" />;
      case 'book':
        return <Book size={16} className="text-green-500" />;
      case 'tutorial':
        return <Code size={16} className="text-orange-500" />;
      default:
        return <Globe size={16} className="text-gray-500" />;
    }
  };

  const pathSkills = path.skills.map(skillId => 
    skills.find(skill => skill.id === skillId)
  ).filter(Boolean);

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
      <motion.div variants={itemVariants} className="mb-6">
        <button
          onClick={() => navigate('/learning-paths')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={16} className="mr-1" />
          Back to Learning Paths
        </button>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="lg:w-1/3">
              <img
                src={path.imageUrl || 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg?auto=compress&cs=tinysrgb&w=600'}
                alt={path.title}
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
            <div className="lg:w-2/3">
              <div className="flex flex-wrap gap-2 mb-2">
                <Badge variant="primary">{path.category}</Badge>
                <Badge
                  variant={
                    path.difficulty === 'beginner'
                      ? 'success'
                      : path.difficulty === 'intermediate'
                      ? 'warning'
                      : 'error'
                  }
                >
                  {path.difficulty}
                </Badge>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{path.title}</h1>
              <p className="text-gray-600 mb-4">{path.description}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center">
                  <Clock size={18} className="text-gray-500 mr-2" />
                  <span className="text-gray-700">
                    {path.estimatedHours} hours to complete
                  </span>
                </div>
                <div className="flex items-center">
                  <BookOpen size={18} className="text-gray-500 mr-2" />
                  <span className="text-gray-700">
                    {path.modules.length} modules
                  </span>
                </div>
                <div className="flex items-center">
                  <CheckCircle size={18} className="text-gray-500 mr-2" />
                  <span className="text-gray-700">
                    {path.modules.filter(m => m.completed).length} completed
                  </span>
                </div>
              </div>
              
              {pathSkills && pathSkills.length > 0 && (
                <div className="mb-4">
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Skills You'll Learn</h3>
                  <div className="flex flex-wrap gap-2">
                    {pathSkills.map(skill => skill && (
                      <SkillBadge key={skill.id} skill={skill} />
                    ))}
                  </div>
                </div>
              )}
              
              <div className="mt-4">
                <Button>Start Learning</Button>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Modules</h2>
        
        <div className="space-y-4">
          {path.modules.map((module, index) => (
            <Card key={module.id} className="overflow-hidden">
              <div
                className="p-4 cursor-pointer flex justify-between items-center"
                onClick={() => toggleModule(module.id)}
              >
                <div className="flex items-center">
                  <div
                    className={`flex items-center justify-center w-8 h-8 rounded-full mr-3 ${
                      module.completed
                        ? 'bg-success-50 text-success-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {module.completed ? (
                      <CheckCircle size={16} className="text-success-700" />
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{module.title}</h3>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <Clock size={14} className="mr-1" />
                      <span>{module.estimatedHours} hours</span>
                      <span className="mx-2">•</span>
                      <span>{module.resources.length} resources</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  {module.progress > 0 && (
                    <div className="w-24 mr-4 hidden md:block">
                      <ProgressBar progress={module.progress} height={6} />
                    </div>
                  )}
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${
                      expandedModules[module.id] ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>

              {expandedModules[module.id] && (
                <div className="px-4 pb-4 pt-1">
                  <p className="text-gray-600 mb-4">{module.description}</p>
                  
                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Resources</h4>
                    <ul className="space-y-3">
                      {module.resources.map((resource) => (
                        <li key={resource.id} className="flex">
                          <div className="mr-3 pt-1">
                            <input
                              type="checkbox"
                              checked={resource.completed}
                              onChange={(e) =>
                                toggleResourceCompletion(
                                  path.id,
                                  module.id,
                                  resource.id,
                                  e.target.checked
                                )
                              }
                              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                            />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center">
                              {getResourceIcon(resource.type)}
                              <a
                                href={resource.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="ml-2 text-primary-600 hover:text-primary-700 font-medium"
                              >
                                {resource.title}
                              </a>
                              <Badge className="ml-2" variant="default">
                                {resource.type}
                              </Badge>
                            </div>
                            {resource.platform && (
                              <p className="text-xs text-gray-500 mt-1">
                                Platform: {resource.platform}
                              </p>
                            )}
                            {resource.duration && (
                              <p className="text-xs text-gray-500 mt-1">
                                Duration: {resource.duration} minutes
                              </p>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <Button
                      variant={module.completed ? 'outline' : 'primary'}
                      size="sm"
                      onClick={() => togglePathProgress(path.id, module.id, !module.completed)}
                    >
                      {module.completed ? 'Mark as Incomplete' : 'Mark as Complete'}
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default LearningPathDetails;