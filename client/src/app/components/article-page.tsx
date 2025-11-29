"use client"

import ReactMarkdown from "react-markdown"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"

interface ArticleContentProps {
  article: {
    id: string
    title: string
    content: string
    originalUrl: string
  }
}

export default function ArticleContent({ article }: ArticleContentProps) {
  const [isEngaged, setIsEngaged] = useState(false)
  const [answer, setAnswer] = useState("")
  const [feedback, setFeedback] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) return

    setIsLoading(true)
    try {
      const response = await fetch("/api/engagement-feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: "What are your key takeaways from this article?",
          answer,
        }),
      })

      const data = await response.json()
      setFeedback(data.feedback)
    } catch (error) {
      console.error("Error getting feedback:", error)
      setFeedback("Sorry, there was an error processing your answer.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto px-6 sm:px-8 max-w-7xl py-12 flex gap-12">
        {/* Article Content */}
        <article className="flex-1 max-w-3xl">
          <div className="prose prose-neutral dark:prose-invert max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-4xl font-bold mb-6 text-balance leading-tight">{children}</h1>
                ),
                h2: ({ children }) => <h2 className="text-2xl font-semibold mt-8 mb-4 text-balance">{children}</h2>,
                h3: ({ children }) => <h3 className="text-xl font-semibold mt-6 mb-3 text-balance">{children}</h3>,
                p: ({ children }) => <p className="text-base leading-relaxed mb-4 text-pretty">{children}</p>,
                code: ({ children, className }) => {
                  const isInline = !className
                  return isInline ? (
                    <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono">{children}</code>
                  ) : (
                    <code className="block bg-muted p-4 rounded-lg overflow-x-auto text-sm font-mono my-4">
                      {children}
                    </code>
                  )
                },
                pre: ({ children }) => <div className="my-4">{children}</div>,
              }}
            >
              {article.content}
            </ReactMarkdown>
          </div>
        </article>

        <aside className="w-64 flex-shrink-0">
          <div className="sticky top-12 flex flex-col gap-6">
            <Button size="lg" className="w-full" onClick={() => setIsEngaged(!isEngaged)}>
              {isEngaged ? "Close" : "Engage Me"}
            </Button>

            {isEngaged && (
              <div className="border border-border rounded-lg p-4 bg-card space-y-4">
                <div>
                  <h3 className="font-semibold text-sm mb-2">Question:</h3>
                  <p className="text-sm text-muted-foreground">What are your key takeaways from this article?</p>
                </div>

                <div>
                  <Textarea
                    placeholder="Type your answer here..."
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    className="min-h-24 resize-none"
                  />
                </div>

                <Button onClick={handleSubmitAnswer} disabled={!answer.trim() || isLoading} className="w-full">
                  {isLoading ? "Processing..." : "Submit"}
                </Button>

                {feedback && (
                  <div className="pt-4 border-t border-border">
                    <h4 className="font-semibold text-sm mb-2">AI Feedback:</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feedback}</p>
                  </div>
                )}
              </div>
            )}

            {/* Original Article Link */}
            <Link
              href={article.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
            >
              <ExternalLink className="h-4 w-4" />
              View original article
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
