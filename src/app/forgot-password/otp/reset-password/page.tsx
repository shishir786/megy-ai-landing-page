"use client";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { Modal } from "@/components/Modal";
import Link from "next/link";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authService } from "@/services/authService";

function ResetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const otp = searchParams.get("otp") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);

    try {
      await authService.resetPassword({
        newPassword: password,
        confirmPassword: confirmPassword
      }, email, otp);
      setShowModal(true);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || "Failed to reset password.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleModalClose = () => {
    setShowModal(false);
    router.push("/login");
  };

  return (
    <AuthLayout>
      <div className="ultra-glass rounded-[2rem] p-8 md:p-10 border border-white/5 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative z-10">
          <div className="text-center mb-8">
            <h1 className="font-display text-4xl md:text-5xl text-white mb-3 italic">
              New Password
            </h1>
            <p className="text-slate-400 text-sm">
              Set your new access code
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-slate-300 text-sm font-medium">New Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-sans"
                placeholder="••••••••"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-slate-300 text-sm font-medium">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-sans"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gold-gradient text-black px-8 py-4 rounded-full font-bold text-sm hover:shadow-[0_0_60px_rgba(212,175,55,0.4)] transition-all transform hover:-translate-y-0.5 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Resetting..." : "Reset Password"}
            </button>
          </form>
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onClose={handleModalClose}
        title="Success"
        message="Your password has been reset successfully. You can now log in with your new password."
        type="success"
      />
    </AuthLayout>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-vh-100 text-white">Loading...</div>}>
      <ResetPasswordContent />
    </Suspense>
  );
}
