"use client";

import Link from 'next/link';
import { Preferences } from '@/components/profile/Preferences';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-black text-white relative flex flex-col items-center">
      {/* Settings Header */}
      <div className="w-full max-w-2xl sticky top-0 z-30 bg-black/80 backdrop-blur-xl flex items-center gap-4 px-4 py-4 mb-4 border-b border-white/10">
        <Link href="/profile" className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
        <h1 className="text-xl font-bold">Settings</h1>
      </div>

      <div className="w-full max-w-2xl px-4 py-4 flex flex-col gap-8">
         {/* Preferences Component is reused here */}
         <Preferences />
         
         {/* Other Settings mocked */}
         <div className="bg-[#111116] border border-white/5 rounded-2xl p-5 sm:p-6 mb-8 text-red-500 hover:bg-red-500/10 cursor-pointer transition-colors text-center font-bold">
            Log Out
         </div>
      </div>
    </div>
  );
}
