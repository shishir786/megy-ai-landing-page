"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Reservation() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLDivElement>;

  return (
    <section ref={sectionRef} className="py-40 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <div className="bg-gradient-to-b from-white/[0.03] to-transparent rounded-[5rem] p-8 md:p-12 lg:p-24 border border-white/5 text-center relative overflow-hidden backdrop-blur-sm reveal">
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-primary/10 rounded-full blur-[120px]"></div>
          <div className="relative z-10 space-y-8 lg:space-y-16">
            <div className="space-y-6 reveal reveal-delay-200">
              <h2 className="font-display text-3xl md:text-6xl lg:text-7xl text-white font-bold italic">
                Enter the Constellation
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed text-xl">
                The physical Energy Card represents a finite gate. Secure your
                place in the Founding 1,000 before the window closes forever.
              </p>
            </div>
            <form className="flex flex-col md:flex-row gap-6 max-w-2xl mx-auto p-2 rounded-[4rem] ultra-glass border border-white/10 reveal reveal-delay-300">
              <input
                className="flex-grow bg-transparent border-none rounded-full px-10 py-5 text-white placeholder:text-slate-600 focus:ring-0 text-sm tracking-widest font-bold outline-none"
                placeholder="RESERVE WITH EMAIL"
                required
                type="email"
              />
              <button
                className="bg-gold-gradient text-black px-12 py-5 rounded-full font-black text-[11px] uppercase tracking-[0.3em] hover:scale-105 transition-all shadow-[0_0_40px_rgba(212,175,55,0.3)] cursor-pointer"
                type="submit"
              >
                Secure Access
              </button>
            </form>
            <div className="flex flex-col items-center gap-4 reveal reveal-delay-400">
              <p className="text-[11px] uppercase tracking-[0.6em] text-slate-500 font-black">
                94% Capacity Reached
              </p>
              <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[94%] h-full bg-gold-gradient"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
