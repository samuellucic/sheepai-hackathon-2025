"use client";

import { useState, useEffect, useCallback } from "react";
import type { FormData } from "@/app/types/form";
import {
  getWizardProgress,
  saveWizardProgress,
  clearWizardProgress,
} from "@/app/api/form-storage";
import { TOTAL_STEPS, DEFAULT_FORM_DATA } from "@/app/lib/form-constants";

interface UseFormWizardReturn {
  currentStep: number;
  initialFormData: FormData;
  isLoading: boolean;
  goNext: (formData: FormData) => void;
  goPrev: (formData: FormData) => void;
  saveProgress: (formData: FormData) => void;
  resetWizard: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}

export function useFormWizard(): UseFormWizardReturn {
  const [currentStep, setCurrentStep] = useState(0);
  const [initialFormData, setInitialFormData] = useState<FormData>(DEFAULT_FORM_DATA);
  const [isLoading, setIsLoading] = useState(true);

  // Load saved progress on mount
  useEffect(() => {
    const progress = getWizardProgress();
    if (progress) {
      setCurrentStep(progress.currentStep);
      setInitialFormData({
        role: progress.role,
        interests: progress.interests,
        experience: progress.experience,
        contentDepth: progress.contentDepth,
        primaryGoal: progress.primaryGoal,
        frequency: progress.frequency,
      });
    }
    setIsLoading(false);
  }, []);

  // Handle browser back button
  useEffect(() => {
    const handlePopState = () => {
      clearWizardProgress();
      setCurrentStep(0);
      setInitialFormData(DEFAULT_FORM_DATA);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const saveProgress = useCallback((formData: FormData) => {
    saveWizardProgress(formData, currentStep);
  }, [currentStep]);

  const goNext = useCallback((formData: FormData) => {
    if (currentStep < TOTAL_STEPS - 1) {
      const nextStep = currentStep + 1;
      saveWizardProgress(formData, nextStep);
      setCurrentStep(nextStep);
    }
  }, [currentStep]);

  const goPrev = useCallback((formData: FormData) => {
    if (currentStep > 0) {
      const prevStep = currentStep - 1;
      saveWizardProgress(formData, prevStep);
      setCurrentStep(prevStep);
    }
  }, [currentStep]);

  const resetWizard = useCallback(() => {
    clearWizardProgress();
    setCurrentStep(0);
    setInitialFormData(DEFAULT_FORM_DATA);
  }, []);

  return {
    currentStep,
    initialFormData,
    isLoading,
    goNext,
    goPrev,
    saveProgress,
    resetWizard,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === TOTAL_STEPS - 1,
  };
}
