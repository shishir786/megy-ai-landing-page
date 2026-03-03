"use client";

import { useAuth } from "@/contexts/AuthContext";
import { Starfield } from "@/components/background/Starfield";
import { Navbar } from "@/components/common/Navbar";
import { Footer } from "@/components/common/Footer";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FiCopy, FiCheck, FiLogOut, FiUsers, FiAward, FiDollarSign } from "react-icons/fi";
import { referralService, ReferralStatsResponse } from "@/services/referralService";

export default function ReferralCodePage() {
  const { user, isLoggedIn, isLoading, logout } = useAuth();
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [stats, setStats] = useState<ReferralStatsResponse["data"] | null>(null);
  const [isStatsLoading, setIsStatsLoading] = useState(true);

  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.push("/login");
    }
  }, [isLoading, isLoggedIn, router]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await referralService.getReferralStats();
        if (response.success) {
          setStats(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch referral stats:", error);
      } finally {
        setIsStatsLoading(false);
      }
    };

    if (isLoggedIn) {
      fetchStats();
    }
  }, [isLoggedIn]);

  const copyToClipboard = () => {
    if (user?.referralCode) {
      navigator.clipboard.writeText(user.referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background-dark flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isLoggedIn) return null;

  return (
    <main className="relative min-h-screen pt-32 pb-20 overflow-hidden">
      <Starfield />
      <Navbar />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <div className="text-center mb-10 md:mb-16">
          <h1 className="font-display text-[clamp(2.5rem,8vw,3.75rem)] text-white mb-4 md:mb-6 italic leading-tight">
            Your Signature
          </h1>
          <p className="text-slate-500 uppercase tracking-[0.3em] md:tracking-[0.4em] text-[9px] md:text-[11px] font-black">
            Celestial Referral Identity
          </p>
        </div>

        <div className="ultra-glass rounded-[2rem] md:rounded-[3rem] p-6 sm:p-8 md:p-16 border border-white/5 relative overflow-hidden">
          {/* Background Gradient Orbs */}
          <div className="absolute top-0 right-0 w-48 md:w-64 h-48 md:h-64 bg-primary/10 rounded-full blur-[80px] md:blur-[120px] -mr-24 md:-mr-32 -mt-24 md:-mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 md:w-64 h-48 md:h-64 bg-gold-light/5 rounded-full blur-[80px] md:blur-[120px] -ml-24 md:-ml-32 -mb-24 md:-mb-32"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12 items-center">
            {/* Left: User Info */}
            <div className="space-y-6 md:space-y-8">
              <div className="space-y-2">
                <p className="text-slate-500 uppercase tracking-widest text-[9px] md:text-[10px] font-bold">Name</p>
                <h2 className="text-3xl md:text-4xl font-display text-white italic truncate">{user?.fullname || "Artifact Holder"}</h2>
              </div>

              <div className="space-y-2">
                <p className="text-slate-500 uppercase tracking-widest text-[9px] md:text-[10px] font-bold">Email</p>
                <p className="text-slate-300 text-base md:text-lg truncate">{user?.email}</p>
              </div>

              <div className="pt-6 md:pt-8 border-t border-white/5">
                <p className="text-slate-400 text-xs md:text-sm leading-relaxed italic font-light">
                  "Those who bring others to the path may walk it at no cost. Your energy expands the constellation."
                </p>
              </div>
            </div>

            {/* Right: Referral Code Box */}
            <div className="flex flex-col items-center justify-center p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] bg-background-dark/50 border border-primary/20 shadow-[0_0_50px_rgba(212,175,55,0.05)] text-center group transition-all hover:border-primary/40 min-w-0">
              <p className="text-slate-500 uppercase tracking-[0.3em] text-[10px] font-black mb-4 md:mb-6">Your Referral Code</p>

              <div className="relative mb-6 md:mb-8 w-full flex justify-center overflow-hidden">
                <span className="text-[clamp(2rem,10vw,3.5rem)] font-mono text-primary font-bold tracking-tighter drop-shadow-[0_0_15px_rgba(212,175,55,0.3)] whitespace-nowrap px-2">
                  {user?.referralCode}
                </span>
              </div>

              <button
                onClick={copyToClipboard}
                className="flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 px-6 py-2.5 md:py-3 rounded-full text-slate-300 transition-all active:scale-95 group w-full max-w-[240px] justify-center"
              >
                {copied ? (
                  <>
                    <FiCheck className="text-green-400" />
                    <span className="text-xs md:text-sm font-bold uppercase tracking-widest">Aligned</span>
                  </>
                ) : (
                  <>
                    <FiCopy className="group-hover:text-primary transition-colors" />
                    <span className="text-xs md:text-sm font-bold uppercase tracking-widest">Copy Signature</span>
                  </>
                )}
              </button>

              <div className="mt-6 md:mt-8 flex gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-pulse delay-75"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-primary/20 animate-pulse delay-150"></div>
              </div>
            </div>
          </div>

          {/* Logout Action */}
          <div className="mt-10 md:mt-12 pt-10 md:pt-12 border-t border-white/5 flex justify-center">
            <button
              onClick={logout}
              className="flex items-center gap-2 text-slate-500 hover:text-red-400/80 transition-colors uppercase tracking-[0.25em] md:tracking-[0.3em] text-[9px] md:text-[10px] font-black group cursor-pointer"
            >
              <FiLogOut className="text-base md:text-lg group-hover:-translate-x-1 transition-transform" />
              Sever Connection (Logout)
            </button>
          </div>
        </div>

        {/* Progress & Stats Section */}
        {/* <div className="mt-20 space-y-8">
          {/* Milestone Progress Bar *}
          <div className="ultra-glass p-6 md:p-10 rounded-[2rem] md:rounded-[2.5rem] border border-white/5 relative overflow-hidden">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 md:mb-8 gap-4">
               <div>
                 <h3 className="text-xl md:text-2xl font-display text-white italic mb-1 leading-tight">Path to Abundance</h3>
                 <p className="text-slate-500 text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold">10 Referrals = Full €400 Refund</p>
               </div>
               <div className="flex items-baseline gap-1 self-end md:self-center">
                 <span className="text-primary text-3xl md:text-4xl font-display italic">
                   {isStatsLoading ? "..." : (stats?.successfulReferrals || 0)}
                 </span>
                 <span className="text-slate-600 text-lg md:text-xl font-display italic">/ 10</span>
               </div>
             </div>

             {/* Progress Bar Container *}
             <div className="relative h-6 bg-white/5 rounded-full p-1 border border-white/5 flex items-center">
                {/* Milestone Markers *}
                <div className="absolute inset-0 flex justify-between px-2 items-center z-10 pointer-events-none">
                  {[...Array(11)].map((_, i) => (
                    <div
                      key={i}
                      className={`w-1 h-1 rounded-full transition-colors duration-500 ${
                        (stats?.successfulReferrals || 0) >= i ? 'bg-white/60' : 'bg-white/10'
                      }`}
                    ></div>
                  ))}
                </div>

                <div className="relative w-full h-full rounded-full overflow-hidden">
                  {/* Glow layer *}
                  <div
                    className="absolute inset-y-0 left-0 bg-primary/40 blur-xl transition-all duration-1000 ease-out"
                    style={{ width: `${Math.min(((stats?.successfulReferrals || 0) / 10) * 100, 100)}%` }}
                  ></div>

                  {/* Active progress *}
                  <div
                    className="absolute inset-y-0 left-0 bg-gold-gradient transition-all duration-1000 ease-out"
                    style={{ width: `${Math.min(((stats?.successfulReferrals || 0) / 10) * 100, 100)}%` }}
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.4)_50%,transparent_100%)] animate-shimmer"></div>

                    {/* Progress Head Glow *}
                    <div className="absolute right-0 top-0 bottom-0 w-4 bg-primary blur-md animate-pulse"></div>
                    <div className="absolute right-0 top-0 bottom-0 w-1 bg-white/80 shadow-[0_0_15px_rgba(255,255,255,0.8)]"></div>
                  </div>
                </div>
             </div>

             <div className="mt-4 md:mt-6 flex justify-between text-[8px] md:text-[10px] uppercase tracking-widest font-black text-slate-500">
                <span>Initialization</span>
                <span className="text-right">Refund Milestone Achievement</span>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-10">
             <div className="ultra-glass p-6 md:p-8 rounded-[2rem] border border-white/5 text-center flex flex-col items-center gap-4 transition-all hover:border-primary/20">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <FiUsers className="text-primary text-xl" />
                </div>
                <div>
                  <p className="text-primary text-3xl font-display italic mb-1">
                    {isStatsLoading ? "..." : (stats?.successfulReferrals || 0)}
                  </p>
                  <p className="text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold">Total Referrals</p>
                </div>
             </div>

             <div className="ultra-glass p-6 md:p-8 rounded-[2rem] border border-white/5 text-center flex flex-col items-center gap-4 transition-all hover:border-primary/20">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <FiAward className="text-primary text-xl" />
                </div>
                <div>
                  <p className="text-primary text-3xl font-display italic mb-1">
                    {isStatsLoading ? "..." : stats?.milestoneReached ? "Achieved" : "In Progress"}
                  </p>
                  <p className="text-slate-500 text-[10px] uppercase tracking-[0.2em] font-bold">Milestone Status</p>
                </div>
             </div>
          </div>
        </div> */}


      </div>

      <Footer />
    </main>
  );
}
