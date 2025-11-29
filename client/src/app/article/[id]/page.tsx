"use client";

import { useState, use, useRef, useEffect } from "react";
import { PanelRightClose, PanelRightOpen, Sparkles, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/app/components/Navbar/Navbar";

interface ChatMessage {
  id: string;
  role: "user" | "ai";
  content: string;
}

// Stub: POST request to send user answer and get next question
// async function sendEngageMessage(articleId: string, userMessage: string): Promise<string> {
//   const response = await fetch("/api/engage", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ articleId, message: userMessage }),
//   });
//   const data = await response.json();
//   return data.nextQuestion;
// }

// Mock AI responses
const MOCK_AI_QUESTIONS = [
  "What type of vulnerability was discovered according to the article?",
  "How many websites are reportedly affected by this vulnerability?",
  "What immediate action is being taken to address this issue?",
  "Why do you think this vulnerability is considered 'critical'?",
  "Great answers! You've demonstrated solid understanding of the article.",
];

// Mock article data - will be fetched later
const MOCK_ARTICLES: Record<string, { title: string; summary: string }> = {
  "1": {
    title: "Critical Zero-Day Vulnerability Discovered in Popular Web Framework",
    summary: "Security researchers have identified a critical vulnerability affecting millions of websites. Patches are being released urgently.",
  },
  "2": {
    title: "New Ransomware Strain Targets Healthcare Organizations",
    summary: "A sophisticated ransomware operation has been targeting hospitals and medical facilities across multiple countries.",
  },
  "3": {
    title: "Major Cloud Provider Suffers Data Breach",
    summary: "Customer data potentially exposed in security incident. Company urges users to rotate credentials immediately.",
  },
  "4": {
    title: "AI-Powered Phishing Attacks on the Rise",
    summary: "Threat actors leveraging large language models to craft more convincing phishing emails that bypass traditional filters.",
  },
  "5": {
    title: "Supply Chain Attack Compromises Popular NPM Package",
    summary: "Malicious code injected into widely-used dependency. Developers advised to audit their package-lock files.",
  },
  "6": {
    title: "Government Agencies Warn of State-Sponsored Cyber Campaign",
    summary: "Joint advisory released detailing tactics and indicators of compromise from advanced persistent threat group.",
  },
};

export default function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [isEngageOpen, setIsEngageOpen] = useState(true);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const article = MOCK_ARTICLES[id] || { title: `Article ${id}`, summary: "Article not found" };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: message.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsLoading(true);

    // Stub: Replace with actual API call
    // const nextQuestion = await sendEngageMessage(id, userMessage.content);

    // Mock: Simulate API delay and get next question
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const nextQuestion = MOCK_AI_QUESTIONS[questionIndex % MOCK_AI_QUESTIONS.length];
    setQuestionIndex((prev) => prev + 1);

    const aiMessage: ChatMessage = {
      id: (Date.now() + 1).toString(),
      role: "ai",
      content: nextQuestion,
    };

    setMessages((prev) => [...prev, aiMessage]);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="h-[calc(100vh-3.5rem)]">
          <div className="h-full flex overflow-hidden">
            {/* Article Content Panel (Left) */}
            <div className="flex-1 flex flex-col min-w-0">
              {/* Header bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b flex-shrink-0">
                <h1 className="text-2xl font-semibold text-balance">{article.title}</h1>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEngageOpen(!isEngageOpen)}
                  className="gap-2 text-muted-foreground hover:text-foreground"
                >
                  {isEngageOpen ? (
                    <>
                      <PanelRightClose className="h-4 w-4" />
                      <span className="text-xs">Hide engage</span>
                    </>
                  ) : (
                    <>
                      <PanelRightOpen className="h-4 w-4" />
                      <span className="text-xs">Engage me!</span>
                    </>
                  )}
                </Button>
              </div>
              {/* Article Content */}
              <div className="flex-1 overflow-y-auto py-6">
                <div className="mx-auto px-4 sm:px-6 max-w-4xl">
                  <p className="text-muted-foreground">{article.summary}</p>
                  <p className="mt-4 text-sm text-muted-foreground">Article ID: {id}</p>
                </div>
              </div>
            </div>

            {/* Engage Panel (Right) - Sliding */}
            <div
              className={`
                flex-shrink-0 border-l bg-background overflow-hidden
                transition-all duration-300 ease-in-out
                ${isEngageOpen ? "w-[30%] min-w-[300px]" : "w-0 min-w-0 border-l-0"}
              `}
            >
              <div className={`h-full w-full ${isEngageOpen ? "opacity-100" : "opacity-0"} transition-opacity duration-200`}>
                {/* Engage Section */}
                <div className="h-full flex flex-col">
                  <div className="flex-1 overflow-y-auto px-6 py-6">
                    {messages.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center">
                        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                          <Sparkles className="h-8 w-8 text-accent" />
                        </div>
                        <h3 className="text-lg font-semibold mb-2 text-balance">
                          Test your understanding
                        </h3>
                        <p className="text-sm text-muted-foreground max-w-md text-pretty">
                          Answer questions about the article to reinforce what you&apos;ve learned and confirm your comprehension.
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        {messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                                msg.role === "user"
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-muted text-foreground"
                              }`}
                            >
                              <p className="text-sm">{msg.content}</p>
                            </div>
                          </div>
                        ))}
                        {isLoading && (
                          <div className="flex justify-start">
                            <div className="bg-muted text-foreground rounded-lg px-4 py-2">
                              <p className="text-sm text-muted-foreground">Thinking...</p>
                            </div>
                          </div>
                        )}
                        <div ref={chatEndRef} />
                      </div>
                    )}
                  </div>

                  {/* Input Area */}
                  <div className="border-t border-border p-4">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                      <Textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your answer..."
                        className="resize-none min-h-[100px] bg-background"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit(e);
                          }
                        }}
                      />
                      <div className="flex items-center justify-end">
                        <Button
                          type="submit"
                          size="sm"
                          disabled={!message.trim() || isLoading}
                          className="bg-primary hover:bg-primary/90"
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Send
                        </Button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
