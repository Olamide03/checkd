import Link from 'next/link';
import { FeedProvider } from '@/lib/context/FeedContext';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FeedProvider>
      <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col md:flex-row">
        {/* Mobile Top Bar (Optional if you want to match IG style, often standard app shell) */}
        <div className="md:hidden border-b border-white/10 px-4 py-3 sticky top-0 bg-[#0a0a0f]/80 backdrop-blur-md z-40 flex items-center justify-between">
          <span className="font-black text-xl tracking-tighter">CHECKD</span>
          <div className="flex gap-4 text-xl">
            <Link href="#" aria-label="Notifications">🔔</Link>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 pb-16 md:pb-0 md:ml-20 lg:ml-64 bg-black relative">
          {children}
        </main>

        {/* Side Nav for Desktop / Bottom Nav for Mobile */}
        <nav className="fixed bottom-0 w-full md:w-20 lg:w-64 md:h-screen md:left-0 border-t md:border-t-0 md:border-r border-white/10 bg-[#0a0a0f]/90 backdrop-blur-md z-50 flex md:flex-col items-center lg:items-start justify-around md:justify-start py-3 px-6 md:py-8 lg:px-8 md:gap-8">
          <Link href="/feed" className="hidden lg:block font-black text-2xl tracking-tighter mb-8 hover:text-white/80 transition">
            CHECKD
          </Link>
          <Link href="/feed" className="hidden md:block lg:hidden font-black text-xl tracking-tighter mb-8 hover:text-white/80 transition text-center w-full">
            C
          </Link>
          
          <NavItem href="/feed" icon="📱" label="Feed" />
          <NavItem href="/messages" icon="💬" label="Messages" />
          <NavItem href="/discover" icon="🔍" label="Discover" />
          <NavItem href="/profile" icon="👤" label="Profile" />
          <NavItem href="/repertoire" icon="📚" label="Repertoire" />
          <NavItem href="/analyze" icon="🧠" label="Analyze" />
          <NavItem href="/puzzles" icon="⚡" label="Puzzles" />
          <NavItem href="/head-to-head" icon="⚔️" label="Head to Head" />
        </nav>
      </div>
    </FeedProvider>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: string; label: string }) {
  return (
    <Link href={href} className="group flex items-center gap-4 text-white hover:text-yellow-400 transition-colors">
      <div className="text-2xl lg:text-3xl group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <span className="hidden lg:block font-bold text-lg">{label}</span>
    </Link>
  );
}
