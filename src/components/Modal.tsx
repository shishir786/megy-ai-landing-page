"use client";

import { useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  message: string;
  type?: "success" | "error" | "info" | "warning";
}

export function Modal({ isOpen, onClose, title, message, type = "info" }: ModalProps) {
  useEffect(() => {
    if (isOpen) {
      // Prevent body scroll when modal is open
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getTypeStyles = () => {
    switch (type) {
      case "success":
        return {
          border: "border-green-500/30",
          glow: "bg-green-500/10",
          icon: "✓",
          iconBg: "bg-green-500/20 text-green-400",
        };
      case "error":
        return {
          border: "border-red-500/30",
          glow: "bg-red-500/10",
          icon: "✕",
          iconBg: "bg-red-500/20 text-red-400",
        };
      case "warning":
        return {
          border: "border-yellow-500/30",
          glow: "bg-yellow-500/10",
          icon: "⚠",
          iconBg: "bg-yellow-500/20 text-yellow-400",
        };
      default:
        return {
          border: "border-primary/30",
          glow: "bg-primary/10",
          icon: "ℹ",
          iconBg: "bg-primary/20 text-primary",
        };
    }
  };

  const styles = getTypeStyles();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-md ultra-glass rounded-2xl p-6 border ${styles.border} overflow-hidden animate-in zoom-in-95 duration-200`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background glow */}
        <div className={`absolute -top-20 -right-20 w-40 h-40 ${styles.glow} rounded-full blur-[80px] pointer-events-none`}></div>

        <div className="relative z-10">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div className={`w-16 h-16 rounded-full ${styles.iconBg} flex items-center justify-center text-2xl font-bold`}>
              {styles.icon}
            </div>
          </div>

          {/* Title */}
          {title && (
            <h3 className="text-xl font-display font-bold text-white text-center mb-2">
              {title}
            </h3>
          )}

          {/* Message */}
          <p className="text-slate-300 text-center text-sm mb-6">
            {message}
          </p>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full bg-gold-gradient text-black px-6 py-3 rounded-full font-bold text-sm hover:shadow-[0_0_40px_rgba(212,175,55,0.3)] transition-all transform hover:-translate-y-0.5 uppercase tracking-wider"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
