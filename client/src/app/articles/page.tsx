import { notFound } from "next/navigation"
import ArticleContent from "@components/article-page"

// Sample articles data - replace with your backend API call
const articles = [
  {
    id: "1",
    title: "Getting Started with Next.js 16",
    content: `# Getting Started with Next.js 16

Next.js 16 brings exciting new features and improvements that make building web applications even better.

## What's New

### Improved Caching APIs
The new caching APIs provide more control over how your data is cached and revalidated. With \`revalidateTag()\`, you can now specify cache profiles for stale-while-revalidate behavior.

### React 19 Support
Full support for React 19 features including the new \`useEffectEvent\` hook and \`<Activity>\` component for better state management.

### Turbopack is Stable
Turbopack is now the default bundler, offering significantly faster build times and improved developer experience.

## Getting Started

To create a new Next.js 16 project, run:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

This will set up a new project with all the latest features enabled by default.

## Conclusion

Next.js 16 represents a significant step forward in web development, making it easier than ever to build fast, scalable applications.`,
    originalUrl: "https://nextjs.org/blog/next-16",
  },
  {
    id: "2",
    title: "Building AI-Powered Applications",
    content: `# Building AI-Powered Applications

AI is transforming how we build web applications. Learn how to integrate AI capabilities seamlessly.

## The AI SDK

The Vercel AI SDK provides a unified interface for working with multiple AI providers.

## Example Implementation

Here's how to get started with streaming AI responses:

\`\`\`typescript
import { generateText } from "ai"

const { text } = await generateText({
  model: "openai/gpt-4.1",
  prompt: "What is love?"
})
\`\`\`

## Best Practices

Always handle errors gracefully and implement proper rate limiting for production applications.`,
    originalUrl: "https://sdk.vercel.ai/docs",
  },
]

export default async function ArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const article = articles.find((a) => a.id === id)

  if (!article) {
    notFound()
  }

  return <ArticleContent article={article} />
}
