"use client";

import { FeedPost } from '@/components/feed/FeedPost';

const PINNED_GAMES = [
  {
    id: 'pinned1',
    user: {
      name: 'User Name', // In a real app, from user profile
      handle: 'username',
      avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=user1'
    },
    content: 'My best game from the latest Titled Tuesday! Managed to defend against the Evans Gambit and counter-attack perfectly.',
    likes: 1240,
    comments: 89,
    timeAgo: 'Pinned',
    gameSnippet: {
      white: 'username',
      black: 'OpponentGM',
      result: '1-0',
      fen: 'r1bqk2r/1p2bppp/p1np1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq - 0 1'
    }
  },
  {
    id: 'pinned2',
    user: {
      name: 'User Name',
      handle: 'username',
      avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=user1'
    },
    content: 'A beautiful mate in 6 that I found in a blitz game.',
    likes: 850,
    comments: 45,
    timeAgo: 'Pinned',
    gameSnippet: {
      white: 'username',
      black: 'OpponentFM',
      result: '1-0',
      fen: '8/8/8/8/3Q4/4K3/8/5k2 w - - 0 1'
    }
  }
];

export function PinnedGames() {
  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-lg">Pinned Games</h3>
        <span className="text-sm text-white/50">{PINNED_GAMES.length}/3 Pinned</span>
      </div>
      
      {PINNED_GAMES.length > 0 ? (
        PINNED_GAMES.map(game => (
          <div key={game.id} className="relative">
             <div className="absolute -left-3 -top-3 z-10 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full shadow-lg transform -rotate-12 flex items-center gap-1">
                <span>📌</span> Pinned
             </div>
             <FeedPost post={game} />
          </div>
        ))
      ) : (
        <div className="text-center py-12 bg-white/5 rounded-xl border border-white/5 border-dashed">
          <span className="text-3xl opacity-50 mb-3 block">📌</span>
          <p className="text-white/70 font-medium">No pinned games yet</p>
          <p className="text-white/40 text-sm mt-1">Pin up to 3 of your best games to show them off here.</p>
        </div>
      )}
    </div>
  );
}
