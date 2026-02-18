"use client";

import { useState } from "react";
import Link from "next/link";
import { useClaim } from "@/contexts/ClaimContext";

export function ClaimModal() {
  const { isModalOpen, closeClaimModal, handleClaim, isLoading, error } = useClaim();
  const [referralCode, setReferralCode] = useState("");

  if (!isModalOpen) return null;

  const onSubmit = () => {
    handleClaim(referralCode);
  };

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      onClick={closeClaimModal}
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
            {error === "UNAUTHORIZED_ACCESS" ? (
              <div className="flex flex-col gap-2">
                <span>You must be logged in to purchase the Energy Card.</span>
                <Link
                  href="/login"
                  className="mt-1 w-full bg-red-500/20 hover:bg-red-500/30 text-red-200 text-center py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors"
                  onClick={closeClaimModal}
                >
                  Log In to Continue
                </Link>
              </div>
            ) : (
              error
            )}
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
              onClick={onSubmit}
              disabled={isLoading}
              className="flex-1 bg-gold-gradient text-black px-4 py-3 rounded-xl font-bold text-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all transform hover:-translate-y-0.5 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Processing..." : "Continue"}
            </button>
            <button
              onClick={closeClaimModal}
              disabled={isLoading}
              className="px-4 py-3 rounded-xl font-bold text-sm text-slate-400 hover:text-white hover:bg-white/5 transition-all uppercase tracking-wider border border-transparent hover:border-white/10"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
