"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { SendHorizontal, Sparkles } from "lucide-react"

export default function AIPromptSection() {
  const [prompt, setPrompt] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim()) return

    // Handle AI prompt submission
    console.log("Prompt submitted:", prompt)
    setPrompt("")
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b border-border px-6 py-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          <h2 className="text-xl font-semibold">AI Assistant</h2>
        </div>
        <p className="text-sm text-muted-foreground mt-1">Ask me anything about the articles</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
            <Sparkles className="h-8 w-8 text-accent" />
          </div>
          <h3 className="text-lg font-semibold mb-2 text-balance">How can I help you today?</h3>
          <p className="text-sm text-muted-foreground max-w-md text-pretty">
            Ask questions about the articles, request summaries, or explore topics in more detail.
          </p>
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-border p-4">
        <form onSubmit={handleSubmit} className="flex flex-col gap-2">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask a question..."
            className="resize-none min-h-[100px] bg-background"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                handleSubmit(e)
              }
            }}
          />
          <div className="flex justify-end">
            <Button type="submit" size="sm" disabled={!prompt.trim()}>
              <SendHorizontal className="h-4 w-4 mr-2" />
              Send
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
