"use client";

import { useEffect, useRef, useState } from "react";
import { useClaim } from "@/contexts/ClaimContext";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { openClaimModal, isLoading: isClaiming } = useClaim();
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const hero = heroRef.current;
      const glow = glowRef.current;

      if (hero && glow) {
        const rect = hero.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glow.style.left = `${x}px`;
        glow.style.top = `${y}px`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
    <header
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-24"
      id="hero-section"
    >
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          ref={glowRef}
          className="light-leak-follower pointer-events-none"
          id="mouse-glow"
          style={{ top: "50%", left: "50%" }}
        ></div>
      </div>
      <div className="container mx-auto px-8 lg:pr-0 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
          <div className="lg:w-1/2 text-left relative z-30">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full ultra-glass mb-10 border-primary/20">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse shadow-[0_0_12px_rgba(212,175,55,1)]"></span>
              <span className="text-[11px] text-primary uppercase tracking-[0.3em] font-extrabold">
                Founding 1,000 Edition
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl lg:text-[8rem] mb-10 text-white leading-[0.9] font-medium tracking-tighter">
              Celestial <br />
              <span className="text-gold-gradient font-black italic">
                Authority
              </span>
            </h1>
            <p className="max-w-xl text-xl text-slate-400 mb-14 leading-relaxed font-light tracking-wide">
              The physical manifestation of the digital cosmos. An ultra-rare
              titanium artifact granting eternal access to the Astra Intelligence
              ecosystem.
            </p>
            <div className="flex flex-col sm:flex-row gap-8 items-center">
              <button
                onClick={() => isLoggedIn ? openClaimModal() : router.push("/login")}
                disabled={isClaiming}
                className="bg-gold-gradient text-black px-14 py-6 rounded-full font-extrabold text-sm hover:shadow-[0_0_80px_rgba(212,175,55,0.5)] transition-all transform hover:-translate-y-1 uppercase tracking-[0.25em] cursor-pointer relative z-30 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isClaiming ? "Processing..." : "Claim Your Artifact — €400"}
              </button>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold mb-1">
                  Available Globally
                </span>
                <span className="text-white text-sm font-bold tracking-widest">
                  942 / 1000 LEFT
                </span>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 relative flex justify-center py-10 lg:py-0">
            <div className="absolute w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-primary/10 rounded-full blur-[100px] md:blur-[140px] -z-10"></div>
            <div className="card-container-3d">
              <div className="radiant-border-glow"></div>
              <div className="card-inner-3d">
                {/* FRONT SIDE */}
                <div className="card-face card-front p-0">
                  <img
                    src="/cardFront.jpeg"
                    alt="Astra Artifact Front"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* BACK SIDE */}
                <div className="card-face card-back p-0">
                  <img
                    src="/cardBack.jpeg"
                    alt="Astra Artifact Back"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
    </>
  );
}
