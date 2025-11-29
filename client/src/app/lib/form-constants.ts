import type { FormData } from "@/app/types/form";

export const ROLES = [
  { value: "developer", label: "Developer/Engineer" },
  { value: "security_analyst", label: "Security Analyst/Researcher" },
  { value: "ciso", label: "CISO/Security Manager" },
  { value: "it_admin", label: "IT Admin/DevOps" },
  { value: "product", label: "Product/Business" },
  { value: "student", label: "Student/Learning" },
  { value: "other", label: "Other" },
] as const;

export const INTERESTS = [
  { value: "malware", label: "Malware & Threats" },
  { value: "vulnerabilities", label: "Vulnerabilities & Exploits" },
  { value: "patch_management", label: "Patch Management" },
  { value: "enterprise_security", label: "Enterprise Security" },
  { value: "web_security", label: "Web/Application Security" },
  { value: "cloud_security", label: "Cloud Security" },
  { value: "ai_security", label: "AI/ML Security" },
  { value: "privacy", label: "Privacy & Compliance" },
  { value: "incident_response", label: "Incident Response" },
  { value: "security_tools", label: "Security Tools & Products" },
] as const;

export const EXPERIENCE_LEVELS = [
  { value: "beginner", label: "Beginner (< 1 year)" },
  { value: "intermediate", label: "Intermediate (1-3 years)" },
  { value: "advanced", label: "Advanced (3-5 years)" },
  { value: "expert", label: "Expert (5+ years)" },
] as const;

export const CONTENT_DEPTH = [
  { value: "quick", label: "Quick summaries" },
  { value: "deep", label: "Deep analysis" },
] as const;

export const PRIMARY_GOALS = [
  { value: "informed", label: "Stay informed" },
  { value: "learn", label: "Learn new skills" },
  { value: "news", label: "News monitoring" },
] as const;

export const FREQUENCY = [
  { value: "daily", label: "Daily digest" },
  { value: "realtime", label: "Real-time updates" },
  { value: "weekly", label: "Weekly summary" },
] as const;

export const TOTAL_STEPS = 5;

export const STEP_INFO = [
  { title: "Role", question: "What's your role?", description: "Help us understand your professional background" },
  { title: "Interests", question: "What interests you?", description: "Select all security topics you want to follow (select at least one)" },
  { title: "Experience", question: "Your experience level?", description: "How long have you been working in cybersecurity?" },
  { title: "Preferences", question: "Reading preferences", description: "Tell us how you prefer to consume content" },
  { title: "Frequency", question: "How often do you want updates?", description: "Choose your preferred article delivery frequency" },
] as const;

export const DEFAULT_FORM_DATA: FormData = {
  role: "",
  interests: [],
  experience: "",
  contentDepth: "",
  primaryGoal: "",
  frequency: "",
};
