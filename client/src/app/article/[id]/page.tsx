"use client";

import { useState, use, useRef, useEffect } from "react";
import { PanelRightClose, PanelRightOpen, Sparkles, Send, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Navbar } from "@/app/components/Navbar/Navbar";
import { Article } from "@/types/article";
import { getFormData } from "@/app/api/form-storage";

interface ChatMessage {
  id: string;
  role: "user" | "ai";
  content: string;
}

// Stub: GET request to fetch article with user preferences
// async function fetchArticle(articleId: string, formData: object): Promise<Article> {
//   const response = await fetch(`/api/article/${articleId}`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({ preferences: formData }),
//   });
//   return response.json();
// }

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

// Mock AI responses for engage - each entry is [feedback, nextQuestion] except first which is just question
const MOCK_CONVERSATION = [
  // First question (no feedback)
  { question: "What are your key takeaways from the article?" },
  // After first answer: feedback + next question
  {
    feedback: "That's mostly correct, but you missed an important point: the bootstrap script is written in Python 2 and isn't executed automatically. Its mere presence creates an attack surface, which is what makes the domain takeover a real threat if someone runs it unintentionally.",
    question: "What specific file is responsible for this vulnerability?",
  },
  // After second answer
  {
    feedback: "Not sure what you meant by that.",
    question: "Why do you think this type of vulnerability is particularly dangerous for the open-source ecosystem?",
  },
  // After third answer
  {
    feedback: "Great point about trust in package managers. Supply chain attacks exploit the implicit trust developers place in their dependencies.",
    question: "What measures could package maintainers take to prevent similar issues?",
  },
  // Final
  {
    feedback: "Excellent suggestions! Regular audits of legacy code and removing references to abandoned domains are key preventive measures.",
    question: null, // No more questions
  },
];

// Topic colors for progress bars
const TOPIC_COLORS = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-violet-500",
  "bg-cyan-500",
];

// Mock article data
const MOCK_ARTICLE: Article = {
  id: "25e2e5c811894cf054e2c85df7d77f2aa1945c1c5eae5891164bb0f0e520b47b",
  title: "Legacy Python Bootstrap Scripts Create Domain-Takeover Risk in Multiple PyPI Packages",
  url: "https://thehackernews.com/2025/11/legacy-python-bootstrap-scripts-create.html",
  imageUrl: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhMdVHqK8sA27WWR3ySGxson4kuqmBaXHQlFm3PSmRaHV6IGdnk_zK0tUvgrFyKepL2COnnm_yiIBdTy-ho7pFKSPQP7cCxkOugoV0s_2k3dUBYC0FI5BkY2tmR3Tsbxktsq7TnQRqzDhiOHe9SjVrRq2XHt5BYU01ctj8yUA8BTv6cDT8zREtEYAdrViUn/s790-rw-e365/setuptools.jpg",
  summaryAi: "Researchers found legacy PyPI bootstrap.py in multiple packages; it fetches distribute_setup.py from python-distribute.org, a domain for sale since 2014. Distribute obsolete; still shipped in some packages; Python 2; not auto-run.",
  overviewAi: {
    items: [
      {
        subtitle: "Why is this article important?",
        text: "The article highlights a live supply chain risk in PyPI due to legacy bootstrap scripts that may fetch and run an obsolete Distribute installer from a domain that is up for sale, creating potential for domain takeover or malware delivery.",
      },
      {
        subtitle: "What problem does the article address?",
        text: "It describes a vulnerability in the bootstrap.py script used with zc.buildout that can download and execute distribute_setup.py from the legacy python-distribute.org domain.",
      },
      {
        subtitle: "How mature is the problem or tech?",
        text: "Rooted in aging tooling (zc.buildout, Distribute) and Python 2, the issue spans years and remains relevant because the domain-based installer pattern can still be weaponized.",
      },
      {
        subtitle: "Constraints and limitations",
        text: "The risk is constrained by the bootstrap not running automatically and by the script's Python 2 requirement. However, the mere presence of the bootstrap script keeps an attack surface.",
      },
    ],
  },
  topicsAi: {
    topics_ai: [
      { perc: "30", name: "supply_chain_security" },
      { perc: "24", name: "domain_takeover" },
      { perc: "24", name: "malware_and_backdoors" },
      { perc: "22", name: "bootstrap_script_vulnerability" },
    ],
  },
};

function formatTopicName(name: string): string {
  return name
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function ArticlePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [isEngageOpen, setIsEngageOpen] = useState(true);
  const [isEngageFullyOpen, setIsEngageFullyOpen] = useState(true);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [conversationStep, setConversationStep] = useState(0);
  const [article, setArticle] = useState<Article | null>(null);
  const [isArticleLoading, setIsArticleLoading] = useState(true);
  const [isConversationEnded, setIsConversationEnded] = useState(false);
  const [showEndButton, setShowEndButton] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Fetch article on mount
  useEffect(() => {
    async function loadArticle() {
      setIsArticleLoading(true);

      // Get user preferences from localStorage
      const formData = getFormData();
      console.log("Fetching article with preferences:", { id, formData });

      // Stub: Replace with actual API call
      // const data = await fetchArticle(id, formData);

      // Mock: Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      setArticle(MOCK_ARTICLE);
      setIsArticleLoading(false);
    }

    loadArticle();
  }, [id]);

  const [hasStarted, setHasStarted] = useState(false);

  const handleStartEngage = async () => {
    setHasStarted(true);
    setIsLoading(true);

    // Stub: Replace with actual API call
    // const firstQuestion = await sendEngageMessage(id, "START_ENGAGE");

    // Mock: Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    const firstQuestion = MOCK_CONVERSATION[0].question;

    const aiMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "ai",
      content: firstQuestion!,
    };

    setMessages([aiMessage]);
    setConversationStep(1);
    setIsLoading(false);
  };

  const handleEndConversation = () => {
    setIsConversationEnded(true);
    setShowEndButton(false);
    const endMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "ai",
      content: "Saved in context for better personalized articles in the future.",
    };
    setMessages((prev) => [...prev, endMessage]);
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isLoading || isConversationEnded) return;

    // Hide end button when user answers
    setShowEndButton(false);

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: message.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setMessage("");
    setIsLoading(true);

    // Stub: Replace with actual API call
    // const response = await sendEngageMessage(id, userMessage.content);

    const currentStep = MOCK_CONVERSATION[conversationStep];

    // Mock: Simulate API delay for feedback
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Add feedback message
    if (currentStep?.feedback) {
      const feedbackMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: currentStep.feedback,
      };
      setMessages((prev) => [...prev, feedbackMessage]);
    }

    // Mock: Simulate delay before next question
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Add next question message (if exists)
    if (currentStep?.question) {
      const questionMessage: ChatMessage = {
        id: (Date.now() + 2).toString(),
        role: "ai",
        content: currentStep.question,
      };
      setMessages((prev) => [...prev, questionMessage]);
      setShowEndButton(true);
    } else {
      // No more questions - auto end
      handleEndConversation();
    }

    setConversationStep((prev) => prev + 1);
    setIsLoading(false);
  };

  // Sort topics by percentage descending
  const sortedTopics = article?.topicsAi.topics_ai
    .slice()
    .sort((a, b) => parseInt(b.perc) - parseInt(a.perc)) || [];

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
                <h1 className="text-2xl font-semibold text-balance line-clamp-2">
                  {isArticleLoading ? "Loading..." : article?.title}
                </h1>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    if (isEngageOpen) {
                      setIsEngageFullyOpen(false);
                      setIsEngageOpen(false);
                    } else {
                      setIsEngageOpen(true);
                      // Wait for animation to complete before showing content
                      setTimeout(() => setIsEngageFullyOpen(true), 300);
                    }
                  }}
                  className="gap-2 text-muted-foreground hover:text-primary flex-shrink-0"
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
                <div className="mx-auto px-4 sm:px-6 max-w-4xl space-y-8">
                  {isArticleLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                    </div>
                  ) : article ? (
                    <>
                      {/* Topics */}
                      <section>
                        <h2 className="text-lg font-semibold mb-4">Topics</h2>
                        <div className="space-y-3 max-w-[50%]">
                          {sortedTopics.map((topic, index) => (
                            <div key={topic.name} className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span>{formatTopicName(topic.name)}</span>
                                <span className="text-muted-foreground">{topic.perc}%</span>
                              </div>
                              <div className="h-2 bg-muted rounded-full overflow-hidden">
                                <div
                                  className={`h-full ${TOPIC_COLORS[index % TOPIC_COLORS.length]} rounded-full transition-all`}
                                  style={{ width: `${topic.perc}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>

                      {/* Summary */}
                      <section>
                        <h2 className="text-lg font-semibold mb-3">Summary</h2>
                        <p className="text-muted-foreground leading-relaxed">
                          {article.summaryAi}
                        </p>
                        <a
                          href={article.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-primary hover:underline text-sm mt-4"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Read full article
                        </a>
                      </section>

                      {/* Overview */}
                      <section>
                        <h2 className="text-lg font-semibold mb-4">Overview</h2>
                        <div className="space-y-4">
                          {article.overviewAi.items.map((item, index) => (
                            <div key={index} className="border-l-2 border-primary/30 pl-4">
                              <h3 className="font-medium text-sm mb-1">{item.subtitle}</h3>
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {item.text}
                              </p>
                            </div>
                          ))}
                        </div>
                      </section>
                    </>
                  ) : (
                    <p className="text-muted-foreground">Article not found</p>
                  )}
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
              <div className={`h-full w-full ${isEngageFullyOpen ? "opacity-100" : "opacity-0"}`}>
                {/* Engage Section */}
                <div className="h-full flex flex-col">
                  <div className="flex-1 overflow-y-auto px-6 py-6">
                    {!hasStarted ? (
                      <div className="flex flex-col items-center justify-center h-full text-center">
                        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                          <Sparkles className="h-8 w-8 text-accent" />
                        </div>
                        <Button
                          onClick={handleStartEngage}
                          className="mb-4"
                        >
                          <Sparkles className="h-4 w-4 mr-2" />
                          Engage me
                        </Button>
                        <p className="text-sm text-muted-foreground max-w-md text-pretty">
                            See how much of the article you have read thoughtfully :D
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
                        {showEndButton && !isLoading && (
                          <div className="flex justify-center">
                            <button
                              onClick={handleEndConversation}
                              className="text-xs text-muted-foreground hover:text-primary transition-colors"
                            >
                              End conversation
                            </button>
                          </div>
                        )}
                        <div ref={chatEndRef} />
                      </div>
                    )}
                  </div>

                  {/* Input Area - only show after started and not ended */}
                  {hasStarted && !isConversationEnded && (
                    <div className="border-t border-border p-4">
                      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                        <Textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Type your answer..."
                          className="resize-none min-h-[140px] bg-background"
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
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
