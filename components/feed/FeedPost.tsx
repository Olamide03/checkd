import { useState } from 'react';
import dynamic from 'next/dynamic';
import { Card } from '@/components/ui/Card';
import { FeedPostType, useFeed } from '@/lib/context/FeedContext';

const Chessboard = dynamic(
  () => import('react-chessboard').then((mod) => mod.Chessboard),
  { ssr: false }
);

interface FeedPostProps {
  post: FeedPostType;
}

export function FeedPost({ post }: FeedPostProps) {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [localComments, setLocalComments] = useState<{id: number, text: string, sender: string}[]>([]);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post.likes);
  const [showCopiedBadge, setShowCopiedBadge] = useState(false);
  const { deletePost } = useFeed();

  // In a real app we would check if post.user.id === currentUser.id
  const isMyPost = post.user.handle === 'Olamide03';

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`https://checkd-navy.vercel.app/feed?post=${post.id}`);
    setShowCopiedBadge(true);
    setTimeout(() => setShowCopiedBadge(false), 2000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setLocalComments(prev => [...prev, { id: Date.now(), text: newComment, sender: 'You' }]);
    setNewComment("");
  };

  return (
    <Card className="mb-4 bg-[#111116] border-white/5 hover:border-white/10 transition-colors p-5 sm:p-6">
      <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden bg-white/10 flex-shrink-0">
          <img src={post.user.avatar} alt={post.user.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap text-sm sm:text-base">
            <h3 className="font-bold text-white truncate max-w-[120px] sm:max-w-[200px]">{post.user.name}</h3>
            <span className="text-white/50 text-xs sm:text-sm truncate">@{post.user.handle}</span>
            <span className="text-white/30 text-xs sm:text-sm flex-shrink-0">· {post.timeAgo}</span>
            
            {isMyPost && (
              <button 
                onClick={() => deletePost(post.id)}
                className="ml-auto text-white/30 hover:text-red-400 transition-colors p-1"
                title="Delete Post"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            )}
          </div>
          <p className="text-white/80 mt-1 sm:mt-2 text-sm sm:text-base leading-relaxed break-words">{post.content}</p>
        </div>
      </div>

      {post.gameSnippet && (
        <div className="bg-black/50 rounded-xl p-3 sm:p-4 mb-3 sm:mb-4 border border-white/5">
          <div className="flex justify-between items-center mb-3 sm:mb-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-white rounded-sm"></div>
              <span className="text-xs sm:text-sm font-medium">{post.gameSnippet.white}</span>
            </div>
            <span className="text-[10px] sm:text-xs font-bold text-white/50 bg-white/5 px-2 py-1 rounded-md">{post.gameSnippet.result}</span>
            <div className="flex items-center gap-2">
              <span className="text-xs sm:text-sm font-medium">{post.gameSnippet.black}</span>
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#222] border border-white/20 rounded-sm"></div>
            </div>
          </div>
          
          {/* Interactive Board Preview */}
          <div className="w-full aspect-square bg-[#1a1a1f] rounded-lg sm:rounded-xl overflow-hidden border border-white/5 relative">
             <div className="absolute inset-0 pointer-events-none z-10"></div> {/* Prevent piece grabbing in the feed */}
             <Chessboard 
                options={{
                   position: post.gameSnippet.fen,
                   boardOrientation: "white",
                   darkSquareStyle: { backgroundColor: '#4b7399' },
                   lightSquareStyle: { backgroundColor: '#eae9d2' },
                   allowDragging: false
                }}
             />
          </div>
        </div>
      )}

      <div className="flex items-center gap-4 sm:gap-6 border-t border-white/5 pt-3 sm:pt-4">
        <button 
          onClick={handleLike}
          className={`flex items-center gap-1.5 sm:gap-2 transition-colors group ${isLiked ? 'text-red-500' : 'text-white/40 hover:text-red-400'}`}
        >
          <svg className={`w-5 h-5 group-hover:scale-110 transition-transform ${isLiked ? 'fill-current' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <span className="text-xs sm:text-sm font-medium">{likesCount}</span>
        </button>
        <button 
           onClick={() => setShowComments(!showComments)}
           className={`flex items-center gap-1.5 sm:gap-2 transition-colors group ${showComments ? 'text-blue-400' : 'text-white/40 hover:text-blue-400'}`}
        >
          <svg className={`w-5 h-5 group-hover:scale-110 transition-transform ${showComments ? 'fill-current opacity-20' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span className="text-xs sm:text-sm font-medium">{post.comments + localComments.length}</span>
        </button>
        
        <div className="relative ml-auto">
          {showCopiedBadge && (
             <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold py-1 px-2 rounded whitespace-nowrap animate-in fade-in slide-in-from-bottom-2">
                Copied Link!
             </div>
          )}
          <button onClick={handleShare} className="flex items-center gap-1.5 sm:gap-2 text-white/40 hover:text-white transition-colors group">
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Expandable Comments Section */}
      {showComments && (
         <div className="mt-4 pt-4 border-t border-white/5 animate-in slide-in-from-top-2 fade-in duration-200">
            <div className="flex flex-col gap-3 mb-4 max-h-[150px] overflow-y-auto custom-scrollbar pr-2">
               {/* Mock initial comment wrapper to show it works */}
               <div className="flex gap-2 text-sm">
                  <span className="font-bold text-white/80">random_user</span>
                  <span className="text-white/60">This position is insane! 🔥</span>
               </div>
               
               {localComments.map(c => (
                  <div key={c.id} className="flex gap-2 text-sm">
                     <span className="font-bold text-blue-400">{c.sender}</span>
                     <span className="text-white/80">{c.text}</span>
                  </div>
               ))}
            </div>
            <form onSubmit={handleAddComment} className="flex gap-2 relative">
               <input 
                  type="text" 
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Add a comment..." 
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-white/20 transition-colors"
               />
               <button 
                  type="submit"
                  disabled={!newComment.trim()}
                  className="bg-blue-500 text-white font-bold px-4 py-2 rounded-full text-sm disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
               >
                  Post
               </button>
            </form>
         </div>
      )}
    </Card>
  );
}
