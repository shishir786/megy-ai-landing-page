"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState } from "react";
import { wishlistService } from "@/services/wishlistService";
import { Modal } from "@/components/Modal";

export function Reservation() {
  const sectionRef = useScrollReveal() as React.RefObject<HTMLDivElement>;
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState<{
    title: string;
    message: string;
    type: "success" | "error" | "info" | "warning";
  }>({
    title: "",
    message: "",
    type: "success",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      await wishlistService.join(email);
      setModalConfig({
        title: "Success",
        message: "You have successfully joined the waitlist. We'll keep you updated on our progress.",
        type: "success",
      });
      setIsModalOpen(true);
      setEmail("");
    } catch (err: any) {
      console.error("Wishlist error:", err);
      setModalConfig({
        title: "Error",
        message: err.response?.data?.message || "Failed to join waitlist. Please try again.",
        type: "error",
      });
      setIsModalOpen(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section ref={sectionRef} className="py-40 relative overflow-hidden bg-transparent">
      {/* Modal Feedback */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />

      <div className="container mx-auto px-8 max-w-7xl relative z-10">
        <div className="bg-gradient-to-b from-white/[0.03] to-transparent rounded-[5rem] p-8 md:p-12 lg:p-24 border border-white/5 text-center relative overflow-hidden backdrop-blur-sm reveal">
          <div className="absolute -top-32 -left-32 w-80 h-80 bg-primary/10 rounded-full blur-[120px]"></div>
          <div className="relative z-10 space-y-8 lg:space-y-16">
            <div className="space-y-6 reveal reveal-delay-200">
              <h2 className="font-display text-3xl md:text-6xl lg:text-7xl text-white font-bold italic">
                Enter the Constellation
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto font-light leading-relaxed text-xl">
                The physical Energy Card represents a finite gate. Secure your
                place in the Founding 1,000 before the window closes forever.
              </p>
            </div>
            <form
              onSubmit={handleSubmit}
              className="flex flex-col md:flex-row gap-4 md:gap-6 max-w-2xl mx-auto p-4 md:p-2 rounded-[2rem] md:rounded-[4rem] ultra-glass border border-white/10 reveal reveal-delay-300"
            >
              <input
                className="w-full md:flex-grow bg-white/5 md:bg-transparent border border-white/10 md:border-none rounded-full px-6 md:px-10 py-4 md:py-5 text-white placeholder:text-slate-500 focus:ring-0 text-xs sm:text-sm tracking-widest font-bold outline-none text-center md:text-left"
                placeholder="RESERVE WITH EMAIL"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
              />
              <button
                className="w-full md:w-auto shrink-0 bg-gold-gradient text-black px-8 md:px-12 py-4 md:py-5 rounded-full font-black text-[11px] uppercase tracking-[0.3em] hover:scale-105 transition-all shadow-[0_0_40px_rgba(212,175,55,0.3)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Processing..." : "Join Waitlist"}
              </button>
            </form>
            <div className="flex flex-col items-center gap-4 reveal reveal-delay-400">
              <p className="text-[11px] uppercase tracking-[0.6em] text-slate-500 font-black">
                94% Capacity Reached
              </p>
              <div className="w-64 h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[94%] h-full bg-gold-gradient"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
