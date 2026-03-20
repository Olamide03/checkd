import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col selection:bg-yellow-400 selection:text-black">
      {/* Navbar */}
      <nav className="border-b border-white/10 px-6 py-5 flex items-center justify-between sticky top-0 bg-[#0a0a0f]/80 backdrop-blur-md z-50">
        <div className="text-2xl font-black tracking-tighter">CHECKD</div>
        <div className="flex gap-4 items-center">
          <Link href="/login" className="text-sm font-semibold text-white/70 hover:text-white transition">
            Log In
          </Link>
          <Link href="/signup" className="text-sm font-bold bg-white text-black px-4 py-2 rounded-full hover:scale-105 transition-transform">
            Sign Up
          </Link>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 md:py-32 max-w-5xl mx-auto w-full">
        {/* Banner */}
        <div className="inline-flex items-center gap-2 bg-yellow-400/10 text-yellow-400 text-xs font-bold px-4 py-1.5 rounded-full mb-8 border border-yellow-400/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
          </span>
          The Chess Social Platform
        </div>

        {/* Hero Section */}
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-[0.9] text-transparent bg-clip-text bg-gradient-to-br from-white via-white/90 to-white/40">
          Analyze. Build.<br />Share. Play.
        </h1>
        
        <p className="text-xl md:text-2xl text-white/50 max-w-2xl mb-12 font-medium leading-relaxed">
          The chess platform that doesn't exist yet. Get instant <span className="text-white">AI coaching</span>, swipe through brilliant games, and build your repertoire.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-sm sm:max-w-none">
          <Link href="/signup" className="text-lg font-bold bg-yellow-400 text-black px-8 py-4 rounded-2xl hover:bg-yellow-300 transition-colors shadow-[0_0_40px_-10px_rgba(250,204,21,0.5)]">
            Join for Free
          </Link>
          <Link href="#features" className="text-lg font-bold bg-white/5 border border-white/10 text-white px-8 py-4 rounded-2xl hover:bg-white/10 transition-colors">
            See Features
          </Link>
        </div>

        {/* Feature Grid */}
        <div id="features" className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-32 text-left">
          
          <FeatureCard 
            icon="📱"
            title="The Feed"
            description="A full-screen vertical scroll of posted games. Swipe through brilliant moves like TikTok. Double tap to like, save, and share."
            href="/feed"
          />
          
          <FeatureCard 
            icon="🧠"
            title="AI Coach"
            description="Our Stockfish-powered AI explains your blunders in plain English. No more guessing why a move was bad."
            href="/analyze"
          />
          
          <FeatureCard 
            icon="📚"
            title="Repertoires"
            description="Build, extend, and publish opening repertoires. Follow other players' lines and fork them into your own prep."
            href="/repertoire"
          />
          
          <FeatureCard 
            icon="💬"
            title="Chess iMessage"
            description="Play full games and puzzle battles inside your chat threads. Async, casual, and zero pressure."
            href="/messages"
          />
          
          <FeatureCard 
            icon="⚡"
            title="Puzzle Battles"
            description="Solve themed puzzle packs simultaneously. Who's faster? The ultimate head-to-head test."
            href="/puzzles"
          />
          
          <FeatureCard 
            icon="⚔️"
            title="Head to Head"
            description="Search any two usernames and see their full rivalry breakdown: games, win rates, and longest streaks."
            href="/head-to-head"
          />

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 text-center text-white/30 text-sm font-medium">
        <p>CHECKD © 2026. The chess platform that doesn't exist yet.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, href }: { icon: string; title: string; description: string, href: string }) {
  return (
    <Link href={href} className="bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-colors group block">
      <div className="text-4xl mb-6 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:bg-yellow-400/10 group-hover:border-yellow-400/20 transition-all">
        {icon}
      </div>
      <h3 className="text-2xl font-bold mb-3 group-hover:text-yellow-400 transition-colors">{title}</h3>
      <p className="text-white/50 leading-relaxed font-medium">
        {description}
      </p>
    </Link>
  );
}