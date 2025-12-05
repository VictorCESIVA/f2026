import React, { useEffect, useState } from 'react';
import { useResolutions } from '../context/ResolutionContext';
import { ResolutionCard, StatCard } from '../components/Cards';
import { Settings as SettingsIcon, Plus, CircleCheck, Loader, Sparkles, Crown, Zap, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { Link, useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import AdModal from '../components/AdModal';

const Dashboard = () => {
  const { user, resolutions, activeCount, successCount, successRate, isPro, aiCoachMessage, generateAiAdvice } = useResolutions();
  const navigate = useNavigate();
  const [showAd, setShowAd] = useState(false);

  useEffect(() => {
      if (isPro && !aiCoachMessage) {
          generateAiAdvice();
      }

      // Ad Logic: Show ad randomly (30% chance) on mount if not Pro
      if (!isPro) {
          const randomChance = Math.random();
          if (randomChance < 0.3) {
              const timer = setTimeout(() => {
                  setShowAd(true);
              }, 1500); // Delay slightly for realism
              return () => clearTimeout(timer);
          }
      }
  }, [isPro, aiCoachMessage]);

  const pieData = [
    { name: 'Réussi', value: successRate, color: '#34D399' },
    { name: 'En cours', value: 100 - successRate, color: '#FBBF24' },
  ];
  
  // Advanced Analytics Data (Pro only)
  const advancedData = [
      { name: 'Lun', perf: 40 }, { name: 'Mar', perf: 60 }, { name: 'Mer', perf: 55 }, 
      { name: 'Jeu', perf: 80 }, { name: 'Ven', perf: 70 }, { name: 'Sam', perf: 90 }, { name: 'Dim', perf: 85 }
  ];

  const motivationQuote = {
    text: "Le succès n'est pas final, l'échec n'est pas fatal : c'est le courage de continuer qui compte.",
    author: "Winston Churchill"
  };

  return (
    <div className="min-h-screen bg-theme-background text-theme-primary p-4 pb-24 font-sans transition-colors duration-300">
      
      {/* Ad Modal */}
      <AdModal isOpen={showAd} onClose={() => setShowAd(false)} />

      {/* Header */}
      <header className="flex justify-between items-center mb-6 pt-2">
        <div className="flex items-center gap-3">
          <div className="relative">
             <div className="w-10 h-10 rounded-full bg-theme-card flex items-center justify-center text-teal-400 overflow-hidden border border-theme shadow-sm">
                <span className="text-xl">😎</span>
             </div>
             {isPro && (
                <div className="absolute -bottom-1 -right-1 bg-yellow-500 text-white p-0.5 rounded-full border-2 border-theme-background">
                    <Crown size={10} />
                </div>
            )}
          </div>
          <div>
            <p className="text-xs text-theme-secondary uppercase tracking-wider font-semibold">Bienvenue</p>
            <h1 className="text-lg font-bold text-theme-primary">{user.name}</h1>
          </div>
        </div>
        <Link to="/settings" className="text-theme-secondary hover:text-theme-primary transition-colors bg-theme-card p-2 rounded-full hover:bg-opacity-80 border border-theme">
          <SettingsIcon size={20} />
        </Link>
      </header>

      {/* AI Coach (Pro Feature) */}
      {isPro ? (
          <div className="bg-gradient-to-r from-purple-900/40 to-indigo-900/40 border border-purple-500/30 p-4 rounded-xl mb-6 relative overflow-hidden shadow-lg">
            <div className="flex items-start gap-3">
                <div className="p-2 bg-purple-500/20 rounded-lg text-purple-400 shrink-0 mt-1">
                    <Zap size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-purple-200 text-sm mb-1 flex items-center gap-2">
                        IA Coach 2026
                        <span className="bg-purple-500 text-white text-[10px] px-1.5 rounded uppercase">Pro</span>
                    </h3>
                    <p className="text-sm text-purple-100 italic">"{aiCoachMessage || "Analyse de vos données en cours..."}"</p>
                    <button onClick={generateAiAdvice} className="text-[10px] text-purple-400 mt-2 underline">Nouveau conseil</button>
                </div>
            </div>
          </div>
      ) : (
        /* Motivation Card (Free) */
        <div className="bg-gradient-to-r from-teal-900/40 to-slate-800/40 border border-teal-500/20 p-4 rounded-xl mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-3 opacity-10">
                <Sparkles size={60} className="text-teal-400" />
            </div>
            <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2 text-teal-400">
                    <Sparkles size={16} />
                    <span className="text-xs font-bold uppercase tracking-wider">Motivation du jour</span>
                </div>
                <p className="text-sm font-medium italic text-theme-primary mb-2">"{motivationQuote.text}"</p>
                <p className="text-xs text-theme-secondary text-right">- {motivationQuote.author}</p>
            </div>
        </div>
      )}

      {/* Upsell Banner (Free only) */}
      {!isPro && (
          <Link to="/subscription" className="block mb-6">
              <div className="bg-gradient-to-r from-yellow-500 to-orange-600 p-0.5 rounded-xl shadow-lg transform transition-transform active:scale-95">
                  <div className="bg-theme-background rounded-[10px] p-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                          <div className="p-2 bg-yellow-500/10 rounded-lg text-yellow-500">
                              <Crown size={20} />
                          </div>
                          <div>
                              <p className="font-bold text-sm text-theme-primary">Passez à la vitesse supérieure</p>
                              <p className="text-[10px] text-theme-secondary">Débloquez l'IA Coach et les stats avancées</p>
                          </div>
                      </div>
                      <div className="bg-yellow-500 text-black text-xs font-bold px-3 py-1.5 rounded-lg">
                          PRO
                      </div>
                  </div>
              </div>
          </Link>
      )}

      <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-theme-primary">
        Tableau de Bord
      </h2>

      {/* Stats Row 1 */}
      <div className="flex gap-4 mb-4">
        <StatCard 
          label="En cours" 
          value={activeCount} 
          icon={Loader} 
          type="warning"
        />
        <StatCard 
          label="Succès total" 
          value={successCount} 
          icon={CircleCheck} 
          type="success"
        />
      </div>

      {/* Stats Row 2 & Chart */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-theme-card p-4 rounded-xl flex flex-col justify-between border border-theme">
           <div>
             <p className="text-theme-secondary text-xs mb-1">Taux de réussite</p>
             <p className="text-3xl font-bold text-theme-primary">{successRate}%</p>
           </div>
           <div className="text-xs text-green-400 mt-2 font-medium flex items-center">
             +5% cette semaine
           </div>
        </div>

        <div className="bg-theme-card p-2 rounded-xl flex items-center justify-center relative border border-theme">
            <div className="h-24 w-24">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                    <Pie
                        data={pieData}
                        innerRadius={35}
                        outerRadius={45}
                        paddingAngle={5}
                        dataKey="value"
                        stroke="none"
                        startAngle={90}
                        endAngle={-270}
                    >
                        {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Pie>
                    </PieChart>
                </ResponsiveContainer>
            </div>
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-xs font-bold text-theme-secondary">Global</span>
            </div>
        </div>
      </div>

      {/* Advanced Analytics (Pro Only) */}
      {isPro && (
          <div className="bg-theme-card p-4 rounded-xl border border-theme mb-6">
              <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-bold text-theme-primary flex items-center gap-2">
                      <TrendingUp size={16} className="text-purple-400"/> Performance Hebdo
                  </h3>
                  <span className="text-[10px] bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded font-bold uppercase">Pro</span>
              </div>
              <div className="h-32 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={advancedData}>
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#9CA3AF'}} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', fontSize: '12px', borderRadius: '8px' }}
                            itemStyle={{ color: '#A78BFA' }}
                          />
                          <Line type="monotone" dataKey="perf" stroke="#A78BFA" strokeWidth={3} dot={{r: 4, fill: '#1F2937', strokeWidth: 2}} />
                      </LineChart>
                  </ResponsiveContainer>
              </div>
          </div>
      )}

      {/* Resolutions List */}
      <div className="flex justify-between items-end mb-4">
          <h3 className="text-xl font-bold text-theme-primary">Mes Résolutions</h3>
          <span className="text-xs text-theme-accent font-medium cursor-pointer">Voir tout</span>
      </div>
      
      <div className="flex flex-col gap-1 pb-4">
        {resolutions.map(res => (
          <ResolutionCard key={res.id} resolution={res} />
        ))}
      </div>

      {/* FAB */}
      <Link to="/add" className="fixed bottom-6 right-6 w-14 h-14 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/30 transition-all hover:scale-105 active:scale-95 z-50">
        <Plus size={28} strokeWidth={2.5} />
      </Link>
    </div>
  );
};

export default Dashboard;
