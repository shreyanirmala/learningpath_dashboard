import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, LearningPath, Goal } from '../types';
import { currentUser, learningPaths, goals, recommendedPaths } from '../data/mockData';

interface AppContextType {
  user: User | null;
  paths: LearningPath[];
  goals: Goal[];
  recommended: LearningPath[];
  togglePathProgress: (pathId: string, moduleId: string, completed: boolean) => void;
  toggleResourceCompletion: (pathId: string, moduleId: string, resourceId: string, completed: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user] = useState<User | null>(currentUser);
  const [pathsData, setPathsData] = useState<LearningPath[]>(learningPaths);
  const [goalsData] = useState<Goal[]>(goals);

  const togglePathProgress = (pathId: string, moduleId: string, completed: boolean) => {
    setPathsData((prevPaths) => {
      return prevPaths.map((path) => {
        if (path.id === pathId) {
          const updatedModules = path.modules.map((module) => {
            if (module.id === moduleId) {
              return {
                ...module,
                completed,
                progress: completed ? 100 : module.progress,
              };
            }
            return module;
          });

          return {
            ...path,
            modules: updatedModules,
          };
        }
        return path;
      });
    });
  };

  const toggleResourceCompletion = (
    pathId: string,
    moduleId: string,
    resourceId: string,
    completed: boolean
  ) => {
    setPathsData((prevPaths) => {
      return prevPaths.map((path) => {
        if (path.id === pathId) {
          const updatedModules = path.modules.map((module) => {
            if (module.id === moduleId) {
              const updatedResources = module.resources.map((resource) => {
                if (resource.id === resourceId) {
                  return { ...resource, completed };
                }
                return resource;
              });

              const totalResources = updatedResources.length;
              const completedResources = updatedResources.filter((r) => r.completed).length;
              const progress = totalResources > 0 ? (completedResources / totalResources) * 100 : 0;

              return {
                ...module,
                resources: updatedResources,
                progress,
                completed: progress === 100,
              };
            }
            return module;
          });

          return {
            ...path,
            modules: updatedModules,
          };
        }
        return path;
      });
    });
  };

  return (
    <AppContext.Provider
      value={{
        user,
        paths: pathsData,
        goals: goalsData,
        recommended: recommendedPaths,
        togglePathProgress,
        toggleResourceCompletion,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};