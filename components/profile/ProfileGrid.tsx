"use client";

import Link from 'next/link';

interface GameThumbnailProps {
  id: string;
  fen: string;
  isPinned?: boolean;
  views?: string;
  result?: string;
}

function ProfileGameThumbnail({ id, fen, isPinned, views, result }: GameThumbnailProps) {
  // In a real app, we would render a mini non-interactive chess board or generate a static image from the FEN
  return (
    <Link href={`/game/${id}`} className="aspect-[3/4] relative bg-[#1a1a1f] border border-white/5 overflow-hidden group hover:border-white/20 transition-colors block">
      {/* Board Mockup */}
      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity">
        <span className="text-3xl sm:text-4xl mb-2 group-hover:scale-110 transition-transform duration-300">♟</span>
      </div>
      
      {/* Pinned Badge */}
      {isPinned && (
        <div className="absolute top-1 right-1 sm:top-2 sm:right-2 text-yellow-400 drop-shadow-md z-10">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5">
            <path fillRule="evenodd" d="M6.082 2.373a3 3 0 0 1 2.95 2.4l1.206 6.83 2.112-2.111a.75.75 0 0 1 1.06 1.06l-4.242 4.242a.75.75 0 0 1-1.06 0L3.866 10.55a.75.75 0 0 1 1.06-1.06l2.112 2.11 1.206-6.83a1.5 1.5 0 0 0-1.475-1.2h-.264a.75.75 0 0 1 0-1.5h.264a3 3 0 0 1 2.95 2.4Z" clipRule="evenodd" />
            <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-4.28 9.22a.75.75 0 0 0 0 1.06l3 3a.75.75 0 1 0 1.06-1.06l-1.72-1.72h5.69a.75.75 0 0 0 0-1.5h-5.69l1.72-1.72a.75.75 0 0 0-1.06-1.06l-3 3Z" clipRule="evenodd" />
          </svg>
        </div>
      )}

      {/* Overlay Stats (Views/Result) */}
      <div className="absolute bottom-0 left-0 right-0 p-1 sm:p-2 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between pointer-events-none">
        {views && (
          <div className="flex items-center gap-1 text-white/80 text-[10px] sm:text-xs">
            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="font-medium">{views}</span>
          </div>
        )}
        {result && (
          <span className={`text-[10px] sm:text-xs font-bold px-1 rounded ${
            result === '1-0' ? 'bg-white text-black' : 
            result === '0-1' ? 'bg-black text-white border border-white/20' : 
            'bg-gray-500 text-white'
          }`}>
            {result}
          </span>
        )}
      </div>
    </Link>
  );
}

interface ProfileGridProps {
  posts: GameThumbnailProps[];
  emptyMessage?: string;
}

export function ProfileGrid({ posts, emptyMessage = "No games yet" }: ProfileGridProps) {
  return (
    <div className="w-full">
      <div className="grid grid-cols-3 gap-[1px] md:gap-1 w-full bg-white/5">
        {posts.map(post => (
          <ProfileGameThumbnail key={post.id} {...post} />
        ))}
      </div>
      
      {posts.length === 0 && (
        <div className="text-center py-20 flex flex-col items-center col-span-3 bg-black">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
            <span className="text-4xl opacity-50">♟</span>
          </div>
          <h2 className="text-xl font-bold mb-2">{emptyMessage}</h2>
          <p className="text-white/50 text-sm max-w-xs">Play some matches and post them here.</p>
        </div>
      )}
    </div>
  );
}
