import React, { useEffect } from 'react';
import { Trophy, RefreshCcw, Star, Share2 } from 'lucide-react';

// Declare the window global for confetti
declare global {
  interface Window {
    confetti: any;
  }
}

interface WinnersListProps {
  winners: string[];
  onReset: () => void;
}

export const WinnersList: React.FC<WinnersListProps> = ({ winners, onReset }) => {
  
  useEffect(() => {
    // Trigger confetti
    if (window.confetti) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

      const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

      const interval: any = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        window.confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#00DC82', '#ffffff'] }));
        window.confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#00DC82', '#ffffff'] }));
      }, 250);

      return () => clearInterval(interval);
    }
  }, []);

  return (
    <div className="w-full max-w-3xl animate-slide-up relative z-10">
      
      {/* Header */}
      <div className="text-center mb-12">
        <div className="relative inline-block">
          <div className="absolute inset-0 bg-brand-primary blur-2xl opacity-40 animate-pulse"></div>
          <div className="relative inline-flex items-center justify-center p-6 bg-gradient-to-b from-brand-surface to-brand-dark rounded-2xl border border-brand-primary/30 shadow-2xl mb-6">
            <Trophy className="w-16 h-16 text-brand-primary drop-shadow-[0_0_10px_rgba(0,220,130,0.5)]" />
          </div>
        </div>
        <h2 className="text-5xl font-black text-white mb-3 tracking-tight">Draw Complete!</h2>
        <p className="text-brand-muted text-lg font-arabic">مبروك للفائزين! حظ أوفر للبقية</p>
      </div>

      {/* Winners Grid */}
      <div className="grid gap-4 mb-12">
        {winners.map((winner, index) => (
          <div 
            key={index}
            className="group relative bg-brand-surfaceHighlight/50 backdrop-blur-md border border-white/5 rounded-2xl p-6 flex items-center justify-between overflow-hidden transition-all duration-500 hover:border-brand-primary/50 hover:shadow-[0_0_30px_rgba(0,220,130,0.1)] hover:-translate-y-1"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Shine effect */}
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]"></div>

            <div className="flex items-center gap-6 z-10">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-brand-primary text-brand-dark font-black text-xl shadow-lg shadow-brand-primary/20">
                {index + 1}
              </div>
              <div className="flex flex-col">
                <span className="text-sm text-brand-muted uppercase tracking-wider font-semibold">Winner</span>
                <span className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                  {winner}
                </span>
              </div>
            </div>
            
            <Star className="w-8 h-8 text-yellow-400 fill-yellow-400 animate-[spin_3s_linear_infinite] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-4">
        <button
          onClick={onReset}
          className="group w-full md:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-brand-surface border border-white/10 hover:border-brand-primary/50 text-white rounded-xl transition-all hover:bg-white/5"
        >
          <RefreshCcw className="w-5 h-5 group-hover:-rotate-180 transition-transform duration-700 ease-out" />
          <span className="font-semibold">Start New Draw</span>
        </button>
      </div>
    </div>
  );
};