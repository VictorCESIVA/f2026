import React, { createContext, useContext, useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc, arrayUnion } from 'firebase/firestore';

const ResolutionContext = createContext();

export const useResolutions = () => {
  const context = useContext(ResolutionContext);
  if (!context) {
    throw new Error('useResolutions must be used within a ResolutionProvider');
  }
  return context;
};

const initialResolutions = [
  // ... (keep initial data for fallback or demo)
  {
    id: 1,
    title: 'Faire du sport 3x/semaine',
    type: 'frequency',
    target: 3,
    current: 2,
    unit: 'séances',
    frequency: 'weekly',
    status: 'active',
    streak: 4,
    totalSuccess: 12,
    icon: 'dumbbell',
    color: 'text-yellow-500',
    history: []
  },
  // ... other defaults
];

export const ResolutionProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Firebase User
  const [userData, setUserData] = useState({ name: '', age: '', hasOnboarded: false }); // Firestore Data
  const [resolutions, setResolutions] = useState(initialResolutions);
  const [isPro, setIsPro] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [aiCoachMessage, setAiCoachMessage] = useState('');
  const [loading, setLoading] = useState(true);

  // 1. Auth & Sync
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        await syncUserData(currentUser.uid);
      } else {
        // Auto sign-in anonymously for frictionless start
        signInAnonymously(auth).catch((error) => console.error("Auth Error", error));
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const syncUserData = async (uid) => {
      const userRef = doc(db, "users", uid);
      const docSnap = await getDoc(userRef);

      if (docSnap.exists()) {
          const data = docSnap.data();
          setUserData(data.profile || {});
          setResolutions(data.resolutions || []);
          setIsPro(data.isPro || false);
          setTheme(data.settings?.theme || 'dark');
      } else {
          // New user doc
          await setDoc(userRef, {
              profile: { hasOnboarded: false },
              resolutions: [],
              isPro: false,
              settings: { theme: 'dark' },
              createdAt: new Date()
          });
      }
  };

  const saveToFirestore = async (key, data) => {
      if (!user) return;
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { [key]: data });
  };

  // 2. Effects to Trigger Saves
  useEffect(() => { 
      if (!loading && user) saveToFirestore('resolutions', resolutions); 
  }, [resolutions, user, loading]);

  useEffect(() => { 
    if (!loading && user) saveToFirestore('profile', userData); 
  }, [userData, user, loading]);

  useEffect(() => { 
    if (!loading && user) saveToFirestore('isPro', isPro); 
  }, [isPro, user, loading]);
  
  useEffect(() => { 
      if (!loading && user) updateDoc(doc(db, "users", user.uid), { "settings.theme": theme });
      document.documentElement.setAttribute('data-theme', theme);
  }, [theme, user, loading]);


  const activeCount = resolutions.filter(r => r.status === 'active').length;
  const successCount = resolutions.reduce((acc, r) => acc + (r.totalSuccess || 0), 0);
  const successRate = resolutions.length > 0 ? Math.round((successCount / (successCount + 5)) * 100) : 0; 

  const canAddResolution = isPro || resolutions.length < 3;

  const addResolution = (newResolution) => {
    setResolutions([...resolutions, { ...newResolution, id: Date.now(), status: 'active', streak: 0, totalSuccess: 0, history: [] }]);
  };

  const updateResolution = (id, updates) => {
    setResolutions(resolutions.map(r => r.id === id ? { ...r, ...updates } : r));
  };
  
  const deleteResolution = (id) => {
    setResolutions(resolutions.filter(r => r.id !== id));
  };

  const updateUserProfile = (updates) => {
    setUserData({ ...userData, ...updates });
  };

  const completeOnboarding = async (profileData, firstResolution) => {
      const newProfile = { ...userData, ...profileData, hasOnboarded: true };
      setUserData(newProfile);
      
      let newResolutions = [...resolutions];
      if (firstResolution) {
           newResolutions = [
              { ...firstResolution, id: Date.now(), status: 'active', streak: 0, totalSuccess: 0, history: [] }
              // removed defaults for real users usually, but kept simple here
          ];
      }
      setResolutions(newResolutions);
      
      // Force immediate save for onboarding critical path
      if(user) {
          const userRef = doc(db, "users", user.uid);
          await updateDoc(userRef, {
              profile: newProfile,
              resolutions: newResolutions
          });
      }
  };
  
  const upgradeToPro = () => {
    setIsPro(true);
    setTheme('gold'); 
  };

  const logProgress = (id, value, note) => {
    setResolutions(resolutions.map(r => {
      if (r.id === id) {
        const newHistory = [{ date: new Date().toISOString().split('T')[0], note, value }, ...r.history];
        let newCurrent = r.current;
        if (r.type === 'daily_target' || r.type === 'frequency') {
            newCurrent += value; 
        }
        return { ...r, history: newHistory, current: newCurrent };
      }
      return r;
    }));
  };
  
  const toggleTheme = (newTheme) => {
      setTheme(newTheme);
  };

  const generateAiAdvice = () => {
       // ... AI logic
       const msgs = ["Keep going!", "You can do it!"];
       setAiCoachMessage(msgs[0]);
  };

  return (
    <ResolutionContext.Provider value={{
      resolutions,
      user: userData, // Expose profile data as 'user' to components
      firebaseUser: user, // Expose auth user object if needed
      isPro,
      theme,
      aiCoachMessage,
      loading,
      toggleTheme, 
      activeCount,
      successCount,
      successRate,
      canAddResolution,
      addResolution,
      updateResolution,
      deleteResolution,
      updateUser: updateUserProfile,
      completeOnboarding,
      upgradeToPro,
      logProgress,
      generateAiAdvice
    }}>
      {children}
    </ResolutionContext.Provider>
  );
};
