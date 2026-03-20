"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

// Define the shape of our Feed Post
export interface FeedPostType {
  id: string;
  user: {
    name: string;
    handle: string;
    avatar: string;
  };
  content: string;
  likes: number;
  comments: number;
  timeAgo: string;
  gameSnippet?: {
    white: string;
    black: string;
    result: string;
    fen: string;
  };
}

// Initial Mock Data
const INITIAL_FOR_YOU: FeedPostType[] = [
  {
    id: 'post1',
    user: {
      name: 'Hikaru Nakamura',
      handle: 'GMHikaru',
      avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Hikaru'
    },
    content: 'Just analyzed a crazy Sicilian Najdorf line. The engine actually prefers sacrificing the exchange here!',
    likes: 12450,
    comments: 892,
    timeAgo: '2h',
    gameSnippet: {
      white: 'GMHikaru',
      black: 'MagnusC',
      result: '1-0',
      fen: 'r1bqk2r/1p2bppp/p1np1n2/4p3/4P3/1NN1B3/PPP2PPP/R2QKB1R w KQkq - 0 1'
    }
  },
  {
    id: 'post2',
    user: {
      name: 'Levy Rozman',
      handle: 'GothamChess',
      avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Gotham'
    },
    content: 'Are you guys seriously still playing the London System in 2026? Look at this refutation.',
    likes: 35200,
    comments: 4200,
    timeAgo: '5h',
    gameSnippet: {
      white: 'RandomGuy',
      black: 'GothamChess',
      result: '0-1',
      fen: 'rn1qkbnr/ppp1pppp/8/3p1b2/3P1B2/8/PPP1PPPP/RN1QKBNR w KQkq - 0 3'
    }
  },
  {
    id: 'post3',
    user: {
      name: 'Anna Rudolf',
      handle: 'Anna_Chess',
      avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Anna'
    },
    content: 'Working on a new course about endgames! Can anyone spot the mate in 4 here?',
    likes: 8500,
    comments: 1120,
    timeAgo: '1d',
    gameSnippet: {
      white: 'Anna_Chess',
      black: 'Opponent',
      result: '*',
      fen: '8/8/8/8/3Q4/4K3/8/5k2 w - - 0 1'
    }
  }
];

const INITIAL_FOLLOWING: FeedPostType[] = [
  {
    id: 'post4',
    user: {
      name: 'Magnus Carlsen',
      handle: 'MagnusC',
      avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Magnus'
    },
    content: 'Classical chess is dead. Fischer Random is the future. Here is a beautiful mate I found today.',
    likes: 55000,
    comments: 3200,
    timeAgo: '10m',
    gameSnippet: {
      white: 'MagnusC',
      black: 'Unknown',
      result: '1-0',
      fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1'
    }
  }
];

interface FeedContextProps {
  forYouPosts: FeedPostType[];
  followingPosts: FeedPostType[];
  addPost: (post: Omit<FeedPostType, 'id' | 'user' | 'likes' | 'comments' | 'timeAgo'>) => void;
  deletePost: (id: string) => void;
}

const FeedContext = createContext<FeedContextProps | undefined>(undefined);

export function FeedProvider({ children }: { children: ReactNode }) {
  const [forYouPosts, setForYouPosts] = useState<FeedPostType[]>(INITIAL_FOR_YOU);
  const [followingPosts, setFollowingPosts] = useState<FeedPostType[]>(INITIAL_FOLLOWING);

  // Expose this function to allow publishing new posts from anywhere (e.g. Analyze page)
  const addPost = (postDetails: Omit<FeedPostType, 'id' | 'user' | 'likes' | 'comments' | 'timeAgo'>) => {
    const newPost: FeedPostType = {
      ...postDetails,
      id: `post_${Date.now()}`,
      // In a real app, this user data would come from an Auth Context or Supabase
      user: {
        name: 'Olamide',
        handle: 'Olamide03',
        avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Olamide'
      },
      likes: 0,
      comments: 0,
      timeAgo: 'Just now'
    };

    // Add to the top of both feeds for immediate feedback
    setForYouPosts(prev => [newPost, ...prev]);
    setFollowingPosts(prev => [newPost, ...prev]);
  };

  const deletePost = (postId: string) => {
    setForYouPosts(prev => prev.filter(p => p.id !== postId));
    setFollowingPosts(prev => prev.filter(p => p.id !== postId));
  };

  return (
    <FeedContext.Provider value={{ forYouPosts, followingPosts, addPost, deletePost }}>
      {children}
    </FeedContext.Provider>
  );
}

export function useFeed() {
  const context = useContext(FeedContext);
  if (context === undefined) {
    throw new Error('useFeed must be used within a FeedProvider');
  }
  return context;
}
