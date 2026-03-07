"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export function Footer() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLDivElement>;

  return (
    <footer ref={sectionRef} className="py-24 border-t border-white/[0.05] relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-16 md:gap-8 reveal">

          {/* Logo Section */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#F4D06F] text-2xl">
                auto_awesome
              </span>
              <span className="font-mono text-2xl tracking-[0.2em] text-white font-bold uppercase">
                MEGY AI
              </span>
            </div>
            <p className="text-slate-500 text-[10px] tracking-[0.3em] uppercase font-bold pl-1 font-mono">
              MEGY AI V4.0
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-row gap-x-12 gap-y-6 md:gap-8 lg:gap-12 text-[10px] uppercase tracking-[0.25em] text-slate-500 font-bold font-mono text-center md:text-left">
            <a href="/about-us" className="hover:text-primary transition-colors whitespace-nowrap">
              About Megy AI
            </a>
            <a href="/privacy-policy" className="hover:text-primary transition-colors whitespace-nowrap">
              Privacy Policy
            </a>
            <a href="/terms-conditions" className="hover:text-primary transition-colors whitespace-nowrap">
              Terms of Eternity
            </a>
            <a href="/contact" className="hover:text-primary transition-colors whitespace-nowrap">
              Megy AI Contact
            </a>
          </div>

          {/* Copyright */}
          <div className="text-slate-600 text-[10px] font-mono tracking-widest uppercase text-center md:text-right">
            © 2024 PRECISION • DIVINITY • MEGY AI
          </div>
        </div>

        {/* Floating 'N' Logo (Bottom Left) */}
        <div className="absolute bottom-8 left-8 hidden xl:flex items-center justify-center w-10 h-10 rounded-full border border-white/10 bg-white/5 text-slate-500 font-mono text-xs">
            N
        </div>
      </div>
    </footer>
  );
}
