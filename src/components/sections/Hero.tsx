"use client";

import { useEffect, useRef, useState } from "react";
import { useClaim } from "@/contexts/ClaimContext";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import apiClient from "@/services/api";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const { openClaimModal, isLoading: isClaiming } = useClaim();
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  const [remaining, setRemaining] = useState<number>(942);
  const [total, setTotal] = useState<number>(1000);

  useEffect(() => {
    const fetchRemainingCards = async () => {
      try {
        const response = await apiClient.get("/payments/energy-card/remaining");
        if (response.data?.success && response.data?.data) {
          setRemaining(response.data.data.remaining);
          setTotal(response.data.data.total);
        }
      } catch (error) {
        console.error("Failed to fetch remaining energy cards:", error);
      }
    };
    fetchRemainingCards();
  }, []);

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
              <h1 className="font-display text-4xl md:text-6xl lg:text-[5.5rem] mb-10 text-white leading-[0.9] font-medium tracking-tighter uppercase">
                The First 1000 <br />
                <span className="text-gold-gradient font-black italic">
                  MEGY AI Founders
                </span>
              </h1>
              <div className="max-w-xl mb-8 space-y-3">
                <p className="text-xl text-primary font-bold tracking-wide">
                  Founder package includes:
                </p>
                <ul className="text-slate-300 text-lg space-y-2 font-medium">
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(212,175,55,0.6)]"></span>
                    Founding Equity Share
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(212,175,55,0.6)]"></span>
                    Lifetime access to MEGY AI
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(212,175,55,0.6)]"></span>
                    Exclusive founder status
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(212,175,55,0.6)]"></span>
                    Access to all future AI features
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(212,175,55,0.6)]"></span>
                    Try Megy AI free for first 5 days
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(212,175,55,0.6)]"></span>
                    AI Analyze Your Pet
                  </li>
                </ul>
              </div>
              <p className="max-w-xl text-sm text-slate-500 mb-12 italic border-l-2 border-primary/30 pl-4">
                After the first 1000 founders the platform will switch to
                monthly subscriptions only.
              </p>

              <div className="mb-8">
                <div className="inline-flex flex-col">
                  <span className="text-slate-400 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">
                    Limited Early Entry
                  </span>
                  <span className="text-white text-2xl font-black tracking-widest">
                    FOUNDER PRICE:{" "}
                    <span className="text-primary italic">€400</span>
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-8 items-center">
                <button
                  onClick={() =>
                    isLoggedIn ? openClaimModal() : router.push("/login")
                  }
                  disabled={isClaiming}
                  className="bg-gold-gradient text-black px-14 py-6 rounded-full font-extrabold text-sm hover:shadow-[0_0_80px_rgba(212,175,55,0.5)] transition-all transform hover:-translate-y-1 uppercase tracking-[0.25em] cursor-pointer relative z-30 disabled:opacity-70 disabled:cursor-not-allowed w-full sm:w-auto text-center"
                >
                  {isClaiming ? "Processing..." : "Claim Your Artifact"}
                </button>
                <div className="flex flex-col items-center sm:items-start">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-bold mb-1">
                    Availability status
                  </span>
                  <span className="text-white text-sm font-bold tracking-widest">
                    {remaining} / {total} LEFT
                  </span>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative flex justify-center py-10 lg:py-0 px-4 md:px-0">
              <div className="absolute w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-primary/10 rounded-full blur-[100px] md:blur-[140px] -z-10"></div>
              <div className="card-container-3d scale-90 sm:scale-100">
                <div className="radiant-border-glow"></div>
                <div className="card-inner-3d">
                  {/* FRONT SIDE */}
                  <div className="card-face card-front p-0">
                    <div className="absolute top-4 sm:top-6 right-4 sm:right-6 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-md border border-primary/40 z-20"></div>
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
