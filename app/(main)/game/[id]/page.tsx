"use client";

import { useEffect, useState, useMemo } from 'react';
import { Chess, Move } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import Link from 'next/link';

// Helper to safely get the game ID from the URL in Next.js 13+ App Router
export default function GameViewPage({ params }: { params: { id: string } }) {
  // A sample PGN for the dummy view
  const pgn = `[Event "FIDE World Cup 2023"]
[Site "Baku AZE"]
[Date "2023.08.22"]
[White "Carlsen, M."]
[Black "Praggnanandhaa, R."]
[Result "1/2-1/2"]
[WhiteElo "2835"]
[BlackElo "2707"]
[EventDate "2023.07.30"]
[ECO "C42"]

1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4 5. d4 d5 6. Bd3 Bd6 7. O-O O-O 8. c4 c6 
9. Re1 Bf5 10. Qb3 Na6 11. Nc3 Re8 12. cxd5 Ndxc3 13. bxc3 Bxd3 14. Rxe8+ Qxe8 
15. Qxb7 Rb8 16. Qxa7 Qc8 17. Ne5 Rb7 18. Qa8+ Rb8 19. Qa7 Rb7 20. Qa8+ Rb8 
21. Qa7 1/2-1/2`;

  const [game, setGame] = useState<Chess | null>(null);
  const [currentMoveIndex, setCurrentMoveIndex] = useState(0);
  const [history, setHistory] = useState<Move[]>([]);

  // Initialize the chess game and parse the PGN
  useEffect(() => {
    const newGame = new Chess();
    try {
      newGame.loadPgn(pgn);
      setHistory(newGame.history({ verbose: true }));
      
      // Reset the game to the start position for the UI state
      const startG = new Chess();
      setGame(startG);
      setCurrentMoveIndex(0);
    } catch (e) {
      console.error("Error loading PGN:", e);
    }
  }, []);

  // Safe memoized FEN for rendering
  const fen = useMemo(() => game ? game.fen() : 'start', [game, currentMoveIndex]);

  // Handle navigation
  const nextMove = () => {
    if (!game || currentMoveIndex >= history.length) return;
    const move = history[currentMoveIndex];
    
    // Create new instance to trigger re-render properly in React
    const g = new Chess(game.fen());
    g.move(move);
    setGame(g);
    setCurrentMoveIndex(c => c + 1);
  };

  const prevMove = () => {
    if (!game || currentMoveIndex <= 0) return;
    
    const g = new Chess();
    // Replay history up to previous index
    for(let i = 0; i < currentMoveIndex - 1; i++) {
       g.move(history[i]);
    }
    
    setGame(g);
    setCurrentMoveIndex(c => c - 1);
  };
  
  const goToStart = () => {
     if(!game) return;
     setGame(new Chess());
     setCurrentMoveIndex(0);
  };
  
  const goToEnd = () => {
     if(!game) return;
     const g = new Chess();
     history.forEach(m => g.move(m));
     setGame(g);
     setCurrentMoveIndex(history.length);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center">
      {/* Header */}
      <div className="w-full max-w-3xl sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-4 py-4">
        <div className="flex items-center gap-4">
          <Link href="/profile" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </Link>
          <div>
            <h1 className="font-bold text-lg leading-tight">Match Review</h1>
            <p className="text-white/50 text-xs">Game {params.id}</p>
          </div>
        </div>
        
        <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-white/70">
           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
           </svg>
        </button>
      </div>

      <div className="w-full max-w-3xl px-4 py-6 md:py-8 flex flex-col md:flex-row gap-6 md:gap-8">
         {/* Left Column: Board & Controls */}
         <div className="w-full md:w-2/3 flex flex-col gap-4">
            {/* Player Top (Black) */}
            <div className="flex items-center justify-between px-2">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-lg overflow-hidden shrink-0">
                     <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Prag" alt="Black" />
                  </div>
                  <div className="font-bold">Praggnanandhaa, R. <span className="text-white/50 text-sm ml-1">(2707)</span></div>
               </div>
               <div className="bg-black text-white px-3 py-1 bg-white/10 rounded-md font-mono text-xl md:text-2xl font-black">
                  1/2
               </div>
            </div>

            {/* Chess Board Container */}
            {/* Using a square container trick. React-chessboard automatically fits its container. */}
            <div className="w-full aspect-square bg-[#1a1a25] rounded-lg overflow-hidden border-2 border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
               {!game ? (
                  <div className="w-full h-full flex flex-col items-center justify-center opacity-50">
                     <span className="text-4xl mb-4 animate-pulse">♟</span>
                     Loading Game...
                  </div>
               ) : (
                  <Chessboard 
                     options={{
                        position: fen,
                        boardOrientation: "white",
                        animationDurationInMs: 200,
                        darkSquareStyle: { backgroundColor: '#4b7399' },
                        lightSquareStyle: { backgroundColor: '#eae9d2' },
                        allowDragging: false
                     }}
                  />
               )}
            </div>

            {/* Player Bottom (White) */}
            <div className="flex items-center justify-between px-2">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/10 rounded-lg overflow-hidden shrink-0">
                     <img src="https://api.dicebear.com/7.x/notionists/svg?seed=Carlsen" alt="White" />
                  </div>
                  <div className="font-bold text-yellow-500">Carlsen, M. <span className="text-white/50 text-sm ml-1 text-white">(2835)</span></div>
               </div>
               <div className="bg-white text-black px-3 py-1 rounded-md font-mono text-xl md:text-2xl font-black">
                  1/2
               </div>
            </div>

            {/* Media Controls */}
            <div className="bg-[#111116] border border-white/5 rounded-2xl p-4 flex items-center justify-center gap-4 mt-2">
               <button onClick={goToStart} disabled={currentMoveIndex === 0} className="p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors disabled:opacity-30 disabled:hover:bg-transparent">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>
               </button>
               <button onClick={prevMove} disabled={currentMoveIndex === 0} className="p-4 text-white hover:bg-white/10 rounded-full transition-colors bg-white/5 disabled:opacity-30">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
               </button>
               <button onClick={nextMove} disabled={currentMoveIndex === history.length} className="p-5 text-black hover:bg-yellow-300 rounded-full transition-colors bg-yellow-400 disabled:bg-yellow-400/50">
                  <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
               </button>
               <button onClick={goToEnd} disabled={currentMoveIndex === history.length} className="p-3 text-white/50 hover:text-white hover:bg-white/10 rounded-full transition-colors disabled:opacity-30 disabled:hover:bg-transparent">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
               </button>
            </div>
         </div>

         {/* Right Column: Engine Analysis & Moves List */}
         <div className="w-full md:w-1/3 flex flex-col gap-4">
            
            {/* Engine Eval Mock */}
            <div className="bg-[#111116] border border-white/5 rounded-2xl p-4 flex flex-col gap-2">
               <div className="flex items-center justify-between mb-2">
                 <span className="font-bold flex items-center gap-2">
                    <span className="text-yellow-400">⚡</span> Stockfish 16.1
                 </span>
                 <span className="bg-white/10 text-white/70 text-xs px-2 py-1 rounded">Depth 24</span>
               </div>
               
               <div className="h-6 w-full bg-[#1a1a25] rounded-full overflow-hidden flex relative">
                  <div className="h-full bg-white transition-all duration-500 ease-in-out" style={{ width: '52%' }}></div>
                  <div className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold mix-blend-difference text-white">
                     +0.4
                  </div>
               </div>
               <p className="text-white/50 text-xs mt-1">Best move: e4e5</p>
            </div>

            {/* Move History */}
            <div className="bg-[#111116] border border-white/5 rounded-2xl p-4 flex-1 flex flex-col max-h-[400px]">
               <h3 className="font-bold border-b border-white/10 pb-3 mb-3">Move History</h3>
               <div className="overflow-y-auto pr-2 custom-scrollbar flex-1 flex flex-col gap-1">
                  {/* Group moves by pairs for standard notation view */}
                  {Array.from({ length: Math.ceil(history.length / 2) }).map((_, i) => {
                     const wMove = history[i * 2];
                     const bMove = history[i * 2 + 1];
                     const wIndex = i * 2 + 1;
                     const bIndex = i * 2 + 2;
                     
                     return (
                        <div key={i} className="flex font-mono text-sm py-1.5 px-2 hover:bg-white/5 rounded">
                           <div className="w-8 text-white/30 text-right pr-2">{i + 1}.</div>
                           <div 
                              className={`flex-1 px-2 py-0.5 rounded cursor-pointer ${currentMoveIndex === wIndex ? 'bg-yellow-400/20 text-yellow-400 font-bold' : 'hover:bg-white/10'}`}
                              onClick={() => {
                                 const g = new Chess();
                                 for(let j=0; j<wIndex; j++) g.move(history[j]);
                                 setGame(g);
                                 setCurrentMoveIndex(wIndex);
                              }}
                           >
                              {wMove?.san}
                           </div>
                           <div 
                              className={`flex-1 px-2 py-0.5 rounded cursor-pointer ${currentMoveIndex === bIndex ? 'bg-yellow-400/20 text-yellow-400 font-bold' : bMove ? 'hover:bg-white/10' : ''}`}
                              onClick={() => {
                                 if(!bMove) return;
                                 const g = new Chess();
                                 for(let j=0; j<bIndex; j++) g.move(history[j]);
                                 setGame(g);
                                 setCurrentMoveIndex(bIndex);
                              }}
                           >
                              {bMove?.san}
                           </div>
                        </div>
                     );
                  })}
               </div>
            </div>

         </div>
      </div>
    </div>
  );
}
