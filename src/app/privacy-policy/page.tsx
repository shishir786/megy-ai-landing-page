"use client";

import { LegalContentLayout } from "@/components/layout/LegalContentLayout";
import { legalService } from "@/services/legalService";

export default function PrivacyPolicyPage() {
  return (
    <LegalContentLayout
      title="Privacy Policy"
      fetchContent={legalService.getPrivacyPolicy}
    />
  );
}
