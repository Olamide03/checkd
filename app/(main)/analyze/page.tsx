'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Chess } from 'chess.js';
import { Engine, AnalyzedMove, classifyMove } from '@/lib/analysis/engine';
import { useFeed } from '@/lib/context/FeedContext';
import { useRouter } from 'next/navigation';

const Chessboard = dynamic(
  () => import('react-chessboard').then((mod) => mod.Chessboard),
  { ssr: false }
);
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function AnalyzePage() {
  const [pgnInput, setPgnInput] = useState('');
  const [chess] = useState(new Chess());
  const [currentPosition, setCurrentPosition] = useState(chess.fen());
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const [analyzedMoves, setAnalyzedMoves] = useState<AnalyzedMove[]>([]);
  const [currentMoveIndex, setCurrentMoveIndex] = useState(-1);
  
  const { addPost } = useFeed();
  const router = useRouter();
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareCaption, setShareCaption] = useState('');

  const engineRef = useRef<Engine | null>(null);

  // Initialize engine on mount
  useEffect(() => {
    const engine = new Engine();
    engine.init();
    engineRef.current = engine;

    return () => {
      engine.quit();
    };
  }, []);

  const handleAnalyze = async () => {
    if (!pgnInput.trim() || !engineRef.current) return;
    
    setIsAnalyzing(true);
    setProgress(0);
    setAnalyzedMoves([]);
    setCurrentMoveIndex(-1);

    try {
      // 1. Parse game
      const game = new Chess();
      
      // Clean PGN: Remove { comments }, ( variations ), and ; end-of-line comments
      // This prevents strict chess.js parser errors on common formats
      let cleanPgn = pgnInput.replace(/\{[^}]*\}/g, '');
      cleanPgn = cleanPgn.replace(/\([^)]*\)/g, '');
      cleanPgn = cleanPgn.replace(/;.*$/gm, '');
      
      game.loadPgn(cleanPgn);
      const history = game.history({ verbose: true });
      
      if (history.length === 0) {
        throw new Error('No moves found in PGN');
      }

      // 2. Step through each move and evaluate
      const moves: AnalyzedMove[] = [];
      const analysisGame = new Chess();
      
      // Evaluate starting position
      let prevEval = await engineRef.current.evaluatePosition(analysisGame.fen(), 12);

      for (let i = 0; i < history.length; i++) {
        const move = history[i];
        const fenBefore = analysisGame.fen();
        
        analysisGame.move(move);
        const fenAfter = analysisGame.fen();
        const isWhiteMove = move.color === 'w';

        // Evaluate position after move
        const currentEval = await engineRef.current.evaluatePosition(fenAfter, 12);
        
        // Classify
        const cpBefore = prevEval.score;
        const cpAfter = currentEval.score;
        const classification = classifyMove(cpBefore, cpAfter, isWhiteMove);

        moves.push({
          move,
          evalCentipawns: cpAfter,
          evalMate: currentEval.mate !== null ? currentEval.mate : undefined,
          classification,
          fenBefore,
          fenAfter
        });

        prevEval = currentEval;
        
        // Update progress UI
        setProgress(Math.round(((i + 1) / history.length) * 100));
        setAnalyzedMoves([...moves]); // trigger re-render
      }

      // Done analyzing
      chess.loadPgn(pgnInput);
      setCurrentPosition(chess.fen());
      setCurrentMoveIndex(moves.length - 1);
      
    } catch (e: any) {
      alert("Failed to analyze: " + e.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const jumpToMove = (index: number) => {
    if (index === -1) {
      chess.reset();
      setCurrentPosition(chess.fen());
    } else if (analyzedMoves[index]) {
      chess.load(analyzedMoves[index].fenAfter);
      setCurrentPosition(analyzedMoves[index].fenAfter);
    }
    setCurrentMoveIndex(index);
  };

  const getMoveColor = (classification?: string) => {
    switch(classification) {
      case 'Brilliant': return 'text-cyan-400 font-bold';
      case 'Best': return 'text-green-400 font-bold';
      case 'Excellent': return 'text-green-500';
      case 'Good': return 'text-green-600';
      case 'Inaccuracy': return 'text-yellow-400';
      case 'Mistake': return 'text-orange-500';
      case 'Blunder': return 'text-red-500 font-bold';
      default: return 'text-gray-400';
    }
  };

  const handleShareSubmit = () => {
    if (!shareCaption.trim()) return;
    
    // Create snippet representation
    const history = chess.history({ verbose: true });
    const lastMove = history[history.length - 1];
    
    // Add Post to context
    addPost({
      content: shareCaption,
      gameSnippet: {
         white: 'You',
         black: 'Opponent',
         result: '*',
         fen: currentPosition
      }
    });

    setShowShareModal(false);
    setShareCaption('');
    // Optionally alert or toast here
    router.push('/feed');
  };

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start p-6 pb-24 lg:pb-6 overflow-y-auto">
      <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-6">
        
        {/* Left Col: Board & Input */}
        <div className="flex-1 shrink-0 flex flex-col gap-6 max-w-[600px] w-full mx-auto">
          
          <Card>
            <CardContent className="p-4 flex flex-col gap-4">
              <h2 className="text-xl font-bold font-display text-white">Analysis Board</h2>
              <div className="w-full aspect-square rounded-lg overflow-hidden border border-white/10 relative">
                {/* @ts-ignore - The types in react-chessboard sometimes conflict with standard react types */}
                <Chessboard 
                  options={{
                     position: currentPosition,
                     darkSquareStyle: { backgroundColor: '#2f3b4d' },
                     lightSquareStyle: { backgroundColor: '#758796' },
                     allowDragging: false
                  }}
                />

                {/* Overlays / Evaluation Bar could go here */}
                {analyzedMoves.length > 0 && currentMoveIndex >= 0 && (
                  <div className="absolute top-2 left-2 bg-black/80 backdrop-blur text-white px-3 py-1.5 rounded-lg text-sm font-bold border border-white/10 z-10 flex items-center gap-2">
                    {analyzedMoves[currentMoveIndex].evalMate !== undefined ? (
                      <span className="text-red-400">M{Math.abs(analyzedMoves[currentMoveIndex].evalMate!)}</span>
                    ) : (
                      <span className={analyzedMoves[currentMoveIndex].evalCentipawns > 0 ? "text-white" : "text-black"}>
                        {(analyzedMoves[currentMoveIndex].evalCentipawns / 100).toFixed(1)}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between gap-4 mt-2">
                 <div className="flex items-center gap-2 bg-white/5 p-2 rounded-xl">
                    <button onClick={() => jumpToMove(-1)} className="p-2 text-gray-400 hover:text-white transition-colors"><span>⏮</span></button>
                    <button onClick={() => jumpToMove(Math.max(-1, currentMoveIndex - 1))} className="p-2 text-gray-400 hover:text-white transition-colors"><span>◀</span></button>
                    <button onClick={() => jumpToMove(Math.min(analyzedMoves.length - 1, currentMoveIndex + 1))} className="p-2 text-gray-400 hover:text-white transition-colors"><span>▶</span></button>
                    <button onClick={() => jumpToMove(analyzedMoves.length - 1)} className="p-2 text-gray-400 hover:text-white transition-colors"><span>⏭</span></button>
                 </div>
                 
                 <button 
                    onClick={() => setShowShareModal(true)}
                    className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold py-2 px-4 rounded-xl transition-colors flex items-center gap-2"
                 >
                    <span>↗️</span>
                    Share to Feed
                 </button>
              </div>

            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Game Data</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <textarea 
                value={pgnInput}
                onChange={(e) => setPgnInput(e.target.value)}
                placeholder="Paste PGN here..."
                className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 text-sm text-gray-300 font-mono focus:outline-none focus:border-brand-primary/50 transition-colors"
              />
              <button 
                onClick={handleAnalyze}
                disabled={isAnalyzing || !pgnInput.trim()}
                className="w-full bg-brand-primary hover:bg-brand-primary-hover text-white font-semibold py-3 rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                    Analyzing... {progress}%
                  </>
                ) : (
                  '🧠 Generate Game Report'
                )}
              </button>
            </CardContent>
          </Card>
        </div>

        {/* Right Col: Analysis & AI Coach */}
        <div className="w-full lg:w-96 shrink-0 flex flex-col gap-6">
          
          {/* AI Coach Card */}
          <Card className="border-cyan-500/30 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent pointer-events-none" />
            <CardHeader className="border-white/5 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-xl shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                  🧠
                </div>
                <div>
                  <h3 className="text-white font-bold font-display">AI Coach</h3>
                  <p className="text-xs text-cyan-400">Powered by Stockfish 16</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="relative z-10 text-sm text-gray-300 leading-relaxed min-h-[150px]">
              {analyzedMoves.length > 0 ? (
                <div className="flex flex-col gap-3">
                  <p>You played a tough game! You found some excellent defensive resources in the middlegame but blundered a piece on move 24.</p>
                  <p>The critical mistake was <span className="text-red-400 font-mono">24. {analyzedMoves[Math.min(47, analyzedMoves.length-1)]?.move?.san || '?'}</span> which allowed a devastating fork. Focus on standardizing your tactical awareness in open positions.</p>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center italic text-gray-500">
                  Paste a PGN and analyze to get your personalized coach report.
                </div>
              )}
            </CardContent>
          </Card>

          {/* Move List */}
          <Card className="flex-1 flex flex-col min-h-[400px]">
            <CardHeader>
              <CardTitle>Move History</CardTitle>
            </CardHeader>
            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
              {analyzedMoves.length > 0 ? (
                <div className="grid grid-cols-[30px_1fr_1fr] gap-x-4 gap-y-1 text-sm font-mono">
                  {/* Group moves into pairs (white/black) */}
                  {Array.from({ length: Math.ceil(analyzedMoves.length / 2) }).map((_, i) => {
                    const whiteIdx = i * 2;
                    const blackIdx = i * 2 + 1;
                    const wMove = analyzedMoves[whiteIdx];
                    const bMove = analyzedMoves[blackIdx];

                    return (
                      <React.Fragment key={i}>
                        <div className="text-right text-gray-600 py-1.5">{i + 1}.</div>
                        
                        {/* White Move */}
                        <div 
                          className={`py-1.5 px-2 rounded cursor-pointer ${currentMoveIndex === whiteIdx ? 'bg-white/10' : 'hover:bg-white/5'}`}
                          onClick={() => jumpToMove(whiteIdx)}
                        >
                          <span className={getMoveColor(wMove.classification)}>{wMove.move.san}</span>
                          {wMove.classification === 'Brilliant' && <span className="ml-1">!!</span>}
                          {wMove.classification === 'Blunder' && <span className="ml-1">??</span>}
                        </div>

                        {/* Black Move */}
                        {bMove ? (
                          <div 
                            className={`py-1.5 px-2 rounded cursor-pointer ${currentMoveIndex === blackIdx ? 'bg-white/10' : 'hover:bg-white/5'}`}
                            onClick={() => jumpToMove(blackIdx)}
                          >
                            <span className={getMoveColor(bMove.classification)}>{bMove.move.san}</span>
                            {bMove.classification === 'Brilliant' && <span className="ml-1">!!</span>}
                            {bMove.classification === 'Blunder' && <span className="ml-1">??</span>}
                          </div>
                        ) : (
                          <div />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              ) : (
                 <div className="h-full flex items-center justify-center text-sm text-gray-500 italic">
                  Move list will appear here
                 </div>
              )}
            </div>
          </Card>

        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-[#111116] border border-white/10 p-6 rounded-2xl w-full max-w-md animate-in zoom-in-95 duration-200">
              <h3 className="text-xl font-bold mb-4">Share to Feed</h3>
              <p className="text-white/50 text-sm mb-4">Post this position context to your followers.</p>
              
              <textarea 
                 value={shareCaption}
                 onChange={(e) => setShareCaption(e.target.value)}
                 placeholder="What's interesting about this position?"
                 className="w-full h-32 bg-black/50 border border-white/10 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors mb-4 custom-scrollbar resize-none"
              />
              
              <div className="flex gap-3 justify-end">
                 <button 
                    onClick={() => setShowShareModal(false)}
                    className="px-4 py-2 rounded-xl text-white/50 hover:bg-white/5 transition-colors font-bold text-sm"
                 >
                    Cancel
                 </button>
                 <button 
                    onClick={handleShareSubmit}
                    disabled={!shareCaption.trim()}
                    className="px-6 py-2 rounded-xl bg-blue-500 text-white font-bold text-sm hover:bg-blue-600 disabled:opacity-50 transition-colors"
                 >
                    Publish
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
