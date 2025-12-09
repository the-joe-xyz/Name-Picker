import React, { useState, useCallback, useRef } from 'react';
import { AppState } from './types';
import { DrawForm } from './components/DrawForm';
import { ShufflingDisplay } from './components/ShufflingDisplay';
import { WinnersList } from './components/WinnersList';
import { Dices } from 'lucide-react';

const App: React.FC = () => {
  // State
  const [rawNames, setRawNames] = useState<string>('');
  const [winnerCount, setWinnerCount] = useState<number>(1);
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [winners, setWinners] = useState<string[]>([]);
  
  // To preserve the list for the shuffling animation before we clear the input
  const [animationCandidates, setAnimationCandidates] = useState<string[]>([]);

  // Handlers
  const handleStartDraw = useCallback(() => {
    const validNames = rawNames
      .split('\n')
      .map(n => n.trim())
      .filter(n => n.length > 0);

    if (validNames.length === 0 || winnerCount > validNames.length) return;

    // 1. Prepare for animation
    setAnimationCandidates(validNames);
    setAppState(AppState.SHUFFLING);

    // 2. Determine winners immediately (logic) but delay showing them
    // Fisher-Yates Shuffle for true randomness
    const shuffled = [...validNames];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const selectedWinners = shuffled.slice(0, winnerCount);

    // 3. Wait for animation, then show results and clear inputs
    setTimeout(() => {
      setWinners(selectedWinners);
      setAppState(AppState.RESULT);
      
      // Auto-reset input fields as per requirements ("After each draw... reset input fields")
      // We do this here so when the user goes back to "New Draw", it's clean.
      setRawNames('');
      setWinnerCount(1);
    }, 5000); // Increased to 5 seconds for more suspense
  }, [rawNames, winnerCount]);

  const handleReset = () => {
    setWinners([]);
    setAppState(AppState.INPUT);
  };

  return (
    <div className="min-h-screen text-brand-text selection:bg-brand-primary selection:text-brand-dark flex flex-col font-sans">
      
      {/* Navbar / Header */}
      <header className="p-6 flex items-center justify-center border-b border-white/5 bg-brand-dark/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="bg-brand-primary p-2 rounded-xl text-brand-dark shadow-[0_0_15px_rgba(0,220,130,0.4)]">
            <Dices className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">
            Tree<span className="text-brand-primary">Bet365</span>
          </h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center p-4 md:p-8">
        
        {appState === AppState.INPUT && (
          <div className="w-full flex flex-col items-center animate-fade-in">
             <div className="text-center mb-8 max-w-2xl">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-arabic leading-tight drop-shadow-lg">
                  ديما لعب، ديما تحدّي، ديما جوائز
                </h2>
                <p className="text-brand-muted font-arabic text-lg md:text-xl leading-relaxed max-w-xl mx-auto">
                  نقدّم لمتابعينا تحدّيات مدروسة، ألعاب مبتكرة، وسحوبات شفافة نضمنو بيها أن كل مشارك عنده فرصة عادلة. مع تريبات، المكافآت جزء من رحلتك
                </p>
             </div>
             <DrawForm 
                names={rawNames}
                winnerCount={winnerCount}
                onNamesChange={setRawNames}
                onCountChange={setWinnerCount}
                onStart={handleStartDraw}
             />
          </div>
        )}

        {appState === AppState.SHUFFLING && (
          <ShufflingDisplay candidates={animationCandidates} />
        )}

        {appState === AppState.RESULT && (
          <WinnersList 
            winners={winners} 
            onReset={handleReset} 
          />
        )}

      </main>

      {/* Footer */}
      <footer className="p-6 text-center text-sm text-brand-muted/50">
        <p>&copy; {new Date().getFullYear()} TreeBet365. All draws are randomized locally.</p>
      </footer>
    </div>
  );
};

export default App;