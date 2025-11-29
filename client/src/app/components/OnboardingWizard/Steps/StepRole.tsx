"use client";

import { useFormContext } from "react-hook-form";
import { useState, useEffect } from "react";
import type { FormData } from "@/app/types/form";
import { ROLES } from "@/app/lib/form-constants";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export function StepRole() {
  const { watch, setValue, formState: { errors } } = useFormContext<FormData>();
  const role = watch("role");
  const [customRole, setCustomRole] = useState("");

  // When "other" is selected, initialize with existing custom value if any
  useEffect(() => {
    if (role && role !== "other" && !ROLES.some(r => r.value === role)) {
      // If role contains a custom value, set it
      setCustomRole(role);
    }
  }, [role]);

  const handleRadioChange = (value: string) => {
    if (value === "other") {
      setValue("role", customRole || "other", { shouldValidate: true });
    } else {
      setValue("role", value, { shouldValidate: true });
      setCustomRole("");
    }
  };

  const handleCustomRoleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setCustomRole(value);
    setValue("role", value || "other", { shouldValidate: true });
  };

  const isOtherSelected = role === "other" || (role && !ROLES.some(r => r.value === role));

  return (
    <div className="space-y-4">
      <RadioGroup
        value={isOtherSelected ? "other" : role}
        onValueChange={handleRadioChange}
        className="space-y-3"
      >
        {ROLES.map((option) => {
          if (option.value === "other") {
            return (
              <div key={option.value} className="flex items-center space-x-3">
                <RadioGroupItem value={option.value} id={`role-${option.value}`} />
                <Label
                  htmlFor={`role-${option.value}`}
                  className="text-base font-medium cursor-pointer"
                >
                  {option.label}
                </Label>
                <Input
                  type="text"
                  placeholder="Please specify your role"
                  value={customRole}
                  onChange={handleCustomRoleChange}
                  className="flex-1 max-w-xs"
                  disabled={!isOtherSelected}
                />
              </div>
            );
          }

          return (
            <div key={option.value} className="flex items-center space-x-3">
              <RadioGroupItem value={option.value} id={`role-${option.value}`} />
              <Label
                htmlFor={`role-${option.value}`}
                className="text-base font-medium cursor-pointer"
              >
                {option.label}
              </Label>
            </div>
          );
        })}
      </RadioGroup>

      {errors.role && (
        <p className="text-sm text-destructive">{errors.role.message}</p>
      )}
    </div>
  );
}
