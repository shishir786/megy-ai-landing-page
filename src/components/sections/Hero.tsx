"use client";

import { useEffect, useRef, useState } from "react";
import { paymentService } from "@/services/paymentService";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [referralCode, setReferralCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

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

  const handleClaim = async () => {
    setIsLoading(true);
    setError("");
    try {
      const response = await paymentService.createEnergyCardSession(referralCode || undefined);
      if (response.url) {
        window.location.href = response.url;
      } else {
        setError("Failed to create payment session. Please try again.");
      }
    } catch (err: any) {
      console.error("Payment error:", err);
      setError(err.response?.data?.message || err.message || "Something went wrong.");
    } finally {
      setIsLoading(false);
    }
  };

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
                onClick={() => setIsModalOpen(true)}
                className="bg-gold-gradient text-black px-14 py-6 rounded-full font-extrabold text-sm hover:shadow-[0_0_80px_rgba(212,175,55,0.5)] transition-all transform hover:-translate-y-1 uppercase tracking-[0.25em] cursor-pointer relative z-30"
              >
                Claim Your Artifact — €400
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
          <div className="w-full lg:w-1/2 relative flex justify-center py-10 lg:py-0 lg:-mr-8">
            <div className="absolute w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-primary/10 rounded-full blur-[100px] md:blur-[140px] -z-10"></div>
            <div className="card-container-3d">
              <div className="radiant-border-glow"></div>
              <div className="card-inner-3d">
                {/* FRONT SIDE */}
                <div className="card-face card-front p-0 bg-gradient-to-br from-[#2a3f5f] via-[#1a2840] to-[#0f1a2e] rounded-[2rem]">
                  {/* Outer border frame - double line */}
                  <div className="absolute inset-3 rounded-[16px] border-2 border-primary/40"></div>
                  <div className="absolute inset-4 rounded-[14px] border border-primary/25"></div>

                  {/* Starfield background */}
                  <div className="absolute inset-0">
                    {[...Array(80)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute rounded-full bg-primary"
                        style={{
                          width: Math.random() > 0.8 ? '2px' : '1px',
                          height: Math.random() > 0.8 ? '2px' : '1px',
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          opacity: Math.random() * 0.6 + 0.2,
                        }}
                      />
                    ))}
                    {/* Bigger stars */}
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={`big-${i}`}
                        className="absolute"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                      >
                        <svg width="8" height="8" viewBox="0 0 8 8" className="text-primary/60">
                          <path d="M4 0 L4.5 3.5 L8 4 L4.5 4.5 L4 8 L3.5 4.5 L0 4 L3.5 3.5 Z" fill="currentColor" />
                        </svg>
                      </div>
                    ))}
                  </div>

                  <div className="relative h-full flex flex-col p-8">
                    {/* TOP ROW - Heart, Star, Arabic text */}
                    <div className="relative z-10 flex justify-between items-start mb-6">
                      {/* Left - Nested Hearts */}
                      <div className="relative w-16 h-16">
                        <svg viewBox="0 0 60 60" className="w-full h-full">
                          {/* Outer heart */}
                          <path d="M 30 50 C 10 35, 5 25, 5 18 C 5 10, 10 5, 17 5 C 22 5, 27 8, 30 13 C 33 8, 38 5, 43 5 C 50 5, 55 10, 55 18 C 55 25, 50 35, 30 50 Z"
                                fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.8" />
                          {/* Middle heart */}
                          <path d="M 30 42 C 15 30, 12 24, 12 19 C 12 14, 15 11, 19 11 C 23 11, 26 13, 30 17 C 34 13, 37 11, 41 11 C 45 11, 48 14, 48 19 C 48 24, 45 30, 30 42 Z"
                                fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.8" />
                          {/* Inner heart */}
                          <path d="M 30 34 C 20 25, 18 21, 18 18 C 18 15, 20 13, 23 13 C 26 13, 28 15, 30 18 C 32 15, 34 13, 37 13 C 40 13, 42 15, 42 18 C 42 21, 40 25, 30 34 Z"
                                fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.8" />
                        </svg>
                      </div>

                      {/* Center - 4-point star */}
                      <div>
                        <svg width="32" height="32" viewBox="0 0 32 32" className="text-primary">
                          <path d="M16 2 L17 15 L30 16 L17 17 L16 30 L15 17 L2 16 L15 15 Z" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.8" />
                          <circle cx="16" cy="16" r="3" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.8" />
                        </svg>
                      </div>

                      {/* Right - Arabic calligraphy (الحب - Love) */}
                      <div className="text-primary text-3xl font-bold" style={{ fontFamily: 'serif', direction: 'rtl' }}>
                        الحب
                      </div>
                    </div>

                    {/* LEFT COLUMN - Number and symbols */}
                    <div className="absolute left-8 top-32 flex flex-col items-start gap-4">
                      {/* Number 520741 */}
                      <div className="text-primary text-2xl font-bold tracking-wide">
                        520741
                      </div>

                      {/* Hashtag symbol */}
                      <div className="text-primary text-xl font-bold">
                        #
                      </div>

                      {/* Chinese/Japanese characters */}
                      <div className="flex flex-col text-primary text-lg font-light leading-tight" style={{ writingMode: 'vertical-rl' }}>
                        <span>生</span>
                        <span>命</span>
                      </div>

                      {/* Moon symbol */}
                      <div className="text-primary text-2xl mt-12">
                        ☽
                      </div>
                    </div>

                    {/* CENTER - Metatron's Cube */}
                    <div className="relative flex-1 flex items-center justify-center my-4">
                      <svg viewBox="0 0 320 320" className="w-80 h-80">
                        <defs>
                          <radialGradient id="centerGlow">
                            <stop offset="0%" stopColor="#FFD700" stopOpacity="1" />
                            <stop offset="30%" stopColor="#FFA500" stopOpacity="0.9" />
                            <stop offset="60%" stopColor="#FF8C00" stopOpacity="0.6" />
                            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.2" />
                          </radialGradient>
                        </defs>

                        {/* Large outer circle */}
                        <circle cx="160" cy="160" r="140" fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.5" />

                        {/* Metatron's Cube - Center circle */}
                        <circle cx="160" cy="160" r="12" fill="none" stroke="#D4AF37" strokeWidth="1.8" opacity="0.9" />

                        {/* Inner ring - 6 circles with star points */}
                        {[0, 60, 120, 180, 240, 300].map((angle) => {
                          const rad = (angle * Math.PI) / 180;
                          const radius = 45;
                          const x = 160 + radius * Math.cos(rad);
                          const y = 160 + radius * Math.sin(rad);
                          return (
                            <g key={`inner-${angle}`}>
                              {/* Line from center */}
                              <line x1="160" y1="160" x2={x} y2={y} stroke="#D4AF37" strokeWidth="1" opacity="0.6" />
                              {/* Circle */}
                              <circle cx={x} cy={y} r="12" fill="none" stroke="#D4AF37" strokeWidth="1.8" opacity="0.9" />
                              {/* Star burst inside circle */}
                              <g transform={`translate(${x}, ${y})`}>
                                <line x1="-6" y1="0" x2="6" y2="0" stroke="#D4AF37" strokeWidth="0.8" opacity="0.8" />
                                <line x1="0" y1="-6" x2="0" y2="6" stroke="#D4AF37" strokeWidth="0.8" opacity="0.8" />
                                <line x1="-4" y1="-4" x2="4" y2="4" stroke="#D4AF37" strokeWidth="0.8" opacity="0.8" />
                                <line x1="4" y1="-4" x2="-4" y2="4" stroke="#D4AF37" strokeWidth="0.8" opacity="0.8" />
                              </g>
                            </g>
                          );
                        })}

                        {/* Outer ring - 6 circles with star points */}
                        {[30, 90, 150, 210, 270, 330].map((angle) => {
                          const rad = (angle * Math.PI) / 180;
                          const radius = 90;
                          const x = 160 + radius * Math.cos(rad);
                          const y = 160 + radius * Math.sin(rad);
                          return (
                            <g key={`outer-${angle}`}>
                              {/* Line from center */}
                              <line x1="160" y1="160" x2={x} y2={y} stroke="#D4AF37" strokeWidth="0.8" opacity="0.4" />
                              {/* Circle */}
                              <circle cx={x} cy={y} r="12" fill="none" stroke="#D4AF37" strokeWidth="1.8" opacity="0.9" />
                              {/* Star burst inside circle */}
                              <g transform={`translate(${x}, ${y})`}>
                                <line x1="-6" y1="0" x2="6" y2="0" stroke="#D4AF37" strokeWidth="0.8" opacity="0.8" />
                                <line x1="0" y1="-6" x2="0" y2="6" stroke="#D4AF37" strokeWidth="0.8" opacity="0.8" />
                                <line x1="-4" y1="-4" x2="4" y2="4" stroke="#D4AF37" strokeWidth="0.8" opacity="0.8" />
                                <line x1="4" y1="-4" x2="-4" y2="4" stroke="#D4AF37" strokeWidth="0.8" opacity="0.8" />
                              </g>
                            </g>
                          );
                        })}

                        {/* Connect inner hexagon */}
                        {[0, 60, 120, 180, 240, 300].map((angle) => {
                          const rad1 = (angle * Math.PI) / 180;
                          const rad2 = ((angle + 60) * Math.PI) / 180;
                          const x1 = 160 + 45 * Math.cos(rad1);
                          const y1 = 160 + 45 * Math.sin(rad1);
                          const x2 = 160 + 45 * Math.cos(rad2);
                          const y2 = 160 + 45 * Math.sin(rad2);
                          return <line key={`hex-inner-${angle}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4AF37" strokeWidth="1" opacity="0.6" />;
                        })}

                        {/* Connect outer hexagon */}
                        {[30, 90, 150, 210, 270, 330].map((angle) => {
                          const rad1 = (angle * Math.PI) / 180;
                          const rad2 = ((angle + 60) * Math.PI) / 180;
                          const x1 = 160 + 90 * Math.cos(rad1);
                          const y1 = 160 + 90 * Math.sin(rad1);
                          const x2 = 160 + 90 * Math.cos(rad2);
                          const y2 = 160 + 90 * Math.sin(rad2);
                          return <line key={`hex-outer-${angle}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4AF37" strokeWidth="0.8" opacity="0.5" />;
                        })}

                        {/* Cross connections */}
                        {[0, 60, 120, 180, 240, 300].map((angle1) => {
                          const angle2 = angle1 + 30;
                          const rad1 = (angle1 * Math.PI) / 180;
                          const rad2 = (angle2 * Math.PI) / 180;
                          const x1 = 160 + 45 * Math.cos(rad1);
                          const y1 = 160 + 45 * Math.sin(rad1);
                          const x2 = 160 + 90 * Math.cos(rad2);
                          const y2 = 160 + 90 * Math.sin(rad2);
                          return <line key={`cross-${angle1}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4AF37" strokeWidth="0.6" opacity="0.3" />;
                        })}

                        {/* All inner to all outer connections for cube effect */}
                        {[0, 120, 240].map((angle1) => {
                          return [30, 90, 150, 210, 270, 330].map((angle2) => {
                            const rad1 = (angle1 * Math.PI) / 180;
                            const rad2 = (angle2 * Math.PI) / 180;
                            const x1 = 160 + 45 * Math.cos(rad1);
                            const y1 = 160 + 45 * Math.sin(rad1);
                            const x2 = 160 + 90 * Math.cos(rad2);
                            const y2 = 160 + 90 * Math.sin(rad2);
                            return <line key={`complex-${angle1}-${angle2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4AF37" strokeWidth="0.4" opacity="0.2" />;
                          });
                        })}

                        {/* Central bright glow */}
                        <circle cx="160" cy="160" r="25" fill="url(#centerGlow)" />
                        <circle cx="160" cy="160" r="12" fill="#FFD700" opacity="0.8" />
                        <circle cx="160" cy="160" r="6" fill="#FFF" opacity="1" />
                      </svg>
                    </div>

                    {/* RIGHT COLUMN - Symbols and runes */}
                    <div className="absolute right-8 top-32 flex flex-col items-end gap-4">
                      {/* 4-point star */}
                      <svg width="28" height="28" viewBox="0 0 28 28" className="text-primary">
                        <path d="M14 1 L15 13 L27 14 L15 15 L14 27 L13 15 L1 14 L13 13 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>

                      {/* Small dots cluster */}
                      <div className="flex gap-1">
                        <div className="w-1 h-1 rounded-full bg-primary/60"></div>
                        <div className="w-1 h-1 rounded-full bg-primary/60"></div>
                      </div>

                      {/* Triangle/Play symbol */}
                      <svg width="20" height="24" viewBox="0 0 20 24" className="text-primary">
                        <path d="M2 2 L18 12 L2 22 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      </svg>

                      {/* Runic symbols (vertical) */}
                      <div className="flex flex-col items-center gap-2 text-primary text-xl mt-8">
                        <span>ᚠ</span>
                        <span>ᚢ</span>
                        <span>ᚦ</span>
                        <span>ᚨ</span>
                        <span>ᚱ</span>
                      </div>
                    </div>

                    {/* BOTTOM LEFT - Triangle with spiral */}
                    <div className="absolute bottom-8 left-8">
                      <svg width="48" height="48" viewBox="0 0 48 48" className="text-primary">
                        <path d="M 24 8 L 40 36 L 8 36 Z" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
                        {/* Spiral inside */}
                        <path d="M 24 24 Q 26 24, 26 22 Q 26 20, 24 20 Q 22 20, 22 22 Q 22 24, 24 24 Q 25 24, 25 23 Q 25 22, 24 22"
                              fill="none" stroke="currentColor" strokeWidth="1" opacity="0.7" />
                      </svg>
                    </div>

                    {/* BOTTOM CENTER - Name */}
                    <div className="relative z-10 mt-auto text-center mb-4">
                      <p className="text-primary italic text-4xl tracking-wider" style={{ fontFamily: 'cursive' }}>
                        Ivan Lah
                      </p>
                    </div>
                  </div>
                </div>

                {/* BACK SIDE */}
                <div className="card-face card-back p-0 bg-gradient-to-br from-[#2a3f5f] via-[#1a2840] to-[#0f1a2e] rounded-[2rem]">
                  {/* Starfield background */}
                  <div className="absolute inset-0">
                    {[...Array(60)].map((_, i) => (
                      <div
                        key={i}
                        className="absolute rounded-full bg-primary"
                        style={{
                          width: Math.random() > 0.8 ? '2px' : '1px',
                          height: Math.random() > 0.8 ? '2px' : '1px',
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                          opacity: Math.random() * 0.6 + 0.2,
                        }}
                      />
                    ))}
                    {/* Bigger stars */}
                    {[...Array(6)].map((_, i) => (
                      <div
                        key={`big-${i}`}
                        className="absolute"
                        style={{
                          left: `${Math.random() * 100}%`,
                          top: `${Math.random() * 100}%`,
                        }}
                      >
                        <svg width="8" height="8" viewBox="0 0 8 8" className="text-primary/60">
                          <path d="M4 0 L4.5 3.5 L8 4 L4.5 4.5 L4 8 L3.5 4.5 L0 4 L3.5 3.5 Z" fill="currentColor" />
                        </svg>
                      </div>
                    ))}
                  </div>

                  <div className="relative h-full flex flex-col p-8">
                    {/* TOP LEFT - Small Metatron's Cube */}
                    <div className="absolute top-6 left-6">
                      <svg viewBox="0 0 100 100" className="w-20 h-20">
                        <defs>
                          <radialGradient id="smallCubeGlow">
                            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.3" />
                            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
                          </radialGradient>
                        </defs>

                        {/* Background glow */}
                        <circle cx="50" cy="50" r="35" fill="url(#smallCubeGlow)" />

                        {/* Center circle */}
                        <circle cx="50" cy="50" r="4" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.8" />

                        {/* Inner 6 circles */}
                        {[0, 60, 120, 180, 240, 300].map((angle) => {
                          const rad = (angle * Math.PI) / 180;
                          const x = 50 + 12 * Math.cos(rad);
                          const y = 50 + 12 * Math.sin(rad);
                          return (
                            <g key={`small-inner-${angle}`}>
                              <line x1="50" y1="50" x2={x} y2={y} stroke="#D4AF37" strokeWidth="0.5" opacity="0.5" />
                              <circle cx={x} cy={y} r="4" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.8" />
                            </g>
                          );
                        })}

                        {/* Outer 6 circles */}
                        {[30, 90, 150, 210, 270, 330].map((angle) => {
                          const rad = (angle * Math.PI) / 180;
                          const x = 50 + 24 * Math.cos(rad);
                          const y = 50 + 24 * Math.sin(rad);
                          return (
                            <circle key={`small-outer-${angle}`} cx={x} cy={y} r="4" fill="none" stroke="#D4AF37" strokeWidth="1" opacity="0.7" />
                          );
                        })}

                        {/* Hexagon connections */}
                        {[0, 60, 120, 180, 240, 300].map((angle) => {
                          const rad1 = (angle * Math.PI) / 180;
                          const rad2 = ((angle + 60) * Math.PI) / 180;
                          const x1 = 50 + 12 * Math.cos(rad1);
                          const y1 = 50 + 12 * Math.sin(rad1);
                          const x2 = 50 + 12 * Math.cos(rad2);
                          const y2 = 50 + 12 * Math.sin(rad2);
                          return <line key={`small-hex-${angle}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4AF37" strokeWidth="0.5" opacity="0.5" />;
                        })}
                      </svg>
                    </div>

                    {/* CENTER - Large Flower of Life */}
                    <div className="relative flex-1 flex items-center justify-center">
                      <svg viewBox="0 0 320 320" className="w-80 h-80">
                        <defs>
                          <radialGradient id="flowerGlowBack">
                            <stop offset="0%" stopColor="#FFD700" stopOpacity="1" />
                            <stop offset="30%" stopColor="#FFA500" stopOpacity="0.9" />
                            <stop offset="60%" stopColor="#FF8C00" stopOpacity="0.6" />
                            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.2" />
                          </radialGradient>
                        </defs>

                        {/* Outer circle border */}
                        <circle cx="160" cy="160" r="130" fill="none" stroke="#D4AF37" strokeWidth="1.5" opacity="0.6" />

                        {/* Flower of Life - Center circle */}
                        <circle cx="160" cy="160" r="25" fill="none" stroke="#D4AF37" strokeWidth="1.2" opacity="0.9" />

                        {/* First ring - 6 circles */}
                        {[0, 60, 120, 180, 240, 300].map((angle) => {
                          const rad = (angle * Math.PI) / 180;
                          const x = 160 + 25 * Math.cos(rad);
                          const y = 160 + 25 * Math.sin(rad);
                          return (
                            <circle
                              key={`flower-inner-${angle}`}
                              cx={x}
                              cy={y}
                              r="25"
                              fill="none"
                              stroke="#D4AF37"
                              strokeWidth="1.2"
                              opacity="0.9"
                            />
                          );
                        })}

                        {/* Second ring - 12 circles */}
                        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
                          const rad = (angle * Math.PI) / 180;
                          const x = 160 + 50 * Math.cos(rad);
                          const y = 160 + 50 * Math.sin(rad);
                          return (
                            <circle
                              key={`flower-middle-${angle}`}
                              cx={x}
                              cy={y}
                              r="25"
                              fill="none"
                              stroke="#D4AF37"
                              strokeWidth="1"
                              opacity="0.7"
                            />
                          );
                        })}

                        {/* Third ring - outer petals */}
                        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => {
                          const rad = (angle * Math.PI) / 180;
                          const x = 160 + 75 * Math.cos(rad);
                          const y = 160 + 75 * Math.sin(rad);
                          return (
                            <circle
                              key={`flower-outer-${angle}`}
                              cx={x}
                              cy={y}
                              r="25"
                              fill="none"
                              stroke="#D4AF37"
                              strokeWidth="0.8"
                              opacity="0.5"
                            />
                          );
                        })}

                        {/* Central bright glow */}
                        <circle cx="160" cy="160" r="35" fill="url(#flowerGlowBack)" />
                        <circle cx="160" cy="160" r="18" fill="#FFD700" opacity="0.8" />
                        <circle cx="160" cy="160" r="10" fill="#FFF" opacity="1" />
                      </svg>
                    </div>

                    {/* LEFT SIDE - "GRABOVOI CODE 318 491 617" (vertical) */}
                    <div className="absolute left-6 top-1/2 -translate-y-1/2" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                      <p className="text-primary text-sm font-semibold tracking-[0.3em] uppercase">
                        GRABOVOI CODE
                      </p>
                      <p className="text-primary text-base font-bold tracking-[0.2em] mt-2">
                        318 491 617
                      </p>
                    </div>

                    {/* RIGHT SIDE - "SOURCE ENERGY CARD" (vertical) */}
                    <div className="absolute right-6 top-1/2 -translate-y-1/2" style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}>
                      <p className="text-primary text-base font-semibold tracking-[0.35em] uppercase">
                        SOURCE ENERGY CARD
                      </p>
                    </div>

                    {/* BOTTOM CENTER - Gold Ingot */}
                    <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-24 h-16 rounded-md overflow-hidden shadow-2xl border border-yellow-700/30">
                      <div className="absolute inset-0 bg-gradient-to-br from-yellow-200 via-yellow-400 to-yellow-700"></div>
                      <div className="absolute top-0 left-0 right-0 h-3 bg-gradient-to-b from-yellow-100/80 to-transparent"></div>
                      <div className="absolute right-0 top-0 bottom-0 w-2 bg-gradient-to-l from-yellow-300/60 to-transparent"></div>

                      <div className="relative h-full flex flex-col items-center justify-center px-2">
                        <div className="w-full h-[1px] bg-yellow-900/30 mb-1"></div>
                        <div className="flex items-center gap-1 mb-1">
                          <div className="flex flex-col gap-[1px]">
                            <div className="w-2 h-[2px] bg-yellow-900/40"></div>
                            <div className="w-2 h-[2px] bg-yellow-900/40"></div>
                            <div className="w-2 h-[2px] bg-yellow-900/40"></div>
                          </div>
                          <p className="text-[6px] text-yellow-900 font-black uppercase tracking-wide leading-none">
                            FINE GOLD
                          </p>
                        </div>
                        <p className="text-[7px] text-yellow-900/70 font-semibold tracking-wider mb-1">
                          999.9
                        </p>
                        <p className="text-3xl text-yellow-900 font-black leading-none">
                          1g
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
      {/* Custom Referral Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          style={{ zIndex: 9999 }}
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-md bg-zinc-900 rounded-2xl p-8 border border-white/10 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Background effects */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

            <h3 className="text-2xl font-display italic text-white mb-2">Claim Your Artifact</h3>
            <p className="text-slate-400 text-sm mb-6">Enter a referral code if you have one, or proceed directly to checkout.</p>

            {/* Error Message */}
            {error && (
              <div className="mb-4 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-primary uppercase tracking-wider mb-2">Referral Code (Optional)</label>
                <input
                  type="text"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  placeholder="Enter code here"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-mono"
                />
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleClaim}
                  disabled={isLoading}
                  className="flex-1 bg-gold-gradient text-black px-4 py-3 rounded-xl font-bold text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all transform hover:-translate-y-0.5 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Processing..." : "Continue"}
                </button>
                <button
                  onClick={() => setIsModalOpen(false)}
                  disabled={isLoading}
                  className="px-4 py-3 rounded-xl font-bold text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-all uppercase tracking-wider border border-transparent hover:border-white/10"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
