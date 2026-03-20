import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="w-full max-w-md bg-white/5 border border-white/10 rounded-3xl p-8 shadow-2xl">
      <h1 className="text-3xl font-black mb-2 text-center">Welcome Back</h1>
      <p className="text-white/50 text-center mb-8">Log in to CHECKD to access your feed and games.</p>
      
      <div className="space-y-4">
        <button className="w-full bg-white text-black font-bold py-3.5 rounded-xl hover:bg-white/90 transition flex items-center justify-center gap-2">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>
        
        <div className="relative flex items-center py-4">
          <div className="flex-grow border-t border-white/10"></div>
          <span className="flex-shrink-0 mx-4 text-white/30 text-sm font-medium">or</span>
          <div className="flex-grow border-t border-white/10"></div>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-white/70 mb-1.5">Email</label>
            <input 
              type="email" 
              placeholder="you@example.com"
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-yellow-400/50 transition"
            />
          </div>
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-semibold text-white/70">Password</label>
              <Link href="#" className="text-sm text-yellow-400 hover:text-yellow-300">Forgot?</Link>
            </div>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 focus:outline-none focus:border-yellow-400/50 transition"
            />
          </div>
          <button 
            type="button"
            className="w-full bg-yellow-400 text-black font-bold py-3.5 rounded-xl hover:bg-yellow-300 transition mt-2 flex items-center justify-center"
          >
            Log In
          </button>
        </form>
      </div>

      <p className="text-center text-sm text-white/50 mt-8 font-medium">
        Don&apos;t have an account? <Link href="/signup" className="text-yellow-400 hover:text-yellow-300 transition">Sign Up</Link>
      </p>
    </div>
  );
}
