"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Chess } from 'chess.js';
import repertoireData from '@/lib/data/user-repertoire.json';

// Type definitions to help render our JSON cleanly
type Variation = {
  name: string;
  moves: string;
};

type Opening = {
  opening: string;
  variations: Variation[];
};

export default function RepertoirePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>("All Openings");
  
  // Get unique opening families
  const openingFamilies = ["All Openings", ...repertoireData.map(d => d.opening)];
  
  // Filter the variations based on selected tab
  const filteredData = activeTab === "All Openings" 
    ? repertoireData 
    : repertoireData.filter(d => d.opening === activeTab);

  const startAddingLine = (familyName: string) => {
      router.push(`/repertoire/study?mode=addLine&family=${encodeURIComponent(familyName)}`);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center">
      {/* Centered Content Area - Scrollable Variations */}
      <div className="w-full max-w-4xl flex flex-col items-center relative">
        <div className="w-full sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/10 px-4 py-6 md:py-8 flex flex-col items-start mt-12 md:mt-0">
          <div className="flex w-full items-center justify-between mb-2">
             <h1 className="text-3xl md:text-4xl font-black tracking-tighter">My Repertoire</h1>
             {/* Upload / Extend Action */}
             <label className="bg-yellow-400 text-black text-sm font-bold px-4 py-2 rounded-full hover:scale-105 transition-transform cursor-pointer">
                Upload PGN
                <input 
                   type="file" 
                   accept=".pgn" 
                   className="hidden" 
                   onChange={(e) => {
                       const file = e.target.files?.[0];
                       if (!file) return;
                       
                       const reader = new FileReader();
                       reader.onload = (event) => {
                           const content = event.target?.result as string;
                           try {
                               // Quick and dirty validation that it's a parseable PGN
                               const g = new Chess();
                               g.loadPgn(content);
                               console.log("Uploaded PGN successfully parsed:", g.pgn());
                               alert("PGN Uploaded successfully! Integrating into repertoire...");
                           } catch (err) {
                               alert("Invalid PGN file.");
                           }
                       };
                       reader.readAsText(file);
                   }}
                />
             </label>
          </div>
          <p className="text-white/50 font-medium">Manage and review your core opening preparation.</p>
          
          <div className="flex gap-2 w-full overflow-x-auto custom-scrollbar mt-6 -mx-4 px-4 pb-2">
            {openingFamilies.map(family => (
              <button
                key={family}
                onClick={() => setActiveTab(family)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-colors border ${
                  activeTab === family 
                    ? 'bg-yellow-400 text-black border-yellow-400' 
                    : 'bg-white/5 text-white/70 border-white/10 hover:bg-white/10'
                }`}
              >
                {family}
              </button>
            ))}
          </div>
        </div>

        <div className="w-full px-4 py-8 flex flex-col gap-12 pb-32">
          {filteredData.map((section: Opening, idx: number) => (
            <div key={idx} className="flex flex-col gap-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                 <div>
                    <h2 className="text-2xl font-bold">{section.opening}</h2>
                    <p className="text-white/50 text-sm mt-1">{section.variations.length} curated lines</p>
                 </div>
                 <button 
                    onClick={() => startAddingLine(section.opening)}
                    className="bg-white/5 hover:bg-white/10 text-xs px-3 py-1.5 rounded-md font-bold transition-colors"
                 >
                    + Add Line
                 </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {section.variations.map((v: Variation, vIdx: number) => (
                  <div 
                    key={vIdx} 
                    onClick={() => {
                       router.push(`/repertoire/study?family=${encodeURIComponent(section.opening)}&variation=${encodeURIComponent(v.name)}`);
                    }}
                    className="bg-[#111116] border border-white/5 hover:border-white/20 hover:bg-white/5 transition-colors p-4 rounded-2xl flex flex-col gap-3 group cursor-pointer"
                  >
                    <div className="flex justify-between items-start">
                       <h3 className="font-bold text-lg transition-colors group-hover:text-yellow-400">
                         {v.name}
                       </h3>
                       <div className="p-1.5 bg-white/5 rounded opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-2">
                          <span className="text-xs font-bold text-white/50">Study</span>
                          <svg className="w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                       </div>
                    </div>
                    <p className="font-mono text-sm leading-relaxed text-white/40 truncate group-hover:text-white/60 transition-all" title={v.moves}>
                      {v.moves}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
