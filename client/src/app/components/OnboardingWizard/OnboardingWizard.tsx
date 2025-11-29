"use client";

import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import type { FormData } from "@/app/types/form";
import { FormDataSchema, StepSchemas } from "@/app/types/form";
import { useFormWizard } from "@/app/hooks/useFormWizard";
import { saveFormData } from "@/app/api/form-storage";
import { STEP_INFO, TOTAL_STEPS } from "@/app/lib/form-constants";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { StepRole } from "./Steps/StepRole";
import { StepInterests } from "./Steps/StepInterests";
import { StepExperience } from "./Steps/StepExperience";
import { StepPreferences } from "./Steps/StepPreferences";
import { StepFrequency } from "./Steps/StepFrequency";

interface OnboardingWizardProps {
  onComplete: () => void;
}

const STEP_COMPONENTS = [
  StepRole,
  StepInterests,
  StepExperience,
  StepPreferences,
  StepFrequency,
];

export function OnboardingWizard({ onComplete }: OnboardingWizardProps) {
  const {
    currentStep,
    initialFormData,
    isLoading,
    goNext,
    goPrev,
    isFirstStep,
    isLastStep,
  } = useFormWizard();

  const methods = useForm<FormData>({
    resolver: zodResolver(FormDataSchema),
    defaultValues: initialFormData,
    mode: "onChange",
  });

  // Reset form when initialFormData changes (e.g., loaded from localStorage)
  useEffect(() => {
    methods.reset(initialFormData);
  }, [initialFormData, methods]);

  const validateCurrentStep = async (): Promise<boolean> => {
    const schema = StepSchemas[currentStep as keyof typeof StepSchemas];
    const values = methods.getValues();

    try {
      await schema.parseAsync(values);
      return true;
    } catch {
      // Trigger validation to show errors
      await methods.trigger();
      return false;
    }
  };

  const handleNext = async () => {
    const isValid = await validateCurrentStep();
    if (isValid) {
      goNext(methods.getValues());
    }
  };

  const handlePrev = () => {
    goPrev(methods.getValues());
  };

  const handleComplete = async () => {
    const isValid = await methods.trigger();
    if (isValid) {
      const data = methods.getValues();
      saveFormData(data);
      onComplete();
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
      </div>
    );
  }

  const StepComponent = STEP_COMPONENTS[currentStep];
  const stepInfo = STEP_INFO[currentStep];
  const progressPercent = ((currentStep + 1) / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl h-[95vh] flex flex-col">
        <CardHeader className="flex-shrink-0">
          <CardTitle className="text-2xl">{stepInfo.question}</CardTitle>
          <CardDescription>{stepInfo.description}</CardDescription>
        </CardHeader>

        <FormProvider {...methods}>
          <CardContent className="flex-1 overflow-y-auto">
            <StepComponent />
          </CardContent>
        </FormProvider>

        {/* Progress indicator */}
        <div className="px-6 pb-4 flex-shrink-0">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Step {currentStep + 1} of {TOTAL_STEPS}</span>
            <span>{stepInfo.title}</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <CardFooter className="flex justify-between flex-shrink-0">
          <Button
            variant="outline"
            onClick={handlePrev}
            disabled={isFirstStep}
          >
            Previous
          </Button>

          {isLastStep ? (
            <Button onClick={handleComplete}>
              Complete
            </Button>
          ) : (
            <Button onClick={handleNext}>
              Next
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
