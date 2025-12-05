import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useResolutions } from '../context/ResolutionContext';
import { ChevronLeft, Plus, Calendar as CalendarIcon, Trophy, Share2, Trash2, Edit } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { cn } from '../lib/utils';

const ResolutionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { resolutions, logProgress, updateResolution, deleteResolution, isPro } = useResolutions();
  
  const resolution = resolutions.find(r => r.id === parseInt(id));
  const [isLogging, setIsLogging] = useState(false);
  const [logValue, setLogValue] = useState('');
  const [logNote, setLogNote] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ title: '', target: '' });

  // If resolution is deleted or not found, redirect to dashboard
  if (!resolution) {
      return (
          <div className="min-h-screen bg-theme-background text-theme-primary flex flex-col items-center justify-center p-4">
              <p className="mb-4">Résolution introuvable.</p>
              <button onClick={() => navigate('/')} className="text-teal-400 font-bold">Retour à l'accueil</button>
          </div>
      );
  }

  const progressPercentage = resolution.target 
    ? Math.min(100, (resolution.current / resolution.target) * 100) 
    : 0;

  // Mock data for the chart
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

  const handleEdit = () => {
      setEditForm({ title: resolution.title, target: resolution.target });
      setIsEditing(true);
  };

  const saveEdit = () => {
      updateResolution(resolution.id, {
          title: editForm.title,
          target: parseFloat(editForm.target) || resolution.target
      });
      setIsEditing(false);
  };

  const handleDelete = () => {
      if (window.confirm("Êtes-vous sûr de vouloir supprimer cette résolution ? Cette action est irréversible.")) {
          deleteResolution(resolution.id);
          navigate('/');
      }
  };

  // Helper for Heatmap
  const getLast14Days = () => {
      const dates = [];
      for (let i = 13; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          dates.push(d.toISOString().split('T')[0]);
      }
      return dates;
  };

  const last14Days = getLast14Days();
  const historyDates = resolution.history ? resolution.history.map(h => h.date) : [];

  const handleShare = () => {
      if (navigator.share) {
          navigator.share({
              title: '2026 - Mes progrès',
              text: `Je tiens bon sur ma résolution "${resolution.title}" ! Série actuelle : ${resolution.streak} jours. Rejoins-moi sur 2026 !`,
              url: window.location.origin
          }).catch(console.error);
      } else {
          alert("Partage non supporté sur ce navigateur (essayez sur mobile !)");
      }
  };

  return (
    <div className="min-h-screen bg-theme-background text-theme-primary p-4 pb-10 transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pt-2 relative">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-theme-primary">
          <ChevronLeft size={28} />
        </button>
        <div className="flex gap-2">
            <button onClick={handleEdit} className="p-2 text-theme-secondary hover:text-theme-primary">
                <Edit size={20} />
            </button>
            <button onClick={handleDelete} className="p-2 text-theme-secondary hover:text-red-400">
                <Trash2 size={20} />
            </button>
            <button onClick={handleShare} className="p-2 text-theme-accent">
                <Share2 size={24} />
            </button>
        </div>
      </div>

      {isEditing ? (
          <div className="bg-theme-card p-4 rounded-xl mb-6 border border-theme animate-in fade-in slide-in-from-top-2">
              <h3 className="font-bold mb-4">Modifier la résolution</h3>
              <div className="space-y-3 mb-4">
                  <div>
                      <label className="block text-xs font-bold uppercase text-theme-secondary mb-1">Titre</label>
                      <input 
                        type="text" 
                        value={editForm.title} 
                        onChange={(e) => setEditForm({...editForm, title: e.target.value})}
                        className="w-full bg-theme-background border border-theme rounded p-2 text-theme-primary"
                      />
                  </div>
                  <div>
                      <label className="block text-xs font-bold uppercase text-theme-secondary mb-1">Cible ({resolution.unit})</label>
                      <input 
                        type="number" 
                        value={editForm.target} 
                        onChange={(e) => setEditForm({...editForm, target: e.target.value})}
                        className="w-full bg-theme-background border border-theme rounded p-2 text-theme-primary"
                      />
                  </div>
              </div>
              <div className="flex gap-2 justify-end">
                  <button onClick={() => setIsEditing(false)} className="text-sm text-theme-secondary px-3 py-2">Annuler</button>
                  <button onClick={saveEdit} className="bg-teal-500 text-white text-sm font-bold px-4 py-2 rounded-lg">Enregistrer</button>
              </div>
          </div>
      ) : (
        <div className="text-center mb-8 px-4 animate-in fade-in slide-in-from-top-5 duration-500">
            <div className={cn(
                "w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 bg-opacity-20", 
                resolution.color ? resolution.color.replace('text-', 'bg-') : 'bg-gray-700'
            )}>
                <Trophy size={32} className={resolution.color} />
            </div>
            <h1 className="text-lg font-semibold truncate max-w-[250px] mx-auto mb-1">{resolution.title}</h1>
            <h2 className="text-2xl font-bold leading-tight mb-1">{resolution.current} / {resolution.target} <span className="text-sm text-theme-secondary font-normal">{resolution.unit}</span></h2>
            <p className="text-theme-secondary text-sm">Progression actuelle</p>
        </div>
      )}

      {/* Main Progress Card */}
      <div className="bg-theme-card p-5 rounded-xl mb-4 shadow-lg border border-theme">
        <div className="flex justify-between items-end mb-2">
          <span className="text-theme-secondary text-sm">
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
        
        <div className="text-theme-secondary text-xs flex justify-between">
            <span>{resolution.type === 'frequency' ? 'Cette semaine' : "Aujourd'hui"}</span>
            <span className={cn(resolution.status === 'completed' ? "text-green-400" : "text-orange-400")}>
                {resolution.status === 'completed' ? 'Complété' : 'En cours'}
            </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="flex gap-4 mb-4">
        <div className="bg-theme-card p-4 rounded-xl flex-1 border border-theme text-center">
          <p className="text-theme-secondary text-xs mb-1 uppercase font-bold">Série</p>
          <p className="text-2xl font-bold text-theme-primary">{resolution.streak} <span className="text-sm font-normal text-theme-secondary">j</span></p>
        </div>
        <div className="bg-theme-card p-4 rounded-xl flex-1 border border-theme text-center">
          <p className="text-theme-secondary text-xs mb-1 uppercase font-bold">Total</p>
          <p className="text-2xl font-bold text-theme-primary">{resolution.totalSuccess || 0}</p>
        </div>
      </div>
      
      {/* Calendar Heatmap (New Feature) */}
      <div className="bg-theme-card p-5 rounded-xl mb-4 border border-theme">
          <div className="flex items-center gap-2 mb-4">
            <CalendarIcon size={18} className="text-theme-secondary" />
            <h3 className="font-semibold text-theme-primary text-sm">Derniers 14 jours</h3>
          </div>
          <div className="flex justify-between">
              {last14Days.map((date, idx) => {
                  const isDone = historyDates.includes(date);
                  const dayLabel = new Date(date).toLocaleDateString('fr-FR', { weekday: 'narrow' });
                  return (
                      <div key={idx} className="flex flex-col items-center gap-1">
                          <div className={cn(
                              "w-3 h-8 rounded-full transition-all",
                              isDone ? "bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.5)]" : "bg-gray-700/50"
                          )} title={date}></div>
                          <span className="text-[9px] text-theme-secondary uppercase">{dayLabel}</span>
                      </div>
                  );
              })}
          </div>
      </div>

      {/* Chart (Pro Feature teased or shown) */}
      {isPro ? (
        <div className="bg-theme-card p-5 rounded-xl mb-4 border border-theme">
            <div className="flex items-center gap-2 mb-4">
                <h3 className="font-semibold text-theme-primary">Analyse Mensuelle</h3>
                <span className="bg-purple-500 text-white text-[10px] px-1.5 rounded uppercase">Pro</span>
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
      ) : (
          <div className="bg-theme-card p-5 rounded-xl mb-4 border border-theme opacity-70 relative overflow-hidden">
              <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] flex items-center justify-center z-10">
                  <div className="bg-theme-card border border-theme p-3 rounded-xl shadow-xl flex flex-col items-center">
                      <p className="text-xs font-bold mb-2">Graphiques avancés</p>
                      <button onClick={() => navigate('/subscription')} className="text-xs bg-teal-500 text-white px-3 py-1 rounded-lg">Débloquer Pro</button>
                  </div>
              </div>
              <h3 className="font-semibold text-theme-primary mb-4 blur-sm">Analyse Mensuelle</h3>
              <div className="h-32 bg-gray-800/50 rounded-lg"></div>
          </div>
      )}

      {/* History / Logs */}
      <div className="bg-theme-card p-5 rounded-xl mb-6 border border-theme">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-theme-primary">Historique</h3>
            <button 
                onClick={() => setIsLogging(!isLogging)}
                className="flex items-center gap-1 bg-slate-700 dark:bg-slate-700 bg-slate-200 hover:opacity-80 text-teal-400 px-3 py-1.5 rounded-lg text-sm transition-colors"
            >
                <Plus size={16} /> Enregistrer
            </button>
        </div>

        {isLogging && (
            <form onSubmit={handleLog} className="mb-4 bg-slate-800/50 p-3 rounded-lg border border-theme animate-in fade-in slide-in-from-top-2">
                <div className="mb-2">
                    <label className="block text-xs text-theme-secondary mb-1">Quantité ({resolution.unit})</label>
                    <input 
                        type="number" 
                        value={logValue} 
                        onChange={(e) => setLogValue(e.target.value)}
                        className="w-full bg-theme-background border border-theme rounded p-2 text-theme-primary focus:outline-none focus:border-teal-400"
                        placeholder="0"
                        autoFocus
                    />
                </div>
                <div className="mb-3">
                    <label className="block text-xs text-theme-secondary mb-1">Note (optionnel)</label>
                    <input 
                        type="text" 
                        value={logNote} 
                        onChange={(e) => setLogNote(e.target.value)}
                        className="w-full bg-theme-background border border-theme rounded p-2 text-theme-primary focus:outline-none focus:border-teal-400"
                        placeholder="Ex: Chapitre 4"
                    />
                </div>
                <div className="flex gap-2 justify-end">
                    <button type="button" onClick={() => setIsLogging(false)} className="text-xs text-theme-secondary px-3 py-1">Annuler</button>
                    <button type="submit" className="bg-teal-500 text-white text-xs px-3 py-1 rounded">Valider</button>
                </div>
            </form>
        )}

        <div className="space-y-3">
            {resolution.history && resolution.history.length > 0 ? (
                resolution.history.map((entry, idx) => (
                    <div key={idx} className="flex justify-between items-start border-b border-gray-700/50 pb-3 last:border-0 last:pb-0">
                        <div>
                            <p className="text-theme-primary text-sm">{entry.note || `Enregistrement`}</p>
                            <p className="text-theme-secondary text-xs mt-0.5">{entry.value} {resolution.unit}</p>
                        </div>
                        <span className="text-theme-secondary text-xs">{entry.date}</span>
                    </div>
                ))
            ) : (
                <p className="text-theme-secondary text-center py-4 text-sm">Aucun historique récent</p>
            )}
        </div>
      </div>

      {/* Action Buttons */}
      <button 
        className="w-full bg-teal-400 hover:bg-teal-500 text-[#111827] font-bold py-3.5 rounded-xl mb-3 transition-colors shadow-lg"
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
