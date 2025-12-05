import React from 'react';
import { useResolutions } from '../context/ResolutionContext';
import { ResolutionCard, StatCard } from '../components/Cards';
import { Settings, Plus, CircleCheck, Loader, Sparkles } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const { user, resolutions, activeCount, successCount, successRate } = useResolutions();

  const pieData = [
    { name: 'Réussi', value: successRate, color: '#34D399' },
    { name: 'En cours', value: 100 - successRate, color: '#FBBF24' },
  ];

  const motivationQuote = {
    text: "Le succès n'est pas final, l'échec n'est pas fatal : c'est le courage de continuer qui compte.",
    author: "Winston Churchill"
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white p-4 pb-24 font-sans">
      {/* Header */}
      <header className="flex justify-between items-center mb-6 pt-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-teal-400 overflow-hidden border border-slate-600 shadow-sm">
             <span className="text-xl">😎</span>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Bienvenue</p>
            <h1 className="text-lg font-bold text-white">{user.name}</h1>
          </div>
        </div>
        <button className="text-gray-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full hover:bg-slate-700">
          <Settings size={20} />
        </button>
      </header>

      {/* Motivation Card */}
      <div className="bg-gradient-to-r from-teal-900/40 to-slate-800/40 border border-teal-500/20 p-4 rounded-xl mb-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-3 opacity-10">
            <Sparkles size={60} className="text-teal-400" />
        </div>
        <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2 text-teal-400">
                <Sparkles size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Motivation du jour</span>
            </div>
            <p className="text-sm font-medium italic text-gray-200 mb-2">"{motivationQuote.text}"</p>
            <p className="text-xs text-gray-400 text-right">- {motivationQuote.author}</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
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
        <div className="bg-[#1F2937] p-4 rounded-xl flex flex-col justify-between">
           <div>
             <p className="text-gray-400 text-xs mb-1">Taux de réussite</p>
             <p className="text-3xl font-bold text-white">{successRate}%</p>
           </div>
           <div className="text-xs text-green-400 mt-2 font-medium flex items-center">
             +5% cette semaine
           </div>
        </div>

        <div className="bg-[#1F2937] p-2 rounded-xl flex items-center justify-center relative">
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
                <span className="text-xs font-bold text-gray-300">Global</span>
            </div>
        </div>
      </div>

      {/* Resolutions List */}
      <div className="flex justify-between items-end mb-4">
          <h3 className="text-xl font-bold">Mes Résolutions</h3>
          <span className="text-xs text-teal-400 font-medium cursor-pointer">Voir tout</span>
      </div>
      
      <div className="flex flex-col gap-1 pb-4">
        {resolutions.map(res => (
          <ResolutionCard key={res.id} resolution={res} />
        ))}
      </div>

      {/* FAB */}
      <button className="fixed bottom-6 right-6 w-14 h-14 bg-blue-500 hover:bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/30 transition-all hover:scale-105 active:scale-95 z-50">
        <Plus size={28} strokeWidth={2.5} />
      </button>
    </div>
  );
};

export default Dashboard;
