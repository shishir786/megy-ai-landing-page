"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { useClaim } from "@/contexts/ClaimContext";
import { useAuth } from "@/contexts/AuthContext";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { openClaimModal } = useClaim();
  const { isLoggedIn, user } = useAuth();
  const router = useRouter();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/5 bg-background-dark/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
        <Link href="/">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-3xl font-light">
            auto_awesome
          </span>
          <span className="font-display text-2xl tracking-[0.25em] text-white font-bold uppercase">
            Megy AI
          </span>
        </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-12 text-[11px] uppercase tracking-[0.4em] font-bold text-slate-400">
          <Link
            className="hover:text-primary transition-colors"
            href="/#membership"
          >
            Membership
          </Link>
          <Link
            className="hover:text-primary transition-colors"
            href="/#ecosystem"
          >
            Ecosystem
          </Link>
          <Link
            className="hover:text-primary transition-colors"
            href="/#referral"
          >
            Referral
          </Link>
          <Link
            className="hover:text-primary transition-colors"
            href="/contact"
          >
            Contact
          </Link>
          {!isLoggedIn ? (
            <Link className="hover:text-primary transition-colors" href="/login">
              Login
            </Link>
          ) : (
            <Link
              className="hover:text-primary transition-colors"
              href="/referal-code"
            >
              Referral Code
            </Link>
          )}
          <button
            onClick={() => isLoggedIn ? openClaimModal() : router.push("/login")}
            className="bg-white/5 border border-primary/30 px-8 py-2.5 rounded-full hover:bg-primary hover:text-black transition-all duration-500 uppercase cursor-pointer"
          >
            Pre-Order
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={toggleMenu}
          className="lg:hidden text-primary focus:outline-none cursor-pointer relative z-50"
        >
          <span className="material-symbols-outlined text-3xl">
            {isMenuOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full h-[calc(100vh-80px)] bg-black/95 backdrop-blur-xl border-t border-white/10 flex flex-col items-center pt-10 gap-8 animate-menu-slide scrollbar-none overflow-y-auto pb-10">
          <Link
            className="text-xl uppercase tracking-[0.2em] font-bold text-slate-300 hover:text-primary transition-colors"
            href="/#membership"
            onClick={toggleMenu}
          >
            Membership
          </Link>
          <Link
            className="text-xl uppercase tracking-[0.2em] font-bold text-slate-300 hover:text-primary transition-colors"
            href="/#ecosystem"
            onClick={toggleMenu}
          >
            Ecosystem
          </Link>
          <Link
            className="text-xl uppercase tracking-[0.2em] font-bold text-slate-300 hover:text-primary transition-colors"
            href="/#referral"
            onClick={toggleMenu}
          >
            Referral
          </Link>
          <Link
            className="text-xl uppercase tracking-[0.2em] font-bold text-slate-300 hover:text-primary transition-colors"
            href="/contact"
            onClick={toggleMenu}
          >
            Contact
          </Link>
          {!isLoggedIn ? (
            <Link
              className="text-xl uppercase tracking-[0.2em] font-bold text-slate-300 hover:text-primary transition-colors"
              href="/login"
              onClick={toggleMenu}
            >
              Login
            </Link>
          ) : (
            <Link
              className="text-xl uppercase tracking-[0.2em] font-bold text-slate-300 hover:text-primary transition-colors"
              href="/referal-code"
              onClick={toggleMenu}
            >
              Referral Code
            </Link>
          )}
          <button
            onClick={() => isLoggedIn ? openClaimModal() : router.push("/login")}
            className="bg-primary text-black px-10 py-3 rounded-full font-bold uppercase tracking-[0.2em] mt-4"
          >
            Pre-Order
          </button>
        </div>
      )}
    </nav>
  );
}
