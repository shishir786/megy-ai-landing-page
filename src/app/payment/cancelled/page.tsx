"use client";

import Link from "next/link";
import { Starfield } from "@/components/background/Starfield";

export default function PaymentCancelledPage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950 text-white">
      <Starfield />

      <div className="relative z-10 p-8 max-w-md w-full text-center">
        {/* Glow Effect behind card */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="ultra-glass rounded-3xl p-10 border border-red-500/20 shadow-[0_0_50px_rgba(239,68,68,0.1)] relative overflow-hidden animate-in zoom-in-95 duration-500">

          {/* Animated Warning Icon */}
          <div className="w-24 h-24 mx-auto mb-8 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-red-500/10 rounded-full animate-pulse duration-[2000ms]"></div>
            <div className="relative z-10 bg-gradient-to-br from-red-500/20 to-red-500/10 border border-red-500/50 rounded-full p-5 shadow-xl backdrop-blur-md">
              <svg
                className="w-10 h-10 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>

          <h1 className="text-3xl font-display italic text-white mb-2">
            Payment Cancelled
          </h1>

          <p className="text-slate-400 mb-8 leading-relaxed">
            The transaction was not completed. No charges were made to your account.
          </p>

          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="block w-full bg-white/10 border border-white/10 text-white px-6 py-4 rounded-xl font-bold text-sm hover:bg-white/20 transition-all uppercase tracking-wider"
            >
              Try Again
            </Link>

            <Link
              href="/"
              className="block w-full text-slate-500 px-6 py-2 rounded-xl text-xs hover:text-white transition-all uppercase tracking-wider font-bold"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
