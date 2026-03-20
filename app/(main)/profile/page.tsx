"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ProfileGrid } from '@/components/profile/ProfileGrid';

// Dummy user posts data combining pinned and recent games
const DEFAULT_POSTS = [
  { id: 'game_1', fen: 'start', isPinned: true, views: '12.4K', result: '1-0' },
  { id: 'game_2', fen: 'start', isPinned: true, views: '8.1K', result: '0-1' },
  { id: 'game_3', fen: 'start', isPinned: true, views: '430K', result: '1-0' },
  { id: 'game_4', fen: 'start', isPinned: false, views: '2.4K', result: '1/2' },
  { id: 'game_5', fen: 'start', isPinned: false, views: '800', result: '1-0' },
  { id: 'game_6', fen: 'start', isPinned: false, views: '1.2K', result: '0-1' },
  { id: 'game_7', fen: 'start', isPinned: false, views: '5K', result: '1-0' },
  { id: 'game_8', fen: 'start', isPinned: false, views: '320', result: '1/2' },
  { id: 'game_9', fen: 'start', isPinned: false, views: '4.1K', result: '1-0' },
];

const SAVED_POSTS = [
  { id: 'game_10', fen: 'start', isPinned: false, views: '8.3M', result: '1-0' },
  { id: 'game_11', fen: 'start', isPinned: false, views: '1.2M', result: '1/2' },
  { id: 'game_12', fen: 'start', isPinned: false, views: '540K', result: '0-1' },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'posts' | 'saved'>('posts');

  const displayedPosts = activeTab === 'posts' ? DEFAULT_POSTS : SAVED_POSTS;
  const emptyMessage = activeTab === 'posts' ? "No games yet" : "No saved games";

  return (
    <div className="min-h-screen bg-black text-white relative flex flex-col items-center pb-20 md:pb-0">
      {/* Profile Header */}
      <div className="w-full max-w-2xl px-4 pt-8 pb-6 md:pt-12">
        <div className="flex flex-col items-center md:items-start md:flex-row gap-6">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden bg-white/10 flex-shrink-0 border-4 border-black shadow-[0_0_20px_rgba(255,255,255,0.05)] relative">
            <img src="https://api.dicebear.com/7.x/notionists/svg?seed=user1" alt="Profile" className="w-full h-full object-cover" />
          </div>
          
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left w-full">
            <div className="flex flex-col md:flex-row items-center justify-between w-full mb-2 gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-black">User Name</h1>
                <p className="text-white/50 text-sm md:text-base">@username</p>
              </div>
              <div className="flex items-center gap-2">
                 <button className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg transition-colors border border-white/5">
                    Edit Profile
                 </button>
                 <Link href="/profile/settings" className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/5 flex items-center justify-center">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                 </Link>
              </div>
            </div>
            
            <p className="text-white/80 text-sm leading-relaxed mt-2 max-w-md">
              Chess enthusiast. Eager to master the Sicilian. Let's play some blitz!
            </p>

            <div className="flex items-center gap-6 mt-4">
              <div className="flex flex-col items-center md:items-start">
                <span className="font-bold text-lg">1,245</span>
                <span className="text-xs text-white/50 uppercase tracking-wider font-semibold">Followers</span>
              </div>
              <div className="flex flex-col items-center md:items-start">
                <span className="font-bold text-lg">342</span>
                <span className="text-xs text-white/50 uppercase tracking-wider font-semibold">Following</span>
              </div>
            </div>
          </div>
        </div>

        {/* Linked Accounts section */}
        <div className="mt-8 grid grid-cols-2 gap-4">
           {/* Chess.com Link */}
           <div className="bg-[#312E2B] rounded-xl p-3 flex items-center justify-between border border-white/5 shadow-lg relative overflow-hidden group hover:border-[#73992B] transition-colors cursor-pointer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#73992B] opacity-10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl group-hover:opacity-20 transition-opacity"></div>
              <div className="flex items-center gap-2 relative z-10 overflow-hidden">
                 <div className="w-8 h-8 md:w-10 md:h-10 bg-[#73992B] rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-inner shrink-0">
                    ♙
                 </div>
                 <div className="min-w-0">
                    <div className="text-[10px] md:text-sm font-bold opacity-90 truncate">Chess.com</div>
                    <div className="text-[10px] md:text-xs opacity-60 truncate">@user_cc</div>
                 </div>
              </div>
              <div className="text-right relative z-10 shrink-0 ml-2">
                 <div className="font-black text-[#73992B] text-base md:text-xl">1850</div>
                 <div className="text-[8px] md:text-[10px] opacity-50 font-bold tracking-wider uppercase">Rapid</div>
              </div>
           </div>
           
           {/* Lichess Link */}
           <div className="bg-[#1e1e1e] rounded-xl p-3 flex items-center justify-between border border-white/5 shadow-lg relative overflow-hidden group hover:border-white/20 transition-colors cursor-pointer">
              <div className="absolute top-0 left-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl group-hover:opacity-10 transition-opacity"></div>
              <div className="flex items-center gap-2 relative z-10 overflow-hidden">
                 <div className="w-8 h-8 md:w-10 md:h-10 bg-white rounded-lg flex items-center justify-center text-black font-bold text-xl shadow-inner shrink-0">
                    ♞
                 </div>
                 <div className="min-w-0">
                    <div className="text-[10px] md:text-sm font-bold opacity-90 truncate">Lichess</div>
                    <div className="text-[10px] md:text-xs opacity-60 truncate">@user_li</div>
                 </div>
              </div>
              <div className="text-right relative z-10 shrink-0 ml-2">
                 <div className="font-black text-white text-base md:text-xl">2010</div>
                 <div className="text-[8px] md:text-[10px] opacity-50 font-bold tracking-wider uppercase">Blitz</div>
              </div>
           </div>
        </div>
      </div>

      {/* Sticky Tabs (TikTok style) */}
      <div className="w-full max-w-2xl sticky top-0 md:top-auto z-10 bg-black/90 backdrop-blur-xl border-t border-b border-white/10 flex justify-center mb-[1px]">
        <button 
          onClick={() => setActiveTab('posts')}
          className={`flex-1 py-3 flex justify-center items-center transition-colors relative ${activeTab === 'posts' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
        >
           <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
           </svg>
           {activeTab === 'posts' && (
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-white"></div>
           )}
        </button>
        <button 
          onClick={() => setActiveTab('saved')}
          className={`flex-1 py-3 flex justify-center items-center transition-colors relative ${activeTab === 'saved' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
        >
           <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
           </svg>
           {activeTab === 'saved' && (
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 bg-white"></div>
           )}
        </button>
      </div>

      {/* Grid Content */}
      <div className="w-full max-w-2xl pb-8">
        <ProfileGrid posts={displayedPosts} emptyMessage={emptyMessage} />
      </div>
    </div>
  );
}
