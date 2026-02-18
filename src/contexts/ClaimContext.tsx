"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { paymentService } from "@/services/paymentService";

interface ClaimContextType {
  isModalOpen: boolean;
  openClaimModal: () => void;
  closeClaimModal: () => void;
  isLoading: boolean;
  error: string;
  handleClaim: (referralCode?: string) => Promise<void>;
}

const ClaimContext = createContext<ClaimContextType | undefined>(undefined);

export function ClaimProvider({ children }: { children: ReactNode }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const openClaimModal = () => {
    setIsModalOpen(true);
    setError("");
  };

  const closeClaimModal = () => {
    setIsModalOpen(false);
    setError("");
  };

  const handleClaim = async (referralCode?: string) => {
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
      if (err.response?.status === 401) {
        setError("UNAUTHORIZED_ACCESS");
      } else {
        setError(err.response?.data?.message || err.message || "Something went wrong.");
      }
    } finally {
      setIsLoading(false); // Note: If redirecting, this might not matter, but good for cleanup if redirect fails
    }
  };

  return (
    <ClaimContext.Provider
      value={{
        isModalOpen,
        openClaimModal,
        closeClaimModal,
        isLoading,
        error,
        handleClaim,
      }}
    >
      {children}
    </ClaimContext.Provider>
  );
}

export function useClaim() {
  const context = useContext(ClaimContext);
  if (context === undefined) {
    throw new Error("useClaim must be used within a ClaimProvider");
  }
  return context;
}
