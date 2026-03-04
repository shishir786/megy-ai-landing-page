"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export function VideoIntro() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLDivElement>;

  return (
    <section
      ref={sectionRef}
      className="pb-32 relative bg-transparent overflow-hidden"
      id="how-to-use"
    >
      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:items-center gap-16 lg:gap-24">
          <div className="text-center lg:text-left reveal">
            <h2 className="font-display text-5xl md:text-6xl text-white font-light mb-6">
              Master the <br />
              <span className="italic font-normal text-gold-gradient">
                Astra Experience
              </span>
            </h2>
            <p className="text-slate-500 uppercase tracking-[0.4em] text-[10px] font-black">
              Walkthrough: Navigating the Digital Cosmos
            </p>
          </div>

          <div className="relative w-full max-w-md mx-auto lg:mx-0 reveal reveal-delay-200">
            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/20 rounded-full blur-[80px] pointer-events-none"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="ultra-glass rounded-3xl md:rounded-[3rem] p-2 md:p-4 border border-white/10 shadow-2xl relative overflow-hidden group">
              <div className="relative rounded-2xl md:rounded-[2.5rem] overflow-hidden aspect-[9/16] bg-black/40">
                <video
                  src="/intro.mp4"
                  className="w-full h-full object-cover"
                  controls
                  poster="/video-poster.jpg"
                >
                  Your browser does not support the video tag.
                </video>

                {/* Overlay glow */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 lg:mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 text-center reveal reveal-delay-400">
          <div className="space-y-3">
            <div className="text-primary font-display italic text-2xl">01</div>
            <p className="text-slate-400 text-sm font-light uppercase tracking-widest">Connect Identity</p>
          </div>
          <div className="space-y-3">
            <div className="text-primary font-display italic text-2xl">02</div>
            <p className="text-slate-400 text-sm font-light uppercase tracking-widest">Invoke the Oracle</p>
          </div>
          <div className="space-y-3">
            <div className="text-primary font-display italic text-2xl">03</div>
            <p className="text-slate-400 text-sm font-light uppercase tracking-widest">Manifest Reality</p>
          </div>
        </div>
      </div>
    </section>
  );
}
