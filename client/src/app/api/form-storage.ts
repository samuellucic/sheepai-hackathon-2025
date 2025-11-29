import type { FormData, FormProgress, CompletedForm } from "@/app/types/form";

const FILLED_FORM_KEY = "filled-form";
const WIZARD_PROGRESS_KEY = "wizard-progress";

// SSR safety check
const isClient = typeof window !== "undefined";

// ============================================
// Completed Form Functions
// ============================================

export function getFormData(): CompletedForm | null {
  if (!isClient) return null;

  try {
    const data = localStorage.getItem(FILLED_FORM_KEY);
    if (!data) return null;
    return JSON.parse(data) as CompletedForm;
  } catch {
    return null;
  }
}

export function saveFormData(formData: FormData): void {
  if (!isClient) return;

  const completedForm: CompletedForm = {
    ...formData,
    timestamp: Date.now(),
  };

  localStorage.setItem(FILLED_FORM_KEY, JSON.stringify(completedForm));
  // Clear wizard progress when form is completed
  clearWizardProgress();
}

export function hasFormData(): boolean {
  if (!isClient) return false;
  return localStorage.getItem(FILLED_FORM_KEY) !== null;
}

export function clearFormData(): void {
  if (!isClient) return;
  localStorage.removeItem(FILLED_FORM_KEY);
}

// ============================================
// Wizard Progress Functions
// ============================================

export function getWizardProgress(): FormProgress | null {
  if (!isClient) return null;

  try {
    const data = localStorage.getItem(WIZARD_PROGRESS_KEY);
    if (!data) return null;
    return JSON.parse(data) as FormProgress;
  } catch {
    return null;
  }
}

export function saveWizardProgress(formData: FormData, currentStep: number): void {
  if (!isClient) return;

  const progress: FormProgress = {
    ...formData,
    currentStep,
    timestamp: Date.now(),
  };

  localStorage.setItem(WIZARD_PROGRESS_KEY, JSON.stringify(progress));
}

export function hasWizardProgress(): boolean {
  if (!isClient) return false;
  return localStorage.getItem(WIZARD_PROGRESS_KEY) !== null;
}

export function clearWizardProgress(): void {
  if (!isClient) return;
  localStorage.removeItem(WIZARD_PROGRESS_KEY);
}

// ============================================
// Utility Functions
// ============================================

export function clearAllFormData(): void {
  clearFormData();
  clearWizardProgress();
}
