import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const AdModal = ({ isOpen, onClose }) => {
  const [timer, setTimer] = useState(5);
  const [canClose, setCanClose] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimer(5);
      setCanClose(false);
      const interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setCanClose(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-4 animate-in fade-in duration-300">
      {/* Ad Container */}
      <div className="w-full max-w-sm bg-white rounded-xl overflow-hidden relative shadow-2xl h-[500px] flex flex-col">
        
        {/* Ad Header */}
        <div className="bg-gray-100 p-2 flex justify-between items-center text-xs text-gray-500 border-b">
          <span className="font-bold bg-yellow-400 text-black px-1 rounded">ANNONCE</span>
          <span>Sponsorisé</span>
        </div>

        {/* Ad Content (Simulated) */}
        <div className="flex-1 bg-gradient-to-br from-blue-500 to-purple-600 flex flex-col items-center justify-center text-white p-6 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <h3 className="text-3xl font-bold mb-4 z-10">Jeu Mobile Ultime</h3>
            <p className="mb-6 z-10">Rejoignez 10 millions de joueurs ! Téléchargement gratuit aujourd'hui.</p>
            <button className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full shadow-lg z-10 hover:scale-105 transition-transform">
                INSTALLER
            </button>
            <p className="absolute bottom-4 text-[10px] opacity-70">Simulation de publicité AdMob</p>
        </div>

        {/* Close Button Area */}
        <div className="absolute top-3 right-3">
            {canClose ? (
                <button 
                    onClick={onClose}
                    className="bg-black/50 hover:bg-black/70 text-white rounded-full p-1 w-8 h-8 flex items-center justify-center transition-colors border border-white/30"
                >
                    <X size={18} />
                </button>
            ) : (
                <div className="bg-black/50 text-white rounded-full w-8 h-8 flex items-center justify-center text-xs font-bold border border-white/30">
                    {timer}
                </div>
            )}
        </div>
      </div>
      
      {/* Upgrade Prompt */}
      <div className="mt-4 text-center">
        <p className="text-gray-400 text-xs mb-2">Fatigué des pubs ?</p>
        <button onClick={onClose} className="text-teal-400 text-sm font-bold underline">
            Passer à la version PRO
        </button>
      </div>
    </div>
  );
};

export default AdModal;
