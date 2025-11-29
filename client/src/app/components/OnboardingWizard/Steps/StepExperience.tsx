"use client";

import { useFormContext } from "react-hook-form";
import type { FormData } from "@/app/types/form";
import { EXPERIENCE_LEVELS } from "@/app/lib/form-constants";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export function StepExperience() {
  const { watch, setValue, formState: { errors } } = useFormContext<FormData>();
  const experience = watch("experience");

  return (
    <div className="space-y-4">
      <RadioGroup
        value={experience}
        onValueChange={(value) => setValue("experience", value, { shouldValidate: true })}
        className="space-y-3"
      >
        {EXPERIENCE_LEVELS.map((option) => (
          <div key={option.value} className="flex items-center space-x-3">
            <RadioGroupItem value={option.value} id={`experience-${option.value}`} />
            <Label
              htmlFor={`experience-${option.value}`}
              className="text-base font-medium cursor-pointer"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>

      {errors.experience && (
        <p className="text-sm text-destructive">{errors.experience.message}</p>
      )}
    </div>
  );
}
