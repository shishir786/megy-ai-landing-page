import Link from "next/link";

export function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 border-b border-white/5 bg-background-dark/60 backdrop-blur-md">
      <div className="max-w-7xl mx-auto py-5 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary text-3xl font-light">
            auto_awesome
          </span>
          <span className="font-display text-2xl tracking-[0.25em] text-white font-bold uppercase">
            Megy AI
          </span>
        </div>
        <div className="hidden lg:flex items-center gap-12 text-[11px] uppercase tracking-[0.4em] font-bold text-slate-400">
          <Link
            className="hover:text-primary transition-colors"
            href="#membership"
          >
            Membership
          </Link>
          <Link
            className="hover:text-primary transition-colors"
            href="#ecosystem"
          >
            Ecosystem
          </Link>
          <Link
            className="hover:text-primary transition-colors"
            href="#referral"
          >
            Referral
          </Link>
          <Link
            className="hover:text-primary transition-colors"
            href="#login"
          >
            Log In
          </Link>
          <button className="bg-white/5 border border-primary/30 px-8 py-2.5 rounded-full hover:bg-primary hover:text-black transition-all duration-500 uppercase cursor-pointer">
            Pre-Order
          </button>
        </div>
      </div>
    </nav>
  );
}
