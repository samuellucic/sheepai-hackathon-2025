"use client";

import { useFormContext } from "react-hook-form";
import type { FormData } from "@/app/types/form";
import { CONTENT_DEPTH, PRIMARY_GOALS } from "@/app/lib/form-constants";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export function StepPreferences() {
  const { watch, setValue, formState: { errors } } = useFormContext<FormData>();
  const contentDepth = watch("contentDepth");
  const primaryGoal = watch("primaryGoal");

  return (
    <div className="space-y-6">
      {/* Content Depth */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-muted-foreground">Content depth</h4>
        <RadioGroup
          value={contentDepth}
          onValueChange={(value) => setValue("contentDepth", value, { shouldValidate: true })}
          className="space-y-3"
        >
          {CONTENT_DEPTH.map((option) => (
            <div key={option.value} className="flex items-center space-x-3">
              <RadioGroupItem value={option.value} id={`depth-${option.value}`} />
              <Label
                htmlFor={`depth-${option.value}`}
                className="text-base font-medium cursor-pointer"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
        {errors.contentDepth && (
          <p className="text-sm text-destructive">{errors.contentDepth.message}</p>
        )}
      </div>

      {/* Primary Goal */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-muted-foreground">Primary goal</h4>
        <RadioGroup
          value={primaryGoal}
          onValueChange={(value) => setValue("primaryGoal", value, { shouldValidate: true })}
          className="space-y-3"
        >
          {PRIMARY_GOALS.map((option) => (
            <div key={option.value} className="flex items-center space-x-3">
              <RadioGroupItem value={option.value} id={`goal-${option.value}`} />
              <Label
                htmlFor={`goal-${option.value}`}
                className="text-base font-medium cursor-pointer"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
        {errors.primaryGoal && (
          <p className="text-sm text-destructive">{errors.primaryGoal.message}</p>
        )}
      </div>
    </div>
  );
}
