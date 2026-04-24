import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import MainLayout from './components/layout/MainLayout';
import Dashboard from './pages/Dashboard';
import LearningPaths from './pages/LearningPaths';
import LearningPathDetails from './pages/LearningPathDetails';
import Skills from './pages/Skills';
import Goals from './pages/Goals';

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={
            <MainLayout>
              <Dashboard />
            </MainLayout>
          } />
          <Route path="/learning-paths" element={
            <MainLayout>
              <LearningPaths />
            </MainLayout>
          } />
          <Route path="/learning-paths/:pathId" element={
            <MainLayout>
              <LearningPathDetails />
            </MainLayout>
          } />
          <Route path="/skills" element={
            <MainLayout>
              <Skills />
            </MainLayout>
          } />
          <Route path="/goals" element={
            <MainLayout>
              <Goals />
            </MainLayout>
          } />
          {/* Add other routes as needed */}
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;