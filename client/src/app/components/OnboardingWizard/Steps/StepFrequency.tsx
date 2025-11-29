"use client";

import { useFormContext } from "react-hook-form";
import type { FormData } from "@/app/types/form";
import { FREQUENCY } from "@/app/lib/form-constants";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export function StepFrequency() {
  const { watch, setValue, formState: { errors } } = useFormContext<FormData>();
  const frequency = watch("frequency");

  return (
    <div className="space-y-4">
      <RadioGroup
        value={frequency}
        onValueChange={(value) => setValue("frequency", value, { shouldValidate: true })}
        className="space-y-3"
      >
        {FREQUENCY.map((option) => (
          <div key={option.value} className="flex items-center space-x-3">
            <RadioGroupItem value={option.value} id={`frequency-${option.value}`} />
            <Label
              htmlFor={`frequency-${option.value}`}
              className="text-base font-medium cursor-pointer"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </RadioGroup>

      {errors.frequency && (
        <p className="text-sm text-destructive">{errors.frequency.message}</p>
      )}
    </div>
  );
}
