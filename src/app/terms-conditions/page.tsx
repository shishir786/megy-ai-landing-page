"use client";

import { LegalContentLayout } from "@/components/layout/LegalContentLayout";
import { legalService } from "@/services/legalService";

export default function TermsConditionsPage() {
  return (
    <LegalContentLayout
      title="Terms & Conditions"
      fetchContent={legalService.getTermsConditions}
    />
  );
}
