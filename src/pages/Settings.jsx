import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useResolutions } from '../context/ResolutionContext';
import { ChevronLeft, Bell, Moon, Sun, User, LogOut, ChevronRight, Crown, Palette } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

const SettingsItem = ({ icon: Icon, label, value, type = 'toggle', onClick, highlight }) => {
  return (
    <div 
        className={cn(
            "flex items-center justify-between p-4 rounded-xl mb-3 cursor-pointer border border-theme transition-colors",
            highlight ? "bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-yellow-500/30" : "bg-theme-card"
        )}
        onClick={type === 'link' || type === 'select' ? onClick : undefined}
    >
      <div className="flex items-center gap-3">
        <div className={cn("p-2 rounded-lg", highlight ? "bg-orange-500 text-white" : "bg-slate-800 dark:bg-slate-800 bg-slate-200 text-gray-500 dark:text-gray-300")}>
          <Icon size={20} />
        </div>
        <span className={cn("font-medium", highlight ? "text-orange-500 dark:text-orange-400" : "text-theme-primary")}>{label}</span>
      </div>
      
      {type === 'toggle' && (
        <div 
            onClick={onClick}
            className={cn(
                "w-12 h-6 rounded-full relative transition-colors cursor-pointer", 
                value ? "bg-teal-500" : "bg-gray-300 dark:bg-gray-600"
            )}
        >
            <div className={cn(
                "absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 shadow-sm",
                value ? "left-7" : "left-1"
            )} />
        </div>
      )}
      
      {type === 'link' && (
        <ChevronRight size={20} className={cn(highlight ? "text-orange-500" : "text-gray-400")} />
      )}

      {type === 'select' && (
          <div className="flex items-center gap-2">
              <span className="text-sm text-theme-secondary capitalize">{value}</span>
              <ChevronRight size={20} className="text-gray-400" />
          </div>
      )}
    </div>
  );
};

const ThemeSelector = ({ currentTheme, onSelect, onClose }) => {
    const themes = [
        { id: 'dark', name: 'Sombre (Défaut)', color: '#1F2937' },
        { id: 'light', name: 'Clair', color: '#F3F4F6' },
        { id: 'gold', name: 'Gold (Pro)', color: '#78350F', pro: true },
        { id: 'cyberpunk', name: 'Cyberpunk (Pro)', color: '#d946ef', pro: true },
        { id: 'nature', name: 'Nature (Pro)', color: '#052e16', pro: true },
    ];

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center animate-in fade-in duration-200">
            <div className="bg-theme-card w-full max-w-sm rounded-t-2xl sm:rounded-2xl p-6 border-t border-theme sm:border">
                <h3 className="text-xl font-bold mb-4 text-theme-primary">Choisir un thème</h3>
                <div className="space-y-2">
                    {themes.map(t => (
                        <button 
                            key={t.id}
                            onClick={() => onSelect(t.id)}
                            className={cn(
                                "w-full p-4 rounded-xl flex items-center justify-between border transition-all",
                                currentTheme === t.id ? "border-teal-500 bg-teal-500/10" : "border-theme bg-theme-background"
                            )}
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-6 h-6 rounded-full border border-gray-500" style={{ backgroundColor: t.color }}></div>
                                <span className="text-theme-primary font-medium">{t.name}</span>
                            </div>
                            {currentTheme === t.id && <div className="w-3 h-3 rounded-full bg-teal-500"></div>}
                        </button>
                    ))}
                </div>
                <button onClick={onClose} className="w-full mt-6 py-3 bg-theme-card border border-theme text-theme-primary font-bold rounded-xl">Fermer</button>
            </div>
        </div>
    );
};

const Settings = () => {
  const navigate = useNavigate();
  const { user, updateUser, isPro, theme, toggleTheme } = useResolutions();
  const [notifications, setNotifications] = useState(true);
  const [showThemeSelector, setShowThemeSelector] = useState(false);

  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(user.name);

  const handleSaveName = (e) => {
    e.preventDefault();
    updateUser({ name: tempName });
    setIsEditingName(false);
  }

  return (
    <div className="min-h-screen bg-theme-background text-theme-primary p-4 pb-10 transition-colors duration-300">
      <div className="flex items-center mb-6 pt-2 relative">
        <button onClick={() => navigate(-1)} className="absolute left-0 p-2 -ml-2 text-theme-primary">
          <ChevronLeft size={28} />
        </button>
        <h1 className="w-full text-center text-lg font-semibold">Paramètres</h1>
      </div>

      <div className="mb-8 flex flex-col items-center">
        <div className="relative">
            <div className="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center text-teal-400 overflow-hidden border-4 border-slate-800 shadow-xl mb-4 text-4xl">
                😎
            </div>
            {isPro && (
                <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-1.5 rounded-full border-4 border-theme-background">
                    <Crown size={16} />
                </div>
            )}
        </div>
        
        {isEditingName ? (
            <form onSubmit={handleSaveName} className="flex gap-2 items-center">
                <input 
                    type="text" 
                    value={tempName}
                    onChange={(e) => setTempName(e.target.value)}
                    className="bg-theme-card border border-theme rounded px-2 py-1 text-theme-primary focus:outline-none focus:border-teal-400"
                    autoFocus
                />
                <button type="submit" className="text-teal-400 text-sm font-bold">OK</button>
            </form>
        ) : (
            <h2 className="text-xl font-bold flex items-center gap-2 text-theme-primary" onClick={() => setIsEditingName(true)}>
                {user.name} 
                <span className="text-xs text-theme-secondary font-normal">(modifier)</span>
            </h2>
        )}
        <p className="text-theme-secondary text-sm">Prêt à conquérir 2026</p>
      </div>

      {!isPro && (
          <SettingsItem 
            icon={Crown} 
            label="Passer à la version PRO" 
            type="link" 
            highlight={true}
            onClick={() => navigate('/subscription')} 
          />
      )}

      <h3 className="text-theme-secondary text-xs font-bold uppercase tracking-wider mb-3 ml-1 mt-6">Général</h3>
      <SettingsItem 
        icon={Bell} 
        label="Notifications" 
        value={notifications} 
        onClick={() => setNotifications(!notifications)} 
      />

      {isPro ? (
          <SettingsItem 
            icon={Palette} 
            label="Thème" 
            value={theme}
            type="select"
            onClick={() => setShowThemeSelector(true)} 
          />
      ) : (
          <SettingsItem 
            icon={theme === 'dark' || theme === 'gold' ? Moon : Sun} 
            label={theme === 'dark' || theme === 'gold' ? "Mode Sombre" : "Mode Clair"} 
            value={theme === 'dark' || theme === 'gold'} 
            onClick={() => toggleTheme(theme === 'dark' ? 'light' : 'dark')} 
          />
      )}

      <h3 className="text-theme-secondary text-xs font-bold uppercase tracking-wider mb-3 ml-1 mt-6">Compte</h3>
      <SettingsItem 
        icon={User} 
        label="Profil" 
        type="link" 
        onClick={() => setIsEditingName(true)} 
      />
      <SettingsItem 
        icon={LogOut} 
        label="Déconnexion" 
        type="link" 
        onClick={() => {
            localStorage.clear();
            window.location.reload();
        }} 
      />
      
      <div className="mt-10 text-center text-theme-secondary text-xs">
        <p>Version 1.3.0</p>
        <p>Fait avec ❤️ pour 2026</p>
      </div>

      {showThemeSelector && (
          <ThemeSelector 
            currentTheme={theme} 
            onClose={() => setShowThemeSelector(false)}
            onSelect={(t) => { toggleTheme(t); setShowThemeSelector(false); }}
          />
      )}
    </div>
  );
};

export default Settings;
