"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Ecosystem() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLDivElement>;

  return (
    <section ref={sectionRef} className="py-40 bg-transparent" id="ecosystem">
      <div className="mx-auto px-8 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          <div className="lg:w-1/2 space-y-16">
            <div className="space-y-8 reveal">
              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1]">
                Cosmic <br />
                <span className="italic font-normal text-gold-gradient">
                  Ecosystem
                </span>
              </h2>
              <p className="text-slate-400 text-xl leading-relaxed font-light max-w-xl">
                Synchronizing planetary shifts with advanced neural architectures
                to offer unprecedented clarity in an uncertain era.
              </p>
            </div>
            <div className="grid gap-12">
              <div className="flex gap-10 group interactive-bento-card p-6 rounded-3xl transition-all duration-500 border border-white/5 ultra-glass reveal reveal-delay-200">
                <div className="card-glow"></div>
                <div className="border-glow"></div>
                <div className="flex-shrink-0 w-px h-24 bg-gradient-to-b from-primary to-transparent relative z-10"></div>
                <div className="relative z-10">
                  <h4 className="text-white font-display text-2xl mb-4 italic">
                    Neural Natal Synthesis
                  </h4>
                  <p className="text-slate-500 text-base font-light leading-relaxed">
                    Advanced language models trained on global astrological
                    datasets for hyper-personalized AI Natal Charts.
                  </p>
                </div>
              </div>
              <div className="flex gap-10 group interactive-bento-card p-6 rounded-3xl transition-all duration-500 border border-white/5 ultra-glass reveal reveal-delay-300">
                <div className="card-glow"></div>
                <div className="border-glow"></div>
                <div className="flex-shrink-0 w-px h-24 bg-gradient-to-b from-primary/30 to-transparent relative z-10"></div>
                <div className="relative z-10">
                  <h4 className="text-white font-display text-2xl mb-4 italic">
                    Daily Tarot Rituals
                  </h4>
                  <p className="text-slate-500 text-base font-light leading-relaxed">
                    Computer vision models that interpret the visual energy of
                    physical cards in your unique spatial context.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="absolute -inset-20 bg-primary/5 rounded-full blur-[140px] reveal-delay-100 fade-in"></div>
            <div className="grid grid-cols-2 gap-8 items-start">
              <div className="rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] transform hover:-translate-y-6 transition-all duration-1000 reveal reveal-delay-200">
                <img
                  alt="Ethereal Tarot"
                  className="w-full grayscale hover:grayscale-0 transition-all duration-1000 scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKTqDi7BKcmjFzWhzxttcxLwGXV1Jj6Ki-XXOLGYi4UqFuS42CtyoOgHD_19eCjaGpwg-VZkjXl1tkqLOfjbay5lgcuYqS7WN6q3bJLHajTb7wAaxJNGOSIvmcCALxmd9RK-pF8eEnLxOTdaMEJaGZVHNZ4Xbip6pYci8pbpoukRlYSjHLWIKmlF_aRnSIYKuVQT_tw41YH-mnDIvp1gRuq2AiMol8QHDwJOZkfjpp01h_-nv4N6eTnHYWY6vIurwZxgjYbU6XqRg"
                />
              </div>
              <div className="rounded-[3rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] mt-24 transform hover:-translate-y-6 transition-all duration-1000 reveal reveal-delay-400">
                <img
                  alt="App Interface"
                  className="w-full grayscale hover:grayscale-0 transition-all duration-1000 scale-105"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD75Se6elljewJ8FltaPvPytVXXNQjfgAcekcS4Gdjwcw1fiaYHYPDf9SBxsQXh5m43uq0QVt9X7xQnLUbs_hRc-hKs6krhrtNlOY55jwfNXSOXnkYMYQDu2AxFd-uRqGUM_Y76kDjmnzxnJzurf8qElpfI7ShI4rldr0cCTzAoQMxCXhvvNcq_OGUVToLDaO06AG0M_bWs4Gt0GQGgooVt2GajBU17YSkclwSKT_--_gx2yoYxtov_5tH-JIQKak1PVeexVDMH9hk"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
