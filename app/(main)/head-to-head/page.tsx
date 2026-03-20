'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function HeadToHeadPage() {
  const [player1, setPlayer1] = useState('');
  const [player2, setPlayer2] = useState('');
  const [isComparing, setIsComparing] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'results'>('idle');

  // Mock Result Data
  const [results, setResults] = useState<{
    p1Name: string;
    p2Name: string;
    totalGames: number;
    p1Wins: number;
    p2Wins: number;
    draws: number;
    longestStreakP1: number;
    longestStreakP2: number;
    avgAccuracyP1: number;
    avgAccuracyP2: number;
  } | null>(null);

  const handleCompare = () => {
    if (!player1.trim() || !player2.trim()) return;
    setStatus('loading');
    
    // Simulate API Call
    setTimeout(() => {
      setResults({
        p1Name: player1,
        p2Name: player2,
        totalGames: 142,
        p1Wins: 68,
        p2Wins: 51,
        draws: 23,
        longestStreakP1: 6,
        longestStreakP2: 4,
        avgAccuracyP1: 82.4,
        avgAccuracyP2: 79.1
      });
      setStatus('results');
      setIsComparing(true);
    }, 1500);
  };

  const getWinPercentage = (wins: number, total: number) => {
    return Math.round((wins / total) * 100);
  };

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-start p-6 pb-24 lg:pb-6 overflow-y-auto min-h-screen bg-[#0a0a0f]">
      
      {/* Search Header */}
      <div className="w-full max-w-5xl mb-12 text-center animate-in fade-in duration-500 delay-100 fill-mode-both">
         <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-3xl border border-white/10 mb-6 group hover:bg-white/10 transition-colors">
            <span className="text-4xl">⚔️</span>
         </div>
         <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">Head to Head</h1>
         <p className="text-white/50 text-lg max-w-2xl mx-auto font-medium">
            Search any two usernames across the platform to see their full rivalry breakdown. Win rates, streaks, and historical accuracy.
         </p>
      </div>

      {/* Input Section */}
      <Card className="w-full max-w-4xl mb-12 bg-white/5 border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.03)] backdrop-blur-xl animate-in slide-in-from-bottom-8 duration-700">
        <CardContent className="p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          
          <div className="flex-1 w-full relative">
            <input 
              type="text"
              placeholder="Player 1 username..."
              value={player1}
              onChange={(e) => setPlayer1(e.target.value)}
              className="w-full bg-[#111116] border border-white/10 rounded-2xl p-4 md:p-5 text-lg text-yellow-400 font-bold placeholder:text-white/20 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/50 transition-all shadow-inner"
            />
            <div className="absolute top-1/2 -translate-y-1/2 right-4 w-3 h-3 rounded-full bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]"></div>
          </div>

          <div className="text-white/20 font-black text-2xl md:text-3xl italic">VS</div>

          <div className="flex-1 w-full relative">
            <input 
              type="text"
              placeholder="Player 2 username..."
              value={player2}
              onChange={(e) => setPlayer2(e.target.value)}
              className="w-full bg-[#111116] border border-white/10 rounded-2xl p-4 md:p-5 text-lg text-blue-400 font-bold placeholder:text-white/20 focus:outline-none focus:border-blue-400/50 focus:ring-1 focus:ring-blue-400/50 transition-all shadow-inner"
            />
            <div className="absolute top-1/2 -translate-y-1/2 right-4 w-3 h-3 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(96,165,250,0.5)]"></div>
          </div>

        </CardContent>

        <div className="px-6 md:px-8 pb-8 pt-0">
          <button 
            onClick={handleCompare}
            disabled={status === 'loading' || !player1.trim() || !player2.trim()}
            className="w-full bg-white hover:bg-gray-200 text-black font-black text-xl py-4 md:py-5 rounded-2xl transition-all disabled:opacity-50 flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)]"
          >
            {status === 'loading' ? (
               <>
                 <span className="w-5 h-5 rounded-full border-2 border-black/20 border-t-black animate-spin" />
                 Analyzing History...
               </>
            ) : (
               'Compare Stats'
            )}
          </button>
        </div>
      </Card>

      {/* Results Section */}
      {status === 'results' && results && (
        <div className="w-full max-w-5xl animate-in zoom-in-95 duration-500 fill-mode-both">
          
          <div className="flex items-center justify-center gap-x-8 md:gap-x-16 mb-12">
             <div className="text-center">
                <h2 className="text-3xl md:text-5xl font-black text-yellow-400 mb-2 truncate max-w-[200px] md:max-w-xs">{results.p1Name}</h2>
                <span className="text-white/50 text-sm font-bold uppercase tracking-widest px-3 py-1 bg-white/5 rounded-full border border-white/10">Player 1</span>
             </div>
             <div className="text-white/20 font-black text-4xl mb-6">⚔️</div>
             <div className="text-center">
                <h2 className="text-3xl md:text-5xl font-black text-blue-400 mb-2 truncate max-w-[200px] md:max-w-xs">{results.p2Name}</h2>
                <span className="text-white/50 text-sm font-bold uppercase tracking-widest px-3 py-1 bg-white/5 rounded-full border border-white/10">Player 2</span>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Wins Card */}
            <Card className="lg:col-span-3 bg-[#111116] border-white/10">
              <CardContent className="p-8">
                 <div className="flex justify-between items-end mb-6">
                    <span className="text-white/50 text-sm font-bold uppercase tracking-widest">Match History Rating</span>
                    <span className="text-3xl font-black">{results.totalGames} <span className="text-lg text-white/30">Games</span></span>
                 </div>
                 
                 {/* Progress Bar Visualization */}
                 <div className="w-full h-8 rounded-full overflow-hidden flex shadow-inner bg-white/5 relative">
                    {/* Draw background */}
                    <div className="absolute inset-0 bg-white/10" style={{
                      left: `${getWinPercentage(results.p1Wins, results.totalGames)}%`,
                      right: `${getWinPercentage(results.p2Wins, results.totalGames)}%`
                    }} />
                    
                    {/* P1 Wins */}
                    <div 
                      className="h-full bg-gradient-to-r from-yellow-500 to-yellow-400 flex items-center px-4"
                      style={{ width: `${getWinPercentage(results.p1Wins, results.totalGames)}%` }}
                    >
                      <span className="text-black font-black text-xs hidden md:block">
                        {results.p1Wins} WINS ({getWinPercentage(results.p1Wins, results.totalGames)}%)
                      </span>
                    </div>

                    {/* Draws */}
                    <div 
                      className="h-full bg-white/20 flex items-center justify-center border-x border-black/20"
                      style={{ width: `${getWinPercentage(results.draws, results.totalGames)}%` }}
                    >
                      <span className="text-white font-bold text-xs">{results.draws} D</span>
                    </div>

                    {/* P2 Wins */}
                    <div 
                      className="h-full bg-gradient-to-r from-blue-400 to-blue-500 flex items-center justify-end px-4"
                      style={{ width: `${getWinPercentage(results.p2Wins, results.totalGames)}%` }}
                    >
                      <span className="text-white font-black text-xs hidden md:block">
                        {results.p2Wins} WINS ({getWinPercentage(results.p2Wins, results.totalGames)}%)
                      </span>
                    </div>
                 </div>
              </CardContent>
            </Card>

            {/* P1 Stats */}
            <Card className="bg-yellow-400/5 border-yellow-400/20 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 rounded-full blur-3xl -mr-10 -mt-10" />
               <CardContent className="p-6 relative z-10 flex flex-col gap-6">
                  <div>
                    <span className="text-yellow-400/60 text-xs font-bold uppercase tracking-widest block mb-1">Longest Streak</span>
                    <span className="text-4xl font-black text-yellow-400">{results.longestStreakP1} <span className="text-base text-yellow-400/50">W</span></span>
                  </div>
                  <div>
                    <span className="text-yellow-400/60 text-xs font-bold uppercase tracking-widest block mb-1">Avg Accuracy</span>
                    <span className="text-4xl font-black text-yellow-50">{results.avgAccuracyP1}%</span>
                  </div>
               </CardContent>
            </Card>

            {/* VS Divider - Desktop Only */}
            <div className="hidden lg:flex items-center justify-center">
               <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/30 font-black text-xl italic shadow-inner">
                  VS
               </div>
            </div>

            {/* P2 Stats */}
            <Card className="bg-blue-400/5 border-blue-400/20 relative overflow-hidden md:col-start-2 lg:col-start-3">
               <div className="absolute top-0 right-0 w-32 h-32 bg-blue-400/10 rounded-full blur-3xl -mr-10 -mt-10" />
               <CardContent className="p-6 relative z-10 flex flex-col gap-6">
                  <div>
                    <span className="text-blue-400/60 text-xs font-bold uppercase tracking-widest block mb-1">Longest Streak</span>
                    <span className="text-4xl font-black text-blue-400">{results.longestStreakP2} <span className="text-base text-blue-400/50">W</span></span>
                  </div>
                  <div>
                    <span className="text-blue-400/60 text-xs font-bold uppercase tracking-widest block mb-1">Avg Accuracy</span>
                    <span className="text-4xl font-black text-blue-50">{results.avgAccuracyP2}%</span>
                  </div>
               </CardContent>
            </Card>

          </div>
        </div>
      )}
    </div>
  );
}
