import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { useApp } from '../../context/AppContext';
import Card from '../ui/Card';
import SkillBadge from '../ui/SkillBadge';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SkillsOverview: React.FC = () => {
  const { user } = useApp();
  const navigate = useNavigate();

  const skills = user?.skills || [];

  const chartData = skills.map((skill) => ({
    subject: skill.name,
    A: skill.proficiency,
    fullMark: 100,
  }));

  const topSkills = [...skills].sort((a, b) => b.proficiency - a.proficiency).slice(0, 3);
  const skillsToImprove = [...skills]
    .filter((skill) => skill.proficiency > 0)
    .sort((a, b) => a.proficiency - b.proficiency)
    .slice(0, 3);

  return (
    <Card className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Skills Overview</h2>
        <button
          onClick={() => navigate('/skills')}
          className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center"
        >
          View All <ArrowRight size={16} className="ml-1" />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="col-span-1 lg:col-span-2">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  axisLine={{ stroke: '#E5E7EB' }}
                />
                <Radar
                  name="Skills"
                  dataKey="A"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-1 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Top Skills</h3>
            <div className="space-y-2">
              {topSkills.length > 0 ? (
                topSkills.map((skill) => (
                  <div key={skill.id} className="flex justify-between items-center">
                    <SkillBadge skill={skill} showProficiency />
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No skills tracked yet</p>
              )}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Skills to Improve</h3>
            <div className="space-y-2">
              {skillsToImprove.length > 0 ? (
                skillsToImprove.map((skill) => (
                  <div key={skill.id} className="flex justify-between items-center">
                    <SkillBadge skill={skill} showProficiency />
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">Start learning to track skills</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default SkillsOverview;