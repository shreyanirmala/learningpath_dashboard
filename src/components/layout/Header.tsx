import React from 'react';
import { useLocation } from 'react-router-dom';
import { Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className = '' }) => {
  const location = useLocation();
  const { user } = useApp();

  const getPageTitle = (pathname: string): string => {
    const routes: Record<string, string> = {
      '/': 'Dashboard',
      '/learning-paths': 'Learning Paths',
      '/skills': 'Skills',
      '/progress': 'Progress Tracker',
      '/goals': 'Goals',
    };

    return routes[pathname] || 'Learning Path Dashboard';
  };

  return (
    <header
      className={`bg-white border-b border-gray-200 py-4 px-6 flex items-center justify-between ${className}`}
    >
      <h1 className="text-2xl font-bold text-gray-800">{getPageTitle(location.pathname)}</h1>

      <div className="flex items-center space-x-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500 w-64"
          />
        </div>

        {user && (
          <div className="flex items-center">
            <span className="text-sm font-medium text-gray-700">
              {user.name}
            </span>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;