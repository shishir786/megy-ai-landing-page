"use client";

import { Starfield } from "@/components/background/Starfield";
import Link from "next/link";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen relative bg-background-dark overflow-hidden">
      {/* Background */}
      <Starfield />

      {/* Logo/Brand */}
      <div className="absolute top-8 left-8 z-20">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="material-symbols-outlined text-primary text-3xl font-light group-hover:scale-110 transition-transform">
            auto_awesome
          </span>
          <span className="font-display text-2xl text-white tracking-wider">
            MEGY AI
          </span>
        </Link>
      </div>

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-20">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
