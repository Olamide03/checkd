-- CHECKD Supabase Schema (v2.0)
-- Paste this into your Supabase SQL Editor to initialize your database structure.

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-----------------------------------
-- 1. PROFILES (extends Supabase Auth)
-----------------------------------
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  is_pro BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can insert their own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);


-----------------------------------
-- 2. GAMES (The Feed)
-----------------------------------
CREATE TABLE public.games (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) NOT NULL,
  
  -- Chess Data
  pgn TEXT NOT NULL,
  white_player TEXT NOT NULL,
  black_player TEXT NOT NULL,
  result TEXT CHECK (result IN ('1-0', '0-1', '1/2-1/2', '*')),
  opening_name TEXT,
  total_moves INTEGER NOT NULL,
  
  -- Analysis Data
  white_accuracy NUMERIC(4,1),
  black_accuracy NUMERIC(4,1),
  brilliant_moves INTEGER DEFAULT 0,
  great_moves INTEGER DEFAULT 0,
  best_moves INTEGER DEFAULT 0,
  inaccuracies INTEGER DEFAULT 0,
  mistakes INTEGER DEFAULT 0,
  blunders INTEGER DEFAULT 0,
  key_moment_move_index INTEGER,
  ai_coach_summary TEXT,
  
  -- Social Data
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  
  created_at TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Games are viewable by everyone" ON public.games FOR SELECT USING (true);
CREATE POLICY "Users can insert their own games" ON public.games FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own games" ON public.games FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own games" ON public.games FOR DELETE USING (auth.uid() = user_id);


-----------------------------------
-- 3. FOLLOWS
-----------------------------------
CREATE TABLE public.follows (
  follower_id UUID REFERENCES public.profiles(id) NOT NULL,
  following_id UUID REFERENCES public.profiles(id) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (follower_id, following_id)
);

ALTER TABLE public.follows ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Follows are viewable by everyone" ON public.follows FOR SELECT USING (true);
CREATE POLICY "Users can manage their follows" ON public.follows FOR ALL USING (auth.uid() = follower_id);


-----------------------------------
-- 4. REPERTOIRES (Openings)
-----------------------------------
CREATE TABLE public.repertoires (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.profiles(id) NOT NULL,
  name TEXT NOT NULL,
  opening_family TEXT NOT NULL, -- e.g., 'Sicilian Defense'
  color TEXT CHECK (color IN ('White', 'Black')) NOT NULL,
  is_public BOOLEAN DEFAULT true,
  fork_of UUID REFERENCES public.repertoires(id), -- If they remixed someone else's
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.repertoires ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public repertoires viewable by everyone" ON public.repertoires FOR SELECT USING (is_public = true OR auth.uid() = user_id);
CREATE POLICY "Users manage their own repertoires" ON public.repertoires FOR ALL USING (auth.uid() = user_id);

-- Repertoire Moves (Nodes in the tree)
CREATE TABLE public.repertoire_moves (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  repertoire_id UUID REFERENCES public.repertoires(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES public.repertoire_moves(id), -- Null if move 1
  move_san TEXT NOT NULL, -- e.g., 'e4'
  fen TEXT NOT NULL,      -- The resulting position
  comment TEXT,           -- User notation
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.repertoire_moves ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Repertoire moves follow repertoire visibility" ON public.repertoire_moves FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.repertoires r WHERE r.id = repertoire_id AND (r.is_public = true OR r.user_id = auth.uid()))
);
CREATE POLICY "Users manage own repertoire moves" ON public.repertoire_moves FOR ALL USING (
  EXISTS (SELECT 1 FROM public.repertoires r WHERE r.id = repertoire_id AND r.user_id = auth.uid())
);


-----------------------------------
-- 5. LIKES AND SAVES
-----------------------------------
CREATE TABLE public.likes (
  user_id UUID REFERENCES public.profiles(id) NOT NULL,
  game_id UUID REFERENCES public.games(id) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (user_id, game_id)
);
ALTER TABLE public.likes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Likes visible to everyone" ON public.likes FOR SELECT USING (true);
CREATE POLICY "Users manage own likes" ON public.likes FOR ALL USING (auth.uid() = user_id);

CREATE TABLE public.saved_games (
  user_id UUID REFERENCES public.profiles(id) NOT NULL,
  game_id UUID REFERENCES public.games(id) NOT NULL,
  folder_name TEXT DEFAULT 'General',
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (user_id, game_id)
);
ALTER TABLE public.saved_games ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Saves are private" ON public.saved_games FOR ALL USING (auth.uid() = user_id);


-----------------------------------
-- 6. CHESS IMESSAGE (Chat Threads)
-----------------------------------
CREATE TABLE public.conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE public.conversation_participants (
  conversation_id UUID REFERENCES public.conversations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  PRIMARY KEY (conversation_id, user_id)
);

-- The messages inside a chat (includes chess moves)
CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES public.conversations(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES public.profiles(id) NOT NULL,
  content TEXT, -- Text message or caption
  move_san TEXT, -- 'Nf3' if this message contains a move
  fen_state TEXT, -- The board state after this move
  is_puzzle_battle BOOLEAN DEFAULT false,
  puzzle_score INTEGER,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE public.conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.conversation_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see their conversations" ON public.conversations FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.conversation_participants cp WHERE cp.conversation_id = id AND cp.user_id = auth.uid())
);
CREATE POLICY "Users see conversation members" ON public.conversation_participants FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.conversation_participants cp WHERE cp.conversation_id = conversation_id AND cp.user_id = auth.uid())
);
CREATE POLICY "Users see messages in their chats" ON public.messages FOR SELECT USING (
  EXISTS (SELECT 1 FROM public.conversation_participants cp WHERE cp.conversation_id = conversation_id AND cp.user_id = auth.uid())
);
CREATE POLICY "Users send messages in their chats" ON public.messages FOR INSERT WITH CHECK (
  auth.uid() = sender_id AND
  EXISTS (SELECT 1 FROM public.conversation_participants cp WHERE cp.conversation_id = conversation_id AND cp.user_id = auth.uid())
);
