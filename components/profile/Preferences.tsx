"use client";

import { useState } from 'react';
import { Card } from '@/components/ui/Card';

export function Preferences() {
  const [startPoint, setStartPoint] = useState('end-of-book');
  const [boardStyle, setBoardStyle] = useState('glass');
  const [pieceStyle, setPieceStyle] = useState('neo');

  return (
    <div className="flex flex-col gap-6 w-full">
      <Card className="bg-[#111116] border-white/5 p-5 sm:p-6 flex flex-col gap-6">
        <div>
          <h3 className="font-bold text-lg text-white mb-2">Feed Game Playback</h3>
          <p className="text-sm text-white/50 mb-4">Choose where games automatically start when you see them in your feed.</p>
          
          <div className="flex flex-col gap-3">
            {[
              { id: 'move-1', label: 'Start from Move 1', desc: 'See the whole game from the beginning' },
              { id: 'end-of-book', label: 'When leaving opening book', desc: 'Skip standard openings' },
              { id: 'decisive', label: 'The decisive move', desc: 'Jump straight to the winning sequence' }
            ].map(option => (
              <label 
                key={option.id} 
                className={`flex items-start gap-4 p-4 rounded-xl cursor-pointer transition-colors border ${startPoint === option.id ? 'bg-yellow-400/10 border-yellow-400/30' : 'bg-black/50 border-white/5 hover:border-white/20'}`}
              >
                <div className="pt-0.5">
                  <input 
                    type="radio" 
                    name="startPoint"
                    className="w-4 h-4 accent-yellow-400"
                    checked={startPoint === option.id}
                    onChange={() => setStartPoint(option.id)}
                  />
                </div>
                <div>
                   <div className={`font-medium ${startPoint === option.id ? 'text-yellow-400' : 'text-white'}`}>{option.label}</div>
                   <div className="text-xs text-white/40 mt-1">{option.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="h-px w-full bg-white/5" />

        <div>
          <h3 className="font-bold text-lg text-white mb-2">Board Aesthetics</h3>
          <p className="text-sm text-white/50 mb-4">Customize how boards look on your feed and analysis.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm font-medium text-white/80 block mb-2">Board Theme</label>
              <select 
                value={boardStyle}
                onChange={(e) => setBoardStyle(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
              >
                <option value="glass">Glass Dark</option>
                <option value="classic">Classic Green</option>
                <option value="walnut">Walnut Wood</option>
                <option value="minimal">Minimal Slate</option>
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium text-white/80 block mb-2">Piece Style</label>
              <select 
                value={pieceStyle}
                onChange={(e) => setPieceStyle(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-yellow-400 transition-colors"
              >
                <option value="neo">Neo</option>
                <option value="classic">Classic</option>
                <option value="3d">Glass 3D</option>
                <option value="minimal">Minimalist</option>
              </select>
            </div>
          </div>
          
          {/* Quick Preview */}
          <div className="mt-4 pt-4 border-t border-white/5 flex gap-4 items-center">
             <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#2a2a35] to-[#1a1a25] border border-white/10 flex items-center justify-center shadow-lg">
                <span className="text-3xl">♞</span>
             </div>
             <div>
                <span className="text-sm font-medium">Theme Preview</span>
                <p className="text-xs text-white/40">Changes apply immediately</p>
             </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
