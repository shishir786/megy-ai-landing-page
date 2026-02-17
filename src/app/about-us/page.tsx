"use client";

import { LegalContentLayout } from "@/components/layout/LegalContentLayout";
import { legalService } from "@/services/legalService";

export default function AboutUsPage() {
  return (
    <LegalContentLayout
      title="About Us"
      fetchContent={legalService.getAboutUs}
    />
  );
}
