"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Referral() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLDivElement>;

  return (
    <section
      ref={sectionRef}
      className="py-40 relative bg-transparent border-y border-white/[0.03]"
      id="referral"
    >
      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <div className="text-center mb-24 reveal">
          <h2 className="font-display text-6xl text-white mb-6 italic">
            The Path of Abundance
          </h2>
          <p className="text-slate-500 uppercase tracking-[0.4em] text-[11px] font-black">
            Celestial Referral Architecture
          </p>
        </div>
        <div className="grid lg:grid-cols-3 gap-12 relative">
          <div className="hidden lg:block absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent reveal"></div>
          <div className="relative z-10 group ultra-glass p-10 rounded-[3rem] border border-white/5 hover:border-primary/20 transition-all reveal reveal-delay-100">
            <div className="w-20 h-20 rounded-[1.5rem] bg-background-dark/80 border border-primary/30 flex items-center justify-center mb-10 group-hover:-translate-y-2 transition-transform duration-500 mx-auto">
              <span className="material-symbols-outlined text-primary !text-3xl">
                share_reviews
              </span>
            </div>
            <div className="text-center space-y-4">
              <h4 className="font-display text-3xl text-white italic">
                01. Share Signature
              </h4>
              <p className="text-slate-500 text-base leading-relaxed font-light">
                Extend your unique digital frequency to those who seek deeper
                cosmic alignment.
              </p>
            </div>
          </div>
          <div className="relative z-10 group ultra-glass p-10 rounded-[3rem] border border-white/5 hover:border-primary/20 transition-all reveal reveal-delay-200">
            <div className="w-20 h-20 rounded-[1.5rem] bg-background-dark/80 border border-primary/30 flex items-center justify-center mb-10 group-hover:-translate-y-2 transition-transform duration-500 mx-auto">
              <span className="material-symbols-outlined text-primary !text-3xl">
                diversity_3
              </span>
            </div>
            <div className="text-center space-y-4">
              <h4 className="font-display text-3xl text-white italic">
                02. Align Souls
              </h4>
              <p className="text-slate-500 text-base leading-relaxed font-light">
                Watch as your network integrates into the Astra core through
                your portal.
              </p>
            </div>
          </div>
          <div className="relative z-10 group ultra-glass p-10 rounded-[3rem] border border-white/5 hover:border-primary/20 transition-all reveal reveal-delay-300">
            <div className="w-20 h-20 rounded-[1.5rem] bg-background-dark/80 border border-primary/30 flex items-center justify-center mb-10 group-hover:-translate-y-2 transition-transform duration-500 mx-auto">
              <span className="material-symbols-outlined text-primary !text-3xl">
                account_balance
              </span>
            </div>
            <div className="text-center space-y-4">
              <h4 className="font-display text-3xl text-white italic">
                03. Claim Wealth
              </h4>
              <p className="text-slate-500 text-base leading-relaxed font-light">
                Automatic reimbursement and eternal commissions flow to your
                secure vault.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
