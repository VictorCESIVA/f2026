import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResolutions } from '../context/ResolutionContext';
import { ChevronLeft, Check, Crown, Star, Zap, BarChart3, Infinity } from 'lucide-react';
import { cn } from '../lib/utils';

const PremiumFeature = ({ icon: Icon, title, description }) => (
  <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-800/50 border border-slate-700">
    <div className="p-2 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 text-slate-900 shrink-0">
      <Icon size={20} />
    </div>
    <div>
      <h3 className="font-bold text-white mb-1">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  </div>
);

const Subscription = () => {
  const navigate = useNavigate();
  const { upgradeToPro, isPro } = useResolutions();
  const [selectedPlan, setSelectedPlan] = useState('annual');

  const handleSubscribe = () => {
    upgradeToPro();
    // Simulate payment processing
    setTimeout(() => {
        navigate('/');
    }, 1500);
  };

  if (isPro) {
      return (
          <div className="min-h-screen bg-[#111827] text-white p-6 flex flex-col items-center justify-center text-center">
             <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20">
                <Crown size={48} className="text-white" />
             </div>
             <h1 className="text-3xl font-bold mb-2">Vous êtes PRO !</h1>
             <p className="text-gray-400 mb-8">Merci de faire partie de l'élite 2026.</p>
             <button onClick={() => navigate('/')} className="px-6 py-3 bg-slate-800 rounded-xl font-semibold">Retour au Dashboard</button>
          </div>
      )
  }

  return (
    <div className="min-h-screen bg-[#111827] text-white overflow-y-auto">
      {/* Header Image/Gradient */}
      <div className="relative h-64 bg-gradient-to-b from-teal-900 via-[#111827] to-[#111827] p-4 flex flex-col">
        <button onClick={() => navigate(-1)} className="absolute top-4 left-4 p-2 text-white z-10 bg-black/20 rounded-full backdrop-blur-md">
          <ChevronLeft size={24} />
        </button>
        
        <div className="flex-1 flex flex-col items-center justify-center mt-6 text-center z-10">
            <div className="mb-3 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-xs font-bold text-black uppercase tracking-widest shadow-lg">
                Version Premium
            </div>
            <h1 className="text-3xl font-bold mb-2">Débloquez votre <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">plein potentiel</span></h1>
            <p className="text-gray-400 text-sm max-w-xs">Atteignez vos objectifs plus rapidement avec les outils exclusifs 2026 Pro.</p>
        </div>
        
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
            <div className="absolute top-10 left-10 w-32 h-32 bg-teal-500/20 rounded-full blur-3xl"></div>
            <div className="absolute top-20 right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl"></div>
        </div>
      </div>

      <div className="px-4 pb-24 -mt-6 relative z-20">
        
        {/* Plans */}
        <div className="grid grid-cols-2 gap-3 mb-8">
            <div 
                onClick={() => setSelectedPlan('monthly')}
                className={cn(
                    "p-4 rounded-xl border-2 transition-all cursor-pointer relative",
                    selectedPlan === 'monthly' ? "border-yellow-500 bg-slate-800" : "border-slate-700 bg-slate-800/50 opacity-70"
                )}
            >
                <div className="text-xs text-gray-400 font-bold uppercase mb-1">Mensuel</div>
                <div className="text-xl font-bold">4,99€</div>
                <div className="text-xs text-gray-500">par mois</div>
            </div>
            
            <div 
                onClick={() => setSelectedPlan('annual')}
                className={cn(
                    "p-4 rounded-xl border-2 transition-all cursor-pointer relative",
                    selectedPlan === 'annual' ? "border-yellow-500 bg-slate-800" : "border-slate-700 bg-slate-800/50 opacity-70"
                )}
            >
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                    MEILLEURE OFFRE
                </div>
                <div className="text-xs text-gray-400 font-bold uppercase mb-1">Annuel</div>
                <div className="text-xl font-bold">29,99€</div>
                <div className="text-xs text-gray-500">soit 2,50€ / mois</div>
            </div>
        </div>

        {/* Features List */}
        <div className="space-y-3 mb-8">
            <PremiumFeature 
                icon={Infinity} 
                title="Résolutions Illimitées" 
                description="Ne vous limitez pas. Ajoutez autant d'objectifs que vous le souhaitez (limité à 3 en version gratuite)." 
            />
            <PremiumFeature 
                icon={BarChart3} 
                title="Analyses Avancées" 
                description="Accédez à des graphiques détaillés, des prédictions de réussite et des comparaisons mensuelles." 
            />
            <PremiumFeature 
                icon={Zap} 
                title="Mode IA Coach" 
                description="Recevez des conseils personnalisés générés par IA pour ne jamais perdre votre motivation." 
            />
            <PremiumFeature 
                icon={Star} 
                title="Thèmes Exclusifs" 
                description="Personnalisez votre app avec des thèmes premium : Gold, Cyberpunk, Nature, et plus." 
            />
        </div>

        {/* CTA */}
        <div className="fixed bottom-0 left-0 w-full p-4 bg-[#111827]/90 backdrop-blur-lg border-t border-slate-800">
            <button 
                onClick={handleSubscribe}
                className="w-full py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-500/20 bg-gradient-to-r from-yellow-500 to-orange-600 text-black transition-transform active:scale-95"
            >
                Commencer l'essai gratuit (7j)
            </button>
            <p className="text-center text-[10px] text-gray-500 mt-2">
                Puis {selectedPlan === 'annual' ? '29,99€/an' : '4,99€/mois'}. Annulable à tout moment.
            </p>
        </div>

      </div>
    </div>
  );
};

export default Subscription;
