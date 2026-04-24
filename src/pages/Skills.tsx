import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { skills as allSkills } from '../data/mockData';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import SkillBadge from '../components/ui/SkillBadge';
import { Skill } from '../types';

const Skills: React.FC = () => {
  const { user } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const userSkills = user?.skills || [];
  const categories = Array.from(new Set(allSkills.map((skill) => skill.category)));

  const filteredSkills = allSkills.filter((skill) => {
    const matchesSearch = skill.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory ? skill.category === selectedCategory : true;
    return matchesSearch && matchesCategory;
  });

  const userSkillIds = new Set(userSkills.map((skill) => skill.id));
  const skillsToAdd = filteredSkills.filter((skill) => !userSkillIds.has(skill.id));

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

  const getSkillsByCategory = (skills: Skill[], category: string) => {
    return skills.filter((skill) => skill.category === category);
  };

  const addSkill = (skill: Skill) => {
    // In a real app, this would update the user's skills through an API
    console.log(`Adding skill: ${skill.name}`);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        <div className="w-full md:w-96">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search skills..."
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <div className="relative inline-block">
            <select
              className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2 focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 text-sm"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {selectedCategory && (
            <Button variant="outline" size="sm" onClick={() => setSelectedCategory('')}>
              Clear Filter
            </Button>
          )}
        </div>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Your Skills</h2>
          
          {userSkills.length === 0 ? (
            <div className="text-center py-8">
              <PlusCircle size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">No skills added yet</h3>
              <p className="text-gray-500 mb-4">Add skills to track your progress</p>
            </div>
          ) : (
            <div className="space-y-6">
              {categories.map((category) => {
                const categorySkills = getSkillsByCategory(userSkills, category);
                if (categorySkills.length === 0) return null;

                return (
                  <div key={category}>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">{category}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {categorySkills.map((skill) => (
                        <div key={skill.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex justify-between items-start mb-3">
                            <SkillBadge skill={skill} />
                            <span className="text-sm font-bold text-gray-700">{skill.proficiency}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full bg-primary-500"
                              style={{ width: `${skill.proficiency}%` }}
                            ></div>
                          </div>
                          <div className="mt-3 text-xs text-gray-500">
                            {skill.lastPracticed ? (
                              <span>Last practiced: {new Date(skill.lastPracticed).toLocaleDateString()}</span>
                            ) : (
                              <span>Not practiced recently</span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Add Skills</h2>
          
          {skillsToAdd.length === 0 ? (
            <div className="text-center py-8">
              <h3 className="text-lg font-medium text-gray-700 mb-2">No additional skills to add</h3>
              <p className="text-gray-500">You've already added all available skills</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {skillsToAdd.map((skill) => (
                <div key={skill.id} className="border border-gray-200 rounded-lg p-3 hover:border-primary-300 transition-all duration-300">
                  <div className="flex justify-between items-center">
                    <SkillBadge skill={skill} size="sm" />
                    <Button
                      size="sm"
                      variant="ghost"
                      className="p-1"
                      onClick={() => addSkill(skill)}
                    >
                      <PlusCircle size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default Skills;