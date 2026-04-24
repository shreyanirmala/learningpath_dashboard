import React from 'react';
import { Skill } from '../../types';

interface SkillBadgeProps {
  skill: Skill;
  size?: 'sm' | 'md' | 'lg';
  showProficiency?: boolean;
  className?: string;
}

const SkillBadge: React.FC<SkillBadgeProps> = ({
  skill,
  size = 'md',
  showProficiency = false,
  className = '',
}) => {
  const getBackgroundColor = (category: string) => {
    const categories: Record<string, string> = {
      Programming: 'bg-primary-100 text-primary-800 border-primary-200',
      Frontend: 'bg-secondary-100 text-secondary-800 border-secondary-200',
      Backend: 'bg-accent-100 text-accent-800 border-accent-200',
      Cloud: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      DevOps: 'bg-purple-100 text-purple-800 border-purple-200',
      Database: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      API: 'bg-green-100 text-green-800 border-green-200',
      Mobile: 'bg-pink-100 text-pink-800 border-pink-200',
      Security: 'bg-red-100 text-red-800 border-red-200',
    };

    return categories[category] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const sizeClasses = {
    sm: 'text-xs py-0.5 px-2',
    md: 'text-sm py-1 px-3',
    lg: 'text-base py-1.5 px-4',
  };

  return (
    <div
      className={`inline-flex items-center rounded-full border ${getBackgroundColor(
        skill.category
      )} ${sizeClasses[size]} font-medium ${className}`}
    >
      {skill.name}
      {showProficiency && skill.proficiency > 0 && (
        <span className="ml-2 text-xs bg-white bg-opacity-60 rounded-full px-1.5 py-0.5">
          {skill.proficiency}%
        </span>
      )}
    </div>
  );
};

export default SkillBadge;