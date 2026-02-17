"use client";

import Link from "next/link";
import { Starfield } from "@/components/background/Starfield";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { Suspense } from "react";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const [sessionId, setSessionId] = useState<string | null>(null);

  useEffect(() => {
    // In a real app, you might verifying the session ID with the backend here
    const id = searchParams.get("session_id");
    if (id) setSessionId(id);
  }, [searchParams]);

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-zinc-950 text-white">
      <Starfield />

      <div className="relative z-10 p-8 max-w-md w-full text-center">
        {/* Glow Effect behind card */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-500/20 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="ultra-glass rounded-3xl p-10 border border-green-500/20 shadow-[0_0_50px_rgba(34,197,94,0.1)] relative overflow-hidden animate-in zoom-in-95 duration-500">

          {/* Animated Success Icon */}
          <div className="w-24 h-24 mx-auto mb-8 relative flex items-center justify-center">
            <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping opacity-75 duration-[3000ms]"></div>
            <div className="absolute inset-0 bg-green-500/10 rounded-full animate-pulse duration-[2000ms]"></div>
            <div className="relative z-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full p-5 shadow-xl">
              <svg
                className="w-10 h-10 text-black font-bold"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="3"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
          </div>

          <h1 className="text-3xl font-display italic text-white mb-2">
            Payment Successful
          </h1>

          <p className="text-slate-400 mb-8 leading-relaxed">
            Your Source Energy Card has been secured. Welcome to the inner circle.
          </p>

          <div className="space-y-4">
            <Link
              href="/"
              className="block w-full bg-gold-gradient text-black px-6 py-4 rounded-xl font-bold text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all transform hover:-translate-y-0.5 uppercase tracking-wider"
            >
              Return to Home
            </Link>

            {sessionId && (
              <p className="text-[10px] text-slate-600 font-mono mt-4 uppercase tracking-widest">
                ID: {sessionId.slice(0, 8)}...
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-zinc-950"></div>}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
