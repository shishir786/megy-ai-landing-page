"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export function FoundingMember() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLDivElement>;

  return (
    <section ref={sectionRef} className="py-20 relative bg-transparent">
      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <div className="max-w-8xl mx-auto rounded-[3rem] bg-[#0B1221] border border-white/5 p-8 md:p-12 lg:p-20 flex flex-col lg:flex-row items-center gap-12 lg:gap-24 relative overflow-hidden reveal">
          {/* Subtle noise/texture overlay if needed */}
          <div className="absolute inset-0 opacity-20 mix-blend-soft-light pointer-events-none" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}></div>

          {/* Left Side: Price */}
          <div className="flex-shrink-0 text-center lg:text-right space-y-4">
            <h2 className="text-7xl lg:text-8xl text-gold-gradient font-serif tracking-tight">
              €400
            </h2>
            <p className="text-slate-500 uppercase tracking-[0.2em] text-sm font-bold">
              Founding Member Price
            </p>
          </div>

          {/* Vertical Divider (Hidden on mobile) */}
          <div className="hidden lg:block w-px h-40 bg-white/50"></div>
          {/* Horizontal Divider (Visible on mobile) */}
          <div className="lg:hidden w-24 h-px bg-white/10"></div>

          {/* Right Side: Benefits */}
          <div className="flex flex-col gap-8 flex-grow">
            {/* Item 1 */}
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#eca400] flex items-center justify-center text-[#0B1221] font-bold text-lg">
                1
              </div>
              <p className="text-slate-300 text-lg font-light leading-relaxed pt-1">
                Invite friends using your unique referral link.
              </p>
            </div>

            {/* Item 2 */}
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#eca400] flex items-center justify-center text-[#0B1221] font-bold text-lg">
                10
              </div>
              <p className="text-slate-300 text-lg font-light leading-relaxed pt-1">
                Reach 10 referrals and get your <span className="font-bold text-white">€400 fully refunded</span>.
              </p>
            </div>

            {/* Item 3 */}
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#eca400] flex items-center justify-center text-[#0B1221] font-bold text-lg">
                <span className="material-symbols-outlined !text-xl font-bold">all_inclusive</span>
              </div>
              <p className="text-slate-300 text-lg font-light leading-relaxed pt-1">
                After 10 referrals, earn <span className="font-bold text-white">5% commission</span> on every single purchase they make for life.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
