'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { Chess } from 'chess.js';
import { Card, CardContent } from '@/components/ui/Card';

const Chessboard = dynamic(
  () => import('react-chessboard').then((mod) => mod.Chessboard as React.ComponentType<any>),
  { ssr: false }
);

// Mock Puzzle Data
const mockPuzzles = [
  { fen: 'r1bqkbnr/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/RNB1K1NR w KQkq - 4 4', optimalMove: 'f3f7', color: 'w' }, // Scholar's mate
  { fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2', optimalMove: 'd8h4', color: 'b' }, // Fool's mate
  { fen: 'R7/1R6/8/8/8/8/k1K5/8 w - - 0 1', optimalMove: 'r8a8', color: 'w' }, // Ladder mate
  { fen: 'r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 0 4', optimalMove: null, color: 'b' } // Empty or end state just in case
];

export default function PuzzlesPage() {
  const [puzzleIndex, setPuzzleIndex] = useState(0);
  const [chess] = useState(new Chess(mockPuzzles[0].fen));
  const [currentPosition, setCurrentPosition] = useState(mockPuzzles[0].fen);
  
  const [playerScore, setPlayerScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);
  const [strikes, setStrikes] = useState(0);
  const maxStrikes = 3;
  
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes
  const [gameStatus, setGameStatus] = useState<'waiting' | 'playing' | 'gameover'>('waiting');

  // Opponent simulation
  useEffect(() => {
    let opponentInterval: NodeJS.Timeout;
    if (gameStatus === 'playing') {
      opponentInterval = setInterval(() => {
        // Opponent solves a puzzle arbitrarily every 5-15 seconds
        if (Math.random() > 0.4) {
          setOpponentScore(prev => prev + 1);
        }
      }, 8000);
    }
    return () => clearInterval(opponentInterval);
  }, [gameStatus]);

  // Timer simulation
  useEffect(() => {
    let timerInterval: NodeJS.Timeout;
    if (gameStatus === 'playing' && timeLeft > 0) {
      timerInterval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameStatus === 'playing') {
      setGameStatus('gameover');
    }
    return () => clearInterval(timerInterval);
  }, [gameStatus, timeLeft]);

  const startGame = () => {
    setPuzzleIndex(0);
    setPlayerScore(0);
    setOpponentScore(0);
    setStrikes(0);
    setTimeLeft(180);
    chess.load(mockPuzzles[0].fen);
    setCurrentPosition(chess.fen());
    setGameStatus('playing');
  };

  const loadNextPuzzle = () => {
    const nextIdx = (puzzleIndex + 1) % (mockPuzzles.length - 1);
    setPuzzleIndex(nextIdx);
    chess.load(mockPuzzles[nextIdx].fen);
    setCurrentPosition(chess.fen());
  };

  const onDrop = (sourceSquare: string, targetSquare: string, piece: string) => {
    if (gameStatus !== 'playing') return false;

    const moveString = `${sourceSquare}${targetSquare}`;
    const currentPuzzle = mockPuzzles[puzzleIndex];

    try {
      // Validate move with chess.js
      const move = chess.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: piece[1].toLowerCase() ?? 'q',
      });
      
      if (move === null) return false;

      setCurrentPosition(chess.fen());

      // Check if it's the optimal move
      if (move.lan === currentPuzzle.optimalMove || moveString === currentPuzzle.optimalMove) {
        // Correct Move
        setPlayerScore(prev => prev + 1);
        setTimeout(loadNextPuzzle, 500); 
      } else {
        // Incorrect Move
        chess.undo(); // Undo the bad move
        setCurrentPosition(chess.fen());
        setStrikes(prev => {
          const newStrikes = prev + 1;
           if (newStrikes >= maxStrikes) {
              setGameStatus('gameover');
           }
           return newStrikes;
        });
      }
      return true;
    } catch {
      return false;
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start p-6 pb-24 lg:pb-6 overflow-y-auto min-h-screen bg-[#0a0a0f]">
      {/* Header */}
      <div className="w-full max-w-4xl flex items-center justify-between mb-8 sticky top-0 bg-[#0a0a0f]/90 backdrop-blur z-10 py-4 border-b border-white/10">
        <div className="flex flex-col items-start gap-1">
          <span className="text-white/50 text-xs font-bold uppercase tracking-wider">Opponent (1450)</span>
          <span className="text-3xl font-black text-red-500">{opponentScore}</span>
        </div>

        <div className="flex flex-col items-center justify-center bg-white/5 px-6 py-3 rounded-2xl border border-white/10">
          <span className="text-yellow-400 font-mono text-3xl font-bold tracking-widest">{formatTime(timeLeft)}</span>
          <span className="text-white/50 text-xs mt-1 uppercase tracking-widest font-bold">Puzzle Battle</span>
        </div>

        <div className="flex flex-col items-end gap-1">
          <span className="text-white/50 text-xs font-bold uppercase tracking-wider">You</span>
          <span className="text-3xl font-black text-blue-400">{playerScore}</span>
        </div>
      </div>

      {gameStatus === 'waiting' && (
        <div className="flex-1 flex flex-col items-center justify-center text-center animate-in fade-in duration-500">
          <div className="text-6xl mb-6 bg-yellow-400/10 w-24 h-24 rounded-3xl flex items-center justify-center border border-yellow-400/20 shadow-[0_0_30px_rgba(250,204,21,0.2)]">
            ⚡
          </div>
          <h1 className="text-5xl font-black mb-4 tracking-tighter">Puzzle Battle</h1>
          <p className="text-white/50 text-lg mb-8 max-w-md font-medium">
            Solve as many puzzles as you can in 3 minutes. 3 strikes and you're out. Will you beat your opponent?
          </p>
          <button 
            onClick={startGame}
            className="bg-yellow-400 hover:bg-yellow-300 text-black font-black text-xl py-4 px-12 rounded-2xl transition-all shadow-[0_0_40px_-10px_rgba(250,204,21,0.5)] hover:scale-105"
          >
            Start Battle
          </button>
        </div>
      )}

      {gameStatus === 'playing' && (
        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-2xl px-4 animate-in fade-in duration-500">
          
          <div className="w-full mb-6 flex justify-center gap-2">
             {[...Array(maxStrikes)].map((_, i) => (
                <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${i < strikes ? 'bg-red-500/20 border-red-500 text-red-500' : 'bg-white/5 border-white/10 text-transparent'}`}>
                   X
                </div>
             ))}
          </div>

          <Card className="w-full shadow-2xl overflow-hidden border-white/10 ring-1 ring-white/5 relative">
            {/* Visual indicator of turn */}
            <div className={`absolute top-0 left-0 right-0 h-1.5 z-20 ${mockPuzzles[puzzleIndex].color === 'w' ? 'bg-white' : 'bg-black'} opacity-80 shadow-[0_0_10px_rgba(255,255,255,0.2)]`} />
            
            <CardContent className="p-1 sm:p-2 bg-[#1b2128]">
              {/* @ts-ignore */}
              <Chessboard 
                position={currentPosition} 
                onPieceDrop={onDrop}
                boardOrientation={mockPuzzles[puzzleIndex].color === 'w' ? 'white' : 'black'}
                customDarkSquareStyle={{ backgroundColor: '#2f3b4d' }}
                customLightSquareStyle={{ backgroundColor: '#758796' }}
                animationDuration={200}
              />
            </CardContent>
          </Card>
          
          <div className="mt-6 text-white/50 font-bold uppercase tracking-widest text-sm flex items-center gap-2">
             <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
             {mockPuzzles[puzzleIndex].color === 'w' ? 'White to move' : 'Black to move'}
          </div>
        </div>
      )}

      {gameStatus === 'gameover' && (
        <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
          <div className="bg-white/5 p-12 rounded-3xl border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 via-yellow-400 to-blue-500" />
            
            <h2 className="text-4xl font-black mb-2 tracking-tighter">
              {playerScore > opponentScore ? 'Victory! 🏆' : playerScore < opponentScore ? 'Defeat 💀' : 'Draw 🤝'}
            </h2>
            <p className="text-white/50 font-medium mb-8">
              {strikes >= maxStrikes ? "You struck out!" : "Time's up!"}
            </p>

            <div className="flex items-center gap-8 justify-center mb-8">
               <div className="flex flex-col items-center">
                  <span className="text-sm font-bold text-white/50 uppercase tracking-widest mb-2">You</span>
                  <span className={`text-5xl font-black ${playerScore > opponentScore ? 'text-yellow-400' : 'text-white'}`}>{playerScore}</span>
               </div>
               <div className="text-white/20 font-black text-4xl">VS</div>
               <div className="flex flex-col items-center">
                  <span className="text-sm font-bold text-white/50 uppercase tracking-widest mb-2">Opponent</span>
                  <span className={`text-5xl font-black ${opponentScore > playerScore ? 'text-yellow-400' : 'text-white'}`}>{opponentScore}</span>
               </div>
            </div>

            <button 
              onClick={startGame}
              className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition-colors"
            >
              Play Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
