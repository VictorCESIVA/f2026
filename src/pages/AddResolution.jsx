import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResolutions } from '../context/ResolutionContext';
import { ChevronLeft, Dumbbell, BookOpen, GlassWater, Ban, Activity, Calendar, Target, Crown } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

const icons = [
  { id: 'dumbbell', component: Dumbbell, label: 'Sport' },
  { id: 'book', component: BookOpen, label: 'Lecture' },
  { id: 'glass', component: GlassWater, label: 'Santé' },
  { id: 'ban', component: Ban, label: 'Arrêt' },
  { id: 'default', component: Activity, label: 'Autre' },
];

const colors = [
    'text-yellow-500', 'text-green-400', 'text-blue-400', 'text-red-400', 'text-purple-400', 'text-pink-400'
];

const AddResolution = () => {
  const navigate = useNavigate();
  const { addResolution, canAddResolution } = useResolutions();
  
  const [formData, setFormData] = useState({
    title: '',
    type: 'frequency', // frequency, daily_target, avoidance
    target: '',
    unit: '',
    icon: 'default',
    color: 'text-yellow-500'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title) return;

    addResolution({
        ...formData,
        target: parseFloat(formData.target) || 0,
        current: 0
    });
    navigate('/');
  };

  if (!canAddResolution) {
      return (
        <div className="min-h-screen bg-[#111827] text-white p-6 flex flex-col items-center justify-center text-center">
             <div className="w-20 h-20 rounded-full bg-slate-800 flex items-center justify-center mb-6">
                <Crown size={40} className="text-gray-500" />
             </div>
             <h1 className="text-2xl font-bold mb-2">Limite atteinte</h1>
             <p className="text-gray-400 mb-8 text-sm">Vous avez atteint la limite de 3 résolutions gratuites. Passez à la version Pro pour en ajouter plus.</p>
             
             <Link to="/subscription" className="w-full py-4 rounded-xl font-bold text-lg shadow-lg shadow-orange-500/20 bg-gradient-to-r from-yellow-500 to-orange-600 text-black mb-3">
                Débloquer l'illimité
             </Link>
             
             <button onClick={() => navigate(-1)} className="text-gray-500 text-sm py-2">Retour</button>
        </div>
      );
  }

  return (
    <div className="min-h-screen bg-[#111827] text-white p-4 pb-10">
      <div className="flex items-center mb-6 pt-2 relative">
        <button onClick={() => navigate(-1)} className="absolute left-0 p-2 -ml-2 text-white">
          <ChevronLeft size={28} />
        </button>
        <h1 className="w-full text-center text-lg font-semibold">Nouvelle Résolution</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Title */}
        <div className="bg-[#1F2937] p-4 rounded-xl">
            <label className="block text-gray-400 text-xs mb-2 uppercase font-bold tracking-wider">Titre de l'objectif</label>
            <input 
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                placeholder="Ex: Courir le marathon"
                className="w-full bg-transparent text-xl font-semibold placeholder-gray-600 focus:outline-none border-b border-gray-700 pb-2 focus:border-teal-400 transition-colors"
                autoFocus
            />
        </div>

        {/* Type & Target */}
        <div className="bg-[#1F2937] p-4 rounded-xl space-y-4">
            <div>
                <label className="block text-gray-400 text-xs mb-2 uppercase font-bold tracking-wider">Type d'objectif</label>
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {[
                        { id: 'frequency', label: 'Fréquence' },
                        { id: 'daily_target', label: 'Quotidien' },
                        { id: 'avoidance', label: 'Abstinence' }
                    ].map(type => (
                        <button
                            key={type.id}
                            type="button"
                            onClick={() => setFormData({...formData, type: type.id})}
                            className={cn(
                                "px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-colors border",
                                formData.type === type.id 
                                    ? "bg-teal-500/20 border-teal-500 text-teal-400" 
                                    : "bg-slate-800 border-slate-700 text-gray-400 hover:border-gray-500"
                            )}
                        >
                            {type.label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex gap-4">
                <div className="flex-1">
                    <label className="block text-gray-400 text-xs mb-2 uppercase font-bold tracking-wider">Cible</label>
                    <input 
                        type="number"
                        value={formData.target}
                        onChange={(e) => setFormData({...formData, target: e.target.value})}
                        placeholder="0"
                        className="w-full bg-slate-800 rounded-lg p-3 text-white focus:outline-none focus:ring-1 focus:ring-teal-400 border border-slate-700"
                    />
                </div>
                <div className="flex-1">
                    <label className="block text-gray-400 text-xs mb-2 uppercase font-bold tracking-wider">Unité</label>
                    <input 
                        type="text"
                        value={formData.unit}
                        onChange={(e) => setFormData({...formData, unit: e.target.value})}
                        placeholder="Ex: km, pages"
                        className="w-full bg-slate-800 rounded-lg p-3 text-white focus:outline-none focus:ring-1 focus:ring-teal-400 border border-slate-700"
                    />
                </div>
            </div>
        </div>

        {/* Icon & Color */}
        <div className="bg-[#1F2937] p-4 rounded-xl space-y-4">
            <div>
                <label className="block text-gray-400 text-xs mb-2 uppercase font-bold tracking-wider">Icône</label>
                <div className="flex gap-3 overflow-x-auto pb-1">
                    {icons.map(({ id, component: Icon }) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => setFormData({...formData, icon: id})}
                            className={cn(
                                "p-3 rounded-full transition-all border",
                                formData.icon === id
                                    ? "bg-teal-500 text-white border-teal-500" 
                                    : "bg-slate-800 text-gray-400 border-slate-700 hover:border-gray-500"
                            )}
                        >
                            <Icon size={20} />
                        </button>
                    ))}
                </div>
            </div>

            <div>
                 <label className="block text-gray-400 text-xs mb-2 uppercase font-bold tracking-wider">Couleur</label>
                 <div className="flex gap-3">
                    {colors.map(color => (
                        <button
                            key={color}
                            type="button"
                            onClick={() => setFormData({...formData, color})}
                            className={cn(
                                "w-8 h-8 rounded-full border-2 transition-transform hover:scale-110",
                                color.replace('text-', 'bg-'),
                                formData.color === color ? "border-white scale-110 shadow-lg" : "border-transparent opacity-70"
                            )}
                        />
                    ))}
                 </div>
            </div>
        </div>

        <button 
            type="submit"
            className="w-full bg-teal-400 hover:bg-teal-500 text-[#111827] font-bold py-4 rounded-xl shadow-lg transition-transform active:scale-95"
        >
            Créer la résolution
        </button>

      </form>
    </div>
  );
};

export default AddResolution;
