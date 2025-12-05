import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ResolutionDetail from './pages/ResolutionDetail';
import { ResolutionProvider } from './context/ResolutionContext';

function App() {
  return (
    <ResolutionProvider>
      <Router>
        <div className="max-w-md mx-auto min-h-screen bg-[#111827] shadow-2xl overflow-hidden relative">
           {/* max-w-md to simulate mobile view on desktop */}
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/resolution/:id" element={<ResolutionDetail />} />
          </Routes>
        </div>
      </Router>
    </ResolutionProvider>
  );
}

export default App;
