"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Footer() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLDivElement>;

  return (
    <footer ref={sectionRef} className="py-24 border-t border-white/[0.05] relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 reveal">
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl font-light">
                auto_awesome
              </span>
              <span className="font-display text-2xl tracking-[0.25em] text-white font-bold uppercase">
                Megy AI
              </span>
            </div>
            <p className="text-slate-500 text-xs tracking-widest uppercase font-bold pl-1">
              Megy AI v4.0
            </p>
          </div>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">
            <a href="#" className="hover:text-primary transition-colors">
              Manifesto
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Eternity
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Megy AI Contact
            </a>
          </div>
          <div className="text-slate-600 text-[10px] font-mono">
            © 2024 PRECISION • DIVINITY • MEGY AI
          </div>
        </div>
      </div>
    </footer>
  );
}
