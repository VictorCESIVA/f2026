import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useResolutions } from '../context/ResolutionContext';
import { ChevronLeft, Plus } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '../lib/utils';

const ResolutionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { resolutions, logProgress, updateResolution } = useResolutions();
  
  const resolution = resolutions.find(r => r.id === parseInt(id));
  const [isLogging, setIsLogging] = useState(false);
  const [logValue, setLogValue] = useState('');
  const [logNote, setLogNote] = useState('');

  if (!resolution) return <div className="p-4 text-white">Résolution non trouvée</div>;

  const progressPercentage = resolution.target 
    ? Math.min(100, (resolution.current / resolution.target) * 100) 
    : 0;

  // Mock data for the chart - in a real app this would come from history
  const chartData = [
    { name: 'Jan', value: 30 },
    { name: 'Fév', value: 45 },
    { name: 'Mar', value: 35 },
    { name: 'Avr', value: 50 },
    { name: 'Mai', value: 75 },
    { name: 'Jui', value: 60 },
  ];

  const handleLog = (e) => {
    e.preventDefault();
    if (logValue) {
        logProgress(resolution.id, parseFloat(logValue), logNote);
        setIsLogging(false);
        setLogValue('');
        setLogNote('');
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white p-4 pb-10">
      {/* Header */}
      <div className="flex items-center mb-6 pt-2 relative">
        <button onClick={() => navigate(-1)} className="absolute left-0 p-2 -ml-2 text-white">
          <ChevronLeft size={28} />
        </button>
        <h1 className="w-full text-center text-lg font-semibold">Détails de la Résolution</h1>
      </div>

      <div className="text-center mb-8 px-4">
        <h2 className="text-3xl font-bold leading-tight">{resolution.title}</h2>
      </div>

      {/* Main Progress Card */}
      <div className="bg-[#1F2937] p-5 rounded-xl mb-4 shadow-lg">
        <div className="flex justify-between items-end mb-2">
          <span className="text-gray-300 text-sm">
            Objectif : {resolution.target} {resolution.unit}
          </span>
          <span className="text-teal-400 font-bold">{Math.round(progressPercentage)}%</span>
        </div>
        
        <div className="h-2 w-full bg-gray-700 rounded-full overflow-hidden mb-2">
          <div 
            className="h-full bg-teal-400 rounded-full transition-all duration-500" 
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        
        <div className="text-gray-500 text-xs">
          {resolution.current} {resolution.unit} {resolution.type === 'daily_target' ? "aujourd'hui" : 'effectués'}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="flex gap-4 mb-4">
        <div className="bg-[#1F2937] p-4 rounded-xl flex-1">
          <p className="text-gray-400 text-xs mb-1">Série Actuelle</p>
          <p className="text-2xl font-bold text-white">{resolution.streak} jours</p>
        </div>
        <div className="bg-[#1F2937] p-4 rounded-xl flex-1">
          <p className="text-gray-400 text-xs mb-1">Jours Enregistrés</p>
          <p className="text-2xl font-bold text-white">{resolution.totalSuccess || 0}</p>
        </div>
      </div>
      
      <div className="bg-[#1F2937] p-4 rounded-xl mb-4">
          <p className="text-gray-400 text-xs mb-1">Meilleure Série</p>
          <p className="text-2xl font-bold text-white">21 jours</p> 
          {/* Hardcoded for demo matching the image */}
      </div>

      {/* Chart */}
      <div className="bg-[#1F2937] p-5 rounded-xl mb-4">
        <div className="flex items-center gap-2 mb-4">
            <h3 className="font-semibold text-white">Progression Mensuelle</h3>
        </div>
        <div className="text-gray-400 text-sm mb-4">
            Cette année <span className="text-green-400 font-bold">↑+2%</span>
        </div>
        
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Tooltip 
                contentStyle={{ backgroundColor: '#1F2937', borderColor: '#374151', color: '#fff' }}
                itemStyle={{ color: '#2DD4BF' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#2DD4BF" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorValue)" 
              />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9CA3AF', fontSize: 12}} dy={10} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* History / Logs */}
      <div className="bg-[#1F2937] p-5 rounded-xl mb-6">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-white">Historique</h3>
            <button 
                onClick={() => setIsLogging(!isLogging)}
                className="flex items-center gap-1 bg-slate-700 hover:bg-slate-600 text-teal-400 px-3 py-1.5 rounded-lg text-sm transition-colors"
            >
                <Plus size={16} /> Enregistrer
            </button>
        </div>

        {isLogging && (
            <form onSubmit={handleLog} className="mb-4 bg-slate-800 p-3 rounded-lg border border-slate-700">
                <div className="mb-2">
                    <label className="block text-xs text-gray-400 mb-1">Quantité ({resolution.unit})</label>
                    <input 
                        type="number" 
                        value={logValue} 
                        onChange={(e) => setLogValue(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:outline-none focus:border-teal-400"
                        placeholder="0"
                        autoFocus
                    />
                </div>
                <div className="mb-3">
                    <label className="block text-xs text-gray-400 mb-1">Note (optionnel)</label>
                    <input 
                        type="text" 
                        value={logNote} 
                        onChange={(e) => setLogNote(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-700 rounded p-2 text-white focus:outline-none focus:border-teal-400"
                        placeholder="Ex: Chapitre 4"
                    />
                </div>
                <div className="flex gap-2 justify-end">
                    <button type="button" onClick={() => setIsLogging(false)} className="text-xs text-gray-400 px-3 py-1">Annuler</button>
                    <button type="submit" className="bg-teal-500 text-white text-xs px-3 py-1 rounded">Valider</button>
                </div>
            </form>
        )}

        <div className="space-y-3">
            {resolution.history && resolution.history.length > 0 ? (
                resolution.history.map((entry, idx) => (
                    <div key={idx} className="flex justify-between items-start border-b border-gray-700 pb-3 last:border-0 last:pb-0">
                        <div>
                            <p className="text-white text-sm">{entry.note || `Enregistrement`}</p>
                            <p className="text-gray-500 text-xs mt-0.5">{entry.value} {resolution.unit}</p>
                        </div>
                        <span className="text-gray-500 text-xs">{entry.date}</span>
                    </div>
                ))
            ) : (
                <p className="text-gray-500 text-center py-4 text-sm">Aucun historique récent</p>
            )}
        </div>
      </div>

      {/* Action Buttons */}
      <button 
        className="w-full bg-teal-400 hover:bg-teal-500 text-[#111827] font-bold py-3.5 rounded-xl mb-3 transition-colors"
        onClick={() => {
            updateResolution(resolution.id, { status: 'completed', current: resolution.target });
            navigate(-1);
        }}
      >
        Marquer comme accomplie
      </button>
      
      <button 
        className="w-full text-teal-400 hover:text-teal-300 font-medium py-2 transition-colors"
        onClick={() => {
            updateResolution(resolution.id, { status: 'failed' });
            navigate(-1);
        }}
      >
        Marquer comme échouée
      </button>

    </div>
  );
};

export default ResolutionDetail;
