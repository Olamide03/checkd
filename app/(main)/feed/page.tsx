"use client";

import { useState } from 'react';
import { FeedPost } from '@/components/feed/FeedPost';

import { useFeed } from '@/lib/context/FeedContext';

export default function FeedPage() {
  const [activeTab, setActiveTab] = useState<'foryou' | 'following'>('foryou');
  const { forYouPosts, followingPosts } = useFeed();

  const posts = activeTab === 'foryou' ? forYouPosts : followingPosts;

  return (
    <div className="min-h-screen bg-black text-white relative flex flex-col items-center">
      {/* Feed Tabs Sticky Header */}
      <div className="w-full max-w-xl sticky top-0 z-30 bg-black/80 backdrop-blur-xl border-b border-white/10 flex px-4">
        <button 
          onClick={() => setActiveTab('foryou')}
          className={`flex-1 py-4 font-bold text-sm md:text-base relative transition-colors ${activeTab === 'foryou' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
        >
          For You
          {activeTab === 'foryou' && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-yellow-400 rounded-t-lg shadow-[0_0_10px_rgba(250,204,21,0.5)]"></div>
          )}
        </button>
        <button 
          onClick={() => setActiveTab('following')}
          className={`flex-1 py-4 font-bold text-sm md:text-base relative transition-colors ${activeTab === 'following' ? 'text-white' : 'text-white/50 hover:text-white/80'}`}
        >
          Following
          {activeTab === 'following' && (
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-yellow-400 rounded-t-lg shadow-[0_0_10px_rgba(250,204,21,0.5)]"></div>
          )}
        </button>
      </div>

      <div className="w-full max-w-xl px-4 py-6 md:py-8 flex flex-col gap-6">
        {/* Posts */}
        {posts.map(post => (
          <FeedPost key={post.id} post={post} />
        ))}
        
        {posts.length === 0 && (
          <div className="text-center py-20 flex flex-col items-center">
             <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <span className="text-4xl opacity-50">👥</span>
             </div>
             <h2 className="text-2xl font-bold mb-2">No posts yet</h2>
             <p className="text-white/50 text-sm max-w-xs">Follow some players to see their updates here.</p>
             <button className="mt-8 px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-white/90 transition-colors">
                Find people to follow
             </button>
          </div>
        )}
        
        {/* End of feed marker */}
        {posts.length > 0 && (
          <div className="flex flex-col items-center justify-center py-8 opacity-30">
            <span className="text-2xl mb-2">♔</span>
            <div className="w-10 h-1 bg-white/20 rounded-full"></div>
          </div>
        )}
      </div>
    </div>
  );
}
