# Landing Page with Multi-Step Onboarding Wizard - Complete Implementation Specification

## Project Overview

This document provides a comprehensive specification for implementing a landing page with an intelligent multi-step onboarding wizard for a HackerNews (https://thehackernews.com/) AI-powered article summary application.

### Core Concept

The landing page serves as the entry point for users. On first visit, users complete a multi-step wizard that collects their preferences for personalized security news content. The preferences are stored in localStorage and used to determine which AI-summarized articles to recommend.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **React:** Version 19
- **UI Components:** shadcn/ui
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **Form Management:** react-hook-form
- **Validation:** Zod
- **Storage:** Browser localStorage

## Design System

### Color Theme

**Primary Color:** #0000FF (Pure Blue)

**Blue Color Palette:**
- `--blue-main: #0000FF` - Primary blue
- `--blue-light: #4d4dff` - Light variant
- `--blue-lighter: #9999ff` - Lighter variant
- `--blue-lightest: #e6e6ff` - Lightest variant
- `--blue-dark: #0000cc` - Dark variant
- `--blue-darker: #000099` - Darker variant

**Base Colors:**
- **Background:** White (#ffffff)
- **Text:** Black (on white background), White (on blue background)
- **Navbar:** Blue themed
- **Buttons:** Blue themed
- **Cards:** White with subtle blue borders

### UI Component Library

All UI components use shadcn/ui:
- Button
- Card
- Select
- Checkbox
- RadioGroup
- Label
- Form (with react-hook-form integration)

## Application Flow

### User Journey

```
User visits "/" route
    ↓
Check localStorage for "filled-form"
    ↓
    ├─ "filled-form" EXISTS
    │      ↓
    │  Skip wizard → Show landing page directly
    │
    └─ "filled-form" DOES NOT EXIST
           ↓
       Check localStorage for "wizard-progress"
           ↓
           ├─ "wizard-progress" EXISTS
           │      ↓
           │  Resume wizard from saved step
           │
           └─ "wizard-progress" DOES NOT EXIST
                  ↓
              Start wizard from Step 1
                  ↓
              User completes all 5 steps
                  ↓
              Save data to "filled-form"
              Delete "wizard-progress"
                  ↓
              Show landing page
```

### localStorage Strategy

**Two separate localStorage keys:**

1. **`"filled-form"`** - Completed Form Data
   - Contains fully validated form data
   - Presence indicates user has completed onboarding
   - When exists: Skip wizard entirely, show landing page
   - Structure:
   ```typescript
   {
     role: string,
     interests: string[],
     experience: string,
     contentDepth: string,
     primaryGoal: string,
     frequency: string,
     timestamp: number
   }
   ```

2. **`"wizard-progress"`** - Partial Progress
   - Contains form data + current step number
   - Auto-saves after each step completion
   - When exists (but "filled-form" doesn't): Resume wizard from saved step
   - Cleared when form is fully completed
   - Structure:
   ```typescript
   {
     role: string,
     interests: string[],
     experience: string,
     contentDepth: string,
     primaryGoal: string,
     frequency: string,
     currentStep: number,
     timestamp: number
   }
   ```

**Key Behaviors:**
- Auto-save to "wizard-progress" after each step validation passes
- On final step submit: Move data to "filled-form" + delete "wizard-progress"
- Browser back button: Clear "wizard-progress" and restart from Step 1
- Reset button on landing page: Clear both keys and restart wizard

## Form Data Structure

### TypeScript Interfaces

```typescript
interface FormData {
  role: string;
  interests: string[];
  experience: string;
  contentDepth: string;
  primaryGoal: string;
  frequency: string;
}

interface FormProgress extends FormData {
  currentStep: number;
  timestamp: number;
}

interface CompletedForm extends FormData {
  timestamp: number;
}
```

### Zod Validation Schema

```typescript
const FormDataSchema = z.object({
  role: z.string().min(1, "Role is required"),
  interests: z.array(z.string()).min(1, "Select at least one interest"),
  experience: z.string().min(1, "Experience level is required"),
  contentDepth: z.string().min(1, "Content depth preference is required"),
  primaryGoal: z.string().min(1, "Primary goal is required"),
  frequency: z.string().min(1, "Frequency preference is required"),
});
```

## Multi-Step Wizard Form

### Form Structure

**Total Steps:** 5

**Step-by-Step Breakdown:**

---

### **Step 1: Role/Position**

**Question:** "What's your role?"

**Description:** "Help us understand your professional background"

**Input Type:** Single select (Radio buttons)

**Field Name:** `role`

**Validation:** Required (must select one)

**Options:**
```typescript
[
  { value: "developer", label: "Developer/Engineer" },
  { value: "security_analyst", label: "Security Analyst/Researcher" },
  { value: "ciso", label: "CISO/Security Manager" },
  { value: "it_admin", label: "IT Admin/DevOps" },
  { value: "product", label: "Product/Business" },
  { value: "student", label: "Student/Learning" },
  { value: "other", label: "Other" }
]
```

---

### **Step 2: Interest Categories**

**Question:** "What interests you?"

**Description:** "Select all security topics you want to follow (select at least one)"

**Input Type:** Multi-select (Checkboxes)

**Field Name:** `interests`

**Validation:** At least 1 selection required

**Options:**
```typescript
[
  { value: "malware", label: "Malware & Threats" },
  { value: "vulnerabilities", label: "Vulnerabilities & Exploits" },
  { value: "patch_management", label: "Patch Management" },
  { value: "enterprise_security", label: "Enterprise Security" },
  { value: "web_security", label: "Web/Application Security" },
  { value: "cloud_security", label: "Cloud Security" },
  { value: "ai_security", label: "AI/ML Security" },
  { value: "privacy", label: "Privacy & Compliance" },
  { value: "incident_response", label: "Incident Response" },
  { value: "security_tools", label: "Security Tools & Products" }
]
```

**Context for LLM:**
These categories will be passed as context to the LLM to determine which articles to recommend. The more categories selected, the broader the content recommendations.

---

### **Step 3: Experience Level**

**Question:** "Your experience level?"

**Description:** "How long have you been working in cybersecurity?"

**Input Type:** Single select (Radio buttons)

**Field Name:** `experience`

**Validation:** Required (must select one)

**Options:**
```typescript
[
  { value: "beginner", label: "Beginner (< 1 year)" },
  { value: "intermediate", label: "Intermediate (1-3 years)" },
  { value: "advanced", label: "Advanced (3-5 years)" },
  { value: "expert", label: "Expert (5+ years)" }
]
```

---

### **Step 4: Reading Preferences**

**Question:** "Reading preferences"

**Description:** "Tell us how you prefer to consume content"

**Input Type:** Two separate single-select fields (Radio buttons)

**Field Names:** `contentDepth` and `primaryGoal`

**Validation:** Both fields required

**Section 1 - Content Depth:**

Label: "Content depth"

Options:
```typescript
[
  { value: "quick", label: "Quick summaries" },
  { value: "deep", label: "Deep analysis" }
]
```

**Section 2 - Primary Goal:**

Label: "Primary goal"

Options:
```typescript
[
  { value: "informed", label: "Stay informed" },
  { value: "learn", label: "Learn new skills" },
  { value: "research", label: "Research" },
  { value: "news", label: "News monitoring" }
]
```

---

### **Step 5: Article Frequency**

**Question:** "How often do you want updates?"

**Description:** "Choose your preferred article delivery frequency"

**Input Type:** Single select (Radio buttons)

**Field Name:** `frequency`

**Validation:** Required (must select one)

**Options:**
```typescript
[
  { value: "daily", label: "Daily digest" },
  { value: "realtime", label: "Real-time updates" },
  { value: "weekly", label: "Weekly summary" }
]
```

---

## Wizard UI/UX Specifications

### Progress Indicator

**Position:** Top of wizard card, above form content

**Display Format:**
- Text: "Step {currentStep + 1} of 5" (left aligned)
- Step name: e.g., "Role", "Interests" (right aligned)
- Progress bar: Visual indicator showing completion percentage

**Progress Bar:**
- Full width
- Background: Gray (#e5e5e5)
- Fill color: Blue (#0000FF)
- Height: 8px
- Border radius: Full (rounded)
- Animation: Smooth transition when step changes

**Calculation:**
```javascript
width: `${((currentStep + 1) / 5) * 100}%`
```

### Navigation Buttons

**Previous Button:**
- Label: "Previous"
- Style: Outline variant (white background, blue border)
- Position: Bottom left
- Behavior:
  - Disabled on Step 1
  - Saves current form data to "wizard-progress" before navigation
  - No validation required for going back

**Next Button (Steps 1-4):**
- Label: "Next"
- Style: Primary (blue background, white text)
- Position: Bottom right
- Behavior:
  - Validates current step fields before proceeding
  - Only proceeds if validation passes
  - Saves form data to "wizard-progress" on success
  - Shows validation errors if fields invalid

**Complete Button (Step 5):**
- Label: "Complete"
- Style: Primary (blue background, white text)
- Position: Bottom right
- Behavior:
  - Validates all form fields
  - On success:
    1. Save data to "filled-form" localStorage
    2. Delete "wizard-progress" localStorage
    3. Trigger transition to landing page

### Card Layout

**Container:**
- Max width: 768px (2xl Tailwind breakpoint)
- Centered horizontally and vertically
- Padding: 16px (mobile), 24px (desktop)
- Background: White
- Shadow: Medium shadow for depth
- Border radius: 10px

**Card Structure:**
- Header: Question title + description
- Content: Form fields with appropriate spacing
- Footer: Navigation buttons

### Form Field Styling

**Radio Buttons:**
- Custom styled using shadcn RadioGroup
- Blue accent color when selected
- Smooth hover states
- Proper spacing between options (12px vertical)

**Checkboxes:**
- Custom styled using shadcn Checkbox
- Blue accent color when checked
- Smooth hover states
- Proper spacing between options (12px vertical)

**Labels:**
- Font size: 16px
- Font weight: Medium (500)
- Cursor: Pointer
- Color: Black (#000000)

### Validation & Error Handling

**Validation Timing:**
- On field change (real-time for user feedback)
- On "Next" button click (step-level validation)
- On "Complete" button click (full form validation)

**Error Display:**
- Below invalid field
- Red text color
- Small font size (14px)
- Clear, actionable error messages

**Validation Rules Per Step:**
- Step 1: `role` must be selected
- Step 2: At least 1 item in `interests` array
- Step 3: `experience` must be selected
- Step 4: Both `contentDepth` AND `primaryGoal` must be selected
- Step 5: `frequency` must be selected

## Landing Page Specifications

### Layout

**Container:**
- Max width: 1024px (4xl Tailwind breakpoint)
- Centered horizontally and vertically
- Padding: 16px (mobile), 24px (desktop)
- Background: White page background

**Card:**
- Full width within container
- Background: White
- Shadow: Medium shadow
- Border radius: 10px
- Padding: 24px

### Content (Phase 1 - Placeholder)

**Header:**
- Title: "Welcome to HackerNews Summaries"
- Font size: 3xl (30px)
- Font weight: Bold
- Color: Black

**Subheading:**
- Text: "Your personalized security news feed powered by AI"
- Font size: Base (16px)
- Color: Gray (#6b7280)

**Body:**
- Placeholder text: "Welcome to landing page"
- Font size: Large (18px)
- Color: Dark gray (#374151)

### Reset Functionality (Dev Tool)

**Purpose:** Allow developers to clear localStorage and restart the wizard for testing

**UI Flow:**

1. **Initial State:**
   - Button label: "Reset Preferences (Dev)"
   - Style: Outline variant (small)
   - Position: Below main content, separated by border-top

2. **Confirmation State:**
   - Prompt: "Are you sure you want to clear your preferences? You'll see the wizard again."
   - Two buttons:
     - "Yes, clear data" (destructive red variant)
     - "Cancel" (outline variant)

**Behavior:**
- Click "Reset Preferences" → Show confirmation
- Click "Yes, clear data":
  1. Call `clearAllFormData()` (clears both localStorage keys)
  2. Call `onReset()` callback
  3. Re-render page → Shows wizard (Step 1)
- Click "Cancel" → Hide confirmation, return to initial state

## Browser Behavior Specifications

### Hydration Safety

**Problem:** localStorage is client-side only; server-side rendering can cause hydration mismatches

**Solution:**
```typescript
const [hasCompletedForm, setHasCompletedForm] = useState<boolean | null>(null);

useEffect(() => {
  // Only check localStorage after component mounts (client-side)
  setHasCompletedForm(hasFormData());
}, []);

// Show loading state while checking
if (hasCompletedForm === null) {
  return <div>Loading...</div>;
}
```

**Why:** Ensures consistent rendering between server and client

### Browser Back Button Handling

**Behavior:** Pressing browser back button during wizard should clear partial progress and restart

**Implementation:**
```typescript
useEffect(() => {
  const handlePopState = () => {
    clearWizardProgress();
    setCurrentStep(0);
  };

  window.addEventListener("popstate", handlePopState);

  return () => {
    window.removeEventListener("popstate", handlePopState);
  };
}, []);
```

**Rationale:** Prevents users from getting stuck in inconsistent states when using browser navigation

## File Structure

### Directory Organization

```
client/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── form-storage.ts         # localStorage abstraction layer
│   │   ├── components/
│   │   │   ├── LandingPage/
│   │   │   │   └── LandingPage.tsx     # Landing page component
│   │   │   └── OnboardingWizard/
│   │   │       ├── OnboardingWizard.tsx  # Main wizard container
│   │   │       └── Steps/
│   │   │           ├── StepRole.tsx
│   │   │           ├── StepInterests.tsx
│   │   │           ├── StepExperience.tsx
│   │   │           ├── StepPreferences.tsx
│   │   │           └── StepFrequency.tsx
│   │   ├── hooks/
│   │   │   └── useFormWizard.ts        # Step state management hook
│   │   ├── lib/
│   │   │   └── form-constants.ts       # Form option constants
│   │   ├── types/
│   │   │   └── form.ts                 # TypeScript types & Zod schemas
│   │   ├── globals.css                 # Blue theme styles
│   │   └── page.tsx                    # Main entry point
│   └── components/
│       └── ui/                          # shadcn components
│           ├── button.tsx
│           ├── card.tsx
│           ├── checkbox.tsx
│           ├── form.tsx
│           ├── label.tsx
│           ├── radio-group.tsx
│           └── select.tsx
```

## Implementation Files

### 1. Types & Validation (`src/app/types/form.ts`)

**Purpose:** Define TypeScript interfaces and Zod validation schemas

**Exports:**
- `FormDataSchema` - Zod schema for validation
- `FormData` - TypeScript interface
- `FormProgress` - Interface with currentStep
- `CompletedForm` - Interface with timestamp

### 2. Constants (`src/app/lib/form-constants.ts`)

**Purpose:** Centralize all form options and default values

**Exports:**
- `ROLES` - Array of role options
- `INTERESTS` - Array of interest category options
- `EXPERIENCE_LEVELS` - Array of experience options
- `CONTENT_DEPTH` - Array of content depth options
- `PRIMARY_GOALS` - Array of primary goal options
- `FREQUENCY` - Array of frequency options
- `TOTAL_STEPS` - Number (5)
- `DEFAULT_FORM_DATA` - Object with empty values

### 3. Storage Layer (`src/app/api/form-storage.ts`)

**Purpose:** Abstract localStorage operations with type safety

**Exports:**

**Completed Form Functions:**
- `getFormData(): CompletedForm | null` - Retrieve completed form
- `saveFormData(formData: FormData): void` - Save completed form
- `hasFormData(): boolean` - Check if completed form exists
- `clearFormData(): void` - Remove completed form

**Wizard Progress Functions:**
- `getWizardProgress(): FormProgress | null` - Retrieve partial progress
- `saveWizardProgress(formData: FormData, currentStep: number): void` - Save progress
- `hasWizardProgress(): boolean` - Check if progress exists
- `clearWizardProgress(): void` - Remove progress

**Utility:**
- `clearAllFormData(): void` - Clear both keys

**Implementation Notes:**
- All functions check `typeof window === "undefined"` for SSR safety
- Handles JSON parse errors gracefully
- Auto-clears wizard progress when saving completed form

### 4. Form Wizard Hook (`src/app/hooks/useFormWizard.ts`)

**Purpose:** Manage wizard step state and navigation logic

**Returns:**
```typescript
{
  currentStep: number,        // Current step index (0-4)
  goNext: (formData: FormData) => void,
  goPrev: (formData: FormData) => void,
  saveProgress: (formData: FormData) => void,
  isFirstStep: boolean,
  isLastStep: boolean
}
```

**Behaviors:**
- Loads saved progress from localStorage on mount
- Listens for browser back button (popstate event)
- Saves progress to localStorage on navigation
- Prevents navigation beyond step boundaries

### 5. Step Components

Each step component:
- Uses `useFormContext<FormData>()` from react-hook-form
- Renders shadcn Card with header + content
- Uses appropriate shadcn input components (RadioGroup, Checkbox)
- Implements real-time value updates with `setValue()`

**Common Pattern:**
```typescript
const { watch, setValue } = useFormContext<FormData>();
const fieldValue = watch("fieldName");

// Update on change
onChange={(value) => setValue("fieldName", value)}
```

### 6. Onboarding Wizard Container (`src/app/components/OnboardingWizard/OnboardingWizard.tsx`)

**Purpose:** Orchestrate the wizard flow

**Props:**
```typescript
interface OnboardingWizardProps {
  onComplete: () => void;  // Callback when wizard completes
}
```

**Responsibilities:**
- Initialize react-hook-form with Zod resolver
- Load saved progress on mount
- Render current step component
- Show progress indicator
- Handle step validation
- Manage navigation buttons
- Save to "filled-form" on completion

**Key Functions:**
```typescript
validateCurrentStep(): Promise<boolean>  // Validate current step fields
handleNext(): void                       // Validate + go to next step
handlePrev(): void                       // Save + go to previous step
onSubmit(data): void                     // Save to completed + callback
```

### 7. Landing Page Component (`src/app/components/LandingPage/LandingPage.tsx`)

**Purpose:** Display landing page with reset functionality

**Props:**
```typescript
interface LandingPageProps {
  onReset: () => void;  // Callback when user resets preferences
}
```

**Features:**
- Placeholder welcome message
- Reset button with confirmation dialog
- Calls `clearAllFormData()` on confirm
- Triggers `onReset()` callback to re-render wizard

### 8. Main Entry Point (`src/app/page.tsx`)

**Purpose:** Conditional rendering logic

**Flow:**
1. Check "filled-form" in localStorage (client-side only)
2. If exists → Render `<LandingPage />`
3. If not exists → Render `<OnboardingWizard />`
4. Show loading state during hydration check

**State Management:**
```typescript
const [hasCompletedForm, setHasCompletedForm] = useState<boolean | null>(null);

// OnboardingWizard onComplete callback
() => setHasCompletedForm(true)

// LandingPage onReset callback
() => setHasCompletedForm(false)
```

## Installation & Setup

### Step 1: Initialize shadcn

```bash
npx shadcn@latest init -d
```

This creates:
- `components.json` configuration file
- `src/lib/utils.ts` utility functions
- Updates `globals.css` with CSS variables

### Step 2: Install shadcn Components

```bash
npx shadcn@latest add button card select checkbox radio-group label form -y
```

This installs to `src/components/ui/`:
- button.tsx
- card.tsx
- select.tsx
- checkbox.tsx
- radio-group.tsx
- label.tsx
- form.tsx

### Step 3: Install Form Dependencies

```bash
npm install react-hook-form zod @hookform/resolvers
```

### Step 4: Configure Blue Theme

Update `src/app/globals.css`:

**Key Variables to Change:**
```css
:root {
  --blue-main: #0000FF;
  --blue-light: #4d4dff;
  --blue-lighter: #9999ff;
  --blue-lightest: #e6e6ff;
  --blue-dark: #0000cc;
  --blue-darker: #000099;

  --main: #ffffff;  /* Page background */
  --hover: #f5f5f5;
  --current: #0000FF;

  /* shadcn CSS variables (oklch format) */
  --primary: oklch(0.45 0.313 264.05);  /* Blue */
  --primary-foreground: oklch(1 0 0);    /* White */
  --ring: oklch(0.45 0.313 264.05);      /* Blue focus ring */
  /* ... additional variables */
}

html,
body {
  color: black;  /* Change from white to black */
}
```

## Testing Checklist

### Wizard Flow Tests

- [ ] First visit shows wizard (Step 1)
- [ ] Progress bar updates correctly
- [ ] Can navigate forward with valid data
- [ ] Cannot navigate forward with invalid data
- [ ] Can navigate backward without validation
- [ ] Previous button disabled on Step 1
- [ ] Each step saves to "wizard-progress"
- [ ] Completing wizard saves to "filled-form"
- [ ] Completing wizard deletes "wizard-progress"
- [ ] Completing wizard shows landing page

### Resume Flow Tests

- [ ] Closing browser mid-wizard preserves progress
- [ ] Reopening page resumes at correct step
- [ ] Form fields retain saved values
- [ ] Can complete wizard from resumed state

### Browser Navigation Tests

- [ ] Browser back button clears wizard progress
- [ ] Browser back button restarts from Step 1
- [ ] Browser back button does not affect completed form

### Landing Page Tests

- [ ] Landing page shows after wizard completion
- [ ] Landing page shows on subsequent visits
- [ ] Reset button shows confirmation dialog
- [ ] Confirming reset clears both localStorage keys
- [ ] Confirming reset shows wizard
- [ ] Canceling reset keeps landing page

### Data Persistence Tests

- [ ] localStorage "filled-form" persists across sessions
- [ ] localStorage "wizard-progress" persists across sessions
- [ ] Clearing localStorage restarts flow correctly

### Validation Tests

- [ ] Step 1: Cannot proceed without selecting role
- [ ] Step 2: Cannot proceed without selecting at least 1 interest
- [ ] Step 3: Cannot proceed without selecting experience
- [ ] Step 4: Cannot proceed without selecting both preferences
- [ ] Step 5: Cannot proceed without selecting frequency
- [ ] Error messages display correctly
- [ ] Errors clear when field becomes valid

### UI/UX Tests

- [ ] Blue theme applied correctly (buttons, progress bar, focus states)
- [ ] White background on all screens
- [ ] Text readable (black on white)
- [ ] Cards have proper shadows and borders
- [ ] Responsive on mobile devices
- [ ] Smooth transitions between steps
- [ ] Loading state shows during hydration check

## Future Enhancements (Out of Scope for Phase 1)

1. **Actual Landing Page Content**
   - Replace placeholder with real article summaries
   - Implement complex layout (grid/list/featured)
   - Add filtering and search

2. **Backend Integration**
   - API endpoints for fetching articles
   - LLM integration for personalized recommendations
   - User authentication

3. **Enhanced Wizard Features**
   - Ability to edit preferences from landing page
   - Skip wizard option (use defaults)
   - Multi-language support

4. **Analytics**
   - Track wizard completion rate
   - Track which interests are most popular
   - A/B test different question phrasings

## Context for LLM Article Recommendations

The form data collected will be passed to an LLM with the following context structure:

```typescript
const userContext = {
  role: formData.role,           // Professional role/position
  interests: formData.interests, // Array of security topic interests
  experience: formData.experience, // Experience level in cybersecurity
  contentDepth: formData.contentDepth, // Preference for quick vs deep analysis
  primaryGoal: formData.primaryGoal,   // Why they read security news
  frequency: formData.frequency        // How often they want updates
};
```

**How LLM Uses This Data:**

1. **Role:** Determines technical depth and relevance
   - Developer → More technical implementation details
   - CISO → Strategic and risk management focus
   - Student → Educational and foundational content

2. **Interests:** Filters articles by category
   - Only show articles matching selected interests
   - Prioritize articles spanning multiple selected interests

3. **Experience:** Adjusts complexity
   - Beginner → More explanatory content, avoid jargon
   - Expert → Skip basics, focus on novel insights

4. **Content Depth:** Determines summary style
   - Quick → Bullet points, key takeaways only
   - Deep → Comprehensive analysis, technical details

5. **Primary Goal:** Shapes content angle
   - Stay informed → Focus on what happened
   - Learn → Include how-to and educational context
   - Research → Technical details and methodologies
   - News monitoring → Breaking news and trends

6. **Frequency:** Affects content curation
   - Daily → Fresh articles from last 24 hours
   - Real-time → Immediate notification of breaking news
   - Weekly → Curated highlights from past week

## Key Design Decisions & Rationale

### Why Two localStorage Keys?

**Decision:** Use "filled-form" and "wizard-progress" separately

**Rationale:**
- Clear semantic separation: "filled-form" = complete, "wizard-progress" = partial
- Prevents accidentally skipping wizard with incomplete data
- Enables resume functionality without complex state management
- Easy to distinguish between "user completed onboarding" vs "user abandoned mid-flow"

### Why Browser Back Clears Progress?

**Decision:** Back button clears wizard progress and restarts

**Rationale:**
- Prevents complex state synchronization issues
- Browser history and wizard step state can desync easily
- Simplifies implementation significantly
- Users rarely use back button intentionally during forms
- If they do, starting fresh is safer than corrupted state

### Why Client-Side Only (No Backend)?

**Decision:** Phase 1 uses only localStorage, no API calls

**Rationale:**
- Faster initial implementation
- No backend dependency for MVP
- Sufficient for demo/prototype
- Easy migration path to backend later
- Data structure already defined for API payload

### Why 5 Steps Instead of Fewer?

**Decision:** Break form into 5 distinct steps

**Rationale:**
- Each step has clear, focused purpose
- Reduces cognitive load (one question at a time)
- Better mobile experience (less scrolling)
- Higher completion rates than long single-page forms
- Progress bar provides sense of achievement

### Why Auto-Save Progress?

**Decision:** Save to localStorage after each step

**Rationale:**
- Prevents data loss if user closes browser
- Enables resume functionality
- No extra "Save Draft" button needed
- Transparent to user (automatic behavior)

## Summary

This specification provides everything needed to implement a fully functional multi-step onboarding wizard with localStorage persistence, intelligent resume functionality, and a clean blue-themed UI using shadcn components. The form collects comprehensive user preferences that will be used to power personalized AI article recommendations in future phases.
