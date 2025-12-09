import React, { useEffect, useState, useMemo } from 'react';
import { Loader2 } from 'lucide-react';

interface ShufflingDisplayProps {
  candidates: string[];
}

export const ShufflingDisplay: React.FC<ShufflingDisplayProps> = ({ candidates }) => {
  // Create a long list of repeated names for the reel effect
  const displayList = useMemo(() => {
    // Ensure we have enough items to scroll smoothly
    const items = [...candidates];
    while (items.length < 50) {
      items.push(...candidates);
    }
    // Randomize heavily for the visual chaos
    return items.sort(() => Math.random() - 0.5).slice(0, 50);
  }, [candidates]);

  return (
    <div className="w-full max-w-2xl min-h-[400px] flex flex-col items-center justify-center animate-fade-in">
      
      {/* Glow Effect Background */}
      <div className="absolute pointer-events-none">
        <div className="w-[300px] h-[300px] bg-brand-primary rounded-full blur-[100px] opacity-20 animate-pulse-slow"></div>
      </div>

      <div className="relative z-10 text-center space-y-8">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-brand-surface border border-brand-primary/20 text-brand-primary text-sm font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(0,220,130,0.2)]">
          <Loader2 className="w-4 h-4 animate-spin" />
          <span>Randomizing</span>
        </div>

        {/* The Reel Window */}
        <div className="relative w-full md:w-[500px] h-[200px] bg-brand-dark/50 border-y-2 border-brand-primary/30 overflow-hidden backdrop-blur-sm mask-gradient">
          
          {/* Gradient Masks to fade top/bottom */}
          <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-brand-dark to-transparent z-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-brand-dark to-transparent z-20 pointer-events-none"></div>
          
          {/* Highlight Line */}
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-primary/50 to-transparent z-30"></div>
          
          {/* Scrolling Content */}
          <div className="animate-scroll-vertical flex flex-col items-center gap-4 py-4">
            {displayList.map((name, idx) => (
              <div 
                key={idx} 
                className="text-4xl md:text-5xl font-bold text-white/50 motion-blur-text whitespace-nowrap"
              >
                {name}
              </div>
            ))}
            {/* Duplicate for seamless loop */}
            {displayList.map((name, idx) => (
              <div 
                key={`dup-${idx}`} 
                className="text-4xl md:text-5xl font-bold text-white/50 motion-blur-text whitespace-nowrap"
              >
                {name}
              </div>
            ))}
          </div>
        </div>

        <p className="text-brand-muted font-mono text-sm opacity-70">
          Scanning {candidates.length} candidates...
        </p>
      </div>
    </div>
  );
};