"use client";

import { useState } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { BiLogoPlayStore } from "react-icons/bi";
import { FaApple } from "react-icons/fa";
import { IoClose, IoRocketOutline } from "react-icons/io5";

export function AppDownload() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLDivElement>;
  const [showComingSoon, setShowComingSoon] = useState(false);

  return (
    <section ref={sectionRef} className="py-20 relative bg-transparent">
      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <div className="max-w-8xl mx-auto rounded-[3rem] ultra-glass border border-white/5 p-8 lg:p-12 text-center relative overflow-hidden reveal">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-50"></div>

            {/* --- Astro Graphics --- */}
            {/* Left Orbital Ring */}
            <div className="absolute -top-20 -left-20 w-64 h-64 border border-primary/10 rounded-full animate-rotate-slow pointer-events-none"></div>
            <div className="absolute -top-10 -left-10 w-40 h-40 border border-primary/20 rounded-full animate-rotate-reverse pointer-events-none"></div>

            {/* Right Constellation */}
            <div className="absolute top-10 right-10 pointer-events-none opacity-30">
                <svg width="100" height="100" viewBox="0 0 100 100" className="text-primary">
                    <circle cx="20" cy="20" r="2" fill="currentColor" />
                    <circle cx="50" cy="40" r="2" fill="currentColor" />
                    <circle cx="80" cy="20" r="2" fill="currentColor" />
                    <circle cx="60" cy="70" r="2" fill="currentColor" />
                    <line x1="20" y1="20" x2="50" y2="40" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="50" y1="40" x2="80" y2="20" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="50" y1="40" x2="60" y2="70" stroke="currentColor" strokeWidth="0.5" />
                </svg>
            </div>

            {/* Floating Phone Outline (Right Bottom) */}
            <div className="absolute -bottom-10 -right-10 opacity-5 rotate-12 pointer-events-none">
                <svg width="200" height="400" viewBox="0 0 200 400" fill="none" stroke="currentColor" className="text-white">
                    <rect x="10" y="10" width="180" height="380" rx="30" strokeWidth="2" />
                    <rect x="20" y="20" width="160" height="360" rx="20" strokeWidth="1" />
                    <circle cx="100" cy="350" r="15" strokeWidth="1" />
                </svg>
            </div>

            {/* Random Stars */}
            <div className="absolute top-1/4 left-1/4 text-primary opacity-40 text-xs animate-pulse">✦</div>
            <div className="absolute bottom-1/3 right-1/3 text-primary opacity-30 text-[10px] animate-pulse delay-100">✧</div>
            <div className="absolute top-10 left-1/2 text-primary opacity-20 text-sm">.</div>
            {/* ------------------ */}

            <h2 className="font-display text-4xl text-white mb-6 relative z-10">
                The Constellation in Your Pocket
            </h2>
            <p className="text-slate-400 text-lg font-light mb-5 relative z-10">
                Access your neural natal charts and daily rituals anywhere.
            </p>
            <p className="text-slate-400 text-lg font-light mb-5 relative z-10">
                Try Megy AI free for first 5 days.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
                <button onClick={() => setShowComingSoon(true)} className="flex items-center gap-3 bg-[#0B1221] border border-white/10 hover:border-primary/40 px-6 py-3 rounded-xl transition-all hover:-translate-y-1 group">
                    <FaApple className="text-3xl text-slate-300 group-hover:text-white transition-colors" />
                    <div className="text-left">
                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Download on the</div>
                        <div className="text-white font-bold text-sm">App Store</div>
                    </div>
                </button>
                <button onClick={() => setShowComingSoon(true)} className="flex items-center gap-3 bg-[#0B1221] border border-white/10 hover:border-primary/40 px-6 py-3 rounded-xl transition-all hover:-translate-y-1 group">
                    <BiLogoPlayStore className="text-3xl text-slate-300 group-hover:text-white transition-colors" />
                    <div className="text-left">
                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Get it on</div>
                        <div className="text-white font-bold text-sm">Google Play</div>
                    </div>
                </button>
            </div>
        </div>
      </div>

      {/* Coming Soon Modal */}
      {showComingSoon && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setShowComingSoon(false)}
        >
          <div
            className="relative w-full max-w-sm bg-zinc-900 rounded-2xl p-8 border border-white/10 overflow-hidden shadow-2xl text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Glow accent */}
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

            {/* Close button */}
            <button
              onClick={() => setShowComingSoon(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
              aria-label="Close"
            >
              <IoClose className="text-xl" />
            </button>

            <div className="flex justify-center mb-5">
              <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <IoRocketOutline className="text-3xl text-primary" />
              </div>
            </div>

            <h3 className="text-xl font-display italic text-white mb-2">Application Not Launched Yet</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our mobile app is currently under development. Stay tuned — we&apos;ll notify you as soon as it&apos;s live!
            </p>

            <button
              onClick={() => setShowComingSoon(false)}
              className="mt-6 w-full bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/40 text-primary px-4 py-3 rounded-xl font-bold text-sm transition-all uppercase tracking-wider"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
