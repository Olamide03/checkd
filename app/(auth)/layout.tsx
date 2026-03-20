import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col">
      <nav className="p-6">
        <Link href="/" className="text-2xl font-black tracking-tighter hover:text-white/80 transition">
          CHECKD
        </Link>
      </nav>
      <main className="flex-1 flex items-center justify-center p-6">
        {children}
      </main>
    </div>
  );
}
