"use client";

import { AuthLayout } from "@/components/auth/AuthLayout";
import { Modal } from "@/components/Modal";
import Link from "next/link";
import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { authService } from "@/services/authService";

function ForgotPasswordOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailFromUrl = searchParams.get("email") || "";

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [email, setEmail] = useState(emailFromUrl);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalConfig, setModalConfig] = useState({
    title: "",
    message: "",
    type: "info" as "success" | "error" | "info" | "warning",
  });
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;

    const newOtp = [...otp];
    pastedData.split("").forEach((char, index) => {
      if (index < 6) newOtp[index] = char;
    });
    setOtp(newOtp);

    const lastIndex = Math.min(pastedData.length, 5);
    inputRefs.current[lastIndex]?.focus();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const otpCode = otp.join("");

    if (otpCode.length !== 6) {
      setModalConfig({
        title: "Incomplete Code",
        message: "Please enter the complete 6-digit code",
        type: "warning",
      });
      setShowModal(true);
      return;
    }

    if (!email.trim()) {
      setError("Email is missing");
      return;
    }

    setIsLoading(true);

    try {
      await authService.verifyResetOTP({ email, otp: otpCode });
      router.push(`/forgot-password/otp/reset-password?email=${encodeURIComponent(email)}&otp=${encodeURIComponent(otpCode)}`);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || "Verification failed. Please try again.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email.trim()) {
      setError("Email is missing");
      return;
    }

    try {
      await authService.resendResetOTP(email);
      setModalConfig({
        title: "Success",
        message: "OTP resent successfully! Please check your email.",
        type: "success",
      });
      setShowModal(true);
    } catch (err: any) {
      const errorMessage = err.response?.data?.message || err.message || "Failed to resend OTP.";
      setError(errorMessage);
    }
  };

  return (
    <AuthLayout>
      <div className="ultra-glass rounded-[2rem] p-8 md:p-10 border border-white/5 relative overflow-hidden">
        <div className="absolute -top-32 -right-32 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="relative z-10">
          <div className="text-center mb-8">
            <h1 className="font-display text-4xl md:text-5xl text-white mb-3 italic">
              Verify OTP
            </h1>
            <p className="text-slate-400 text-sm">
              Enter the 6-digit code sent to your email
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-slate-300 text-sm font-medium">Email</label>
              <input
                type="email"
                value={email}
                readOnly
                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-slate-400 cursor-not-allowed font-sans"
              />
            </div>

            <div className="flex gap-3 justify-center">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => { inputRefs.current[index] = el; }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="w-10 h-12 md:w-12 md:h-14 text-center text-xl font-bold bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-sans"
                />
              ))}
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={handleResend}
                className="text-sm text-slate-400 hover:text-primary transition-colors"
              >
                Didn't receive the code? <span className="text-primary font-medium">Resend</span>
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gold-gradient text-black px-8 py-4 rounded-full font-bold text-sm hover:shadow-[0_0_60px_rgba(212,175,55,0.4)] transition-all transform hover:-translate-y-0.5 uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Verifying..." : "Verify OTP"}
            </button>
          </form>

          <div className="mt-8 text-center text-sm">
            <Link href="/login" className="text-slate-400 hover:text-primary transition-colors">
              ← Back to login
            </Link>
          </div>
        </div>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />
    </AuthLayout>
  );
}

export default function ForgotPasswordOtpPage() {
  return (
    <Suspense fallback={<div className="flex justify-center items-center min-vh-100 text-white">Loading...</div>}>
      <ForgotPasswordOtpContent />
    </Suspense>
  );
}
