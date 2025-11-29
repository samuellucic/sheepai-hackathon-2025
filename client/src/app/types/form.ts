import { z } from "zod";

// Zod validation schema
export const FormDataSchema = z.object({
  role: z.string().min(1, "Role is required"),
  interests: z.array(z.string()).min(1, "Select at least one interest"),
  experience: z.string().min(1, "Experience level is required"),
  contentDepth: z.string().min(1, "Content depth preference is required"),
  primaryGoal: z.string().min(1, "Primary goal is required"),
  frequency: z.string().min(1, "Frequency preference is required"),
});

// Base form data type (inferred from schema)
export type FormData = z.infer<typeof FormDataSchema>;

// Wizard progress (partial form + step tracking)
export interface FormProgress extends FormData {
  currentStep: number;
  timestamp: number;
}

// Completed form (full form + completion timestamp)
export interface CompletedForm extends FormData {
  timestamp: number;
}

// Step validation schemas (for per-step validation)
export const StepSchemas = {
  0: z.object({ role: z.string().min(1, "Role is required") }),
  1: z.object({ interests: z.array(z.string()).min(1, "Select at least one interest") }),
  2: z.object({ experience: z.string().min(1, "Experience level is required") }),
  3: z.object({
    contentDepth: z.string().min(1, "Content depth preference is required"),
    primaryGoal: z.string().min(1, "Primary goal is required"),
  }),
  4: z.object({ frequency: z.string().min(1, "Frequency preference is required") }),
} as const;
