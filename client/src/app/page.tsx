"use client";

import { useState, useEffect } from "react";
import { hasFormData } from "@/app/api/form-storage";
import { OnboardingWizard } from "@/app/components/OnboardingWizard/OnboardingWizard";
import { LandingPage } from "@/app/components/LandingPage/LandingPage";

export default function Home() {
  const [hasCompletedForm, setHasCompletedForm] = useState<boolean | null>(null);

  // Check localStorage on mount (client-side only)
  useEffect(() => {
    setHasCompletedForm(hasFormData());
  }, []);

  // Loading state while checking localStorage (prevents hydration mismatch)
  if (hasCompletedForm === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  // Show wizard if form not completed
  if (!hasCompletedForm) {
    return <OnboardingWizard onComplete={() => setHasCompletedForm(true)} />;
  }

  // Show landing page if form completed
  return <LandingPage onReset={() => setHasCompletedForm(false)} />;
}
