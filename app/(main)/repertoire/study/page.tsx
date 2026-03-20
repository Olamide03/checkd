"use client";

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Chess } from 'chess.js';
import dynamic from 'next/dynamic';
import repertoireData from '@/lib/data/user-repertoire.json';

const Chessboard = dynamic(
  () => import('react-chessboard').then((mod) => mod.Chessboard),
  { ssr: false }
);

function StudyContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const familyQuery = searchParams.get("family");
  const variationQuery = searchParams.get("variation");
  // If mode="addLine", we treat it as an Add Line flow for that family
  const modeQuery = searchParams.get("mode");

  const [studyGame, setStudyGame] = useState<Chess | null>(null);
  const [targetHistory, setTargetHistory] = useState<any[]>([]);
  const [currentMoveIndex, setCurrentMoveIndex] = useState(0);
  const [coachMessage, setCoachMessage] = useState<string | null>(null);
  const [repetitionCount, setRepetitionCount] = useState(0);

  const [newLineMoves, setNewLineMoves] = useState<string>('');
  const [moveFrom, setMoveFrom] = useState<string | null>(null);

  const isAddingLine = modeQuery === "addLine";

  // Derive the target line constraints
  const activeLine = useMemo(() => {
    if (isAddingLine) {
        return { name: `New ${familyQuery || 'Variation'} Line`, moves: '' };
    }
    if (!familyQuery || !variationQuery) return null;
    
    const family = repertoireData.find(d => d.opening === familyQuery);
    if (!family) return null;
    
    return family.variations.find(v => v.name === variationQuery) || null;
  }, [familyQuery, variationQuery, isAddingLine]);

  useEffect(() => {
     if (isAddingLine) {
         setStudyGame(new Chess());
         setNewLineMoves('');
         setCoachMessage('Play out the legal moves you want to add to your repertoire. Click Save when finished.');
     } else if (activeLine) {
         startStudyingLine(activeLine.moves);
     }
  }, [activeLine, isAddingLine]);

  // Safely display static preview fen
  const startingFen = useMemo(() => {
    if (!activeLine) return 'start';
    if (isAddingLine) return 'start';
    try {
      const g = new Chess();
      g.loadPgn(activeLine.moves);
      return g.fen();
    } catch(e) {
      return 'start';
    }
  }, [activeLine, isAddingLine]);

  const startStudyingLine = (pgnStr: string) => {
     try {
        const target = new Chess();
        target.loadPgn(pgnStr);
        setTargetHistory(target.history({ verbose: true }));
        setRepetitionCount(0);
        resetStudyBoard();
     } catch (e) {
        setCoachMessage("Error loading this variation.");
     }
  };

  const resetStudyBoard = () => {
      setStudyGame(new Chess());
      setCurrentMoveIndex(0);
      setCoachMessage("Play the first move for White.");
  };

  const handleVariationComplete = () => {
     const newReps = repetitionCount + 1;
     setRepetitionCount(newReps);
     if (newReps >= 3) {
         setCoachMessage("🎉 Mastered! You played this perfectly 3 times.");
     } else {
         setCoachMessage(`Great job! That's ${newReps}/3. Resetting for the next repetition...`);
         setTimeout(() => resetStudyBoard(), 1500);
     }
  };

  const attemptStudyMove = (args: any) => {
     const { sourceSquare, targetSquare, piece } = args;

     if (!studyGame) return false;

     // Special Sandbox Mode for extending/adding lines
     if (isAddingLine) {
        try {
           const testGame = new Chess(studyGame.fen());
           const moveAttempt = testGame.move({
              from: sourceSquare,
              to: targetSquare,
              promotion: piece && piece[1] ? piece[1].toLowerCase() : 'q'
           });
           
           if (moveAttempt) {
              setStudyGame(testGame);
              setNewLineMoves(testGame.pgn());
              return true;
           }
           return false;
        } catch(e) {
           return false;
        }
     }
     
     // Normal Study Mode
     if (currentMoveIndex >= targetHistory.length) return false;

     const expectedMove = targetHistory[currentMoveIndex];
     const testGame = new Chess(studyGame.fen());
     
     try {
        const moveAttempt = testGame.move({
           from: sourceSquare,
           to: targetSquare,
           promotion: piece && piece[1] ? piece[1].toLowerCase() : 'q'
        });

        if (!moveAttempt) return false;

        if (moveAttempt.san === expectedMove.san) {
           // Correct move!
           const newGame = new Chess(studyGame.fen());
           newGame.move(moveAttempt);
           
           let nextIdx = currentMoveIndex + 1;
           
           if (nextIdx < targetHistory.length) {
              const opponentResponse = targetHistory[nextIdx];
              setTimeout(() => {
                 const g = new Chess(newGame.fen());
                 g.move(opponentResponse);
                 setStudyGame(g);
                 setCurrentMoveIndex(nextIdx + 1);
                 
                 if (nextIdx + 1 >= targetHistory.length) {
                     handleVariationComplete();
                 } else {
                     setCoachMessage("Good! Now what's the next move?");
                 }
              }, 400);
           } else {
               handleVariationComplete();
           }
           
           setStudyGame(newGame);
           setCurrentMoveIndex(nextIdx);
           setCoachMessage("Correct!");
           return true;

        } else {
           setCoachMessage(`Not quite. You played ${moveAttempt.san}, but the correct repertoire move is ${expectedMove.san}. Try again!`);
           return false;
        }
     } catch(e) {
        return false;
     }
  };

  const onSquareClick = (square: string) => {
    if (!studyGame) return;

    if (moveFrom) {
      const pieceOnSource = studyGame.get(moveFrom as any);
      const pieceStr = pieceOnSource ? pieceOnSource.color + pieceOnSource.type.toUpperCase() : undefined;
      
      const success = attemptStudyMove({
        sourceSquare: moveFrom,
        targetSquare: square,
        piece: pieceStr || 'wq'
      });

      if (!success) {
        const pieceOnTarget = studyGame.get(square as any);
        if (pieceOnTarget && pieceOnTarget.color === studyGame.turn()) {
          setMoveFrom(square);
        } else {
          setMoveFrom(null);
        }
      } else {
        setMoveFrom(null);
      }
    } else {
      const piece = studyGame.get(square as any);
      if (piece && piece.color === studyGame.turn()) {
        setMoveFrom(square);
      }
    }
  };

  if (!activeLine) {
      return (
          <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 text-center">
              <span className="text-6xl mb-6">⚠️</span>
              <h1 className="text-2xl font-bold mb-2">Variation Not Found</h1>
              <p className="text-white/50 mb-8">The requested line couldn't be loaded.</p>
              <button 
                  onClick={() => router.push('/repertoire')}
                  className="bg-white text-black font-bold py-3 px-8 rounded-full"
              >
                  Go Back
              </button>
          </div>
      );
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center">
      <div className="w-full max-w-2xl px-4 py-6 md:py-8 flex flex-col h-full">
         
         {/* Top Actions */}
         <button 
           onClick={() => router.push('/repertoire')}
           className="self-start text-white/50 hover:text-white flex items-center gap-2 mb-6 transition-colors"
         >
           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
           </svg>
           <span className="font-bold text-sm">Back to Repertoire</span>
         </button>

         {/* Header Context */}
         <div className="mb-6">
            {isAddingLine ? (
               <div className="flex items-center justify-between mb-1">
                  <div className="text-blue-400 text-sm font-bold tracking-widest uppercase flex items-center gap-2">
                     <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                     Add Line Mode
                  </div>
               </div>
            ) : (
               <div className="flex items-center justify-between mb-1">
                  <div className="text-green-400 text-sm font-bold tracking-widest uppercase flex items-center gap-2">
                     <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                     Study Mode
                  </div>
                  
                  {/* Repetition Engine Progress Indicator */}
                  <div className="flex gap-1">
                     {[1, 2, 3].map(i => (
                        <div key={i} className={`w-3 h-3 rounded-full ${i <= repetitionCount ? 'bg-green-400' : 'bg-white/10'}`}></div>
                     ))}
                  </div>
               </div>
            )}
            
            {isAddingLine ? (
                <input 
                   type="text" 
                   defaultValue={activeLine.name}
                   placeholder="Variation Name (e.g. My Secret Weapon)"
                   className="w-full bg-transparent border-b-2 border-white/20 text-2xl font-black py-2 focus:outline-none focus:border-blue-400 transition-colors placeholder:text-white/20"
                />
            ) : (
                <h2 className="text-2xl font-black">{activeLine.name}</h2>
            )}
            <p className="text-white/40 text-sm">{familyQuery}</p>
         </div>
         
         {/* The Chessboard */}
         <div className="w-full px-2 md:px-0 mt-2 mb-6">
             <div className="w-full aspect-square bg-[#1a1a25] rounded-xl overflow-hidden border-2 border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] relative">
                <Chessboard 
                   options={{
                      position: studyGame ? studyGame.fen() : startingFen,
                      animationDurationInMs: 200,
                      darkSquareStyle: { backgroundColor: '#4b7399' },
                      lightSquareStyle: { backgroundColor: '#eae9d2' },
                      squareStyles: moveFrom ? { [moveFrom]: { backgroundColor: 'rgba(255, 255, 0, 0.4)' } } : {},
                      allowDragging: true,
                      onPieceDrop: attemptStudyMove as any,
                      onSquareClick: onSquareClick as any,
                      arrows: 
                        !isAddingLine && 
                        currentMoveIndex < targetHistory.length && 
                        currentMoveIndex % 2 === 0 && 
                        (repetitionCount === 0 || coachMessage?.includes("Not quite"))
                          ? [{ 
                               startSquare: targetHistory[currentMoveIndex].from, 
                               endSquare: targetHistory[currentMoveIndex].to, 
                               color: 'rgba(250, 204, 21, 0.5)' 
                            }] 
                          : undefined
                   }}
                />
             </div>
         </div>

         {/* Coach Explainer UI / Feedback */}
         {coachMessage && (
             <div className={`mt-6 p-4 rounded-xl border font-medium text-sm leading-relaxed ${
                coachMessage.includes("Not quite") || coachMessage.includes("Error") 
                   ? 'bg-red-500/10 border-red-500/50 text-red-100' 
                   : coachMessage.includes("Mastered")
                      ? 'bg-green-500/20 border-green-500/50 text-green-100'
                      : isAddingLine
                         ? 'bg-blue-500/10 border-blue-500/30 text-blue-100'
                         : 'bg-white/5 border-white/10 text-white/80'
             }`}>
                <span className="mr-2">{coachMessage.includes("Not quite") ? '❌' : coachMessage.includes("Mastered") ? '🎓' : isAddingLine ? '✏️' : '💡'}</span>
                {coachMessage}
             </div>
         )}

         {/* Variation Sequence Text */}
         <div className="mt-8 bg-[#111116] border border-white/10 rounded-xl p-4 flex-1 min-h-[100px] mb-8">
            <h4 className="font-bold border-b border-white/10 pb-2 mb-3 text-sm text-white/50">Sequence</h4>
            <p className={`font-mono text-sm leading-relaxed border-l-2 pl-3 ${!isAddingLine ? 'text-white/20 border-white/10 select-none blur-sm hover:blur-none transition-all cursor-help' : 'text-blue-400 border-blue-400/50'}`} 
               title={!isAddingLine ? "No cheating! Hover to reveal if you're stuck." : ''}>
              {isAddingLine ? newLineMoves : activeLine.moves}
            </p>
         </div>

         {/* Controls */}
         {isAddingLine ? (
            <button 
               onClick={() => {
                   console.log("Saving new line:", newLineMoves);
                   router.push('/repertoire');
               }} 
               className="mt-auto w-full bg-blue-500 text-white font-bold py-4 rounded-xl hover:bg-blue-600 hover:scale-[1.02] transition-all"
            >
               Save to Repertoire
            </button>
         ) : repetitionCount >= 3 && (
            <button 
               onClick={() => router.push('/repertoire')}
               className="mt-auto w-full bg-green-500 text-white font-bold py-4 rounded-xl hover:bg-green-600 hover:scale-[1.02] transition-all"
            >
               Back to Variations
            </button>
         )}

      </div>
    </div>
  );
}

export default function StudyPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center">Loading Data...</div>}>
            <StudyContent />
        </Suspense>
    );
}
