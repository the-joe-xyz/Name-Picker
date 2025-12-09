import React from 'react';
import { Users, Hash, Play, Sparkles } from 'lucide-react';

interface DrawFormProps {
  names: string;
  winnerCount: number;
  onNamesChange: (val: string) => void;
  onCountChange: (val: number) => void;
  onStart: () => void;
}

export const DrawForm: React.FC<DrawFormProps> = ({
  names,
  winnerCount,
  onNamesChange,
  onCountChange,
  onStart
}) => {
  const nameList = names.split('\n').filter(n => n.trim().length > 0);
  const isValid = nameList.length > 0 && winnerCount > 0 && winnerCount <= nameList.length;

  return (
    <div className="w-full max-w-3xl glass-panel p-1 rounded-3xl shadow-2xl animate-fade-in relative overflow-hidden group">
      
      {/* Top Gradient Border Accent */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary to-transparent opacity-50"></div>

      <div className="bg-brand-surface/80 rounded-[22px] p-6 md:p-8">
        
        {/* Name Input Section */}
        <div className="mb-8">
          <label className="flex items-center gap-3 text-brand-primary font-bold mb-4 text-lg">
            <div className="p-2 bg-brand-primary/10 rounded-lg">
              <Users className="w-5 h-5" />
            </div>
            <span>Participants List</span>
          </label>
          <div className="relative group/input">
            <textarea
              className="w-full h-64 bg-black/40 text-brand-text p-5 rounded-2xl border border-white/10 focus:border-brand-primary/50 focus:ring-4 focus:ring-brand-primary/10 transition-all duration-300 resize-none outline-none placeholder-gray-600 text-base leading-relaxed font-mono"
              placeholder="Paste names here...&#10;One name per line&#10;Alice&#10;Bob&#10;Charlie"
              value={names}
              onChange={(e) => onNamesChange(e.target.value)}
            />
            
            {/* Counter Badge */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2">
              <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 backdrop-blur-md text-xs font-medium text-brand-muted">
                {nameList.length} Candidates
              </div>
            </div>
          </div>
        </div>

        {/* Settings & Action Grid */}
        <div className="flex flex-col md:flex-row gap-6 items-stretch">
          
          {/* Winner Count Input */}
          <div className="flex-1 bg-black/20 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
            <label className="flex items-center gap-2 text-brand-muted font-medium mb-2 text-sm uppercase tracking-wider">
              <Hash className="w-4 h-4" />
              <span>Winners</span>
            </label>
            <div className="relative">
              <input
                type="number"
                min="1"
                max={Math.max(1, nameList.length)}
                value={winnerCount}
                onChange={(e) => onCountChange(parseInt(e.target.value) || 0)}
                className="w-full bg-transparent text-3xl font-bold text-white outline-none font-mono"
              />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-1">
                <button 
                  onClick={() => onCountChange(Math.min(nameList.length, winnerCount + 1))}
                  className="p-1 hover:bg-white/10 rounded text-brand-muted hover:text-white"
                >
                  ▲
                </button>
                <button 
                  onClick={() => onCountChange(Math.max(1, winnerCount - 1))}
                  className="p-1 hover:bg-white/10 rounded text-brand-muted hover:text-white"
                >
                  ▼
                </button>
              </div>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={onStart}
            disabled={!isValid}
            className={`
              flex-[2] relative overflow-hidden rounded-2xl font-bold text-xl tracking-wide flex items-center justify-center gap-3 transition-all duration-300 transform group/btn
              ${isValid 
                ? 'bg-brand-primary text-brand-dark hover:shadow-[0_0_40px_-10px_rgba(0,220,130,0.5)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer' 
                : 'bg-white/5 text-white/20 cursor-not-allowed border border-white/5'}
            `}
          >
            {/* Button Shine Effect */}
            {isValid && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:animate-[shimmer_1.5s_infinite]"></div>
            )}
            
            <div className="relative flex items-center gap-2">
              {isValid ? <Sparkles className="w-6 h-6 animate-pulse" /> : <Play className="w-6 h-6" />}
              <span>{isValid ? 'LAUNCH DRAW' : 'ENTER NAMES'}</span>
            </div>
          </button>
        </div>

        {!isValid && nameList.length > 0 && winnerCount > nameList.length && (
          <p className="text-red-400 text-sm mt-4 text-center animate-pulse bg-red-500/10 py-2 rounded-lg border border-red-500/20">
            Cannot pick more winners than participants!
          </p>
        )}
      </div>
    </div>
  );
};