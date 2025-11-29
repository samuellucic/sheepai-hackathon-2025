"use client"

import { Button } from "@/components/ui/button"
import ArticleCard from "@components/article-card"
import { Filter, Sparkles } from "lucide-react"

const articles = [
  {
    id: "1",
    title: "Getting Started with Next.js 16",
    summary:
      "Learn about the latest features in Next.js 16, including improved caching APIs, React 19 support, and Turbopack stability.",
    href: "/article/1",
  },
  {
    id: "2",
    title: "Building AI-Powered Applications",
    summary:
      "Discover how to integrate AI capabilities into your web applications using the Vercel AI SDK and modern LLM providers.",
    href: "/article/2",
  },
  {
    id: "3",
    title: "Server Components Deep Dive",
    summary:
      "Understanding React Server Components and how they revolutionize data fetching and server-side rendering patterns.",
    href: "/article/3",
  },
  {
    id: "4",
    title: "Optimizing Web Performance",
    summary:
      "Best practices for improving Core Web Vitals, reducing bundle sizes, and creating lightning-fast user experiences.",
    href: "/article/4",
  },
  {
    id: "5",
    title: "Database Integration Patterns",
    summary:
      "Explore different approaches to connecting databases with your Next.js application, from ORMs to raw SQL.",
    href: "/article/5",
  },
  {
    id: "6",
    title: "Authentication Best Practices",
    summary: "Implementing secure authentication flows with modern standards like OAuth, JWT, and session management.",
    href: "/article/6",
  },
]

export default function ArticlesSection() {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-balance">Articles</h1>
            <p className="text-sm text-muted-foreground mt-1">Discover insights and best practices</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Sparkles className="h-4 w-4 mr-2" />
              Personalize
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </header>

      {/* Articles List */}
      <div className="flex-1 overflow-y-auto py-6">
        <div className="mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="flex flex-col gap-4">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
