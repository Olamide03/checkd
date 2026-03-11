export default function Home() {
  return (
    <div className="min-h-screen bg-[#1A1A2E] text-white flex flex-col">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <span className="text-2xl font-bold tracking-tight">
          CHECKD
        </span>
        <div className="flex items-center gap-4">
          <button className="text-white/60 hover:text-white transition text-sm">
            Log in
          </button>
          <button className="bg-[#C9A84C] text-black font-semibold px-5 py-2 rounded-full text-sm hover:bg-[#e0bb5a] transition">
            Sign up free
          </button>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex flex-col items-center justify-center text-center flex-1 px-6 py-24 gap-8">
        
        <div className="bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#C9A84C] text-sm font-medium px-4 py-1.5 rounded-full">
          Your free AI chess coach
        </div>

        <h1 className="text-6xl font-black tracking-tight max-w-3xl leading-tight">
          Chess. Social.{" "}
          <span className="text-[#C9A84C]">Finally.</span>
        </h1>

        <p className="text-white/50 text-xl max-w-xl leading-relaxed">
          Analyze your games, get AI coaching in plain English, 
          build your repertoire, and share your best moments — 
          all in one place.
        </p>

        <div className="flex items-center gap-4 mt-2">
          <button className="bg-[#C9A84C] text-black font-bold px-8 py-3.5 rounded-full text-base hover:bg-[#e0bb5a] transition">
            Get started free
          </button>
          <button className="border border-white/20 text-white px-8 py-3.5 rounded-full text-base hover:bg-white/5 transition">
            See how it works
          </button>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-12 mt-8 text-center">
          <div>
            <div className="text-3xl font-bold text-white">28</div>
            <div className="text-white/40 text-sm mt-1">Openings</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div>
            <div className="text-3xl font-bold text-white">644</div>
            <div className="text-white/40 text-sm mt-1">Variations</div>
          </div>
          <div className="w-px h-10 bg-white/10" />
          <div>
            <div className="text-3xl font-bold text-white">Free</div>
            <div className="text-white/40 text-sm mt-1">Always</div>
          </div>
        </div>
      </main>

      {/* Features */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border-t border-white/10">
        {[
          { icon: "♟", label: "Social Feed", desc: "TikTok for chess games" },
          { icon: "🧠", label: "AI Coach", desc: "Plain English coaching" },
          { icon: "📚", label: "Repertoire", desc: "Build and share openings" },
          { icon: "💬", label: "Chess iMessage", desc: "Play over chat async" },
        ].map((f) => (
          <div key={f.label} className="bg-[#1A1A2E] p-8 flex flex-col gap-3 hover:bg-[#16213E] transition">
            <span className="text-3xl">{f.icon}</span>
            <div className="font-bold text-white">{f.label}</div>
            <div className="text-white/40 text-sm">{f.desc}</div>
          </div>
        ))}
      </section>

    </div>
  );
}