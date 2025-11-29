"use client";

import { useFormContext } from "react-hook-form";
import type { FormData } from "@/app/types/form";
import { INTERESTS } from "@/app/lib/form-constants";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export function StepInterests() {
  const { watch, setValue, formState: { errors } } = useFormContext<FormData>();
  const interests = watch("interests") || [];

  const handleToggle = (value: string) => {
    const newInterests = interests.includes(value)
      ? interests.filter((i) => i !== value)
      : [...interests, value];
    setValue("interests", newInterests, { shouldValidate: true });
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {INTERESTS.map((option) => (
          <div key={option.value} className="flex items-center space-x-3">
            <Checkbox
              id={`interest-${option.value}`}
              checked={interests.includes(option.value)}
              onCheckedChange={() => handleToggle(option.value)}
            />
            <Label
              htmlFor={`interest-${option.value}`}
              className="text-base font-medium cursor-pointer"
            >
              {option.label}
            </Label>
          </div>
        ))}
      </div>

      {errors.interests && (
        <p className="text-sm text-destructive">{errors.interests.message}</p>
      )}
    </div>
  );
}
