import React from 'react';
import { cn } from '../lib/utils';
import { ChevronRight, Dumbbell, BookOpen, GlassWater, Ban, CheckCircle, Activity, TrendingUp, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const IconMap = {
  dumbbell: Dumbbell,
  book: BookOpen,
  glass: GlassWater,
  ban: Ban,
  default: Activity
};

export const ResolutionCard = ({ resolution }) => {
  const Icon = IconMap[resolution.icon] || IconMap.default;
  
  const progressPercentage = resolution.target 
    ? Math.min(100, (resolution.current / resolution.target) * 100) 
    : 0;

  let progressBarColor = 'bg-teal-400';
  if (resolution.status === 'failed') progressBarColor = 'bg-red-400';
  if (resolution.status === 'completed') progressBarColor = 'bg-green-400';
  if (resolution.status === 'active' && resolution.type === 'frequency') progressBarColor = 'bg-yellow-400';

  return (
    <Link to={`/resolution/${resolution.id}`} className="block">
      <div className="bg-theme-card p-4 rounded-xl mb-3 flex items-center justify-between hover:opacity-90 transition-colors border border-theme">
        <div className="flex items-center gap-4 flex-1">
          <div className={cn("p-3 rounded-full bg-opacity-20 flex items-center justify-center", 
            resolution.color ? resolution.color.replace('text-', 'bg-') : 'bg-gray-700',
            resolution.color ? 'text-white' : 'text-gray-300'
          )}>
            <Icon size={20} className={resolution.color} />
          </div>
          
          <div className="flex-1">
            <h3 className="font-semibold text-theme-primary text-sm sm:text-base">{resolution.title}</h3>
            <div className="flex justify-between items-center text-xs text-theme-secondary mt-1 mb-1">
              <span>
                {resolution.status === 'completed' ? 'Objectif atteint !' : 
                 resolution.status === 'failed' ? 'Échoué cette semaine' :
                 `${resolution.current}/${resolution.target} ${resolution.type === 'frequency' ? 'cette semaine' : "aujourd'hui"}`}
              </span>
            </div>
            
            <div className="h-1.5 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div 
                className={cn("h-full rounded-full transition-all duration-500", progressBarColor)} 
                style={{ width: `${resolution.status === 'completed' ? 100 : progressPercentage}%` }}
              />
            </div>
          </div>
        </div>
        
        <ChevronRight className="text-gray-400 ml-2" size={20} />
      </div>
    </Link>
  );
};

export const StatCard = ({ label, value, subLabel, icon: Icon, type = 'default' }) => {
  return (
    <div className="bg-theme-card p-4 rounded-xl flex-1 min-w-[140px] border border-theme">
      {Icon && <Icon className={cn("mb-2", type === 'success' ? "text-green-400" : "text-yellow-400")} size={24} />}
      {!Icon && <div className="text-2xl font-bold text-teal-400 mb-1">%</div>}
      
      <p className="text-theme-secondary text-xs">{label}</p>
      <p className="text-2xl font-bold text-theme-primary mt-1">{value}</p>
      {subLabel && <p className="text-gray-500 text-xs mt-1">{subLabel}</p>}
    </div>
  );
};
