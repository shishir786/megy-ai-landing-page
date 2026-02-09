"use client";

import { useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Membership() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLDivElement>;

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const bentoCards = document.querySelectorAll(
        ".interactive-bento-card"
      ) as NodeListOf<HTMLElement>;

      bentoCards.forEach((card) => {
        const cardRect = card.getBoundingClientRect();
        const cardX = e.clientX - cardRect.left;
        const cardY = e.clientY - cardRect.top;
        card.style.setProperty("--x", `${cardX}px`);
        card.style.setProperty("--y", `${cardY}px`);
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-40 relative bg-transparent overflow-hidden"
      id="membership"
    >
      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <div className="mb-24 max-w-2xl reveal">
          <h2 className="font-display text-6xl md:text-7xl text-white font-light mb-8">
            Architects of the <br />
            <span className="italic font-normal text-gold-gradient">
              New Oracle
            </span>
          </h2>
          <p className="text-slate-500 uppercase tracking-[0.5em] text-[11px] font-black">
            Exclusive Founding Privileges
          </p>
        </div>
        <div className="bento-grid grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-7 ultra-glass rounded-4xl p-8 lg:p-16 flex flex-col justify-between group interactive-bento-card border-white/5 transition-all duration-700 reveal reveal-delay-100">
            <div className="card-glow"></div>
            <div className="border-glow"></div>
            <div className="relative z-10">
              <span className="material-symbols-outlined text-primary !text-5xl mb-10 font-light">
                all_inclusive
              </span>
              <h3 className="font-display text-5xl text-white mb-8">
                Lifetime <br />
                <span className="italic">Sovereignty</span>
              </h3>
              <p className="text-slate-400 leading-relaxed text-xl font-light max-w-md">
                No subscriptions. No tiers. Total and permanent access to the
                core Astra Intelligence engine and every future expansion,
                forever.
              </p>
            </div>
            <div className="absolute -bottom-12 -right-12 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-1000">
              <span className="material-symbols-outlined !text-[20rem]">
                flare
              </span>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 ultra-glass rounded-4xl p-8 lg:p-12 hover:bg-white/[0.03] transition-all border-white/5 group interactive-bento-card reveal reveal-delay-200">
            <div className="card-glow"></div>
            <div className="border-glow"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-primary/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary !text-3xl">
                  account_balance_wallet
                </span>
              </div>
              <h3 className="font-display text-3xl text-white mb-4 italic">
                The Refund Protocol
              </h3>
              <p className="text-slate-400 font-light leading-relaxed">
                Once 10 seekers join through your signature, your initial
                contribution is reimbursed in full. Access becomes your asset.
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 ultra-glass rounded-4xl p-8 lg:p-12 hover:bg-white/[0.03] transition-all border-white/5 group interactive-bento-card reveal reveal-delay-300">
            <div className="card-glow"></div>
            <div className="border-glow"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-primary/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary !text-3xl">
                  auto_graph
                </span>
              </div>
              <h3 className="font-display text-3xl text-white mb-4 italic">
                Perpetual Yield
              </h3>
              <p className="text-slate-400 font-light leading-relaxed">
                Beyond your 10th referral, receive a 5% commission on every soul
                that joins the constellation via your network.
              </p>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7 ultra-glass rounded-4xl p-8 lg:p-12 flex items-center justify-center border-white/5 group interactive-bento-card overflow-hidden reveal reveal-delay-400">
            <div className="card-glow"></div>
            <div className="border-glow"></div>
            <div className="grid grid-cols-3 gap-8 w-full text-center relative z-10">
              <div className="space-y-4">
                <span className="material-symbols-outlined text-primary !text-4xl">
                  storm
                </span>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">
                  AI Logic
                </p>
              </div>
              <div className="space-y-4 border-x border-white/5">
                <span className="material-symbols-outlined text-primary !text-4xl">
                  star_half
                </span>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">
                  Astrology
                </p>
              </div>
              <div className="space-y-4">
                <span className="material-symbols-outlined text-primary !text-4xl">
                  style
                </span>
                <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">
                  Tarot
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
