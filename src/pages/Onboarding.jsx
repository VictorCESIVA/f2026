import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResolutions } from '../context/ResolutionContext';
import { ChevronRight, Dumbbell, BookOpen, GlassWater, Ban, Activity, ArrowRight, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import confetti from 'canvas-confetti';

const Onboarding = () => {
  const navigate = useNavigate();
  const { completeOnboarding } = useResolutions();
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({ name: '', age: '' });
  const [firstRes, setFirstRes] = useState({
    title: '',
    type: 'frequency',
    target: '',
    unit: '',
    icon: 'dumbbell',
    color: 'text-yellow-500'
  });

  const nextStep = () => setStep(step + 1);

  const handleFinish = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    completeOnboarding(userData, firstRes.title ? firstRes : null);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-theme-background text-theme-primary flex flex-col items-center justify-center p-6 relative overflow-hidden transition-colors duration-500">
      
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gray-800">
        <div 
            className="h-full bg-teal-500 transition-all duration-500" 
            style={{ width: `${(step / 4) * 100}%` }} 
        />
      </div>

      {/* Step 1: Welcome */}
      {step === 1 && (
        <div className="text-center animate-in fade-in slide-in-from-bottom-10 duration-700">
          <div className="w-24 h-24 bg-gradient-to-tr from-teal-400 to-blue-500 rounded-3xl mx-auto mb-8 flex items-center justify-center shadow-2xl shadow-teal-500/20 transform rotate-12">
            <span className="text-5xl">🚀</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Bienvenue sur <span className="text-teal-400">2026</span></h1>
          <p className="text-theme-secondary mb-10 max-w-xs mx-auto text-lg">
            L'année de votre transformation commence maintenant. Ne laissez plus vos résolutions au placard.
          </p>
          <button onClick={nextStep} className="bg-teal-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-teal-400 transition-transform active:scale-95 flex items-center gap-2 mx-auto">
            Commencer <ArrowRight size={20} />
          </button>
        </div>
      )}

      {/* Step 2: User Info */}
      {step === 2 && (
        <div className="w-full max-w-sm animate-in fade-in slide-in-from-right-10 duration-500">
          <h2 className="text-3xl font-bold mb-2">Faisons connaissance</h2>
          <p className="text-theme-secondary mb-8">Dites-nous en un peu plus sur vous.</p>
          
          <div className="space-y-4 mb-8">
            <div>
              <label className="block text-xs font-bold uppercase text-theme-secondary mb-2">Prénom</label>
              <input 
                type="text" 
                value={userData.name}
                onChange={(e) => setUserData({...userData, name: e.target.value})}
                placeholder="Votre prénom"
                className="w-full bg-theme-card border border-theme rounded-xl p-4 text-theme-primary focus:outline-none focus:border-teal-500 text-lg"
                autoFocus
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-theme-secondary mb-2">Âge</label>
              <input 
                type="number" 
                value={userData.age}
                onChange={(e) => setUserData({...userData, age: e.target.value})}
                placeholder="25"
                className="w-full bg-theme-card border border-theme rounded-xl p-4 text-theme-primary focus:outline-none focus:border-teal-500 text-lg"
              />
            </div>
          </div>
          
          <button 
            disabled={!userData.name}
            onClick={nextStep} 
            className="w-full bg-teal-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-teal-400 transition-all active:scale-95"
          >
            Continuer
          </button>
        </div>
      )}

      {/* Step 3: First Resolution Intro */}
      {step === 3 && (
        <div className="text-center w-full max-w-sm animate-in fade-in slide-in-from-right-10 duration-500">
            <h2 className="text-3xl font-bold mb-6">Un objectif à la fois</h2>
            <p className="text-theme-secondary mb-8 text-lg">
                Le secret de la réussite, c'est de commencer petit. Quel est votre objectif prioritaire cette année ?
            </p>

            <div className="grid grid-cols-1 gap-3 mb-8">
                <button 
                    onClick={() => { setFirstRes({...firstRes, title: 'Faire du sport', icon: 'dumbbell', color: 'text-orange-400'}); nextStep(); }}
                    className="p-4 bg-theme-card border border-theme rounded-xl flex items-center gap-4 hover:border-teal-500 transition-colors text-left"
                >
                    <div className="p-3 bg-orange-500/20 text-orange-400 rounded-full"><Dumbbell /></div>
                    <div>
                        <span className="font-bold block">Me remettre au sport</span>
                        <span className="text-xs text-theme-secondary">3x par semaine</span>
                    </div>
                </button>
                <button 
                    onClick={() => { setFirstRes({...firstRes, title: 'Lire plus', icon: 'book', color: 'text-blue-400'}); nextStep(); }}
                    className="p-4 bg-theme-card border border-theme rounded-xl flex items-center gap-4 hover:border-teal-500 transition-colors text-left"
                >
                    <div className="p-3 bg-blue-500/20 text-blue-400 rounded-full"><BookOpen /></div>
                    <div>
                        <span className="font-bold block">Lire davantage</span>
                        <span className="text-xs text-theme-secondary">10 pages par jour</span>
                    </div>
                </button>
                <button 
                    onClick={() => { setFirstRes({...firstRes, title: '', icon: 'default'}); nextStep(); }}
                    className="p-4 bg-theme-card border border-theme rounded-xl flex items-center gap-4 hover:border-teal-500 transition-colors text-left"
                >
                    <div className="p-3 bg-gray-500/20 text-gray-400 rounded-full"><Activity /></div>
                    <div>
                        <span className="font-bold block">Autre objectif</span>
                        <span className="text-xs text-theme-secondary">Je personnalise</span>
                    </div>
                </button>
            </div>
        </div>
      )}

       {/* Step 4: Customize First Resolution */}
       {step === 4 && (
        <div className="w-full max-w-sm animate-in fade-in slide-in-from-right-10 duration-500">
          <h2 className="text-2xl font-bold mb-6">Définissez votre cible</h2>
          
          <div className="space-y-5 mb-8">
            <div>
              <label className="block text-xs font-bold uppercase text-theme-secondary mb-2">Titre de l'objectif</label>
              <input 
                type="text" 
                value={firstRes.title}
                onChange={(e) => setFirstRes({...firstRes, title: e.target.value})}
                placeholder="Ex: Apprendre l'anglais"
                className="w-full bg-theme-card border border-theme rounded-xl p-4 text-theme-primary focus:outline-none focus:border-teal-500 text-lg"
              />
            </div>
            
            <div className="flex gap-4">
                <div className="flex-1">
                    <label className="block text-xs font-bold uppercase text-theme-secondary mb-2">Cible</label>
                    <input 
                        type="number" 
                        value={firstRes.target}
                        onChange={(e) => setFirstRes({...firstRes, target: e.target.value})}
                        placeholder="3"
                        className="w-full bg-theme-card border border-theme rounded-xl p-4 text-theme-primary focus:outline-none focus:border-teal-500 text-lg"
                    />
                </div>
                 <div className="flex-1">
                    <label className="block text-xs font-bold uppercase text-theme-secondary mb-2">Unité</label>
                    <input 
                        type="text" 
                        value={firstRes.unit}
                        onChange={(e) => setFirstRes({...firstRes, unit: e.target.value})}
                        placeholder="fois/sem"
                        className="w-full bg-theme-card border border-theme rounded-xl p-4 text-theme-primary focus:outline-none focus:border-teal-500 text-lg"
                    />
                </div>
            </div>
          </div>
          
          <button 
            disabled={!firstRes.title}
            onClick={handleFinish} 
            className="w-full bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-teal-500/20 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
          >
            C'est parti ! <Check size={24} />
          </button>
        </div>
      )}

    </div>
  );
};

export default Onboarding;
