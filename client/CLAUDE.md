# HackerNews Summary App

AI-powered summaries of HackerNews articles (https://thehackernews.com/).

## Tech Stack
- Next.js 16 (App Router)
- React 19
- shadcn/ui components
- Tailwind CSS v4
- TypeScript

## Pages & Flow

### "/" (Landing Page)
1. Check localStorage for "filled-form"
2. If missing → show multi-step wizard form → save to localStorage → show landing
3. If exists → skip directly to landing content

**Form:** 4-step wizard collecting user preferences for article summaries (topics, preferences)

**Landing:** Displays AI-summarized HN articles (complex layout TBD)

## Development
- Use shadcn components for all UI
- Mock data initially; backend integration later
- localStorage key: "filled-form" for user preferences
