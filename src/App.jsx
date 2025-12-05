import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ResolutionDetail from './pages/ResolutionDetail';
import AddResolution from './pages/AddResolution';
import Settings from './pages/Settings';
import Subscription from './pages/Subscription';
import Onboarding from './pages/Onboarding';
import { ResolutionProvider, useResolutions } from './context/ResolutionContext';

const ProtectedRoute = ({ children }) => {
    const { user } = useResolutions();
    // In a real app, you would check persistency here. 
    // For demo, if user has no name and hasn't onboarded flag (simulated), redirect.
    if (!user.hasOnboarded) {
        return <Navigate to="/onboarding" replace />;
    }
    return children;
};

const AppRoutes = () => {
    return (
        <div className="max-w-md mx-auto min-h-screen bg-theme-background shadow-2xl overflow-hidden relative transition-colors duration-300">
           {/* max-w-md to simulate mobile view on desktop */}
          <Routes>
            <Route path="/onboarding" element={<Onboarding />} />
            <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/resolution/:id" element={<ProtectedRoute><ResolutionDetail /></ProtectedRoute>} />
            <Route path="/add" element={<ProtectedRoute><AddResolution /></ProtectedRoute>} />
            <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
            <Route path="/subscription" element={<ProtectedRoute><Subscription /></ProtectedRoute>} />
          </Routes>
        </div>
    );
}

function App() {
  return (
    <ResolutionProvider>
      <Router>
         <AppRoutes />
      </Router>
    </ResolutionProvider>
  );
}

export default App;
