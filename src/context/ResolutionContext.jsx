import React, { createContext, useContext, useState, useEffect } from 'react';

const ResolutionContext = createContext();

export const useResolutions = () => {
  const context = useContext(ResolutionContext);
  if (!context) {
    throw new Error('useResolutions must be used within a ResolutionProvider');
  }
  return context;
};

const initialResolutions = [
  {
    id: 1,
    title: 'Faire du sport 3x/semaine',
    type: 'frequency', // frequency, target, boolean
    target: 3,
    current: 2,
    unit: 'séances',
    frequency: 'weekly',
    status: 'active', // active, completed, failed
    streak: 4,
    totalSuccess: 12,
    icon: 'dumbbell',
    color: 'text-yellow-500',
    history: []
  },
  {
    id: 2,
    title: 'Lire 10 pages par jour',
    type: 'daily_target',
    target: 10,
    current: 10,
    unit: 'pages',
    status: 'completed', // completed for today
    streak: 14,
    totalSuccess: 52,
    icon: 'book',
    color: 'text-green-400',
    history: [
      { date: '2025-01-15', note: 'Lire chapitre 5 - "Dune"', value: 10 },
      { date: '2025-01-14', note: 'Terminé "Le Cycle de Fondation"', value: 30 },
      { date: '2025-01-08', note: 'Lire 30 pages', value: 30 },
    ]
  },
  {
    id: 3,
    title: "Boire 2L d'eau par jour",
    type: 'daily_target',
    target: 2.0,
    current: 1.5,
    unit: 'L',
    status: 'active',
    streak: 8,
    totalSuccess: 20,
    icon: 'glass',
    color: 'text-blue-400',
    history: []
  },
  {
    id: 4,
    title: 'Pas de fast food ce mois-ci',
    type: 'avoidance',
    status: 'failed',
    streak: 0,
    totalSuccess: 5,
    icon: 'ban',
    color: 'text-red-400',
    history: []
  }
];

export const ResolutionProvider = ({ children }) => {
  const [resolutions, setResolutions] = useState(initialResolutions);
  const [user, setUser] = useState({ name: 'Alex' });

  // Statistics
  const activeCount = resolutions.filter(r => r.status === 'active').length;
  const successCount = resolutions.reduce((acc, r) => acc + (r.totalSuccess || 0), 0);
  // Calculate success rate based on some logic, simplified here
  const successRate = 71; 

  const addResolution = (newResolution) => {
    setResolutions([...resolutions, { ...newResolution, id: Date.now(), status: 'active', streak: 0, totalSuccess: 0, history: [] }]);
  };

  const updateResolution = (id, updates) => {
    setResolutions(resolutions.map(r => r.id === id ? { ...r, ...updates } : r));
  };

  const logProgress = (id, value, note) => {
    setResolutions(resolutions.map(r => {
      if (r.id === id) {
        const newHistory = [{ date: new Date().toISOString().split('T')[0], note, value }, ...r.history];
        let newCurrent = r.current;
        if (r.type === 'daily_target' || r.type === 'frequency') {
            newCurrent += value; // Simplified logic
        }
        return { ...r, history: newHistory, current: newCurrent };
      }
      return r;
    }));
  };

  return (
    <ResolutionContext.Provider value={{
      resolutions,
      user,
      activeCount,
      successCount,
      successRate,
      addResolution,
      updateResolution,
      logProgress
    }}>
      {children}
    </ResolutionContext.Provider>
  );
};
